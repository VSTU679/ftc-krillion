// FTCILLION game logic.
{
  const $ = id => document.getElementById(id);
  const SECONDS = 25, ROUND = 7, PER_SEASON = 80, KEY = 'ftcillion.v1';
  const DAY_ONE = [2026, 11, 21]; // Drive #1 is 21 December 2026 (months count from 0)
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seasonFor = pts => Math.min(SEASONS.length - 1, Math.floor(pts / PER_SEASON));
  const byId = id => PROMPTS.find(p => p.id === id);

  /* ---- saved progress ---- */
  // hist counts how many finished drives ended in each season (daily and practice together)
  let save = { best: 0, streak: 0, last: 0, sound: true, daily: null, practice: null, hist: null };
  try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };

  /* ---- picking prompts ---- */
  const today = () => { const n = new Date(); return Math.round((Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) - Date.UTC(...DAY_ONE)) / 864e5) + 1; };
  const seeded = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const shuffle = (a, r) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // All prompts sit in one shuffled loop. Each day takes the next 14: seven for the daily drive, then seven for practice.
  // So a prompt only comes back once every other prompt has been used.
  const LOOP = shuffle(PROMPTS, seeded(34749));
  function promptsFor(day, daily) {
    const at = n => LOOP[(((day - 1) * ROUND * 2 + n) % LOOP.length + LOOP.length) % LOOP.length];
    const taken = !daily && save.daily?.day === day ? save.daily.ids : [], out = [];
    for (let n = daily ? 0 : ROUND; out.length < ROUND && n < LOOP.length; n++) if (!taken.includes(at(n).id)) out.push(at(n));
    return out;
  }
  /* ---- matching answers ---- */
  const norm = s => { s = s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’.]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); const k = s.split(' ').filter(w => !/^(the|a|an|awards?|team)$/.test(w)).join(''); return k || s.replace(/ /g, ''); };
  const stem = s => s.length > 3 ? s.replace(/s$/, '') : s;
  // Counts typos: a missing, extra or wrong letter is 1, and so are two swapped letters
  function distance(a, b) {
    let q, p = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], q[j - 2] + 1); } q = p; p = c; }
    return p[b.length];
  }
  // Spells a word the way it sounds, so "nematics" and "pneumatics" end up close together
  const sound = s => s.replace(/^pn/, 'n').replace(/^kn/, 'n').replace(/^wr/, 'r').replace(/ph/g, 'f').replace(/ght/g, 't').replace(/sch/g, 'sk').replace(/ch/g, 'k').replace(/ck/g, 'k').replace(/c([eiy])/g, 's$1').replace(/[cq]/g, 'k').replace(/z/g, 's').replace(/(ie|ei|ee|ea|y)/g, 'i').replace(/(ou|oo|ew|ue|eu)/g, 'u').replace(/(.)\1+/g, '$1');
  const words = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’.]/g, '').split(/[^a-z0-9]+/).filter(w => w && !/^(the|a|an|of|and|to|in|for|on|with|my|our|your|robot|robots|team|ftc|awards?)$/.test(w)).map(stem);
  const near = (a, b) => a === b || (a.length > 4 && b.length > 4 && a[0] === b[0] && distance(a, b) < 2);
  const keysOf = p => p.keys ||= p.answers.flatMap(a => [a.name, ...a.alias].map(raw => { const k = stem(norm(raw)); return { a, raw, k, s: sound(k), w: words(raw) }; }));

  // Returns null, { a, sure: true } to accept it now, { a, raw } to ask "did you mean", or { many: true } when it is too vague
  function guess(prompt, text) {
    const t = stem(norm(text)); if (!t) return null; const open = prompt.id === 'teams', names = open || prompt.id === 'worlds26', all = keysOf(prompt);
    const exact = all.find(x => x.k === t); if (exact) return { a: exact.a, sure: true };
    if (open) { const team = findTeam(text, t, all.map(x => [x.k, x.a])); if (team) return { a: team, sure: true }; }
    if (!/\d/.test(t) && t.length > 3) { // no typo guessing on numbers or very short words
      const ts = sound(t); let best = null, d = 99, tie = false;
      for (const x of all) {
        if (x.k.length < 4 || /\d/.test(x.k)) continue; const n = Math.max(x.k.length, t.length), limit = n < 5 ? 1 : n < 9 ? 2 : Math.floor(n * (names ? .22 : .32)); if (Math.abs(x.k.length - t.length) > limit) continue;
        const raw = distance(t, x.k), y = Math.min(raw, ts.length > 3 ? distance(ts, x.s) + .5 : 99); if (y > limit || (raw > 1 && ts[0] !== x.s[0])) continue;
        if (y < d) { d = y; best = x; tie = false; } else if (y === d && x.a !== best.a) tie = true;
      }
      // Rare answers need closer spelling before they count without asking
      if (best) { const n = Math.min(best.k.length, t.length); return !tie && (d <= 1 && n > 5 || d <= 2 && n > 9 && best.a.tier < 6) ? { a: best.a, sure: true } : { a: best.a, raw: best.raw }; }
      if (open) { const c = closeTeam(t); if (c) return c; }
    }
    if (names) return null;
    const tw = words(text), has = (list, w) => list.some(o => near(o, w)); if (!tw.length || tw.join('').length < 4) return null;
    // Extra words: "a limelight camera" still contains Limelight
    const inside = all.filter(x => x.w.length && x.w.join('').length > 3 && x.w.every(w => has(tw, w))).sort((p, q) => q.w.join('').length - p.w.join('').length)[0]; if (inside && inside.w.length * 3 >= tw.length) return { a: inside.a, raw: inside.raw };
    // Half an answer: fine if it can only be one thing
    const part = all.filter(x => tw.every(w => w.length > 3 && has(x.w, w))), who = new Set(part.map(x => x.a)); return who.size === 1 ? { a: part[0].a, raw: part[0].raw } : who.size > 1 ? { many: true } : null;
  }
  const match = (prompt, text) => { const g = guess(prompt, text); return g?.sure ? g.a : null; };

  /* ---- every FTC team (teams.js loads in the background) ---- */
  let teams = null;
  function loadTeams() {
    if (teams || !window.TEAM_DATA) return teams; const byNum = new Map(), byName = new Map();
    for (const l of TEAM_DATA.trim().split('\n')) { const [num, name, place, year] = l.split('|'), team = { num, name, place, year }, k = stem(norm(name)); byNum.set(num, team); if (byName.has(k)) byName.get(k).push(team); else byName.set(k, [team]); }
    return teams = { byNum, byName };
  }
  // Knowing a team's name is worth more than typing a number
  function teamAnswer(list, named) {
    const a = list[0], from = a.place ? `From ${a.place}.` : '', since = a.year ? ` Rookie year ${a.year}.` : '';
    return { tier: named ? 4 : 3, name: `${a.num} ${a.name}`, alias: [], fact: list.length > 1 ? `${list.length} FTC teams have used this name, including ${a.num}${a.place ? ' from ' + a.place : ''}.` : `${from}${since} ${named ? 'Great to see teams knowing teams!' : 'Type the team name next time for a bigger boost.'}`.trim() };
  }
  function findTeam(text, t, known) {
    const T = loadTeams(); if (!T) return null; if (T.byName.has(t)) return teamAnswer(T.byName.get(t), true);
    const m = text.trim().match(/^(?:ftc\s*)?(?:team\s*)?#?\s*(\d{1,5})(?!\d)\s*(.*)$/i), team = m && T.byNum.get(String(+m[1])); if (!team) return null;
    const star = known.find(([k]) => k === String(+m[1])); if (star) return star[1];
    const rest = stem(norm(m[2] || '')); return teamAnswer([team], rest.length > 2 && distance(rest, stem(norm(team.name))) < 3);
  }
  function closeTeam(t) { // forgives one or two typos in a team name
    const T = loadTeams(); if (!T || t.length < 6) return null; let best = null, d = t.length > 9 ? 3 : 2;
    for (const [k, list] of T.byName) if (k[0] === t[0] && Math.abs(k.length - t.length) < d) { const x = distance(t, k); if (x < d) { d = x; best = list; } }
    return best && { a: teamAnswer(best, true), sure: d < 2, raw: best[0].name };
  }
  /* ---- sound ---- */
  let ac;
  const note = (f, at = 0, len = .1, type = 'square', vol = .05, to) => {
    if (!save.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      const o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
      v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(v).connect(ac.destination); o.start(t); o.stop(t + len);
    } catch {}
  };
  const sfx = {
    click: () => note(520, 0, .06), wrong: () => { note(170, 0, .12); note(130, .1, .16); }, tick: () => note(880, 0, .04, 'square', .03),
    start: () => [392, 392, 392, 523, 392, 523, 659].forEach((f, i) => note(f, i * .1, .12)),
    drive: k => { note(60 + k * 14, 0, 1.6, 'sawtooth', .035, 160 + k * 90); [523, 659, 784, 988, 1175, 1568].slice(0, k).forEach((f, i) => note(f, .1 + i * .08, .16)); },
    stall: () => note(200, 0, .6, 'sawtooth', .05, 45), warp: () => note(220, 0, .4, 'triangle', .09, 1320),
    end: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => note(f, i * .13, .2))
  };

  /* ---- world and drawing loop ---- */
  const cv = $('field'), ctx = cv.getContext('2d');
  let W, H;
  const v = { season: 0, next: null, wipe: 0, cam: 0, gy: 120, t: 0, roll: 0, rx: 100, dx: 60, speed: 0, tier: 0, power: 0, moving: true, dust: [], mood: 'idle', hop: 0 };
  let mode = 'title', drive = null, shown = 0, queue = [], frac = .55;
  // On the title screen the robot always drives just above the start button
  const groundAt = () => mode === 'title' ? ($('btnStart').getBoundingClientRect().top / innerHeight) - 21 / H : { play: .8, end: .82, tour: .72 }[mode];
  function resize() {
    const k = Math.max(2, Math.round(Math.min(innerHeight / 225, innerWidth / 125)) - (mode === 'title' ? 1 : 0));
    W = Math.ceil(innerWidth / k); H = Math.ceil(innerHeight / k); cv.width = W; cv.height = H; cv.style.width = W * k + 'px'; cv.style.height = H * k + 'px'; Art.size(ctx, W, H);
  }
  addEventListener('resize', resize); resize(); frac = groundAt(); document.fonts?.ready.then(() => { if (mode === 'title') frac = groundAt(); });

  function goSeason(i) { if (i !== v.season || v.next != null) queue.push(i); }
  function banner(i) {
    const b = $('banner'), s = SEASONS[i]; b.replaceChildren(Object.assign(document.createElement('small'), { textContent: 'NOW ENTERING ' + s.years }), s.name);
    b.className = 'on'; clearTimeout(banner.t); banner.t = setTimeout(() => b.className = '', 1700);
  }
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now; v.t += dt;
    frac += (groundAt() - frac) * Math.min(1, dt * 5); v.gy = Math.round(H * frac);
    const cruise = mode === 'title' ? 24 : mode === 'tour' ? 32 : 0; let target = calm ? cruise * .3 : cruise;
    if (drive) {
      drive.t += dt; const k = Math.min(1, drive.t / drive.len), ease = k < .15 ? k / .15 : k > .75 ? (1 - k) / .25 : 1;
      target = drive.tier ? TIERS[drive.tier].speed * ease * (calm ? .25 : 1) : 0; v.power = drive.tier ? Math.min(1, ease * 1.6) : 0; v.tier = drive.tier;
      shown = drive.from + (drive.to - drive.from) * (1 - Math.pow(1 - k, 2)); $('hudFt').textContent = Math.round(shown * 10).toLocaleString();
      const s = seasonFor(shown), pending = queue.length ? queue[queue.length - 1] : v.next ?? v.season; if (s > pending) goSeason(pending + 1);
      v.hop = !calm && drive.tier > 1 && drive.t < .9 ? Math.abs(Math.sin(drive.t * 7)) * (3 + drive.tier * 1.6) * (1 - drive.t / .9) : 0;
      if (k === 1) { drive = null; v.power = 0; v.tier = 0; v.hop = 0; v.mood = 'idle'; }
    } else v.hop = 0;
    v.speed += (target - v.speed) * Math.min(1, dt * 7); if (!target && v.speed < 1) v.speed = 0;
    v.moving = v.speed > 3; v.cam += v.speed * dt; v.roll += v.speed * dt / 5;
    const homeX = W / 2 + (mode === 'title' ? Math.sin(v.t * .35) * W * .2 : mode === 'end' && innerWidth > 1000 ? W * .38 : 10), rx = homeX + Math.min(W * .16, v.speed * .12); v.rx += (rx - v.rx) * Math.min(1, dt * 4); v.dx += (v.rx - 42 - v.speed * .07 - v.dx) * Math.min(1, dt * 5);
    if (v.next == null && queue.length) { v.next = queue.shift(); v.wipe = 0; if (mode === 'play') { banner(v.next); sfx.warp(); } hud(v.next); }
    if (v.next != null) { v.wipe += dt / (calm ? .05 : .55); if (v.wipe >= 1) { v.season = v.next; v.next = null; v.wipe = 0; } }
    if (v.speed > 20 && !calm && Math.random() < v.speed / 260) v.dust.push({ x: v.rx - 16, y: v.gy + 14 - Math.random() * 5, s: 1 + Math.random() * 3 | 0, vx: -v.speed * .5 - 10, vy: -8 - Math.random() * 14, life: .6, c: v.tier === 6 ? Art.rainbow(v.t) : v.tier ? TIERS[v.tier].color : '#8894a8' });
    v.dust = v.dust.filter(p => (p.life -= dt) > 0); v.dust.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; });
    Art.draw(v); if (mode === 'title') Art.logo($('logo'), calm ? 0 : v.t); if (mode === 'play' && !$('result').hidden) Art.portrait($('rPic'), v.t, face); if (mode === 'end') Art.portrait($('ePic'), v.t, face); if (mode === 'title') bubble(); if (round) clock(now); requestAnimationFrame(frame);
  }

  // Cilli's speech bubble on the title screen
  const LINES = ["Hi, I'm Cilli!", 'Rare answers make me zoom!', 'Ready to drive?', 'Beep boop. Think niche!']; let line = -1;
  function bubble() {
    const b = $('bubble'), k = innerWidth / W, i = Math.floor(v.t / 4.5) % LINES.length; if (i !== line) { line = i; b.textContent = LINES[i]; }
    const w = b.offsetWidth / 2 + 8, x = Math.max(w, Math.min(innerWidth - w, v.rx * k)); b.style.transform = `translate(${Math.round(x - w + 8)}px,${Math.round((v.gy - 38) * k - b.offsetHeight)}px)`;
  }

  /* ---- screens ---- */
  function show(name) {
    mode = name; document.body.dataset.screen = name; ['title', 'play', 'end', 'tour'].forEach(s => $(s).hidden = s !== name); $('btnHome').hidden = name === 'title'; $('banner').className = ''; const old = W; resize(); v.rx *= W / old; v.dx *= W / old; frac = groundAt();
  }
  const hud = i => { $('hudSeason').textContent = SEASONS[i].name; $('hudYears').textContent = SEASONS[i].years; };
  const snap = i => { queue = []; v.next = null; v.season = i; hud(i); };

  function home() { game = null; round = null; drive = null; v.power = 0; v.tier = 0; v.mood = 'idle'; queue = []; show('title'); if (v.season || v.next) goSeason(0); refreshTitle(); }
  // One daily drive and one practice drive each day. state: 0 not started, 1 part way, 2 finished
  const kind = daily => daily ? 'daily' : 'practice';
  const state = daily => { const g = save[kind(daily)]; return !g || g.day !== today() ? 0 : g.log.length >= ROUND ? 2 : g.log.length ? 1 : 0; };
  function refreshTitle() {
    $('dayNo').textContent = 'DRIVE #' + today(); $('btnStart').querySelector('span').textContent = ['BEGIN MATCH', 'RESUME MATCH', 'SEE RESULT'][state(true)];
    $('btnPractice').textContent = ['PRACTICE', 'RESUME PRACTICE', 'PRACTICE RESULT'][state(false)];
  }
  /* ---- a game ---- */
  let game = null, round = null, face = 0;
  const sum = log => log.reduce((n, r) => n + (r.tier ? TIERS[r.tier].pts : 0), 0);
  // Saves from before the stats tab have no hist, so count the daily drive they finished
  if (!Array.isArray(save.hist)) { save.hist = SEASONS.map(() => 0); if (save.daily?.log.length >= ROUND) save.hist[seasonFor(sum(save.daily.log))]++; }
  function begin(daily) {
    const day = today(), k = kind(daily); if (!save[k] || save[k].day !== day) { save[k] = { day, ids: promptsFor(day, daily).map(p => p.id), log: [] }; store(); }
    game = { daily, day, prompts: save[k].ids.map(byId).filter(Boolean), log: save[k].log };
    if (game.log.length >= game.prompts.length) return finish(false);
    shown = sum(game.log); drive = null; snap(seasonFor(shown)); $('hudFt').textContent = (shown * 10).toLocaleString(); show('play'); sfx.start(); ask();
  }  function ask() {
    const p = game.prompts[game.log.length];
    $('hudMode').textContent = game.daily ? 'PROMPT' : 'PRACTICE'; $('hudN').textContent = game.log.length + 1 + '/' + game.prompts.length;
    track(); $('cat').textContent = p.cat; $('q').textContent = p.q; $('msg').textContent = ''; $('answer').value = ''; goLabel('DRIVE');
    $('result').hidden = true; $('ask').hidden = false; $('ask').classList.remove('late', 'hit', 'shake'); $('answer').readOnly = false; if (!drive) v.mood = 'idle'; $('answer').focus({ preventScroll: true });
    // The start time is saved, so refreshing or going home does not give a fresh 25 seconds
    const g = save[kind(game.daily)], n = game.log.length; if (g.clock?.n !== n) { g.clock = { n, at: Date.now() }; store(); }
    round = { p, end: performance.now() + Math.min(SECONDS * 1000, SECONDS * 1000 - (Date.now() - g.clock.at)), tick: 6 };
  }
  function track() {
    $('track').replaceChildren(...game.prompts.map((_, i) => { const li = document.createElement('li'), r = game.log[i]; if (r) li.style.background = r.tier ? TIERS[r.tier].color : '#3a4560'; else if (i === game.log.length) li.className = 'now'; return li; }));
  }
  function clock(now) {
    const left = Math.max(0, round.end - now) / 1000, s = Math.ceil(left);
    $('bar').style.transform = `scaleX(${left / SECONDS})`; $('secs').textContent = s;
    if (s <= 5) { $('ask').classList.add('late'); if (s < round.tick && s > 0) { round.tick = s; sfx.tick(); } }
    if (!left) { const text = $('answer').value; settle(match(round.p, text) || (round.maybe?.text === norm(text) ? round.maybe.a : null)); }
  }
  $('form').addEventListener('submit', e => {
    e.preventDefault(); if (!round) return; const text = $('answer').value.trim(); if (!text) return;
    if (round.maybe?.text === norm(text)) return settle(round.maybe.a); // they pressed it again, so yes
    const g = guess(round.p, text); if (g?.sure) return settle(g.a);
    if (g?.a) { round.maybe = { text: norm(text), a: g.a }; $('msg').replaceChildren('Did you mean ', el('b', '', g.raw), '? Press YES or keep typing.'); goLabel('YES'); note(620, 0, .07); note(780, .08, .09); return; }
    sfx.wrong(); $('msg').textContent = g?.many ? `Close! Be more specific than "${text}".` : `"${text}" is not on our list. Try another!`; $('answer').select(); const a = $('ask'); a.classList.remove('shake'); void a.offsetWidth; a.classList.add('shake');
  });
  const goLabel = t => { $('form').querySelector('button').textContent = t; };
  $('answer').addEventListener('input', () => { if (round?.maybe && norm($('answer').value) !== round.maybe.text) { delete round.maybe; $('msg').textContent = ''; goLabel('DRIVE'); } });
  function settle(a) {
    const p = round.p, before = sum(game.log); round = null;
    game.log.push({ id: p.id, name: a ? a.name : null, tier: a ? a.tier : 0 }); save[kind(game.daily)].log = game.log; store();
    const tier = a ? a.tier : 0, T = TIERS[tier], c = T ? T.color : '#8796b3';
    document.documentElement.style.setProperty('--tier', c);
    $('rTier').textContent = T ? T.name : 'OUT OF TIME'; $('rPts').textContent = T ? `+${(T.pts * 10).toLocaleString()} ft` : '+0 ft'; $('rName').textContent = a ? a.name : 'Cilli stalled.'; $('rFact').textContent = a ? a.fact : 'No points this time, but here are some answers to remember.';
    more($('rMore'), p, a, a ? 2 : 3); $('btnNext').textContent = game.log.length < game.prompts.length ? 'NEXT PROMPT ▶' : 'SEE RESULT ▶';
    // The box locks in the answer for a moment, then turns into the result card
    const mine = game, reveal = () => {
      if (game !== mine || mode !== 'play') return;
      face = tier; v.mood = Art.MOODS[tier]; const box = $('result'); box.className = 'panel t' + tier; $('ask').hidden = true; box.hidden = false; $('btnNext').focus({ preventScroll: true });
      if (T) { drive = { t: 0, len: 2 + tier * .22, tier, from: before, to: before + T.pts }; sfx.drive(tier); burst(tier); if (tier > 3) { const f = $('flash'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); } }
      else { sfx.stall(); for (let i = 0; i < 14; i++) v.dust.push({ x: v.rx + Math.random() * 16 - 8, y: v.gy - 24, s: 2 + Math.random() * 4 | 0, vx: Math.random() * 14 - 7, vy: -14 - Math.random() * 20, life: .7 + Math.random(), c: '#5b6577' }); }
    };
    track(); $('answer').readOnly = true; if (a) $('answer').value = a.name; $('msg').textContent = ''; $('ask').classList.remove('shake'); $('ask').classList.add('hit'); note(a ? 660 : 220, 0, .09); setTimeout(reveal, calm ? 0 : 420);
  }
  // Pixels fly out of the box: more of them, and further, for rarer answers
  function burst(tier) {
    if (calm || tier < 2) return; const q0 = $('result'), n = tier * tier * 2; // offset sizes ignore the entrance animation
    const r = { left: q0.offsetLeft, top: q0.offsetTop, width: q0.offsetWidth, height: q0.offsetHeight, right: q0.offsetLeft + q0.offsetWidth, bottom: q0.offsetTop + q0.offsetHeight };
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i'), s = 5 + Math.random() * (3 + tier * 1.6), edge = i % 4, q = Math.random(), x = edge === 0 ? r.left : edge === 1 ? r.right : r.left + r.width * q, y = edge === 2 ? r.top : edge === 3 ? r.bottom : r.top + r.height * q;
      const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2), far = 1 + tier * .16 * Math.random(); p.className = 'bit';
      p.style.cssText = `left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:${tier === 6 ? `hsl(${i * 23 % 360} 95% 65%)` : i % 4 ? TIERS[tier].color : '#fff'}`; document.body.append(p);
      p.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx * (far - 1) * 1.4}px,${dy * (far - 1) * 2 - 30}px)`, opacity: 1, offset: .5 }, { transform: `translate(${dx * (far - 1) * 1.8}px,${dy * (far - 1) * 2 + 90}px)`, opacity: 0 }], { duration: 500 + tier * 130, easing: 'steps(14)' }).onfinish = () => p.remove();
    }
  }  // Suggests rarer answers so players learn something from every prompt
  function more(box, p, a, n) {
    const rare = shuffle(p.answers.filter(x => x !== a && x.tier >= Math.min(4, (a ? a.tier : 0) + 1)), Math.random).slice(0, n); box.replaceChildren(); if (!rare.length) return;
    box.append(!a ? 'You could have said: ' : rare.every(x => x.tier > a.tier) ? 'Rarer picks: ' : 'Other strong picks: '); rare.forEach((x, i) => { const b = document.createElement('b'); b.textContent = x.name; b.style.color = TIERS[x.tier].color; box.append(i ? ', ' : '', b); });
  }
  $('btnNext').onclick = () => {
    if (!game) return; if (drive) { shown = drive.to; $('hudFt').textContent = (shown * 10).toLocaleString(); drive = null; v.power = 0; v.tier = 0; v.hop = 0; const s = seasonFor(shown); if (s !== (v.next ?? v.season)) { queue = [s]; } }
    game.log.length < game.prompts.length ? ask() : finish(true);
  };

  function finish(fresh) {
    const pts = sum(game.log), i = seasonFor(pts), s = SEASONS[i];
    if (fresh) save.hist[i]++;
    if (fresh && game.daily) { save.streak = save.last === game.day - 1 ? save.streak + 1 : 1; save.last = game.day; save.best = Math.max(save.best, pts); }
    store();
    round = null; drive = null; v.power = 0; v.tier = 0; face = Math.max(1, Math.min(6, Math.round(pts / 105))); v.mood = Art.MOODS[face]; snap(i); show('end'); $('end').scrollTop = 0; v.rx = W / 2 + (innerWidth > 1000 ? W * .38 : 10); v.dx = v.rx - 42; if (fresh) sfx.end();
    $('eMode').textContent = game.daily ? 'Daily drive #' + game.day : 'Practice drive #' + game.day; $('eFt').textContent = (pts * 10).toLocaleString();
    $('eSeason').replaceChildren(s.name + ' ', el('span', '', s.years)); $('btnShare').textContent = 'COPY RESULT'; $('btnAgain').textContent = game.daily ? ['PRACTICE', 'RESUME PRACTICE', 'PRACTICE RESULT'][state(false)] : ['DAILY DRIVE', 'RESUME DAILY', 'DAILY RESULT'][state(true)]; countdown(); tab('Score');
    rarityChart(); answerList(); finishChart(i);
  }
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const colorOf = t => t ? TIERS[t].color : '#71809f';

  // Chart 1: one block per answer, sorted into rarity rows
  function rarityChart() {
    const say = $('rarityNote'), hint = 'Tap a block to see the answer.'; say.textContent = hint;
    $('rarity').replaceChildren(...[6, 5, 4, 3, 2, 1, 0].filter(t => t || game.log.some(r => !r.tier)).map(t => {
      const mine = game.log.filter(r => r.tier === t), row = el('li'), bar = el('span', 'bar'); row.append(el('span', 'lab', t ? TIERS[t].name.replace('ONE IN A ', '1 IN A ') : 'NO ANSWER'), bar, el('span', 'num', mine.length));
      mine.forEach(r => { const b = el('button', 'block'), text = `${r.name || 'No answer'}: ${byId(r.id).q}`; b.style.background = colorOf(t); b.setAttribute('aria-label', text); ['mouseenter', 'focus', 'click'].forEach(e => b.addEventListener(e, () => say.textContent = text)); b.addEventListener('mouseleave', () => say.textContent = hint); bar.append(b); });
      return row;
    }));
  }
  // Chart 2: how often drives end in each season
  function finishChart(now) {
    const max = Math.max(...save.hist, 1), total = save.hist.reduce((a, b) => a + b, 0);
    $('sPlayed').textContent = total; $('sBest').textContent = (save.best * 10).toLocaleString(); $('sStreak').textContent = save.streak;
    $('finishes').replaceChildren(...SEASONS.map((s, i) => { const row = el('li', i === now ? 'now' : ''), bar = el('span', 'bar'), fill = el('span', 'fill'); fill.style.width = save.hist[i] / max * 100 + '%'; bar.append(fill); row.title = `${s.name}: ${save.hist[i]} of ${total} drives`; row.append(el('span', 'lab', s.name), bar, el('span', 'num', save.hist[i])); return row; }));
  }
  // Every accepted answer for each prompt, rarest first
  function answerList() {
    $('review').replaceChildren(...game.log.map((r, n) => {
      const p = byId(r.id), box = el('details'), head = el('summary'), body = el('div', 'all'), fact = el('p', 'fact', 'Tap any answer to learn about it.'), txt = el('span', 'txt'), you = el('span', 'you', r.name || 'No answer');
      const mark = el('span', 'mark'); mark.style.background = colorOf(r.tier); txt.append(el('span', 'pq', p.q), you); head.append(mark, txt, el('span', 'arrow', '▼')); box.name = 'review'; box.append(head, body);
      [6, 5, 4, 3, 2, 1].forEach(t => {
        const list = p.answers.filter(x => x.tier === t); if (!list.length) return; const g = el('div', 'group'); g.style.setProperty('--c', colorOf(t)); g.append(el('span', 'gname', TIERS[t].name));
        list.forEach(x => { const b = el('button', x.name === r.name ? 'chip mine' : 'chip', x.name === r.name ? x.name + ' (you)' : x.name); b.onclick = () => { body.querySelectorAll('.on').forEach(o => o.classList.remove('on')); b.classList.add('on'); fact.replaceChildren(el('b', '', x.name + ': '), x.fact); }; g.append(b); }); body.append(g);
      }); if (p.id === 'teams') body.prepend(el('p', 'open', 'These are some well-known teams. Every one of the nearly 26,000 teams on FTCScout counts too!')); body.prepend(fact); return box;
    }));
  }
  const TABS = ['Score', 'Answers', 'Stats'];
  function tab(name) { TABS.forEach(t => { const on = t === name; $('pane' + t).hidden = !on; $('tab' + t).setAttribute('aria-selected', on); $('tab' + t).tabIndex = on ? 0 : -1; }); }
  TABS.forEach((t, i) => { $('tab' + t).onclick = () => { sfx.click(); tab(t); }; $('tab' + t).onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = TABS[(i + d + 3) % 3]; tab(n); $('tab' + n).focus(); } }; });  function countdown() { if (mode !== 'end') return; const n = new Date(), m = Math.ceil((new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1) - n) / 6e4); $('eNext').textContent = `New drives in ${Math.floor(m / 60)}h ${m % 60}m`; }
  setInterval(countdown, 20000);
  $('btnShare').onclick = async () => {
    const pts = sum(game.log), text = `FTCILLION ${game.daily ? '#' + game.day : 'practice'}\n${(pts * 10).toLocaleString()} ft, back to ${SEASONS[seasonFor(pts)].name}\n${game.log.map(r => r.tier ? TIERS[r.tier].emoji : '⬛').join('')}`;
    try { await navigator.clipboard.writeText(text); $('btnShare').textContent = 'COPIED!'; } catch { $('btnShare').textContent = 'COPY BLOCKED'; }
  };

  /* ---- field tour ---- */
  let stop = 0;
  function tour(i) { stop = (i + SEASONS.length) % SEASONS.length; const s = SEASONS[stop]; $('tYears').textContent = s.years + ' season'; $('tName').textContent = s.name; $('tFact').textContent = s.fact; goSeason(stop); }

  /* ---- buttons ---- */
  const on = (id, fn) => $(id).addEventListener('click', () => { sfx.click(); fn(); });
  on('btnStart', () => begin(true)); on('btnPractice', () => begin(false)); on('btnAgain', () => begin(false)); on('btnHome', home);
  on('btnTour', () => { show('tour'); tour(0); }); on('btnPrev', () => tour(stop - 1)); on('btnOlder', () => tour(stop + 1));
  const help = $('help'); let paused = 0;
  on('btnHelp', () => { help.showModal(); paused = performance.now(); if (round) { round.left = round.end - paused; round.end = Infinity; $('ask').style.visibility = 'hidden'; } });
  help.addEventListener('close', () => { $('ask').style.visibility = ''; if (round && round.left != null) { round.end = performance.now() + round.left; delete round.left; const c = game && save[kind(game.daily)].clock; if (c) { c.at = Date.now() - (SECONDS * 1000 - (round.end - performance.now())); store(); } $('answer').focus(); } });
  on('btnClose', () => help.close());
  $('btnSound').onclick = () => { save.sound = !save.sound; store(); paintSound(); sfx.click(); };
  const paintSound = () => { $('btnSound').setAttribute('aria-pressed', save.sound); };

  $('tiers').append(...TIERS.slice(1).map(t => { const li = document.createElement('li'); li.style.setProperty('--c', t.color); const a = document.createElement('span'), b = document.createElement('span'); a.textContent = t.name; b.textContent = t.pts * 10 + ' ft'; li.append(a, b); return li; }));
  paintSound(); refreshTitle(); requestAnimationFrame(frame);

  // Handy in the browser console: FTC.check() lists spellings that point to two different answers
  window.FTC = { guess: (id, text) => guess(byId(id), text), match: (id, text) => match(byId(id), text) ?? null, daily: d => promptsFor(d, true).map(p => p.id), practice: d => promptsFor(d, false).map(p => p.id),
    check: () => PROMPTS.flatMap(p => { const seen = {}; return p.answers.flatMap(a => [a.name, ...a.alias].flatMap(k => { const n = stem(norm(k)), hit = seen[n] && seen[n] !== a.name ? [`${p.id}: "${k}" is both ${seen[n]} and ${a.name}`] : []; seen[n] = seen[n] || a.name; return hit; })); }) };
}
