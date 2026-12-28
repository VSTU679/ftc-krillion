// FTCILLION pixel art. Everything is drawn in code on a small canvas that CSS scales up.

const RED = '#f0385a', BLUE = '#2f7dff', YEL = '#ffd23f';

// Newest season first: a better score drives further back in time.
const SEASONS = [
  { name: 'BIOBUZZ', years: '2026-27', sky: ['#7cc6e6', '#a9dcef', '#dff3f8'], far: '#8fcf8a', far2: '#5fae6e', floor: '#4b5468',
    fact: 'Launch pollen and nectar into the hive until it tips. Flowers and gardens score too.' },
  { name: 'DECODE', years: '2025-26', sky: ['#e88a4a', '#f6b96b', '#fde6b0'], far: '#d99a55', far2: '#b87440', floor: '#544f5c',
    fact: 'Read the motif on the obelisk, then launch purple and green artifacts into the goal to match it.' },
  { name: 'INTO THE DEEP', years: '2024-25', sky: ['#06264f', '#0b4a7d', '#1c7fa8'], far: '#0a3a63', far2: '#072a4c', floor: '#33465c',
    fact: 'Collect samples from the submersible, fill the baskets, and hang specimens on the chambers.' },
  { name: 'CENTERSTAGE', years: '2023-24', sky: ['#2a0b2e', '#4d1238', '#7a1f45'], far: '#8c1d3a', far2: '#5e1029', floor: '#463f52',
    fact: 'Build mosaics of hexagonal pixels on the backdrop, then launch a paper drone.' },
  { name: 'POWERPLAY', years: '2022-23', sky: ['#0b1036', '#25205e', '#5b3a86'], far: '#1a1a4a', far2: '#11123a', floor: '#3f4560',
    fact: 'Stack cones on junction poles to own them, and connect a circuit across the field.' },
  { name: 'FREIGHT FRENZY', years: '2021-22', sky: ['#5f9fc4', '#96c4d6', '#e8dcc0'], far: '#6d8796', far2: '#4c6474', floor: '#4d525c',
    fact: 'Spin the carousel for ducks and haul freight from the warehouse to the shipping hubs.' },
  { name: 'ULTIMATE GOAL', years: '2020-21', sky: ['#0c1f3f', '#17406b', '#2d6c94'], far: '#163456', far2: '#0f2541', floor: '#4a5264',
    fact: 'Launch rings into the tower goals, knock back the power shots, and move the wobble goals.' },
  { name: 'SKYSTONE', years: '2019-20', sky: ['#f2805f', '#f9b27c', '#ffe2b0'], far: '#b0647a', far2: '#7d4666', floor: '#565260',
    fact: 'Carry stones under the skybridge and stack the tallest skyscraper you can.' }
];

const TIERS = [
  null,
  { name: 'KIT BOT', pts: 10, color: '#a9bad3', speed: 70, emoji: '⬜' },
  { name: 'SCRIMMAGE', pts: 25, color: '#58e08a', speed: 115, emoji: '🟩' },
  { name: 'QUALIFIER', pts: 45, color: '#4de3ff', speed: 175, emoji: '🟦' },
  { name: 'REGIONALS', pts: 65, color: '#c48bff', speed: 250, emoji: '🟪' },
  { name: 'WORLDS', pts: 85, color: '#ff9a2e', speed: 340, emoji: '🟧' },
  { name: 'ONE IN A FTCILLION', pts: 100, color: '#ffe14d', speed: 460, emoji: '🌟' }
];

const Art = (() => {
  let g, W = 320, H = 220;
  const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const L = (x0, y0, x1, y1, c, t = 1) => {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); g.fillStyle = c;
    for (let i = 0; i <= n; i++) g.fillRect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), t, t);
  };
  const C = (x, y, r, c) => {
    g.fillStyle = c; x = Math.round(x); y = Math.round(y);
    for (let j = -r; j <= r; j++) { const w = Math.round(Math.sqrt(r * r + r * .6 - j * j)); if (w > 0) g.fillRect(x - w, y + j, w * 2 + 1, 1); }
  };
  const poly = (p, c, t) => p.forEach((a, i) => { const b = p[(i + 1) % p.length]; L(a[0], a[1], b[0], b[1], c, t); });
  const tri = (x, y, w, h, c) => { for (let i = 0; i < h; i++) { const k = w * (i + 1) / h; R(x - k / 2, y - h + i, k, 1, c); } };
  const rnd = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => { a = hex(a); b = hex(b); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  // Calls fn(x, index) for scenery repeating every p pixels
  const every = (cam, p, off, fn, pad = 80) => { for (let i = Math.floor((cam - pad - off) / p); i * p + off - cam < W + pad; i++) fn(i * p + off - cam, i); };

  /* ---- skies ---- */
  function sky(s, gy) {
    const [a, b, c] = SEASONS[s].sky, n = 26, bh = Math.ceil(gy / n);
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), col = t < .55 ? mix(a, b, t / .55) : mix(b, c, (t - .55) / .45);
      R(0, i * bh, W, bh + 1, col);
      for (let x = i % 2; x < W; x += 4) R(x, i * bh - 1, 2, 1, col);
    }
  }
  function cloud(x, y, k, light, shade) {
    [[0, 12, 46], [4, 8, 36], [10, 4, 22], [14, 0, 12], [28, 6, 12]].forEach(([dx, dy, w]) => R(x + dx * k, y + dy * k, w * k, 5 * k, light));
    R(x + 4 * k, y + 14 * k, 44 * k, 3 * k, shade);
  }
  const clouds = (cam, light, shade, gy) => every(cam * .06, 150, 10, (x, i) => cloud(x, gy * (.06 + rnd(i) * .42), 1 + (i & 1) * .5, light, shade), 100);
  function gearSun(x, y, t) {
    C(x, y, 24, 'rgba(255,226,120,.16)'); C(x, y, 19, 'rgba(255,226,120,.22)');
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + t * .12; R(x + Math.cos(a) * 13 - 2, y + Math.sin(a) * 13 - 2, 5, 5, '#ffc94f'); }
    C(x, y, 11, '#ffdf7a'); C(x, y, 8, '#ffe9a3'); C(x, y, 3, '#e9b24a');
  }
  function tag(x, y, n = 7) { R(x, y, n, n, '#fff'); R(x + 1, y + 1, n - 2, n - 2, '#111'); R(x + 2, y + 2, 1, 1, '#fff'); R(x + n - 3, y + 3, 1, 2, '#fff'); R(x + 3, y + n - 3, 1, 1, '#fff'); }
  const hexa = (x, y, r, c, t) => poly([[x - r, y], [x - r / 2, y - r * .86], [x + r / 2, y - r * .86], [x + r, y], [x + r / 2, y + r * .86], [x - r / 2, y + r * .86]], c, t);
  function hills(cam, gy, c, amp, f, k) { for (let x = 0; x < W; x += 2) { const w = (x + cam * k) * f, h = amp * (1 + .6 * Math.sin(w) + .4 * Math.sin(w * 2.3 + 1)); R(x, gy - h, 2, h, c); } }

  /* ---- one backdrop and one set of props per season ---- */
  const FAR = [
    (cam, gy, t) => { // BIOBUZZ meadow
      gearSun(W - 46, 38, t); clouds(cam, '#ffffff', '#c9e2ee', gy);
      hills(cam, gy, SEASONS[0].far, 15, .035, .15); hills(cam, gy, SEASONS[0].far2, 8, .06, .3);
      every(cam * .3, 46, 8, (x, i) => { const h = 9 + rnd(i) * 7; R(x, gy - 6 - h, 1, h, '#2f7a47'); const c = ['#ff7aa8', '#ffffff', '#ffd23f'][Math.abs(i) % 3]; R(x - 2, gy - 8 - h, 5, 3, c); R(x - 1, gy - 9 - h, 3, 5, c); R(x, gy - 7 - h, 1, 1, '#a65a1c'); });
      every(cam * .4 + t * 6, 110, 40, (x, i) => { const y = gy - 42 - rnd(i) * 26 + Math.sin(t * 3 + i) * 5; R(x, y, 5, 3, YEL); R(x + 1, y, 1, 3, '#222'); R(x + 3, y, 1, 3, '#222'); R(x + 1, y - 2 - (t * 12 | 0) % 2, 3, 2, '#fff'); });
    },
    (cam, gy, t) => { // DECODE ruins
      C(W * .78, gy * .34, 15, '#fff0b8'); C(W * .78, gy * .34, 12, '#fff8dc');
      hills(cam, gy, '#eab871', 13, .02, .08);
      every(cam * .14, 170, 60, (x, i) => { const w = 90 + rnd(i) * 40, h = w * .5; for (let j = 0; j < h; j += 4) { const k = w * (j + 4) / h; R(x - k / 2, gy - h + j, k, 4, SEASONS[1].far); R(x, gy - h + j, k / 2, 4, SEASONS[1].far2); } }, 120);
      every(cam * .3, 74, 20, (x, i) => { const h = 18 + rnd(i) * 22; R(x, gy - h, 7, h, '#c98a52'); R(x + 5, gy - h, 2, h, '#9a6138'); R(x - 2, gy - h - 3, 11, 3, '#dfa468'); });
    },
    (cam, gy, t) => { // INTO THE DEEP ocean
      for (let i = 0; i < 5; i++) { const x = W * (.1 + i * .22) + Math.sin(t * .3 + i) * 8; for (let y = 0; y < gy * .8; y += 3) R(x + y * .3, y, 9 - y * .03, 3, 'rgba(150,230,255,.05)'); }
      hills(cam, gy, SEASONS[2].far, 20, .03, .12); hills(cam, gy, SEASONS[2].far2, 10, .05, .25);
      every(cam * .3, 38, 6, (x, i) => { const n = 5 + rnd(i) * 7; for (let j = 0; j < n; j++) R(x + Math.sin(t * 1.6 + j * .7 + i) * 2, gy - j * 3 - 3, 2, 3, i & 1 ? '#1f8f6b' : '#e0577a'); });
      every(cam * .4 - t * 9, 95, 30, (x, i) => { const y = gy * (.2 + rnd(i) * .55), c = ['#ff9a2e', '#ffd23f', '#7fe3ff'][Math.abs(i) % 3]; R(x, y, 8, 4, c); R(x + 1, y - 1, 5, 6, c); R(x + 8, y - 2, 2, 7, c); R(x + 1, y + 1, 1, 1, '#08213f'); });
      every(cam * .5, 60, 10, (x, i) => { const y = gy - ((t * 14 + rnd(i) * 200) % gy); R(x, y, 2, 2, '#9fe8ff'); });
    },
    (cam, gy, t) => { // CENTERSTAGE theatre
      every(cam * .12, 26, 0, (x, i) => { R(x, 0, 26, gy, SEASONS[3].far); R(x + 4, 0, 5, gy, '#a62a4a'); R(x + 16, 0, 8, gy, SEASONS[3].far2); });
      for (let x = -((cam * .12) % 40); x < W; x += 40) for (let j = 0; j < 9; j++) R(x + j * 2.2, 0, 40 - j * 4.4, 14 + j, j > 7 ? YEL : '#6b1430');
      [.22, .52, .82].forEach((k, i) => { const top = W * k, end = top + Math.sin(t * .6 + i * 2) * 34; for (let y = 16; y < gy; y += 2) { const q = y / gy, w = 5 + q * 40; R(top + (end - top) * q - w / 2, y, w, 2, 'rgba(255,240,190,.09)'); } R(top - 4, 12, 8, 6, '#1a1020'); });
      every(cam * .3, 17, 0, (x, i) => { C(x + 6, gy - 5, 4, '#2a0a1c'); R(x + 1, gy - 3, 12, 4, '#2a0a1c'); });
    },
    (cam, gy, t) => { // POWERPLAY city at night
      for (let i = 0; i < 46; i++) if ((t * 1.3 + i) % 5 > .4) R(rnd(i) * W, rnd(i + 90) * gy * .6, 1, 1, '#cfd6ff');
      C(W * .8, gy * .2, 9, '#fff3c4'); C(W * .8 + 4, gy * .2 - 2, 8, '#241f5a');
      every(cam * .12, 24, 0, (x, i) => { const h = 26 + rnd(i) * 44; R(x, gy - h, 22, h, SEASONS[4].far); for (let a = 0; a < 3; a++) for (let b = 0; b < h / 7 - 1; b++) if (rnd(i * 31 + a * 7 + b) > .45) R(x + 3 + a * 6, gy - h + 4 + b * 7, 3, 3, '#ffcf5a'); });
      every(cam * .3, 100, 40, (x, i) => { const y = gy - 62; L(x - 10, gy, x - 2, y, '#0a0b26'); L(x + 10, gy, x + 2, y, '#0a0b26'); for (let j = 0; j < 4; j++) L(x - 9 + j * 2, gy - 8 - j * 14, x + 7 - j * 1.5, gy - 20 - j * 14, '#0a0b26'); R(x - 13, y + 6, 27, 2, '#0a0b26'); for (let k = 0; k < 100; k += 2) R(x + 13 + k * .75, y + 7 + Math.sin(k / 100 * Math.PI) * 12, 2, 1, '#0a0b26'); const s = (t * 40 + i * 30) % 75; R(x + 13 + s, y + 6 + Math.sin(s / 75 * Math.PI) * 12, 3, 3, '#7ff6ff'); }, 130);
    },
    (cam, gy, t) => { // FREIGHT FRENZY harbor
      clouds(cam, '#f4f1e6', '#c8d3d4', gy);
      R(0, gy - 16, W, 16, '#3f7f9c'); every(cam * .1 + t * 2, 22, 0, (x, i) => R(x, gy - 13 + (i & 1) * 5, 9, 1, '#8cc3d4'));
      every(cam * .12 - t * 2, 240, 110, x => { R(x, gy - 22, 90, 10, '#22384a'); R(x + 4, gy - 12, 80, 3, '#a33a3a'); for (let k = 0; k < 6; k++) for (let j = 0; j < 2 + k % 2; j++) R(x + 4 + k * 11, gy - 28 - j * 6, 10, 5, ['#e06a3a', '#3a8fd0', '#e8c14a', '#58a06a'][(k + j) % 4]); R(x + 74, gy - 40, 12, 18, '#e9edf0'); R(x + 76, gy - 37, 8, 3, '#22384a'); }, 120);
      every(cam * .28, 130, 20, x => { R(x, gy - 66, 4, 66, SEASONS[5].far2); R(x + 24, gy - 66, 4, 66, SEASONS[5].far2); R(x - 24, gy - 66, 76, 4, '#d9793a'); L(x + 2, gy - 40, x + 24, gy - 62, SEASONS[5].far2, 2); const h = 14 + Math.sin(t + x * .001) * 4; R(x - 16, gy - 62, 1, h, '#222'); R(x - 23, gy - 62 + h, 15, 8, '#3a8fd0'); });
    },
    (cam, gy, t) => { // ULTIMATE GOAL stadium
      for (let r = 0; r < 7; r++) { const y = gy - 14 - r * 9; R(0, y, W, 9, r & 1 ? '#17355a' : '#1b3d66'); every(cam * (.12 + r * .005), 7, r * 3, (x, i) => { const k = rnd(i * 13 + r * 77); if (k > .28) { const up = Math.sin(t * 5 + i + r) > .55 ? 1 : 0; R(x, y + 3 - up, 4, 5, ['#e8556a', '#4a8fe0', '#f0c04a', '#d8dde8'][Math.floor(k * 40) % 4]); R(x + 1, y + 1 - up, 2, 2, ['#e8b48a', '#8a5a3c', '#f2cda5'][Math.floor(k * 90) % 3]); } }, 10); }
      every(cam * .1, 140, 50, x => { R(x, 8, 34, 10, '#0a1830'); for (let k = 0; k < 4; k++) R(x + 3 + k * 8, 10, 5, 6, '#fff7cf'); for (let y = 18; y < gy * .6; y += 2) R(x - y * .15, y, 34 + y * .3, 2, 'rgba(255,250,210,.035)'); });
      R(0, gy - 14, W, 14, '#0f2541');
    },
    (cam, gy, t) => { // SKYSTONE construction
      clouds(cam, '#ffe9cf', '#f0b48e', gy);
      every(cam * .1, 30, 0, (x, i) => { const h = 30 + rnd(i + 5) * 46; R(x, gy - h, 26, h, SEASONS[7].far); });
      every(cam * .22, 88, 10, (x, i) => { const h = 34 + rnd(i) * 26; for (let y = 0; y < h; y += 9) { R(x, gy - y - 9, 34, 2, SEASONS[7].far2); } [0, 11, 22, 32].forEach(d => R(x + d, gy - h, 2, h, SEASONS[7].far2)); });
      every(cam * .22, 176, 70, (x, i) => { R(x, gy - 92, 4, 92, '#e5a02f'); for (let y = 0; y < 92; y += 6) R(x + 1, gy - y - 4, 2, 2, '#8a5a1c'); R(x - 18, gy - 92, 70, 4, '#e5a02f'); R(x - 18, gy - 90, 9, 7, '#6b5560'); const h = 24 + Math.sin(t * .8 + i) * 7; R(x + 42, gy - 88, 1, h, '#444'); R(x + 37, gy - 88 + h, 11, 5, YEL); }, 110);
    }
  ];

  const ball = (x, y, r, c) => { C(x, y, r, c); R(x - 1, y - r + 1, 1, 1, 'rgba(255,255,255,.75)'); };
  function hive(x, gy, c, flip, t) {
    const px = x, py = gy - 46, a = (flip ? -1 : 1) * .5, dx = Math.cos(a) * 15, dy = Math.sin(a) * 15;
    L(px - dx, py - dy, px + dx, py + dy, '#dfe6ee', 2);
    [[-dx, -dy], [dx, dy]].forEach(([ox, oy]) => { const cx = px + ox, cy = py + oy - 2; for (let j = -6; j <= 6; j++) { const w = 9 - Math.abs(j) * .55; R(cx - w, cy + j, w * 2, 1, 'rgba(225,240,255,.25)'); } hexa(cx, cy, 10, c, 2); if (oy < 0) { ball(cx - 3, cy + 3, 2, YEL); ball(cx + 3, cy + 3, 2, YEL); ball(cx, cy, 2, c); } });
  }
  function cone(x, y, c) { R(x - 1, y - 8, 3, 2, c); R(x - 2, y - 6, 5, 3, c); R(x - 3, y - 3, 7, 2, c); R(x - 5, y - 1, 11, 2, c); R(x - 2, y - 5, 1, 3, 'rgba(255,255,255,.45)'); }
  function duck(x, y) { R(x - 4, y - 4, 8, 4, YEL); R(x - 3, y - 8, 5, 5, YEL); R(x - 5, y - 6, 2, 1, '#ff8a2a'); R(x - 2, y - 7, 1, 1, '#111'); R(x + 3, y - 5, 2, 2, YEL); }

  const PROPS = [
    (cam, gy, t) => every(cam, 230, 40, (x, i) => { // hive, flowers, pollen
      const c = i & 1 ? RED : BLUE, d = i & 1 ? BLUE : RED;
      L(x - 22, gy + 3, x, gy - 46, '#eef3f8', 2); L(x + 22, gy + 3, x, gy - 46, '#aab6c6', 2);
      hive(x + 7, gy - 7, d, !(i & 1), t); hive(x, gy, c, i & 1, t);
      R(x - 14, gy - 37, 29, 8, YEL); R(x - 14, gy - 37, 29, 1, '#8a6a10'); for (let k = 0; k < 6; k++) R(x - 11 + k * 4, gy - 35, 3, 4, '#222');
      [-74, 84].forEach((o, k) => { const f = x + o; R(f - 4, gy - 26, 2, 28, '#3f9a4b'); R(f + 3, gy - 26, 2, 28, '#2c7a3a'); [0, 1, 2].forEach(n => ball(f, gy - 1 - n * 6, 2, n === 2 && k ? RED : YEL)); R(f - 6, gy - 28, 13, 3, '#58b862'); R(f - 6, gy - 15, 13, 2, '#58b862'); R(f - 6, gy + 1, 13, 2, '#58b862'); R(f - 6, gy - 31, 3, 3, '#58b862'); });
      [46, 53, 60, -44].forEach((o, k) => ball(x + o, gy + 2, k === 3 ? 3 : 2, k === 3 ? c : YEL));
    }, 120),
    (cam, gy, t) => every(cam, 240, 50, (x, i) => { // goal, ramp, obelisk
      const c = i & 1 ? RED : BLUE;
      R(x - 14, gy - 44, 30, 46, 'rgba(20,24,40,.55)'); R(x - 14, gy - 44, 3, 46, c); R(x + 13, gy - 34, 3, 36, c); R(x - 14, gy - 20, 30, 3, c); L(x - 12, gy - 46, x + 14, gy - 35, c, 2); tag(x - 4, gy - 16, 10);
      R(x + 16, gy - 18, 58, 2, '#dfe6ee'); L(x + 16, gy - 13, x + 74, gy - 5, '#9aa6b8', 2);
      ['p', 'g', 'p', 'p', 'g', 'p', 'p'].forEach((k, n) => ball(x + 22 + n * 7, gy - 15 + n * .95, 3, k === 'g' ? '#3fd06a' : '#a04be8')); R(x + 72, gy - 19, 3, 21, c);
      const o = x + 128; R(o - 8, gy - 38, 16, 40, '#e9dcc0'); R(o + 4, gy - 38, 4, 40, '#c7b48e'); tri(o, gy - 37, 16, 8, '#f6edd6'); tag(o - 5, gy - 34, 9); ['#a04be8', '#3fd06a', '#a04be8'].forEach((k, n) => ball(o - 1, gy - 19 + n * 7, 2, k));
      ball(x - 52, gy + 1, 3, '#a04be8'); ball(x - 44, gy + 1, 3, '#3fd06a'); ball(x - 36, gy + 1, 3, '#a04be8');
    }, 130),
    (cam, gy, t) => every(cam, 250, 60, (x, i) => { // submersible, baskets
      const c = i & 1 ? RED : BLUE;
      R(x - 34, gy - 6, 68, 8, '#2a3444'); [-34, 31].forEach(o => R(x + o, gy - 42, 3, 44, '#c8d2de')); R(x - 34, gy - 42, 68, 3, '#e6edf5'); R(x - 34, gy - 26, 68, 2, c); R(x - 34, gy - 14, 68, 2, c);
      [-22, -8, 8, 20].forEach((o, k) => { R(x + o, gy - 24, 4, 9, [c, YEL, c, c][k]); R(x + o + 1, gy - 27, 1, 3, '#fff'); });
      [-26, -14, -3, 9, 21].forEach((o, k) => R(x + o, gy - 9, 8, 4, [YEL, RED, YEL, BLUE, YEL][k]));
      const b = x + 108; R(b, gy - 62, 3, 64, '#c8d2de'); [[-14, -58], [-14, -34]].forEach(([ox, oy], k) => { for (let j = 0; j < 9; j++) R(b + ox + j * .4, gy + oy + j, 16 - j * .8, 1, j % 3 ? 'rgba(240,245,255,.5)' : c); R(b + ox - 1, gy + oy - 1, 18, 2, c); if (!k) R(b - 9, gy + oy - 4, 8, 4, YEL); });
      [-70, -60, -50].forEach(o => R(x + o, gy - 1, 8, 4, YEL));
    }, 130),
    (cam, gy, t) => every(cam, 250, 60, (x, i) => { // backdrop, truss, drone
      const c = i & 1 ? RED : BLUE, cols = ['#fff', '#b07ae8', '#4fcf6a', YEL];
      for (let j = 0; j < 40; j++) R(x - 17 + j * .12, gy - 42 + j, 36, 1, '#20242e'); R(x - 19, gy - 44, 40, 3, c); R(x - 12, gy - 3, 34, 5, '#3a404e');
      for (let r = 0; r < 5; r++) for (let k = 0; k < 5 - (r & 1); k++) if (r < 3 || rnd(i * 9 + r * 5 + k) > .5) { const px = x - 11 + k * 6 + (r & 1) * 3, py = gy - 8 - r * 6; R(px, py, 4, 4, cols[(k * 3 + r * 5 + Math.abs(i)) % 4]); R(px + 1, py + 1, 2, 2, '#20242e'); }
      const s = x + 74; [0, 62].forEach(o => { R(s + o, gy - 46, 7, 48, '#cdd6e0'); for (let y = 2; y < 46; y += 7) L(s + o + 1, gy - y, s + o + 5, gy - y - 6, '#7d8898'); }); R(s, gy - 48, 69, 6, '#cdd6e0'); for (let k = 0; k < 64; k += 7) L(s + k, gy - 43, s + k + 6, gy - 47, '#7d8898'); R(s, gy - 50, 69, 2, c);
      const dx = x + 30 + ((t * 22 + i * 40) % 80), dy = gy - 66 + Math.sin(t * 2) * 4; L(dx, dy, dx + 10, dy + 3, '#fff', 2); L(dx, dy + 6, dx + 10, dy + 3, '#cfd8e6', 1);
    }, 150),
    (cam, gy, t) => every(cam, 200, 30, (x, i) => { // junction poles and cones
      [[0, 48], [44, 34], [88, 22], [130, 5]].forEach(([o, h], k) => { const px = x + o, c = (i + k) & 1 ? RED : BLUE; R(px - 5, gy - 1, 11, 3, '#1d2133'); if (h > 5) { R(px, gy - h, 2, h, YEL); R(px, gy - h, 1, h, '#fff0a8'); R(px - 1, gy - 6, 4, 6, '#3a3f55'); } if (k !== 1) cone(px, gy - (h > 5 ? h - 6 : 1), c); });
      const s = x + 162, c = i & 1 ? RED : BLUE; for (let n = 0; n < 5; n++) cone(s, gy + 1 - n * 3, c);
    }),
    (cam, gy, t) => every(cam, 240, 50, (x, i) => { // hub, carousel, warehouse
      const c = i & 1 ? RED : BLUE;
      R(x - 2, gy - 34, 4, 36, '#cdd6e0'); [[18, 0], [13, 13], [8, 26]].forEach(([w, y]) => { R(x - w, gy - y - 3, w * 2, 3, c); R(x - w, gy - y - 4, w * 2, 1, '#fff'); }); R(x - 10, gy - 9, 5, 5, YEL); ball(x + 7, gy - 7, 2, '#f4f7fb'); R(x + 2, gy - 22, 5, 5, '#e6c64a');
      const k = x + 78; R(k - 2, gy - 14, 4, 16, '#555f70'); R(k - 15, gy - 17, 30, 3, '#e8edf3'); R(k - 15, gy - 14, 30, 1, '#8f9bab'); duck(k + Math.cos(t * 2 + i) * 11, gy - 17);
      R(x + 122, gy - 1, 46, 3, '#9fa8b6'); [[126, 0], [135, 0], [145, 0], [130, 1], [140, 1], [136, 2]].forEach(([o, r], n) => n % 3 === 2 ? ball(x + o + 3, gy - 4 - r * 7, 3, '#f4f7fb') : R(x + o, gy - 8 - r * 7, 7, 7, ['#e8c14a', '#d99a2e'][n % 2])); duck(x - 46, gy + 2);
    }),
    (cam, gy, t) => every(cam, 230, 50, (x, i) => { // tower goal, power shots, rings
      const c = i & 1 ? RED : BLUE;
      R(x - 16, gy - 54, 32, 56, '#1a2338'); poly([[x - 16, gy - 54], [x + 15, gy - 54], [x + 15, gy + 1], [x - 16, gy + 1]], c, 2); [[50, 11], [35, 9], [21, 8]].forEach(([y, h]) => { R(x - 11, gy - y, 23, h, '#070c1a'); R(x - 11, gy - y, 23, 1, '#dfe6ee'); });
      const rx = x - 58 + ((t * 40 + i * 25) % 52); R(rx, gy - 40 - Math.sin((rx - x + 58) / 52 * 3) * 7, 8, 2, '#ff8a2a');
      [28, 38, 48].forEach((o, k) => { const d = Math.sin(t * 1.4 + k + i) > .7 ? 3 : 0; R(x + o + d, gy - 34, 3, 24, k === 1 ? '#dfe6ee' : c); R(x + o - 1, gy - 11, 6, 3, '#555f70'); });
      const w = x + 88; R(w - 6, gy - 2, 13, 4, c); R(w - 4, gy - 4, 9, 2, c); R(w, gy - 26, 2, 24, '#e8edf3'); R(w - 1, gy - 28, 4, 3, c);
      for (let n = 0; n < 4; n++) { R(x + 122, gy - n * 3, 12, 2, '#ff8a2a'); R(x + 124, gy - n * 3, 8, 1, '#ffb066'); }
    }),
    (cam, gy, t) => every(cam, 250, 50, (x, i) => { // skybridge, foundation, stones
      const c = i & 1 ? RED : BLUE;
      [-32, 28].forEach(o => R(x + o, gy - 38, 5, 40, '#cdd6e0')); R(x - 36, gy - 44, 73, 8, c); for (let k = 0; k < 9; k++) R(x - 33 + k * 8, gy - 42, 4, 4, 'rgba(255,255,255,.35)');
      const f = x + 92; R(f - 22, gy - 3, 46, 5, c); const br = (bx, by, k) => { R(bx, by, 13, 6, k ? '#2a2630' : '#f5b921'); R(bx + 2, by - 2, 3, 2, k ? '#2a2630' : '#f5b921'); R(bx + 8, by - 2, 3, 2, k ? '#2a2630' : '#f5b921'); R(bx, by + 5, 13, 1, 'rgba(0,0,0,.25)'); if (k) R(bx + 5, by + 1, 3, 3, '#f5b921'); };
      const n = 3 + Math.abs(i) % 3; for (let r = 0; r < n; r++) { br(f - 14, gy - 9 - r * 8, 0); br(f + 2, gy - 9 - r * 8, r === 1); } R(f - 3, gy - 13 - n * 8, 6, 6, '#6fe07a');
      [148, 162, 176].forEach((o, k) => br(x + o, gy - 4, k === 1));
    }, 140)
  ];

  /* ---- floor, wall ---- */
  function wall(cam, gy) {
    R(0, gy - 17, W, 17, 'rgba(210,235,255,.16)'); R(0, gy - 19, W, 2, '#10151f'); R(0, gy - 1, W, 2, '#10151f');
    every(cam, 48, 0, x => { R(x, gy - 18, 2, 18, '#10151f'); L(x + 10, gy - 4, x + 20, gy - 14, 'rgba(255,255,255,.22)'); });
  }
  function floor(cam, gy, s) {
    const base = SEASONS[s].floor, d = H - gy, vx = W / 2;
    for (let y = 0; y < d; y++) R(0, gy + y, W, 1, mix(base, '#070d1a', Math.min(1, Math.pow(y / Math.max(d, 60), .55) * 1.05)));
    g.fillStyle = 'rgba(0,0,0,.33)';
    [5, 13, 25, 43, 70, 108].forEach(y => { if (y < d) g.fillRect(0, gy + y, W, 1); });
    const tw = 40;
    for (let y = 0; y < d; y++) { const k = 1 + y * .022; for (let i = Math.floor((cam - vx / k) / tw); ; i++) { const x = vx + (i * tw - cam) * k; if (x > W) break; if (x >= 0) g.fillRect(Math.round(x), gy + y, 1, 1); } }
  }

  /* ---- characters ---- */
  function driver(x, gy, t, moving) {
    const s = moving ? Math.floor(t * 9) % 2 : 0, y = gy + 1 - (moving && s ? 1 : 0), skin = '#d99a6c';
    R(x - 4, y - 9, 3, 9 - s * 2, '#1b2740'); R(x + 1, y - 9, 3, 7 + s * 2, '#24345a'); R(x - 5, y - 1 - s * 2, 5, 2, '#fff'); R(x + 1, y - 3 + s * 2, 5, 2, '#fff');
    R(x - 5, y - 22, 10, 13, '#ff7a2a'); R(x - 5, y - 22, 10, 2, '#001a5c'); R(x - 1, y - 18, 4, 4, '#fff'); R(x, y - 16, 2, 2, '#ff7a2a');
    R(x - 4, y - 32, 9, 9, skin); R(x - 5, y - 34, 10, 4, '#3a2218'); R(x - 5, y - 32, 2, 6, '#3a2218'); R(x + 2, y - 29, 1, 2, '#111'); R(x + 5, y - 28, 1, 2, skin); R(x - 3, y - 35, 6, 1, '#3a2218');
    R(x + 1, y - 30, 5, 1, '#c7ecff'); // safety glasses
    R(x + 3, y - 19, 7, 3, '#ff7a2a'); R(x + 8, y - 19, 3, 3, skin); R(x + 8, y - 22, 8, 4, '#1a1d28'); R(x + 9, y - 18, 2, 2, '#1a1d28'); R(x + 14, y - 18, 2, 2, '#1a1d28'); R(x + 10, y - 21, 1, 1, '#4de3ff'); R(x + 13, y - 21, 1, 1, Math.floor(t * 6) % 2 ? RED : YEL);
  }
  // CILLI, the FTCILLION mascot. Moods: idle, meh, smile, happy, cool, star, wow, sad
  const pbox = (x, y, w, h, c, o) => { R(x + 1, y, w - 2, h, o); R(x, y + 1, w, h - 2, o); R(x + 2, y + 1, w - 4, h - 2, c); R(x + 1, y + 2, w - 2, h - 4, c); };
  function face(x, y, t, mood, c) { // x, y is the top left of the 24 x 12 screen
    const e1 = x + 5, e2 = x + 15, m = x + 10, P = (a, b, w, h, k = c) => R(a, b, w, h, k);
    if (mood === 'meh') { [e1, e2].forEach(e => { P(e, y + 4, 4, 1); P(e + 1, y + 5, 2, 1); }); P(m, y + 9, 4, 1); }
    else if (mood === 'happy') { [e1, e2].forEach(e => { P(e, y + 4, 1, 2); P(e + 1, y + 3, 2, 1); P(e + 3, y + 4, 1, 2); }); P(m - 1, y + 7, 6, 1); P(m, y + 8, 4, 2); }
    else if (mood === 'cool') { P(x + 3, y + 3, 18, 1); [e1 - 1, e2 - 1].forEach(e => { P(e, y + 3, 6, 4); R(e + 1, y + 4, 2, 1, '#fff'); }); P(m, y + 9, 4, 1); P(m + 4, y + 8, 1, 1); }
    else if (mood === 'star' || mood === 'wow') { const s = Math.floor(t * 8) % 2; [e1, e2].forEach(e => { P(e + 1, y + 1, 2, 6); P(e - 1, y + 3, 6, 2); if (s) R(e + 1, y + 3, 2, 2, '#fff'); }); mood === 'wow' ? P(m, y + 8, 4, 3) : (P(m - 1, y + 8, 6, 1), P(m, y + 9, 4, 1)); }
    else if (mood === 'sad') { P(e1, y + 5, 3, 1); P(e1 + 2, y + 4, 1, 1); P(e2 + 1, y + 5, 3, 1); P(e2 + 1, y + 4, 1, 1); P(m, y + 8, 4, 1); P(m - 1, y + 9, 1, 1); P(m + 4, y + 9, 1, 1); R(e1 + 1, y + 6 + Math.floor(t * 5) % 4, 1, 2, '#8fd8ff'); }
    else { const b = t % 3.4 < .14; [e1, e2].forEach(e => { P(e, y + (b ? 5 : 2), 3, b ? 1 : 5); if (!b) R(e + 1, y + 3, 1, 1, '#fff'); }); P(m - 1, y + 8, 1, 1); P(m, y + 9, 4, 1); P(m + 4, y + 8, 1, 1); }
  }
  // A small mecanum wheel seen from the side, with slanted rollers
  function mecanum(x, y, r, roll, c = '#c3cddb') {
    const O = '#141a2c'; C(x, y, r, O); C(x, y, r - 1, '#2b3346');
    for (let k = 0; k < 6; k++) { const a = roll + k * Math.PI / 3, px = x + Math.cos(a) * (r - 2), py = y + Math.sin(a) * (r - 2); R(px, py, 2, 1, c); R(px + 1, py - 1, 2, 1, c); }
    C(x, y, Math.max(1, r - 5), '#8b97ab'); R(x, y, 1, 1, O);
  }
  // Perforated aluminum channel, the stuff most FTC robots are made of
  function channel(x, y, w, h, c, step = 5) { R(x - 1, y - 1, w + 2, h + 2, '#141a2c'); R(x, y, w, h, c); R(x, y, w, 1, mix(c, '#ffffff', .55)); R(x, y + h - 1, w, 1, mix(c, '#27304a', .4)); if (w > h) for (let i = 2; i < w - 2; i += step) R(x + i, y + (h >> 1) - 1, 2, 2, '#27304a'); else for (let i = 2; i < h - 2; i += step) R(x + (w >> 1) - 1, y + i, 2, 2, '#27304a'); }
  // CILLI is a made-up FTC robot: channel frame, mecanum wheels, linear slide, claw, intake wheel and a hub with wires
  function robot(x, y, t, roll, body, glow, mood = 'idle') {
    const O = '#141a2c', metal = body || '#d3dbe6', dark = '#2b3346', coral = '#ff6b5e', gold = '#ffcf3f';
    y = Math.round(y); x = Math.round(x); const sad = mood === 'sad', up = /happy|star|wow/.test(mood), bob = sad ? -1 : Math.sin(t * (up ? 14 : 6)) > .3 ? 1 : 0, h = y - bob;
    // linear slide at the back: the inner stage rises when Cilli is happy
    const lift = up ? 7 + Math.round(Math.sin(t * 7) * 2) : sad ? 0 : 2; channel(x - 17, y - 38 - lift, 3, 28, mix(metal, '#6d7a92', .35), 4); R(x - 19, y - 41 - lift, 7, 3, O); R(x - 18, y - 40 - lift, 5, 1, coral); channel(x - 19, y - 32, 6, 20, metal, 4); L(x - 12, y - 38 - lift, x - 12, y - 14, '#ffe9a8');
    // antenna with a hex nut
    const lean = sad ? 4 : Math.round(Math.sin(t * 5) * 1.4), nx = x + 6 + lean, ny = h - (sad ? 40 : 43); L(x + 6, h - 37, nx, ny + 3, O, 2); C(nx, ny, 4, O); C(nx, ny, 3, gold); R(nx - 1, ny - 2, 2, 1, '#fff2b0'); R(nx, ny, 1, 1, O);
    // electronics deck: hub, lights and wires, with standoffs up to the screen
    R(x - 7, y - 21, 2, 8, O); R(x + 17, y - 21, 2, 8, O); R(x - 5, y - 19, 14, 6, O); R(x - 4, y - 18, 12, 4, '#3a4560'); [0, 3, 6].forEach((o, i) => R(x - 3 + o, y - 17, 2, 1, (t * 4 + i | 0) % 3 ? '#58e08a' : '#1f6b45')); R(x + 10, y - 17, 6, 4, dark); R(x + 11, y - 18, 1, 1, '#ff4d4d'); R(x + 14, y - 18, 1, 1, '#fff');
    L(x - 5, y - 16, x - 11, y - 20, '#ff4d4d'); L(x - 5, y - 15, x - 11, y - 17, gold); L(x + 9, y - 15, x + 11, y - 18, '#ff4d4d');
    // the face is a driver screen bolted to a plate
    pbox(x - 10, h - 38, 32, 19, metal, O); R(x - 7, h - 36, 12, 1, '#fff'); [[-8, -36], [19, -36], [-8, -22], [19, -22]].forEach(([a, b]) => R(x + a, h + b, 1, 1, '#4a556e')); pbox(x - 7, h - 36, 26, 15, '#0b1730', O); face(x - 6, h - 35, t, mood, glow || '#4de3ff');
    // frame
    channel(x - 21, y - 13, 42, 6, metal); R(x - 5, y - 12, 7, 4, '#001a5c'); R(x - 3, y - 12, 3, 1, gold); R(x - 2, y - 11, 1, 1, '#fff'); R(x - 3, y - 10, 1, 1, '#fff'); R(x - 1, y - 10, 1, 1, '#fff'); // small Autonomous Angels sticker
    R(x + 4, y - 14, 7, 8, O); R(x + 5, y - 13, 5, 6, coral); R(x + 7, y - 11, 1, 2, '#fff'); // alliance marker
    // intake wheel at the front, held out on a side plate
    R(x + 18, y - 9, 6, 3, O); const ix = x + 23, iy = y - 5; C(ix, iy, 4, O); C(ix, iy, 3, coral); for (let k = 0; k < 3; k++) { const a = roll * 2 + k * 2.09; R(ix + Math.cos(a) * 2, iy + Math.sin(a) * 2, 1, 1, '#ffd3cd'); } R(ix, iy, 1, 1, O);
    // arm and claw
    const ay = up ? y - 25 - Math.round(Math.sin(t * 14) * 2) : sad ? y - 11 : y - 18, open = up && Math.sin(t * 10) > 0 ? 1 : 0; L(x + 16, y - 13, x + 21, ay + 1, O, 4); L(x + 17, y - 12, x + 22, ay + 2, coral, 2); C(x + 17, y - 11, 2, O); R(x + 17, y - 11, 1, 1, gold);
    R(x + 19, ay - 3 - open, 10, 9 + open * 2, O); R(x + 20, ay - 1, 3, 5, coral); [-2 - open, 3 + open].forEach((o, i) => { R(x + 21, ay + o, 7, 2, gold); R(x + 26, ay + o + (i ? -1 : 1), 2, 2, gold); }); R(x + 24, ay, 2, 3, O); R(x + 26, ay + 1, 3, 1, O); R(x + 21, ay + 1, 1, 1, O);
    // drivetrain
    [-14, 11].forEach(o => mecanum(x + o, y - 4, 6, roll));
  }

  // The title: letters cut from red and blue channel, a spinning gear for the O, all riding on a mecanum chassis
  const GLYPH = { F: ['11111', '11111', '11000', '11110', '11110', '11000', '11000'], T: ['11111', '11111', '00100', '00100', '00100', '00100', '00100'], C: ['01111', '11111', '11000', '11000', '11000', '11111', '01111'], I: ['111', '111', '010', '010', '010', '111', '111'], L: ['1100', '1100', '1100', '1100', '1100', '1111', '1111'], N: ['11001', '11101', '11101', '11111', '10111', '10111', '10011'] };
  function logo(canvas, t) {
    const old = [g, W, H]; g = canvas.getContext('2d'); W = canvas.width; H = canvas.height; g.clearRect(0, 0, W, H);
    const O = '#101a33', S = 4, base = 38, word = [...'FTCILLION'], wide = word.reduce((n, c) => n + (c === 'O' ? 7 : GLYPH[c][0].length) * S + 4, -4); let x = Math.round((W - wide) / 2);
    channel(4, base + 2, W - 8, 6, '#cfd8e4', 6); [16, 70, W - 71, W - 17].forEach(o => mecanum(o, base + 10, 7, t * 2.2));
    word.forEach((c, i) => {
      const y = base - 28 - (Math.sin(t * 2 - i * .7) > .8 ? 1 : 0), col = i < 3 ? '#f0385a' : '#2f7dff';
      if (c === 'O') {
        const cx = x + 14, cy = y + 14, a0 = t * .9; for (let k = 0; k < 10; k++) { const a = a0 + k * Math.PI / 5; R(cx + Math.cos(a) * 12 - 3, cy + Math.sin(a) * 12 - 3, 7, 7, O); } C(cx, cy, 13, O);
        for (let k = 0; k < 10; k++) { const a = a0 + k * Math.PI / 5; R(cx + Math.cos(a) * 12 - 2, cy + Math.sin(a) * 12 - 2, 5, 5, '#ffc21f'); } C(cx, cy, 11, '#ffc21f'); C(cx, cy, 9, '#ffd95e');
        for (let k = 0; k < 6; k++) { const a = a0 + k * Math.PI / 3; R(cx + Math.cos(a) * 7.5, cy + Math.sin(a) * 7.5, 2, 2, '#a86a08'); } C(cx, cy, 5, O); g.save(); g.globalCompositeOperation = 'destination-out'; C(cx, cy, 4, '#000'); g.restore(); x += 32; return;
      }
      const m = GLYPH[c], on = (r, k) => m[r]?.[k] === '1', each = f => m.forEach((row, r) => [...row].forEach((v, k) => { if (v === '1') f(x + k * S, y + r * S, r, k); }));
      each((a, b) => R(a - 2, b - 2, S + 4, S + 5, O)); each((a, b) => R(a, b, S, S, col));
      each((a, b, r, k) => { if (!on(r - 1, k)) R(a, b, S, 1, mix(col, '#ffffff', .6)); if (!on(r, k - 1)) R(a, b, 1, S, mix(col, '#ffffff', .3)); if (!on(r + 1, k)) R(a, b + S - 1, S, 1, mix(col, '#0b1730', .4)); if ((r + k) % 2 === 0) R(a + 1, b + 1, 2, 2, mix(col, '#0b1730', .62)); });
      x += m[0].length * S + 4;
    });
    [g, W, H] = old;
  }
  function flames(x, y, t, c, n) { for (let i = 0; i < n; i++) { const l = 8 + ((t * 60 + i * 7) % 12) + n; R(x - 17 - l, y - 12 + i * 2, l, 2, i % 2 ? '#fff3b0' : c); } }
  const MOODS = ['sad', 'meh', 'smile', 'happy', 'cool', 'star', 'wow'];
  // Draws Cilli alone on another canvas, for the answer card and the end screen
  function portrait(canvas, t, tier) {
    const old = [g, W, H]; g = canvas.getContext('2d'); W = canvas.width; H = canvas.height; g.clearRect(0, 0, W, H);
    const c = tier === 6 ? rainbow(t) : tier ? TIERS[tier].color : null; if (tier > 2) for (let i = 0; i < tier * 2; i++) { const a = t * 1.5 + i * Math.PI / tier; R(27 + Math.cos(a) * 24, 27 + Math.sin(a) * 23, 2, 2, i % 2 ? '#fff' : c); }
    robot(25, 53, t, 0, null, c, MOODS[tier] || 'idle'); [g, W, H] = old;
  }
  const rainbow = t => { const f = n => { const k = (n + t * 720 / 30) % 12; return Math.round(255 * (.62 - .38 * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }; return '#' + f(0) + f(8) + f(4); };

  function aura(x, y, t, c, power) {
    for (let r = 4; r > 0; r--) { g.globalAlpha = .1 * power + .03; C(x, y - 21, Math.round(12 + r * (4 + power * 3) + Math.sin(t * 14 + r) * 2), c); } g.globalAlpha = 1;
    for (let i = 0; i < 10 * power; i++) { const a = t * 3 + i * 2.4, d = 24 + ((t * 40 + i * 13) % 20); R(x + Math.cos(a) * d, y - 21 + Math.sin(a) * d * .8, 2, 2, i & 1 ? '#fff' : c); }
  }

  function scene(s, cam, gy, t) { sky(s, gy); FAR[s](cam, gy, t); }
  return {
    size(ctx, w, h) { g = ctx; W = w; H = h; }, portrait, logo, MOODS, mix, rainbow, R, C, L,
    // v: {season, next, wipe, cam, gy, t, roll, rx, dx, speed, tier, power, moving, dust[]}
    draw(v) {
      const half = (s, x0, x1) => {
        if (x1 <= x0) return; g.save(); g.beginPath(); g.rect(x0, 0, x1 - x0, H); g.clip();
        scene(s, v.cam, v.gy, v.t); wall(v.cam, v.gy); floor(v.cam, v.gy + 1, s); PROPS[s](v.cam, v.gy, v.t);
        // the driver walks behind the wall, so redraw just the rails over them
        const dx = Math.round(v.dx); driver(dx, v.gy, v.t, v.moving); R(dx - 7, v.gy - 19, 24, 2, '#10151f'); R(dx - 7, v.gy - 1, 24, 2, '#10151f'); g.restore();
      };
      const wx = Math.round(W * (1 - v.wipe));
      if (v.next != null) { half(v.season, 0, wx); half(v.next, wx, W); R(wx - 1, 0, 3, H, '#fff'); R(wx + 3, 0, 2, H, '#4de3ff'); R(wx - 4, 0, 2, H, '#ff5c8a'); }
      else half(v.season, 0, W);
      const ry = v.gy + 15, T = v.tier ? TIERS[v.tier] : null, c = T ? (v.tier === 6 ? rainbow(v.t) : T.color) : null;
      if (T && v.power > .02) {
        for (let i = 0; i < v.tier * 5; i++) { const y = v.gy - 50 + rnd(i) * 78, sp = v.speed * (1 + rnd(i + 7)), x = W - ((v.t * sp + rnd(i + 3) * W * 2) % (W * 1.4)); R(x, y, 8 + v.speed * .1, 1, i % 3 ? 'rgba(255,255,255,.5)' : c); }
        for (let k = Math.min(5, v.tier); k > 0; k--) { g.globalAlpha = .11 * v.power; const ox = v.rx - k * (4 + v.speed * .028); R(ox - 16, ry - 37, 33, 32, c); } g.globalAlpha = 1;
        aura(v.rx, ry, v.t, c, v.power * (.45 + v.tier * .16)); if (v.tier > 3 && v.power > .3) flames(v.rx, ry - v.hop, v.t, c, v.tier);
      }
      v.dust.forEach(p => R(p.x, p.y, p.s, p.s, p.c));
      R(v.rx - 17, ry + 1, 36, 2, 'rgba(0,0,0,.4)');
      robot(v.rx, ry - v.hop, v.t, v.roll, T ? mix('#d3dbe6', c, .7 * v.power) : null, T && v.power > .3 ? c : null, v.mood);
    }
  };
})();
