// More FTCILLION prompts. Same one-line format as questions.js.
// ADD(id, lines) puts extra answers onto a prompt that already exists.
function ADD(id, lines) { const p = PROMPTS.find(p => p.id === id); P(id, '', '', lines); p.answers.push(...PROMPTS.pop().answers); }

/* ---------- EXTRA ANSWERS FOR THE BROAD PROMPTS ---------- */

ADD('vendors', `
3|Home Depot|lowes,hardware store,ace hardware,harbor freight|The nearest hardware store saves many teams the night before an event.
4|Bambu Lab|bambu|Makes fast 3D printers that many teams use for parts.
5|Hitec||A long-running maker of servos.
5|igus||Makes plastic bearings and cable chain.
5|VEX Robotics|vex|Some VEX parts, such as wheels and gears, turn up on FTC robots.
5|CTR Electronics|ctre|An FRC electronics company that some FTC teams know well.
5|ThriftyBot|the thrifty bot,thrifty bot|A lower-cost supplier started by FRC people.
6|Melonbotics|melon botics|A small robotics parts shop known in FTC.
6|Loctite||Makes the threadlocker that stops screws shaking loose.
6|DeWalt|milwaukee,ryobi,makita,bosch|Its drills live in plenty of FTC pits.`);

ADD('pit', `
2|Drill|power drill,impact driver|A cordless drill saves a lot of time.
2|Wrench|spanner,nut driver|Holds nuts while you tighten bolts.
2|Pliers|needle nose pliers|Good for gripping and bending small parts.
2|Screws|bolts,nuts,nuts and bolts,hardware|Sort them by length so you can find one fast.
3|Scissors|knife,box cutter,flush cutters,snips|For tape, tubing and zip tie ends.
3|Gamepad|controller,controllers|Bring a spare, because sticks wear out.
3|Driver Hub|driver station,phone|Charge it between matches.
3|Table|chair,chairs,tables|Most events give each team one table.
3|Wires|cables,cable,spare wires,wire|A spare encoder cable can save your day.
4|String|rope,spare string|Slides lose their string at the worst times.
4|First Aid Kit|bandages,band aids|A smart thing for every team to pack.
4|Hot Glue|glue,super glue,hot glue gun|A quick fix for light parts.
4|Tent|canopy,pop up tent|Some teams build a whole themed pit frame.
4|Flyers|business cards,handouts,brochures|Handouts help judges and other teams remember you.
5|Calipers|caliper,ruler,tape measure|Measure twice before you cut.
5|Practice Game Pieces|game pieces,game elements|Handy for testing an intake in the pit.
5|Trash Can|trash bag,garbage bag,broom,vacuum|A tidy pit is a safer pit.
6|Sizing Box|size box,sizing cube|Test the 18 inch limit before inspection does.`);

ADD('outreach', `
2|Tabling|booth,table at event,info booth,stand|A table, a robot and a friendly face go a long way.
3|After School Club|after school program,robotics club,stem club|Regular sessions build real skills.
3|Teach 3D Printing|3d printing,3d printing class,teach cad|Kids love taking home something they designed.
3|Host a Qualifier|host a tournament,host a competition,hosting an event|Running an event helps your whole region.
4|Science Museum|museum,childrens museum,museum event|Museums often welcome robot demonstrations.
4|Donate Parts|donate robot parts,donate kits,donating kits,equipment donation|Used parts can start a new team.
4|Business Presentation|sponsor presentation,present to sponsors,rotary club,chamber of commerce|Local groups like to hear from student engineers.
4|Girls in STEM Event|girls in stem,women in stem|Helps more students see themselves in engineering.
4|Scout Troop|girl scouts,boy scouts,cub scouts,scouts,merit badge|Scouts can earn robotics badges.
5|Library Kits|stem kits,make stem kits|Take-home kits reach people who miss your events.
5|Translate Resources|translation,translate|Helps students who speak other languages join in.
5|Sports Game Halftime|halftime show,half time show,football game,pep rally|A robot at halftime reaches a whole stadium.
5|TV Interview|news,newspaper,local news,radio,tv|Local news loves a student robot story.
6|International Outreach|help team in another country,mentor international team,global outreach|FIRST teams work in more than 100 countries.
6|Beach Cleanup|cleanup,park cleanup,trash pickup,recycling drive|Service shows your values beyond robots.`);

ADD('resources', `
2|goBILDA Website|gobilda,gobilda.com|Free CAD files and build guides sit beside the parts.
2|REV DUO Docs|rev docs,rev robotics docs,rev robotics,docs.revrobotics.com|Explains the Control Hub and other REV electronics.
3|Pedro Pathing Docs|pedro pathing,pedro docs|A guide to setting up the Pedro path follower.
3|Road Runner Docs|road runner,roadrunner,learnroadrunner|Explains tuning step by step.
3|Google|google search,chatgpt,claude,ai|A fine start, but check answers against the official docs.
3|Onshape|onshape learning center|Free for students, with lots of lessons.
4|TikTok|tik tok|Short clips of builds and matches.
4|Stack Overflow||Where programmers ask and answer Java questions.
4|FTC Blog|first blog,community blog,first tech challenge blog|Official news during the season.
5|FTC Stats|ftcstats|A site that ranks teams using match results.
5|FTC Sim|ftcsim,virtual robot,vrs|Lets you try code without a real robot.
5|GrabCAD|thingiverse,printables|Sites where people share 3D models.
6|Build Thread|build threads,build blog|Posts that show a robot taking shape week by week.`);

ADD('programs', `
2|MakeX||A robotics contest run by Makeblock.
3|Robofest||A contest for autonomous robots, started in Michigan.
3|Science Fair|isef,regeneron isef|Students present their own research.
4|DARPA Robotics Challenge|darpa grand challenge,darpa|US contests that pushed robots and self-driving cars forward.
4|RoboMaster|robo master|University teams battle with robots that fire small pellets.
4|Robot Wars||A British robot fighting show.
4|TSA|technology student association|Student contests in technology and engineering.
5|SkillsUSA|skills usa|Career skills contests, including robotics.
5|University Rover Challenge|urc,rover challenge|College teams test Mars-style rovers in Utah.
5|Marine Advanced Technology|rov competition,underwater robotics|Student teams build robots that work underwater.
5|ABU Robocon|robocon|A big contest for universities in Asia and the Pacific.
5|NASA Lunabotics|lunabotics|College robots dig in simulated Moon soil.
5|CyberPatriot|cyber patriot|A cyber defense contest for students.
6|Eurobot||A European contest with a new theme each year.
6|FIRA|fira robotics|Another robot soccer contest, begun in South Korea.
6|Solar Car Challenge|solar car|High school teams design and race solar cars.`);

ADD('roles', `
2|Drive Team|drive team member|The people who play the match together.
2|Mechanical Lead|mechanical engineer,engineer,hardware lead|Leads the building side.
3|Fundraising Lead|sponsorship lead,sponsorship|Finds the money that keeps a team running.
3|Marketing|marketing lead,public relations,pr|Shares the team's name and story.
4|Project Manager|manager,scheduler,organizer|Keeps the plan on track.
4|Secretary|note taker,vice president,vp,co captain|Keeps notes and helps the captain.
4|Graphic Designer|artist,logo designer|Designs the logo, shirts and banner.
4|3D Printing Lead|3d printing,machinist,manufacturing,fabrication|Turns models into real parts.
5|Presenter|speaker,spokesperson,judging lead|Leads the talk in the judging room.
5|Inventory Manager|parts manager,inventory|Knows where every screw is.
5|Test Lead|tester,quality control|Finds the problems before a match does.
5|Rules Expert|rule expert,game manual expert,rules lead|Knows the manual inside out.`);

ADD('matchday', `
2|Match|matches,qualification match,qualification matches,quals|A match is 30 seconds of auto and two minutes of driving.
2|Playoffs|elims,eliminations,elimination,playoff|The top alliances play on after alliance selection.
2|Finals|final|The last matches of the day.
2|Red Alliance|blue alliance,red,blue|Every match is red against blue.
3|Win|loss,winning,record,win loss|Wins earn ranking points.
3|High Score|score,points,total score|Teams chase both wins and records.
3|Parking|park,parked|An easy way to add points at the end.
3|Double Elimination|bracket,double elim|Lose once and you still have a chance.
4|Timeout|time out|Extra time a playoff alliance can ask for.
4|Rematch|replay,match replay|Played again only when something goes wrong with the field.
4|Disconnect|dc,disconnected|When the robot loses contact with the Driver Hub.
4|Driver Practice|practice,practice match|The cheapest way to score more.
4|Consistency|reliability,consistent|A steady robot beats one that only sometimes works.
5|Yellow Card|red card,card|A formal warning from the head referee.
5|Backup Robot|backup,third robot,back up|A spare partner for a playoff alliance.
5|Seeding|seed,ranking,rank,rankings|Your place in the standings after qualification matches.
6|NP OPR|npopr,no penalty opr|OPR worked out with penalty points removed.`);

ADD('materials', `
4|HDF|particle board,osb|Dense board that is cheap for test parts.
4|Resin|sla resin|Used by printers that cure liquid with light.
4|Foam|eva foam,pool noodle|Protects game pieces and adds squish.
4|Carbon Fiber Nylon|cf nylon,nylon cf,pa cf,petg cf,pla cf|A stiff filament for parts under load.
5|Brass|copper,bronze|Used for spacers, bushings and threaded inserts.
5|Vinyl|stickers,decal,decals|For sponsor logos and team numbers.
5|Leather|fabric,cloth|An unusual choice, but it can grip and flex.
6|Dyneema|spectra,uhmwpe,kevlar|Very strong string for linear slides.`);

ADD('mechanisms', `
3|Elbow|shoulder,joint|A powered joint in the middle of an arm.
4|Pusher|plow,pusher plate|A simple plate that shoves game pieces.
4|Kicker|flicker,feeder,feed wheel|Pushes a game piece into the shooter.
4|Telescoping Arm|telescope,telescoping|Reaches further by sliding out of itself.
4|Suction Cup|vacuum,suction|Picks up smooth, flat things with air pressure.
4|Funnel|guide,guides,hopper|Leads game pieces to the right place.
5|Hook|hooks|Often used for hanging at the end of a match.
5|Gate|stopper,blocker|Holds pieces back until you want them.
5|Rack and Pinion|rack|Turns a spinning gear into a straight push.
6|Cascade Lift|cascading lift,continuous lift,cascade slides|A way to string slides so every stage moves together.`);

ADD('software', `
2|VS Code|visual studio code,visual studio|A light code editor used in many languages.
3|Python||Used to write vision code for Limelight cameras.
3|IntelliJ|intellij idea|The editor that Android Studio is built on.
4|REV Hardware Client|rev hardware client,hardware client|Updates hubs and tests motors and servos.
4|Pedro Visualizer|pedro pathing visualizer,path visualizer|Draws Pedro paths on a picture of the field.
4|Claude|chatgpt,ai,copilot,github copilot,gemini|AI helpers can explain code, but make sure you understand it.
5|AdvantageScope|advantage scope|Replays robot logs in 2D and 3D.
5|Sloth|sloth load|A tool for loading changed code in a flash.
6|Dairy|mercurial|A set of community libraries for FTC.`);

ADD('portfolio', `
2|Team Number|team name,logo|Your team number must be on the cover.
3|Mentors|mentor,coaches|Show who helped you and what you learned.
3|Drivetrain|intake,mechanisms,subsystems,mechanism|Explain each part of the robot and why it is there.
3|Core Values|gracious professionalism|Show how you live them, not just that you know them.
4|Mission Statement|mission,vision|One sentence on why your team exists.
4|Sketches|drawings,sketch,diagrams,diagram|Early sketches prove where an idea began.
4|Impact Numbers|statistics,people reached,hours|Clear numbers make outreach easy to understand.
5|Control Diagram|flowchart,flow chart,state diagram|Shows judges how your code thinks.
5|Future Plans|future goals,next steps|Shows that your team is thinking past this season.`);

ADD('inspection', `
2|Weight|robot weight|Current rules set a limit, so weigh your robot early.
3|Control Hub|expansion hub,hubs,hub|It must be mounted safely where an inspector can see it.
3|Safety|safe,hazards,hazard|The first goal of inspection is keeping people safe.
4|Driver Hub|driver station,gamepad,gamepads,controllers|Inspectors check the driver station as well as the robot.
4|Launcher Speed|shooter,launcher,launch speed|Launchers must be safe to stand near.
5|Bill of Materials|bom,parts list|A list of what the robot is made from.
5|Pneumatics|hydraulics,compressed air|Closed gas springs aside, air power is not allowed in FTC.`);

ADD('concepts', `
2|Telemetry||Text sent to the Driver Hub so you can see what the code sees.
2|Autonomous Routine|autonomous,auto,auto routine|A plan the robot follows with no driver.
3|Loop|while loop,loops,loop time|Robot code repeats many times each second.
4|Color Blob Detection|color blob,blob detection,hsv,color threshold|Finds a game piece by its color.
4|Slew Rate Limiting|slew rate,acceleration limiting|Stops power changing too fast.
5|Low Pass Filter|filter,filtering,moving average|Smooths out noisy sensor readings.
5|Interpolation|lookup table,interpolated lookup table,linear interpolation,lerp|Estimates values between ones you have tested.
5|Shoot on the Move|shooting on the move,sotm|Aims ahead to allow for the robot's own movement.
5|Vector|vectors,vector math|Combines forward, sideways and turning motion.
6|Sensor Fusion|pose fusion|Joins several sensors into one answer.`);

/* ---------- GAMES AND SEASONS ---------- */

P('rover', 'Games & seasons', 'Name something from ROVER RUCKUS (2018-19).', `
1|Mineral|minerals|Robots gathered gold cubes and silver balls.
1|Lander|the lander,moon lander|The tall center structure where robots began the match.
2|Gold Mineral|gold,gold cube,cube,cubes|Finding the gold one in autonomous earned points.
2|Silver Mineral|silver,silver ball,ball,balls|White balls that stood in for silver.
2|Crater|craters|A raised rim in the corners, full of minerals.
3|Depot|depots|The corner square for team markers.
3|Team Marker|marker|A team-made object dropped in the depot.
3|Latching|latch,hanging,hang,hook|Robots ended the match hanging on the lander.
3|Landing|land,drop down,descend|Lowering to the floor in autonomous scored points.
4|Sampling|sample,sampling field|Picking the gold mineral from a group of three.
4|Cargo Hold|cargo holds,gold cargo hold,silver cargo hold|The boxes on the lander for sorted minerals.
4|Parking|park,crater parking|Robots parked in the crater at the end.
5|Claiming|claim,claim depot|Placing the team marker in the depot.
6|Rover|mars rover|The season was all about exploring space.`);

P('classic', 'Games & seasons', 'Name something used in an FTC game before 2018 (RELIC RECOVERY or older).', `
2|Glyph|glyphs|Foam blocks stacked in RELIC RECOVERY.
2|Cryptobox|crypto box,cryptoboxes|The rack that held RELIC RECOVERY glyphs.
2|Relic|relics|A small figure placed outside the field in RELIC RECOVERY.
2|Beacon|beacons|Robots pressed buttons to change its color in VELOCITY VORTEX.
3|Jewel|jewels|Robots knocked off the other alliance's ball in RELIC RECOVERY.
3|Balancing Stone|balance stone,balancing board|Robots started on it and balanced on it to finish.
3|Particle|particles|Small balls launched in VELOCITY VORTEX.
3|Cap Ball|cap balls,yoga ball,exercise ball|A giant ball to lift in VELOCITY VORTEX.
3|Center Vortex|vortex,corner vortex,corner ramp|The spinning goal in the middle of VELOCITY VORTEX.
3|Mountain|mountains,ramp|RES-Q robots climbed it.
4|VuMark|vumarks,pictograph,pictographs,vuforia|A picture code robots read in RELIC RECOVERY.
4|Climber|climbers|Small figures rescued in RES-Q.
4|Debris||Cubes and balls collected in RES-Q.
4|Zip Line|zipline|RES-Q robots sent climbers sliding down it.
4|Bowling Ball|bowling balls|Yes, a real one, in BOWLED OVER!
4|Ring|rings|Hung on pegs in RING IT UP!
5|Cipher|ciphers|A secret pattern of two glyph colors in RELIC RECOVERY.
5|Rolling Goal|rolling goals|Tall tubes robots filled and moved in CASCADE EFFECT.
5|Center Goal|center structure|The tallest target in CASCADE EFFECT.
5|Kickstand|kick stand|Knocking it out released balls in CASCADE EFFECT.
5|Pull-Up Bar|pullup bar,pull up bar|The bar at the top of the RES-Q mountain.
5|Shelter||Where RES-Q climbers were delivered.
5|Pendulum|teeter totter|A tipping frame for blocks in BLOCK PARTY!
5|Flag|flags|Robots cranked one up a pole in BLOCK PARTY!
5|Block|blocks|Plastic cubes were the pieces of BLOCK PARTY!
6|Churro|churros|Bars across the RES-Q mountain, named after their shape.
6|Crate|crates|Held racquetballs and could be stacked in BOWLED OVER!
6|Racquetball|racquetballs|Filled the crates of BOWLED OVER!
6|Baton|batons|The scoring piece of GET OVER IT!
6|Bridge|bridges,cliff,mountain bridge|Robots crossed obstacles in GET OVER IT!
6|Wiffle Ball|wiffle balls,whiffle ball|The balls of HOT SHOT!`);

P('endgame', 'Games & seasons', 'Name something robots have done at the end of an FTC match for points.', `
1|Park|parking,parked|The simplest way to finish.
1|Hang|hanging,climb,climbing,ascend,ascent|Used in several games, including INTO THE DEEP.
2|Launch a Drone|drone,drone launch,paper airplane,launch drone|The CENTERSTAGE finish.
2|Return to Base|base,base zone|How DECODE matches ended.
3|Spin the Carousel|ducks,duck,deliver ducks,carousel|FREIGHT FRENZY ducks came late in the match.
3|Power Shots|power shot,knock down power shots|ULTIMATE GOAL targets that counted at the end.
3|Cap a Tower|cap,capping,capstone|Placing a team-made piece on top.
4|Move the Foundation|foundation|SKYSTONE robots pulled it out of the building site.
4|Balance|balancing,balancing stone|RELIC RECOVERY robots balanced on a tilting platform.
4|Lift the Cap Ball|cap ball,lift a ball|The big finish of VELOCITY VORTEX.
4|Latch onto the Lander|latch,lander,latching|The ROVER RUCKUS ending.
4|Complete a Circuit|circuit,beacon,beacons|Extra points in POWERPLAY.
5|Move the Wobble Goal|wobble goal,wobble goals|Worth points when dropped over the wall in ULTIMATE GOAL.
5|Place the Relic|relic,relic recovery|Reaching far outside the field in RELIC RECOVERY.
5|Tip the Hub|shared hub,shipping hub,tip shared hub|Balancing and tipping hubs mattered in FREIGHT FRENZY.
6|Raise a Flag|flag|The BLOCK PARTY! ending.
6|All Clear Signal|all clear|Triggered by a robot at the top of the RES-Q mountain.`);

P('frcgames', 'Games & seasons', 'Name a FIRST Robotics Competition (FRC) game, any year.', `
1|REBUILT|re built|The 2026 game.
1|REEFSCAPE|reef scape|The 2025 ocean game, with coral and algae.
2|CRESCENDO||The 2024 music game. Robots launched foam notes.
2|CHARGED UP||The 2023 game of cones, cubes and a charge station.
2|BIOCORE|bio core|The 2027 game, part of FIRST CANOPY.
3|RAPID REACT||The 2022 game, with climbing across high rungs.
3|INFINITE RECHARGE|infinite recharge at home|The 2020 game, themed with Star Wars.
3|DESTINATION: DEEP SPACE|deep space,destination deep space|The 2019 game of hatch panels and cargo.
3|POWER UP|first power up|The 2018 arcade game with power cubes.
3|STEAMWORKS|first steamworks|The 2017 game of gears, fuel and airships.
3|STRONGHOLD|first stronghold|The 2016 castle game with defenses to cross.
4|RECYCLE RUSH||The 2015 game of stacking totes and bins.
4|AERIAL ASSIST||The 2014 game of passing a big ball.
4|ULTIMATE ASCENT||The 2013 game of flying discs and a pyramid.
4|REBOUND RUMBLE||The 2012 basketball game.
5|LOGO MOTION||The 2011 game. Robots hung tubes shaped like the FIRST logo.
5|BREAKAWAY||The 2010 soccer game.
5|LUNACY||The 2009 game, played on a slippery floor.
5|OVERDRIVE||The 2008 racing game with giant balls.
6|RACK 'N' ROLL|rack n roll,rack and roll|The 2007 game.
6|AIM HIGH||The 2006 ball-shooting game.
6|TRIPLE PLAY||The 2005 game, the first with three-team alliances.
6|STACK ATTACK||The 2003 game of plastic bins.
6|ZONE ZEAL||The 2002 game.
6|MAIZE CRAZE||The very first FRC game, in 1992.`);

P('fllgames', 'Games & seasons', 'Name a FIRST LEGO League Challenge season, any year.', `
1|SUBMERGED|submerge|The 2024-25 ocean season.
1|UNEARTHED|unearth|The 2025-26 archaeology season.
1|BIOGLOW|bio glow|The 2026-27 season.
2|MASTERPIECE|master piece|The 2023-24 arts season.
2|SUPERPOWERED|super powered|The 2022-23 energy season.
2|CARGO CONNECT||The 2021-22 transport season.
3|RePLAY|replay|The 2020-21 season about sport and exercise.
3|CITY SHAPER||The 2019-20 season about buildings and cities.
3|INTO ORBIT||The 2018-19 space season.
4|HYDRO DYNAMICS||The 2017-18 water season.
4|ANIMAL ALLIES||The 2016-17 season about people and animals.
4|TRASH TREK||The 2015-16 recycling season.
5|WORLD CLASS|fll world class|The 2014-15 season about learning.
5|NATURE'S FURY|natures fury|The 2013-14 natural disaster season.
5|SENIOR SOLUTIONS||The 2012-13 season about helping older people.
5|FOOD FACTOR||The 2011-12 food safety season.
5|BODY FORWARD||The 2010-11 medical season.
6|SMART MOVE||The 2009-10 transport season.
6|CLIMATE CONNECTIONS||The 2008-09 climate season.
6|POWER PUZZLE||The 2007-08 energy season.
6|NANO QUEST||The 2006-07 nanotechnology season.
6|OCEAN ODYSSEY||The 2005-06 ocean season.
6|MISSION MARS||The 2003-04 Mars season.
6|VOLCANIC PANIC||The 2000-01 volcano season.`);

/* ---------- ROBOT BUILDING AND CODE ---------- */

P('tools', 'Robots & code', 'Name a tool or machine used to make robot parts.', `
1|Drill|power drill,cordless drill|For making holes and driving screws.
1|Screwdriver|screw driver|Pick the right size so you do not strip the screw.
1|3D Printer|3d printers,printer|Turns CAD models into plastic parts.
1|Saw|hacksaw,hand saw,handsaw|Cuts channel and tubing to length.
2|Hex Key|allen key,allen wrench,hex driver|FTC kits are full of hex screws.
2|Wrench|spanner,socket wrench,ratchet|Tightens nuts and bolts.
2|Pliers|needle nose pliers|Grips small parts.
2|Hammer|mallet|Rarely the right answer, but often tried.
2|Laser Cutter|laser|Cuts wood and acrylic quickly from a drawing.
3|Dremel|rotary tool|Trims and grinds small areas.
3|CNC Router|cnc,cnc mill,cnc machine|Cuts metal and plastic plates by computer.
3|Bandsaw|band saw|A loop-shaped blade for curved cuts.
3|Drill Press||Makes straight, accurate holes.
3|File|metal file,sandpaper,sander|Smooths sharp edges before inspection.
3|Soldering Iron|solder,soldering|Joins wires and melts in threaded inserts.
3|Wire Strippers|wire stripper|Takes insulation off a wire cleanly.
4|Calipers|caliper,digital calipers|Measures parts to a fraction of a millimeter.
4|Crimper|crimpers,crimping tool|Presses metal contacts onto wires.
4|Lathe||Spins the part while a cutter shapes it.
4|Mill|milling machine|Cuts metal with a spinning tool.
4|Tape Measure|ruler|Measure twice, cut once.
4|Clamp|clamps,vise,vice|Holds work still, which keeps fingers safe.
5|Heat Gun|heatgun|Shrinks tubing and softens plastic.
5|Nut Driver||A screwdriver made for nuts.
5|Tap|tap and die,taps|Cuts threads inside a hole.
5|Deburring Tool|deburrer|Removes sharp burrs from a cut edge.
5|Chain Breaker|chain tool|Pushes a pin out to resize chain.
6|Rivet Gun|riveter,pop riveter|Sets rivets to join plates.
6|Waterjet|water jet,water jet cutter|Cuts metal with very high pressure water.
6|Step Drill Bit|step bit,unibit|Makes clean large holes in thin sheet.`);

P('fasteners', 'Robots & code', 'Name something that holds two robot parts together.', `
1|Screw|screws,bolt,bolts|Most FTC kits use M4 screws.
1|Nut|nuts,hex nut|Goes on the other end of a bolt.
1|Zip Tie|zip ties,cable tie|The fastest repair in robotics.
1|Tape|duct tape,electrical tape,gaffer tape|Good for a match or two.
1|Glue|super glue,hot glue,adhesive|Quick, but hard to undo.
2|Lock Nut|locknut,nyloc nut,nylock nut,nyloc|A nylon ring stops it shaking loose.
3|Velcro|hook and loop,dual lock|Popular for batteries that come out often.
3|Rivet|rivets,pop rivet|Light and strong, but permanent.
3|Standoff|standoffs,spacer|Holds two plates a set distance apart.
3|Bracket|brackets,gusset,l bracket|Joins channel at an angle.
3|Magnet|magnets|Handy for covers and limit switches.
4|Set Screw|setscrew,grub screw|A headless screw that grips a shaft.
4|Threaded Insert|heat set insert,threaded inserts,heat set inserts|Melted into 3D prints to give metal threads.
4|Shaft Collar|collar,clamping collar|Stops things sliding along a shaft.
4|Clamping Hub|hub,sonic hub,hyper hub|Fixes a wheel or gear to a shaft.
4|Weld|welding|Melts metal parts into one.
4|Clip|clips,snap fit|Printed snaps can replace screws.
5|T-Nut|t nut,t slot nut|Slides into extrusion to hold a screw.
5|Epoxy||A two-part glue that sets very hard.
5|Wing Nut|thumb screw,wingnut,thumbscrew|Tighten it by hand with no tools.
5|Shoulder Screw|shoulder bolt|A smooth section lets a part spin on it.
6|E-Clip|e clip,retaining ring,snap ring,c clip|Snaps into a groove to hold a shaft in place.
6|Cotter Pin|hitch pin,dowel pin,roll pin|A pin that locks a part in position.`);

P('actuators', 'Robots & code', 'Name a motor or servo that FTC teams use.', `
1|goBILDA Yellow Jacket|yellow jacket,gobilda motor,gobilda 5203,5203|The goBILDA motor found on many robots.
2|REV HD Hex Motor|hd hex,hd hex motor,rev hd hex,ultraplanetary|Often used with the UltraPlanetary gearbox.
2|REV Core Hex Motor|core hex,core hex motor,rev core hex|A compact motor with the shaft at the side.
2|Axon Mini|mini|A small programmable servo with position feedback.
3|Axon Max|max|A stronger Axon servo for arms and wrists.
2|goBILDA Servo|gobilda dual mode servo,dual mode servo,speed servo,torque servo,super speed servo|Comes in torque, speed and super speed versions.
2|REV Smart Robot Servo|smart robot servo,rev servo,srs|Can be set to fixed-angle or continuous mode.
3|Continuous Rotation Servo|cr servo,crservo,continuous servo|Spins all the way round, like a small motor.
4|NeveRest|andymark neverest,never rest|AndyMark's motor, common in earlier seasons.
4|Axon Micro|micro|The smallest Axon servo.
5|TorqueNADO|torquenado,tetrix motor,torque nado|The TETRIX motor from Pitsco.
5|Hitec Servo|hitec|A classic brand from hobby planes and cars.
5|Swyft Motor|swyft|A motor from Swyft Robotics.
6|Matrix Motor|matrix 12v motor,matrix|From the Matrix building system of early FTC.`);

P('connectors', 'Robots & code', 'Name a type of connector, plug or cable used on robots.', `
1|USB|usb cable,usb a|Connects cameras to the Control Hub.
1|USB-C|usb c,type c|Used to connect a laptop to a Control Hub.
2|XT30|xt30 cable,xt 30|The yellow battery plug on REV hubs.
2|Servo Cable|servo connector,servo wire,pwm cable,pwm,dupont|A three-pin lead for power, ground and signal.
2|Encoder Cable|encoder wire|Four small wires that report rotation.
2|HDMI|hdmi cable|The port on a Control Hub that sends video to a screen.
3|JST|jst connector|A family of small white plugs.
3|JST-VH|jst vh,motor cable,motor connector|The motor plug on a REV hub.
3|JST-PH|jst ph,sensor cable,sensor connector|The small sensor plug on a REV hub.
3|Micro USB|micro usb cable,mini usb|Seen on older phones and hubs.
3|Anderson Powerpole|anderson,powerpole,anderson connector|Snap-together power plugs, common in FIRST.
3|Ethernet|ethernet cable,rj45|Used by some smart cameras and in FRC.
4|RS485|rs 485,rs485 cable|Links a Control Hub to an Expansion Hub.
4|Tamiya|tamiya connector|A white plug found on many NiMH packs.
4|Bullet Connector|bullet,bullet connectors|A round push-together plug on many motors.
4|XT60|xt 60|The bigger relative of the XT30.
5|Extension Cable|extension cord,servo extension|Makes a short servo lead reach.
5|Heat Shrink|heat shrink tubing|Covers a joint so it cannot short out.
5|Ferrule|ferrules|A metal sleeve that tidies the end of a stranded wire.
5|Lever Nut|wago,lever nuts,wire nut|Joins wires with a small lever.
6|Barrel Jack|barrel connector,dc jack|A round power plug seen on chargers and small boards.`);

P('ports', 'Robots & code', 'Name a kind of port on a Control Hub or Expansion Hub.', `
1|Motor|motor port,motors|Each hub has four.
1|Servo|servo port,servos|Each hub has six.
1|USB|usb port,usb 2,usb 3,usb a|The Control Hub has USB ports for cameras.
2|I2C|i2c port,i squared c|For sensors that send data, such as color sensors.
2|Encoder|encoder port,motor encoder|Sits beside each motor port.
2|Digital|digital port,digital io,dio|Reads simple on or off sensors.
2|Analog|analogue,analog port|Reads a changing voltage.
3|Power|battery,xt30,battery port|XT30 plugs bring in the 12 volts.
3|HDMI|hdmi port|On the Control Hub only.
3|RS485|rs 485,rs485 port|Joins two hubs.
3|USB-C|usb c|Connects to a computer.
4|5V Power|5v,5 volt,5v aux|Gives extra 5 volt power to accessories.
5|UART|uart port,serial|A debug port that most teams never touch.`);

P('sdk', 'Robots & code', 'Name a class, method or annotation from the FTC SDK.', `
1|DcMotor|dc motor,motor|Represents a motor in your code.
1|Servo||Represents a servo in your code.
1|telemetry|telemetry.addData,adddata,telemetry add data,telemetry.update|Prints to the Driver Hub.
1|LinearOpMode|linear op mode|Runs your code from top to bottom.
1|OpMode|op mode|The loop-based style of program.
1|setPower|set power|Sets a motor from -1 to 1.
1|setPosition|set position|Moves a servo between 0 and 1.
1|hardwareMap|hardware map,hardwaremap.get|Finds devices by the names in your configuration.
1|gamepad1|gamepad,gamepad2,gamepad 1,gamepad 2|Reads the driver's buttons and sticks.
2|waitForStart|wait for start|Pauses until you press play.
2|opModeIsActive|op mode is active|True until the match stops.
2|@TeleOp|teleop,tele op|Marks a program as driver controlled.
2|@Autonomous|autonomous|Marks a program as autonomous.
2|runOpMode|run op mode|The method you write in a LinearOpMode.
3|DcMotorEx|dc motor ex|Adds velocity control and current readings.
3|CRServo|cr servo|Controls a continuous rotation servo.
3|ElapsedTime|elapsed time,timer|A simple stopwatch.
3|sleep||Waits for some milliseconds.
3|IMU||Reads the robot's heading.
3|ColorSensor|color sensor,normalizedcolorsensor|Reads red, green and blue.
3|DistanceSensor|distance sensor|Reports how far away something is.
3|TouchSensor|touch sensor|Tells you when it is pressed.
3|setDirection|set direction,reverse|Flips motors that are mounted backwards.
3|setMode|set mode|Chooses how a motor uses its encoder.
3|getCurrentPosition|get current position|Returns encoder ticks.
4|RUN_TO_POSITION|run to position|Drives a motor to an encoder target.
4|setTargetPosition|set target position|Chooses where RUN_TO_POSITION should go.
4|RUN_USING_ENCODER|run using encoder|Keeps a motor at a steady speed.
4|STOP_AND_RESET_ENCODER|stop and reset encoder,reset encoder|Sets the encoder count to zero.
4|setZeroPowerBehavior|zero power behavior,brake,float|Chooses whether a motor brakes or coasts.
4|@Disabled|disabled|Hides a program from the Driver Hub.
4|VisionPortal|vision portal|Runs cameras and vision.
4|AprilTagProcessor|april tag processor,april tag|Finds AprilTags in the camera picture.
5|getVelocity|get velocity,setvelocity,set velocity|Works with motor speed in ticks per second.
5|isStopRequested|is stop requested|Checks if someone pressed stop.
5|VoltageSensor|voltage sensor|Reads the battery voltage.
5|WebcamName|webcam name,webcam|Names a USB camera in the configuration.
6|LynxModule|lynx module|Represents a REV hub. Used for bulk reads.
6|Range.clip|range clip,range|Keeps a number between two limits.`);

P('java', 'Robots & code', 'Name a Java keyword or data type.', `
1|int|integer|Stores whole numbers.
1|double||Stores decimals. Motor power uses it.
1|boolean|bool|True or false.
1|String|string|Stores text.
1|if|if statement|Runs code only when something is true.
1|public||Any class can use it.
1|class||A blueprint for objects.
1|while|while loop|Repeats as long as something is true.
1|for|for loop|Repeats a set number of times.
2|else|else if|What happens when the if is false.
2|private||Only the same class can use it.
2|void||A method that returns nothing.
2|return||Sends a value back from a method.
2|true|false|The two boolean values.
2|new||Creates an object.
2|import||Brings in code from another package.
2|static||Belongs to the class, not to one object.
2|final||A value that cannot be changed.
3|float||A smaller decimal type.
3|char|character|Stores one character.
3|null||Means there is no object. It causes many crashes.
3|extends||Builds one class on top of another.
3|package||Groups classes together.
3|switch|case,switch case|Chooses between many options.
3|break||Leaves a loop early.
3|this||Refers to the current object.
4|enum||A fixed list of names. Great for state machines.
4|try|catch,try catch|Handles errors without crashing.
4|long||Stores very big whole numbers.
4|super||Refers to the parent class.
4|implements||Promises to follow an interface.
4|interface||A list of methods a class must have.
4|abstract||A class that is only partly written.
4|protected||Shared with child classes and the same package.
5|byte||A whole number from -128 to 127.
5|short||A whole number up to 32,767.
5|continue||Skips to the next turn of a loop.
5|do|do while|A loop that always runs at least once.
5|throw|throws|Raises an error on purpose.
5|var||Lets Java work out the type.
5|default||The fallback inside a switch.
6|finally||Runs whether or not there was an error.
6|instanceof|instance of|Checks what type an object is.
6|synchronized||Lets one thread in at a time.
6|volatile||Keeps a value fresh between threads.
6|transient||Skips a field when an object is saved.`);

P('git', 'Robots & code', 'Name a Git command or GitHub word.', `
1|Commit|commits|Saves a snapshot of your code.
1|Push||Sends commits to GitHub.
1|Pull||Brings down your teammates' changes.
1|Branch|branches|A safe place to try something new.
2|Merge||Joins two branches.
2|Clone||Copies a repository to your computer.
2|Fork|forks|Your own copy of someone else's repository. Teams fork the FTC SDK.
2|Repository|repo,repositories|The home of a project.
2|Pull Request|pr|Asks teammates to review and merge your work.
3|Add|git add,stage,staging|Picks changes for the next commit.
3|Merge Conflict|conflict,conflicts|Two people changed the same line.
3|Main|master,main branch|The branch that should always work.
3|README|read me|The front page of a project.
3|Issue|issues|A note about a bug or an idea.
3|Fetch||Checks for changes without merging them.
4|Status|git status|Shows what has changed.
4|Checkout|switch|Moves to another branch.
4|Init|git init|Starts a new repository.
4|Stash||Puts changes aside for later.
4|Revert||Undoes a commit with a new commit.
4|Star|stars|A way to bookmark a project you like.
4|Gitignore|git ignore|Lists files that Git should skip.
5|Rebase||Replays your commits on top of others.
5|Diff||Shows line by line changes.
5|Log|git log,history|Lists past commits.
5|Remote|origin,upstream|A copy of the repository somewhere else.
5|Reset||Moves back to an earlier commit.
5|Tag|tags,release,releases|Marks a version, such as your Worlds code.
6|Blame|git blame|Shows who last changed each line.
6|Cherry-Pick|cherry pick|Copies one commit to another branch.
6|Bisect||Hunts for the commit that caused a bug.
6|GitHub Actions|actions,workflow|Builds and tests code automatically.`);

P('cadfeatures', 'Robots & code', 'Name a feature or tool inside a CAD program.', `
1|Extrude|extrusion|Pulls a flat sketch into a solid.
1|Sketch|sketching|The 2D drawing most parts start from.
1|Assembly|assemblies|Puts all the parts together.
2|Fillet|round|Rounds off an edge.
2|Chamfer||Cuts an edge at an angle.
2|Hole|holes|Makes holes sized for real screws.
2|Mirror||Copies something to the other side.
2|Dimension|dimensions,measure|Sets an exact size.
2|Mate|mates,joint|Tells two parts how they fit or move.
3|Revolve||Spins a sketch around a line.
3|Pattern|linear pattern,circular pattern|Repeats a feature many times.
3|Constraint|constraints,constrain|Keeps lines parallel, equal or lined up.
3|Drawing|drawings|A page with sizes for the person making the part.
3|Line|circle,rectangle,arc|The basic sketch shapes.
4|Shell||Hollows out a part.
4|Sweep||Pushes a shape along a path.
4|Loft||Blends one shape into another.
4|Plane|planes,offset plane|A flat surface to sketch on.
4|Offset||Copies an edge a set distance away.
4|Sheet Metal|sheetmetal|Designs parts that are bent from flat metal.
5|Boolean|combine,join|Adds or subtracts whole solids.
5|Variable|variables,parameter,parameters|Change one number and the whole model updates.
5|Bill of Materials|bom|Lists every part you need.
5|Section View|section,cross section|Slices the model so you can see inside.
5|Render|rendering,renders|Makes a realistic picture of the design.
6|Rib||Adds a thin wall for strength.
6|Draft||Tilts walls so a part leaves a mold.
6|FeatureScript|feature script|Onshape's language for making custom features.
6|FEA|simulation,finite element analysis,stress analysis|Predicts where a part will bend or break.`);

P('printing', 'Robots & code', 'Name a 3D printing setting, part or problem.', `
1|Infill|infill percentage|The pattern inside a print. More is stronger and slower.
1|Supports|support|Holds up parts that hang in the air.
1|Filament|plastic|The plastic string a printer melts.
1|Nozzle|nozzles|Melted plastic comes out here. 0.4 mm is common.
1|Bed|build plate,print bed,heated bed|The surface you print on.
2|Layer Height|layers,layer|Thinner layers look smoother but take longer.
2|Temperature|heat,nozzle temperature,bed temperature|Each plastic has its own best range.
2|Speed|print speed|Faster is not always better.
2|Stringing|strings|Thin hairs left between parts of a print.
2|Warping|warp|Corners lift as the plastic cools.
3|Brim||A flat border that helps a print stick.
3|Raft||A whole printed base under the part.
3|Walls|wall,perimeters,perimeter,wall loops,wall thickness|More walls often add more strength than more infill.
3|Bed Adhesion|adhesion,glue stick|Keeps the first layer stuck down.
3|Extruder||Pushes filament into the hot end.
3|Clog|clogging,jam,nozzle clog|Blocked plastic stops the print.
3|Spaghetti|failed print|A tangled mess when a print comes loose.
3|Slicer|slicing|Software that turns a model into printer steps.
4|Retraction||Pulls filament back to stop stringing.
4|Skirt||A line around the print that gets plastic flowing.
4|Layer Shift|layer shifting|The print slides sideways partway up.
4|Bed Leveling|leveling,bed levelling|A level bed gives a good first layer.
4|Cooling Fan|cooling,fan|Hardens each layer quickly.
4|First Layer||If this goes well, the rest usually does.
4|Tolerance|clearance|Leave a small gap so parts fit together.
5|G-code|gcode|The list of moves a printer follows.
5|Hot End|hotend|The part that melts the plastic.
5|Seam|z seam|The line where each layer starts and ends.
5|Orientation|print orientation|Prints are weakest between layers, so turn them wisely.
5|AMS|multi color,multicolor,multi material|Swaps colors or materials during a print.
6|Gyroid||A wavy infill that is strong in every direction.
6|Ironing||Smooths the top with the hot nozzle.
6|Elephant's Foot|elephant foot,elephants foot|The first layer spreads out too wide.
6|Wet Filament|moisture,dry filament,filament dryer|Damp filament pops and prints badly.`);

P('printers', 'Robots & code', 'Name a 3D printer brand.', `
1|Bambu Lab|bambu,bambulab|Known for fast, easy printers.
1|Creality|ender,ender 3|Makers of the popular Ender 3.
1|Prusa|prusa research|Open designs from the Czech Republic.
2|Elegoo||Known for low-cost resin and filament printers.
2|Anycubic|any cubic|Sells both filament and resin printers.
2|MakerBot|maker bot|A name many schools know.
3|FlashForge|flash forge|Enclosed printers often found in classrooms.
3|UltiMaker|ultimaker|Dutch printers, and the home of Cura.
4|Formlabs|form labs|Known for detailed resin printers.
4|Qidi|qidi tech|Heated chambers suit tough plastics.
4|AnkerMake|anker,eufymake|From the company better known for chargers.
4|Voron||A design you build yourself from parts.
4|Sovol||Affordable printers with open designs.
5|Markforged|mark forged|Prints parts with continuous carbon fiber inside.
5|Stratasys||One of the companies that began 3D printing.
5|Raise3D|raise 3d|Large, professional printers.
5|Snapmaker|snap maker|Machines that can also laser and carve.
5|Monoprice||Sold very cheap small printers.
5|LulzBot|lulz bot|Open hardware printers made in the USA.
6|Artillery||Makers of the Sidewinder.
6|HP|hewlett packard|Makes industrial powder printers.
6|3D Systems||Founded by the inventor of stereolithography.
6|Rat Rig|ratrig|Kits for people who like to build their own printer.`);

P('gears', 'Robots & code', 'Name a type of gear.', `
1|Spur Gear|spur|Straight teeth. The most common kind.
1|Bevel Gear|bevel|Turns motion around a corner.
1|Worm Gear|worm|High reduction that is hard to push backwards.
2|Planetary Gear|planetary,epicyclic|Small gears circle a central one. Inside most FTC motors.
2|Helical Gear|helical|Angled teeth run quietly.
3|Rack Gear|rack,rack and pinion|A flat gear for straight-line motion.
3|Pinion|pinion gear|The smaller gear of a pair.
4|Miter Gear|miter,mitre|A bevel pair of equal size.
4|Ring Gear|ring,internal gear|Teeth on the inside.
4|Sun Gear|sun|The middle of a planetary set.
4|Idler Gear|idler|Passes motion along and changes direction.
4|Compound Gear|compound,cluster gear|Two gears joined on one shaft.
5|Herringbone Gear|herringbone,double helical|V-shaped teeth that center themselves.
5|Crown Gear|crown,face gear|Teeth point up from the face.
5|Differential Gear|differential|Lets two outputs turn at different speeds.
6|Cycloidal Gear|cycloidal,cycloidal drive|Very high reduction in a small space.
6|Harmonic Drive|harmonic,strain wave gear,strain wave|A flexing gear used in robot arms.
6|Hypoid Gear|hypoid|Like a bevel gear, but the shafts do not meet.`);

P('gamepad', 'Robots & code', 'Name a button or control on a gamepad.', `
1|A|button a,cross|Often used for the most common action.
1|B|button b,circle|One of the four face buttons.
1|X|button x,square|One of the four face buttons.
1|Y|button y,triangle|One of the four face buttons.
1|Left Stick|left joystick,joystick,stick,joysticks,thumbstick|Usually drives and strafes a mecanum robot.
1|Right Stick|right joystick|Usually turns the robot.
2|Right Trigger|trigger,rt,r2,triggers|Gives a value from 0 to 1, so it can control speed.
2|Left Trigger|lt,l2|Often used for slow mode.
2|Right Bumper|bumper,rb,r1,bumpers|A quick button for the index finger.
2|Left Bumper|lb,l1|A quick button for the index finger.
2|D-Pad|dpad,d pad,directional pad,dpad up,dpad down,dpad left,dpad right|Up, down, left and right are read separately.
3|Start|start button,options,menu|Start plus A makes a gamepad driver 1.
4|Back|back button,share,select,view|Easy to forget, and still useful.
4|Guide|home,home button,xbox button,ps button,logo|The middle button with the logo.
5|Right Stick Button|r3,stick button,press stick,stick click|Push the stick in like a button.
5|Left Stick Button|l3|Push the stick in like a button.
6|Touchpad|touch pad|PlayStation pads can send finger positions to your code.
6|Rumble|vibration,vibrate|Code can shake the gamepad to warn the driver.`);

P('units', 'Robots & code', 'Name a unit of measurement used in robotics.', `
1|Inch|inches,in|FTC fields and robots are measured in inches.
1|Millimeter|mm,millimetre|Most robot parts use metric spacing.
1|Volt|volts,v|An FTC battery is 12 volts.
1|Degree|degrees,deg|A full turn is 360.
1|Second|seconds,sec|Autonomous lasts 30.
2|Centimeter|cm,centimetre|Ten millimeters.
2|RPM|revolutions per minute|How fast a motor spins.
2|Amp|amps,ampere,amperes|Measures electric current.
2|Pound|pounds,lbs,lb|Used for robot weight.
2|Foot|feet,ft|A field is 12 by 12.
2|Meter|meters,metre,m|About 39 inches.
3|Radian|radians,rad|Java's math functions use these for angles.
3|Watt|watts,w|Measures power.
3|Kilogram|kg,kilograms,kilo|About 2.2 pounds.
3|Gram|grams,g|Handy for weighing prints.
3|Millisecond|milliseconds,ms|The sleep command uses these.
3|Tick|ticks,encoder ticks,counts|The steps an encoder counts.
4|Newton|newtons,n|Measures force.
4|Newton-Meter|newton meters,nm,n m|Measures torque.
4|Milliamp Hour|mah,milliamp hours,amp hour,ah|How much charge a battery holds.
4|Ohm|ohms|Measures resistance.
4|Hertz|hz|How many times per second, such as loop rate.
4|Joule|joules,j|Measures energy.
5|Kilogram-Centimeter|kg cm,kgcm|How servo torque is often listed.
5|Ounce-Inch|oz in,ounce inches|Another common servo torque unit.
5|Inches per Second|in s,ips|How fast a robot drives.
5|PSI|pounds per square inch|Measures pressure.
6|Farad|farads,microfarad|Measures how much a capacitor stores.
6|Tesla|gauss|Measures magnetic field strength.`);

P('physics', 'Robots & code', 'Name a physics idea that affects a robot.', `
1|Gravity||It is why arms sag when the power stops.
1|Friction||Grip for wheels, trouble for slides.
1|Speed|velocity|Gear for speed and you lose torque.
1|Force|forces|A push or a pull.
1|Torque||Turning force. Long arms need a lot.
2|Acceleration||How quickly speed changes.
2|Mass|weight|Lighter robots speed up faster.
2|Momentum||Heavy, fast robots are hard to stop.
2|Energy|kinetic energy,potential energy|Stored in batteries, springs and lifted parts.
2|Inertia||Things keep doing what they were doing.
2|Center of Gravity|center of mass,cg,cog,com|Keep it low and the robot will not tip.
2|Power||Force times speed. Motors have a limit.
3|Voltage||A tired battery gives less, and the robot slows.
3|Current|electricity|Rises when a motor works hard.
3|Traction|grip|How well wheels hold the floor.
3|Projectile Motion|trajectory,parabola|The curved path of a launched ball.
3|Leverage|lever,levers|A longer arm needs more torque to hold up.
3|Newton's Laws|newtons laws,newtons third law,newtons second law,newtons first law|Every action has an equal and opposite reaction.
4|Mechanical Advantage|gear ratio|Trade distance or speed for force.
4|Resistance|ohms law|Slows down electric current.
4|Tension|compression|Slide strings work by pulling.
4|Moment of Inertia|rotational inertia|Heavy flywheels are slow to start and slow to stop.
4|Air Resistance|drag|Slows light game pieces in flight.
5|Magnus Effect|magnus,backspin,spin|Spin makes a ball curve or float.
5|Angular Velocity|angular momentum,rotational speed|How fast something turns.
5|Centripetal Force|centrifugal force,centripetal,centrifugal|Tight turns pull parts outward.
5|Elasticity|hookes law,spring force,springs|Rubber bands store energy when stretched.
5|Heat|thermal energy|Stalled motors get hot fast.
6|Back EMF|bemf,back electromotive force|A spinning motor pushes back against the battery.
6|Work||Force times distance.`);

P('math', 'Robots & code', 'Name a kind of math that helps in robotics.', `
1|Algebra|equations,solving equations|For gear ratios and unknowns.
1|Geometry||For shapes, angles and arm lengths.
1|Trigonometry|trig|Turns angles into distances.
1|Addition|subtraction,arithmetic,multiplication,division|Even scoring needs it.
2|Calculus||The study of change, and the idea behind PID.
2|Pythagorean Theorem|pythagoras,pythagorean|Finds the straight-line distance to a target.
2|Sine|cosine,sin,cos,tangent,tan|Used in field centric driving.
2|Ratios|ratio,fractions,proportions|Every gearbox is a ratio.
3|Statistics|average,mean,averages|Great for scouting data.
3|Vectors|vector|A direction and a size together.
3|Coordinates|graphing,coordinate plane,x and y|Field position is X, Y and heading.
4|Derivative|derivatives,differentiation|The D in PID.
4|Integral|integrals,integration|The I in PID.
4|Matrices|matrix,linear algebra|Rotates and moves many points at once.
4|Probability|odds|How likely is that auto to work?
4|Quadratic Formula|quadratics,quadratic equation,quadratic|Describes the arc of a launched ball.
4|Arctangent|atan2,atan,inverse tangent|Finds the angle to aim at.
5|Linear Regression|regression,line of best fit|Fits a line to test data.
5|Law of Cosines|law of sines|Solves two-jointed arms.
5|Unit Conversion|converting units,dimensional analysis,conversion|Mixing inches and millimeters breaks robots.
5|Polynomials|polynomial,splines|Smooth paths are built from these.
6|Differential Equations|differential equation|Describe how motors really behave.
6|Logarithms|logarithm,exponents,exponential|Useful for modeling drag and decay.
6|Quaternions|quaternion|A clever way to describe 3D rotation.`);

P('design', 'Robots & code', 'Name a step in the engineering design process.', `
1|Brainstorm|brainstorming,ideas,ideate|Every idea counts at the start.
1|Test|testing|Find the problems before a match does.
1|Build|create,construct,make|Turn the plan into a robot.
1|Prototype|prototyping|A quick, rough version to learn from.
1|Design|cad,model|Draw it before you cut it.
2|Improve|redesign,iterate,iteration,refine|Good robots go round the loop many times.
2|Research|gather information|Look at old robots and old games.
2|Define the Problem|identify the problem,problem,ask,define,identify problem|Read the game manual first.
2|Plan|planning|Decide who does what and when.
3|Evaluate|analyze,analysis,review|Compare results with your goals.
3|Sketch|draw,drawing|Paper is the fastest CAD.
3|Choose a Solution|select a solution,choose,select,decide|A decision matrix helps here.
4|Criteria|requirements,specifications,set goals|What must the design do?
4|Constraints|constraint,limits,limitations|Size, time, money and rules.
4|Communicate|share,present,communicate results|This is what a portfolio is for.
5|Collect Data|data,record results,document,documentation|Write it down, or it did not happen.
5|Get Feedback|feedback,design review,peer review|Fresh eyes catch mistakes.
6|Cost Analysis|budget,cost benefit analysis,trade study|Check that the idea is worth the money.`);

P('failures', 'Robots & code', 'Name something that can go wrong with a robot during a match.', `
1|Disconnect|disconnects,loses connection,disconnection,lost connection|Often a loose wire or a flat battery.
1|Dead Battery|battery dies,low battery,battery|Start every match with a fresh one.
1|Tipping|tips over,tip over,falls over,flips,tipping over|A high arm and a quick turn will do it.
2|Loose Wire|wire unplugged,unplugged wire,wires come loose,wire,loose wires|Zip ties and strain relief help.
2|Code Crash|code error,crash,bug,software bug,code|Null pointer exceptions are a classic.
2|Jam|jammed intake,intake jam,game piece stuck,jammed|A stuck piece can end your cycles.
2|Broken Part|part breaks,part falls off,something breaks,falls apart|Check the robot after every match.
2|Loose Screw|loose screws,screw falls out,screws|Threadlocker is your friend.
2|Motor Burnout|motor burns out,motor breaks,motor fails,motor|Stalled motors get hot fast.
3|Broken Servo|servo breaks,servo stripped,stripped servo,servo|Servo gears strip when an arm hits a wall.
3|Penalty|foul,penalties|Know the rules as well as the robot.
3|Chain Falls Off|chain pops off,chain,belt slips,belt breaks,belt|Keep chains and belts tight.
3|Missed Autonomous|wrong auto,auto fails,autonomous fails,wrong autonomous|Check the starting spot and the program.
3|Collision|crash into robot,hit another robot,robot collision|Two robots in one narrow space.
4|String Snaps|string breaks,slide string breaks,string tangles,string|Slides stop when the string goes.
4|Stuck|gets stuck,robot stuck,stuck on game piece|Game pieces under the frame lift the wheels.
4|Stripped Gear|gear strips,gears skip,gear slips|Teeth skip when gears are too far apart.
4|Static|esd,electrostatic discharge,static shock,static electricity|Static from the tiles can shut off electronics.
4|Camera Fails|camera,camera disconnects,vision fails|Always have a plan with no vision.
4|Gamepad Fails|controller disconnects,gamepad disconnects,controller|A loose USB plug can leave you with no control.
5|Lag|wifi lag,ping,high ping,latency|Busy Wi-Fi slows the driver's commands.
5|Odometry Drift|drift,localization drift,sensor drift|Small errors add up over a match.
5|Brownout|brown out,voltage drop|Too many motors at once can drop the voltage.
6|Wrong Configuration|config,wrong config,hardware config|The code cannot find a device by the wrong name.`);

P('robots', 'Robots & code', 'Name a famous real robot (not from a movie).', `
1|Roomba|irobot roomba,robot vacuum|The robot vacuum that made home robots normal.
1|Curiosity|curiosity rover|Has explored Mars since 2012.
1|Perseverance|perseverance rover,percy|Landed on Mars in 2021.
1|Spot|spot the dog,robot dog,boston dynamics spot|Boston Dynamics' four-legged robot.
2|Atlas|boston dynamics atlas|A humanoid robot famous for backflips.
2|Optimus|tesla optimus,tesla bot|Tesla's humanoid robot.
2|Opportunity|opportunity rover,oppy|Planned for 90 days on Mars, and lasted about 15 years.
3|Spirit|spirit rover|Opportunity's twin.
3|ASIMO|honda asimo|Honda's walking robot, first shown in 2000.
3|Ingenuity|ingenuity helicopter|The first aircraft to fly on another planet with its own power.
3|Sophia||A humanoid robot with a talking face.
3|Da Vinci|da vinci surgical system,davinci|Surgeons use it for precise operations.
3|Waymo|self driving car,waymo driver|Cars that drive themselves in several cities.
4|Sojourner|sojourner rover|The first rover on Mars, in 1997.
4|Canadarm|canadarm2,canada arm|Canada's robot arms for the Shuttle and Space Station.
4|BigDog|big dog|An early walking robot from Boston Dynamics.
4|Aibo|sony aibo|Sony's robot dog.
4|NAO||A small humanoid used in schools and robot soccer.
4|Pepper||A greeter robot with a tablet on its chest.
4|Unitree|unitree g1,unitree go2,unitree go1|Makes lower-cost robot dogs and humanoids.
5|Stretch|boston dynamics stretch|Unloads boxes from trucks.
5|Digit|agility digit|A two-legged warehouse robot from Agility Robotics.
5|Robonaut|robonaut 2|A NASA humanoid that went to the Space Station.
5|Zhurong|yutu|Rovers from China's space program.
5|PackBot|pack bot|Used to inspect dangerous places.
6|Unimate||The first industrial robot, used by General Motors in 1961.
6|Shakey|shakey the robot|An early robot that could reason about its actions.
6|Kismet||An MIT robot head that showed emotions in the 1990s.
6|Baxter||A friendly two-armed factory robot.`);

P('engineering', 'Teams & community', 'Name a type of engineering.', `
1|Mechanical|mechanical engineering|Machines, motion and structure.
1|Electrical|electrical engineering|Power, circuits and motors.
1|Software|software engineering|Programs, from phones to robots.
1|Civil|civil engineering|Roads, bridges and water.
1|Aerospace|aerospace engineering,aeronautical,astronautical|Planes, rockets and satellites.
1|Chemical|chemical engineering|Turns raw materials into useful things.
2|Robotics|robotics engineering|All of this together.
2|Computer|computer engineering,hardware engineering|Where hardware meets software.
2|Biomedical|biomedical engineering,bioengineering,medical|Tools that help people stay healthy.
3|Industrial|industrial engineering|Makes whole systems work better.
3|Environmental|environmental engineering|Clean air, water and land.
3|Nuclear|nuclear engineering|Reactors, medicine and safety.
3|Structural|structural engineering|Makes sure buildings stay up.
3|Automotive|automotive engineering|Cars and trucks.
4|Mechatronics|mechatronic|Mixes mechanical, electrical and code.
4|Materials|materials engineering,materials science|Finds better metals, plastics and ceramics.
4|Petroleum|petroleum engineering|Finds and moves oil and gas.
4|Agricultural|agricultural engineering|Technology for farms and food.
4|Architectural|architectural engineering|Designs the systems inside buildings.
4|Marine|marine engineering,ocean engineering,naval|Ships and ocean structures.
4|Systems|systems engineering|Makes many parts work as one.
4|Genetic|genetic engineering|Changes DNA in living things.
5|Manufacturing|manufacturing engineering|Designs how things are made.
5|Geotechnical|geological,geological engineering|Works with soil and rock.
5|Mining|mining engineering|Gets minerals out safely.
5|Transportation|traffic engineering,railway|Keeps people moving.
5|Audio|acoustic,acoustical,sound|Sound for music, rooms and machines.
6|Optical|optical engineering,photonics|Lenses, lasers and cameras.
6|Fire Protection|fire,fire protection engineering|Keeps buildings safe from fire.`);

/* ---------- AWARDS AND EVENTS ---------- */

P('divisions', 'Awards & events', 'Name a FIRST Championship division (FTC or FRC, any year).', `
2|Franklin|franklin division|An FTC division for many seasons.
2|Edison|edison division|An FTC division.
2|Newton|newton division|An FRC division, named for Isaac Newton.
2|Galileo|galileo division|An FRC division.
2|Curie|curie division|An FRC division, named for Marie Curie.
3|Jemison|jemison division|An FTC division before 2026, named for Mae Jemison.
3|Ochoa|ochoa division|An FTC division before 2026, named for Ellen Ochoa.
3|Archimedes|archimedes division|One of the four original FRC divisions.
3|Hopper|hopper division|An FRC division, named for Grace Hopper.
3|Johnson|johnson division|An FRC division since 2023, named for Katherine Johnson.
4|Lovelace|lovelace division|An FTC division that was new in 2026.
4|Goodall|goodall division|An FTC division that was new in 2026.
4|Jackson|jackson division|An FTC division that was new in 2026.
4|Ross|ross division|An FTC division that was new in 2026.
4|Milstein|milstein division|An FRC division since 2023.
4|Daly|daly division|An FRC division.
5|Tesla|tesla division|An FRC division used in the past.
5|Carson|carson division|An FRC division used in the past.
5|Carver|carver division|An FRC division used in the past.
5|Einstein|einstein field,einstein division|The field where FRC division winners meet.
6|Turing|turing division|An FRC division, named for Alan Turing.
6|Roebling|roebling division|An FRC division, named for an engineer of the Brooklyn Bridge.
6|Darwin|darwin division|An FRC division in St. Louis and Detroit.`);

P('schedule', 'Awards & events', 'Name something on the schedule of an FTC tournament day.', `
1|Matches|qualification matches,match,qualification match,quals|Usually five or six per team at a qualifier.
1|Judging|judge interview,interview,judging interview,judges|A private talk with judges, often in the morning.
1|Awards Ceremony|awards,closing ceremony,closing|Everyone cheers for everyone.
1|Lunch|lunch break,food,break|Eat while you can.
1|Inspection|robot inspection|Pass before you play.
2|Check-In|check in,registration,sign in|Arrive early.
2|Alliance Selection|selection|Top teams choose partners.
2|Finals|playoffs,elims,eliminations,semifinals,playoff matches|The biggest crowd of the day.
2|Opening Ceremony|opening,opening ceremonies|Welcomes, rules and sometimes a dance.
2|Practice Matches|practice,practice match,practice field|Check that everything connects.
3|Pit Setup|pit set up,load in,setup,unloading|Find your table and your power outlet.
4|Drivers Meeting|driver meeting,drive team meeting,team meeting,captains meeting|Referees go over the rules.
4|Clean Up|cleanup,pack up,load out,teardown|Leave the pit better than you found it.
5|Pit Interviews|pit visits,pit judging,judges visit pits|Judges stop by with more questions.
5|Volunteer Meeting|volunteer briefing,volunteer check in|The helpers start before the teams do.
5|National Anthem|anthem|Part of many opening ceremonies.
6|Parade of Teams|team parade|Some events let every team walk in.
6|Judge Deliberation|deliberations,deliberation|Judges compare notes behind closed doors.`);

P('frcawards', 'Awards & events', 'Name an award from FIRST Robotics Competition (FRC).', `
1|Impact Award|impact,first impact award,chairmans,chairmans award|The top FRC award, once called the Chairman's Award.
2|Engineering Inspiration|engineering inspiration award,ei|Celebrates teams that spread respect for engineering.
2|Rookie All Star|rookie all star award,rookie all-star|For an outstanding first-year team.
2|Winner|regional winner,winning alliance,district winner|The alliance that wins the event.
3|Woodie Flowers Award|woodie flowers|Honors a mentor who inspires through communication.
3|Dean's List|deans list,leadership award,first leadership award|Honors student leaders.
3|Autonomous Award|autonomous|For strong and steady autonomous play.
3|Quality Award|quality|For a well-built robot.
3|Creativity Award|creativity|For a clever design or strategy.
3|Gracious Professionalism Award|gracious professionalism,gp|For showing the heart of FIRST.
4|Industrial Design|industrial design award|For form and function together.
4|Innovation in Control|innovation in control award,control award|For clever control systems.
4|Excellence in Engineering|excellence in engineering award|For an elegant and useful machine feature.
4|Team Spirit|team spirit award,spirit award|For great enthusiasm.
4|Imagery Award|imagery|For a striking team look.
4|Judges' Award|judges award,judges|For a team that deserves special notice.
4|Finalist|finalist alliance|The alliance that reaches the final.
5|Team Sustainability|sustainability,sustainability award,team sustainability award|For planning that keeps a team going.
5|Rising All-Star|rising all star|For a young team on the way up.
5|Rookie Inspiration|rookie inspiration award|For a first-year team that inspires others.
6|Safety Award|industrial safety award,safety|A past award for safe teams.
6|Digital Animation Award|digital animation,animation,safety animation|For student animators.
6|Highest Rookie Seed|highest rookie|For the best-ranked first-year team.`);

/* ---------- TEAMS AND COMMUNITY ---------- */

P('sponsors', 'Teams & community', 'Name a company or group that is a major sponsor of FIRST.', `
1|RTX|raytheon,raytheon technologies|Presents the FTC season.
1|LEGO|lego education,lego group|The partner behind FIRST LEGO League.
1|NASA||Supports many teams across the country.
1|Boeing||Its engineers mentor many teams.
2|Google|google.org|Google.org has funded FTC teams and AI education.
2|Apple||A FIRST Strategic Partner.
2|Qualcomm||Has supported FIRST since 2006.
2|Gene Haas Foundation|haas,gene haas|Supports machining education.
3|Ford|ford motor company|A car maker with a long link to FIRST.
3|General Motors|gm|Backs many teams, especially in Michigan.
3|John Deere|deere|Supports teams near its factories and beyond.
3|BAE Systems|bae|Presented the 2026 FIRST Championship.
3|Bosch||A FIRST Strategic Partner.
3|3M||A FIRST Strategic Partner.
4|FedEx|fed ex|Moves robots and event equipment.
4|Caterpillar|cat|A FIRST Strategic Partner.
4|Rockwell Automation|rockwell|Known for factory automation.
4|GE Aerospace|ge,general electric|Sponsored the 2026 Edison Division.
4|Dow|dow chemical|A FIRST Strategic Partner.
4|DEKA|deka research|Dean Kamen's own company.
5|NI|national instruments|Made the roboRIO that runs FRC robots.
5|Bechtel||A big construction and engineering company.
5|TE Connectivity|te|Makes connectors and sensors.
5|CrunchLabs|crunch labs,mark rober|Sponsored the 2026 Lovelace Division.
6|Novelis||An aluminum company.
6|Argosy|argosy foundation|A foundation that supports FIRST.`);

P('fundraising', 'Teams & community', 'Name a way for an FTC team to raise money.', `
1|Bake Sale|selling cookies,sell food,cookies,bake sales|A classic for a reason.
1|Sponsors|sponsorship,sponsor,corporate sponsors,company sponsors|Ask local companies, and thank them well.
1|Car Wash|car washes|Wet, sunny and good for team spirit.
1|Donations|donation,ask for donations,donate|Family and friends often want to help.
2|Grants|grant,first grant,grant writing|FIRST and its partners offer some each year.
2|GoFundMe|crowdfunding,go fund me,kickstarter,online fundraiser|Share a video and a clear goal.
2|Raffle|raffles,raffle tickets|Check your local rules first.
2|T-Shirt Sales|merch,selling merch,t shirts,shirts,sell shirts,merchandise|Free advertising too.
2|Restaurant Night|chipotle fundraiser,restaurant fundraiser,spirit night,chipotle|The restaurant shares part of the sales.
3|Team Dues|dues,membership fees,team fees|Keep help ready for families who need it.
3|Summer Camp|robotics camp,camp,teach a class,workshop|Teach and earn at the same time.
3|Garage Sale|yard sale,rummage sale|Clear out closets for a cause.
3|Candy Sale|sell candy,chocolate sale,popcorn sale,selling candy,lemonade stand|Small sales add up.
4|Silent Auction|auction|Local shops can donate prizes.
4|3D Printed Items|sell 3d prints,3d prints,selling 3d prints|Your printer can help pay for itself.
4|Concession Stand|concessions|Run the snack table at a school game.
4|Matching Gifts|employer match,matching donations,company match|Many employers double a donation.
5|Fun Run|walkathon,5k,marathon,walk a thon|Get sponsored for every lap.
5|Can Recycling|recycling,bottle drive,recycle cans|Good for the budget and the planet.
5|Dinner Event|pancake breakfast,spaghetti dinner,dinner,banquet|Feed people and show them the robot.
5|Movie Night|talent show,trivia night,game night|Sell tickets and have fun.
6|School Budget|school funding,pto,pta,booster club|Ask what your school or parent group can offer.
6|Yard Work|lawn mowing,mow lawns,snow shoveling,odd jobs|Neighbors will pay for hard work.`);

P('fll', 'Teams & community', 'Name something used in FIRST LEGO League Challenge.', `
1|LEGO Robot|robot,lego|Built from LEGO parts and coded by students.
1|SPIKE Prime|spike,lego spike|The yellow LEGO kit that many teams use.
1|Mission|missions,mission models|Tasks that score points on the table.
1|Core Values|core value|Judged alongside the robot and the project.
2|Innovation Project|project,innovation,research project|Teams solve a real problem and present it.
2|Mat|field mat,playing mat,challenge mat|The printed sheet that covers the table.
2|Table|game table,robot table|Two tables sit back to back at events.
2|EV3|mindstorms,lego mindstorms,ev3 brick|The kit used before SPIKE Prime.
3|Launch Area|base,home,home area|Where robots start and get new attachments.
3|Attachment|attachments,arm|Swapped quickly between runs.
3|Robot Design|robot design judging|Teams explain how they built and coded it.
3|Robot Game|robot game match,matches|Two and a half minutes on the table.
3|Coach|coaches,mentor|Guides the team, but students do the work.
3|Judge|judges,judging,referee|Teams talk with judges about their season.
4|Precision Tokens|precision token,tokens|You lose them for touching the robot outside the launch area.
4|Color Sensor|sensor,sensors,line following|Used to follow lines on the mat.
4|Motor|motors,wheels|Drives the robot and its attachments.
4|Technician|technicians|The two team members at the table.
5|NXT|nxt brick|The kit before EV3.
5|Axle|beam,pin,gear,technic|LEGO Technic parts hold robots together.
5|Poster|presentation,skit,costume|Teams find creative ways to present.
6|RCX|rcx brick|The original yellow Mindstorms brick.`);

P('frc', 'Teams & community', 'Name something used on FRC robots or fields.', `
1|Bumpers|bumper|Red or blue padding around the robot.
1|Swerve Drive|swerve,swerve module|Now the most common FRC drivetrain.
1|roboRIO|robo rio|The controller used for many seasons.
1|Limelight||A smart camera that began in FRC.
2|Kraken|kraken x60,kraken x44|A powerful brushless motor.
2|NEO|neo motor,neo vortex,neo 550|REV's brushless motor.
2|Driver Station|drivers station,ds|Where the drive team stands behind a wall.
2|Battery|car battery,12v battery|Much bigger than an FTC battery.
2|AprilTags|april tag|Used on FRC fields since 2023.
2|WPILib|wpi lib|The free software library behind most robots.
3|Falcon 500|falcon|A brushless motor with a built-in controller.
3|CIM Motor|cim,mini cim|The workhorse motor of older robots.
3|SPARK MAX|spark max,spark flex|REV's brushless motor controller.
3|Talon FX|talon,talon srx|A motor controller from CTR Electronics.
3|Pneumatics|air compressor,compressor,solenoid,pneumatic|Air power is allowed in FRC.
3|Climber|climb,elevator,intake,shooter|A big part of many FRC endgames.
3|Human Player Station|human player,source,feeder station|Where people feed game pieces in.
4|Radio|robot radio,vivid hosting radio|Links the robot to the field.
4|PDH|pdp,power distribution hub,power distribution panel|Shares battery power between circuits.
4|PathPlanner|path planner|A popular tool for drawing autonomous paths.
4|PhotonVision|photon vision|Free vision software.
4|CANcoder|cancoder,can coder|A magnetic encoder that talks over CAN.
5|SystemCore|system core|The controller chosen to replace the roboRIO.
5|CAN Bus|can,can wire|Two wires that link motors and sensors.
5|AdvantageKit|advantage kit,advantagescope,advantage scope|Records everything so you can replay a match.
6|Blue Alliance|the blue alliance,tba|The site fans use for FRC results and video.
6|cRIO|crio|The controller before the roboRIO.`);
