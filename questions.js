// FTCILLION question bank.
// HOW TO EDIT: each answer is one line ->  rarity | Answer | other spellings, comma separated | fact shown to the player
// Rarity: 1 Kit Bot (10) · 2 Scrimmage (25) · 3 Qualifier (45) · 4 Regionals (65) · 5 Worlds (85) · 6 One in a FTCILLION (100)
// Capitals, punctuation, a final "s", the words the/a/an/award/team and small typos are ignored when matching.
// Every team in teams.js counts for the 'teams' prompt, on top of the well-known ones listed here.
// Add prompts anywhere in the list, but keep each id unique and never reuse an old one.

const PROMPTS = [];
function P(id, cat, q, lines) {
  PROMPTS.push({
    id, cat, q,
    answers: lines.trim().split('\n').map(l => {
      const [tier, name, alias, fact] = l.split('|').map(s => s.trim());
      return { tier: +tier, name, alias: alias ? alias.split(',').map(s => s.trim()) : [], fact };
    })
  });
}

/* ---------- GAMES AND SEASONS ---------- */

P('games', 'Games & seasons', 'Name any FTC season game, past or present.', `
1|BIOBUZZ|bio buzz|The 2026-27 game. Robots launch pollen and nectar to tip a giant hive.
1|DECODE||The 2025-26 game. Alliances sorted purple and green artifacts to match a motif.
1|INTO THE DEEP|itd|The 2024-25 game, built around a submersible in the middle of the field.
2|CENTERSTAGE|center stage|The 2023-24 theatre game, with hexagonal pixels on a backdrop.
2|POWERPLAY|power play|The 2022-23 game. Robots stacked cones on junction poles.
2|FREIGHT FRENZY||The 2021-22 shipping game, famous for its rubber ducks.
3|SKYSTONE|sky stone|The 2019-20 construction game. Its World Championship was cancelled by COVID-19.
3|ULTIMATE GOAL||The 2020-21 ring-shooting game, often played remotely.
3|ROVER RUCKUS||The 2018-19 space game. Robots began the match hanging from a lander.
4|RELIC RECOVERY||The 2017-18 game, with glyphs stacked in a cryptobox.
4|VELOCITY VORTEX||The 2016-17 game of particles, beacons and giant cap balls.
5|RES-Q|first res q,resq,rescue|The 2015-16 mountain rescue game, and the first season with Android phones as controllers.
5|CASCADE EFFECT||The 2014-15 game. Robots poured balls into tall rolling goals.
5|BLOCK PARTY||The 2013-14 game, with a tipping pendulum and flags to raise.
5|RING IT UP||The 2012-13 game. Robots hung plastic rings on a rack of pegs.
6|BOWLED OVER||The 2011-12 game, which really did use bowling balls.
6|GET OVER IT||The 2010-11 game. Robots crossed bridges and handled batons.
6|HOT SHOT||The 2009-10 ball-shooting game.
6|FACE OFF||The 2008-09 game, in the first season of the TETRIX kit.
6|QUAD QUANDARY||The 2007-08 game, the first played under the name FIRST Tech Challenge.
6|HANGIN'-A-ROUND|hanging around,hangin around|The 2006-07 game, from when the program was called FIRST Vex Challenge.
6|HALF-PIPE HUSTLE|half pipe hustle|The 2005-06 pilot game. Only 137 teams took part.`);

P('biobuzz', 'Games & seasons', 'Name something on the BIOBUZZ field.', `
1|Hive|hives,red hive,blue hive|Each alliance has one. Launch enough into the upward cell and it tips.
1|Flower|flowers|Four stand on the walls. Pollen can be pulled out of the bottom.
1|Pollen||Yellow balls about 2.8 inches wide. There are 40 in a match.
2|Nectar|red nectar,blue nectar|Red or blue balls about 3.6 inches wide, eight per alliance.
3|Garden|gardens|A thin taped strip in opposite corners of the field.
3|Cell|cells|A hive has two cells, and only one faces up at a time.
4|Loading Zone||A taped zone by the field wall, next to its own alliance area.
4|AprilTag|april tags,april tag cluster|Clusters of four tags sit on the bottom face of every cell.
3|Tile|tiles,foam tiles,mat,mats|36 soft foam tiles make up the 12 by 12 foot floor.
5|Frame|hive frame,hive structure|Two metal triangles joined by a crossbar hold both hives up.
4|Perimeter wall|perimeter,wall,walls,field wall|The clear walls around the field. Flowers attach to them.
6|Pivot|pivots|Each hive rotates on a pivot about 44 inches above the tiles.
6|Backstop|flower backstop|A small lip on top of each flower that helps guide balls in.
6|Retrieval Opening|retrieval|The gap at the bottom of a flower where robots pull elements out.`);

P('elements', 'Games & seasons', 'Name a scoring element from a season before BIOBUZZ.', `
1|Artifact|artifacts,purple artifact,green artifact|Purple and green balls from DECODE.
1|Sample|samples|INTO THE DEEP blocks in yellow, red and blue.
2|Specimen|specimens|An INTO THE DEEP sample with a clip added, hung on a chamber.
1|Pixel|pixels|Hexagonal CENTERSTAGE pieces placed on a backdrop.
2|Cone|cones|POWERPLAY cones were stacked on junction poles.
2|Duck|ducks,rubber duck|FREIGHT FRENZY teams spun a carousel to deliver ducks.
3|Ring|rings|ULTIMATE GOAL used foam rings. RING IT UP! used plastic ones.
3|Stone|stones|The yellow bricks of SKYSTONE.
3|Skystone|skystones|Special stones carrying an image that robots could detect.
4|Wobble Goal|wobble goals|A wobbly post that ULTIMATE GOAL robots carried to target zones.
4|Mineral|minerals,gold mineral,silver mineral|ROVER RUCKUS had gold cubes and silver balls.
4|Freight|cargo,box,boxes,cube|FREIGHT FRENZY freight included boxes and ball-shaped cargo.
4|Drone|paper airplane,paper plane|CENTERSTAGE teams launched paper drones at the end of a match.
5|Glyph|glyphs|Foam blocks that RELIC RECOVERY robots stacked in a cryptobox.
5|Relic|relics|A small figure RELIC RECOVERY robots placed outside the field.
5|Capstone|capstones|A team-made piece placed on top of a SKYSTONE tower.
5|Particle|particles|Small balls shot into the center vortex in VELOCITY VORTEX.
5|Cap Ball|cap balls|A huge ball VELOCITY VORTEX robots lifted onto the center vortex.
6|Climber|climbers|Small figures that RES-Q robots delivered to a shelter.
6|Debris||Cubes and balls collected on the RES-Q mountain.
6|Bowling Ball|bowling balls|BOWLED OVER! used real bowling balls.
6|Baton|batons|GET OVER IT! robots scored batons.
6|Racquetball|racquetballs|BOWLED OVER! crates were filled with racquetballs.
6|Team Marker|marker|A team-made object dropped in the depot in ROVER RUCKUS.`);

P('decode', 'Games & seasons', 'Name something from the DECODE game.', `
1|Artifact|artifacts,purple artifact,green artifact|The purple and green balls robots launched.
1|Goal|goals,red goal,blue goal|Each alliance shot artifacts into its own corner goal.
1|Motif|motifs|An order of two purple and one green artifact, revealed at the start of the match.
2|Obelisk||A three-sided prism outside the field that showed the motif.
3|Classifier||The part of the goal that lined up scored artifacts.
3|Gate|gates|Robots pushed the gate open to empty the classifier ramp.
3|Ramp|ramps|Classified artifacts queued here to form a pattern.
3|Pattern|patterns|Points came from artifacts whose color matched the motif.
4|Launch Zone|launching zone,launch line|Robots had to be in a launch zone to shoot.
4|Base Zone|base|Where robots returned at the end of the match.
4|AprilTag|april tag|Tags on the goals and obelisk helped robots aim and read the motif.
5|Overflow||What an artifact counted as once the ramp was full.
5|Depot||The strip in front of the goal where artifacts could count at the end.
6|Secret Tunnel||The taped lane beside the wall under the gate.
4|Loading Zone||Where human players handed artifacts to robots.
3|Spike Mark|spike marks|Tape marks where artifacts were staged before the match.`);

P('itd', 'Games & seasons', 'Name something from INTO THE DEEP.', `
1|Sample|samples|Yellow samples were shared. Red and blue belonged to one alliance.
1|Specimen|specimens|A sample with a clip attached, ready to hang.
1|Submersible|sub|The large frame in the middle of the field.
2|Basket|baskets,bucket,buckets,high basket,low basket,high bucket,low bucket|High and low baskets stood in the corners.
3|Chamber|chambers,high chamber,low chamber,high bar|The bars where specimens were clipped.
3|Observation Zone|obs zone|Where human players turned samples into specimens.
4|Net Zone|net|A corner floor zone where samples scored a few points.
3|Rung|rungs,high rung,low rung|Robots climbed the rungs at the end of a match.
3|Ascent|hang,hanging,climb,level 3 ascent|Climbing scored by level, up to a level 3 ascent.
4|Clip|clips|Human players snapped clips on to make specimens.
4|Human Player|human players|The team member who handled samples outside the field.
5|Spike Mark|spike marks|Tape marks where samples started the match.
6|Ascent Zone||The area by the submersible where robots parked or climbed.`);

P('centerstage', 'Games & seasons', 'Name something from CENTERSTAGE.', `
1|Pixel|pixels,white pixel,purple pixel,green pixel,yellow pixel|Hexagons in white, purple, green and yellow.
1|Backdrop|backdrops|The angled board where robots placed pixels.
2|Drone|drones,paper airplane,paper plane|Paper drones flew toward landing zones at the end of a match.
2|Truss|trusses|The metal structure robots drove under and hung from.
3|Mosaic|mosaics|Three touching pixels in the right colors made a bonus mosaic.
3|Backstage||The parking area in front of the backdrop.
4|Rigging||The part of the truss robots suspended from.
4|Landing Zone|landing zones|Zones outside the field that decided a drone's score.
4|Set Line|set lines|Reaching these backdrop lines earned a set bonus.
4|Stage Door||A swinging door in the center that robots drove through.
3|Spike Mark|spike marks|Robots placed a purple pixel on the right one in autonomous.
4|Team Prop|prop,team element|A team-made object robots detected in autonomous.
6|Wing|wings|The corner area where human players added pixels.`);

P('powerplay', 'Games & seasons', 'Name something from POWERPLAY.', `
1|Cone|cones|Red and blue cones were the scoring element.
1|Junction|junctions,pole,poles,high junction,medium junction,low junction,ground junction|Junctions came in ground, low, medium and high.
2|Signal|signal cone|A cone whose image told robots where to park.
3|Signal Sleeve|sleeve|A team-designed wrap that made the signal easier to read.
3|Terminal|terminals|Corner zones that helped complete a circuit.
3|Substation|substations|Where human players fed cones into the field.
4|Circuit|circuits|A connected path of owned junctions from terminal to terminal.
4|Beacon|beacons|A team-made cap that claimed a junction.
3|Cone Stack|stack,stacks|Stacks of five cones made for fast autonomous cycles.
4|Parking Zone|signal zone,parking|Autonomous parking spots matched the signal.`);

P('freight', 'Games & seasons', 'Name something from FREIGHT FRENZY.', `
1|Duck|ducks,rubber duck|Ducks were delivered from the carousel.
2|Carousel|carousels,duck spinner|Robots spun it to drop ducks onto the field.
2|Warehouse|warehouses|The corner area full of freight.
3|Shipping Hub|alliance shipping hub,hub,alliance hub|A three-level tower for freight.
4|Shared Shipping Hub|shared hub|A tipping hub that both alliances competed over.
3|Barrier|barriers,pipes|Low pipes that robots drove over or squeezed around.
3|Freight||Boxes, cargo and ducks all counted as freight.
4|Cargo|balls,ball|The ball-shaped type of freight.
3|Box|boxes,cube,cubes|Boxes came in light, medium and heavy weights.
4|Barcode|barcodes|Its random layout told robots which hub level to use.
4|Storage Unit||A taped square for parking and simple deliveries.
5|Team Shipping Element|shipping element,tse|A team-made piece used on the barcode and for capping.
5|Capping|cap|Placing the team shipping element on top of a hub.`);

P('ultimate', 'Games & seasons', 'Name something from ULTIMATE GOAL.', `
1|Ring|rings|Orange foam rings that robots launched.
2|Wobble Goal|wobble goals,wobble|A post on a rounded base, moved to a target zone.
2|High Goal|tower goal,goal,goals|The top opening of the tower scored the most.
3|Power Shot|power shots,powershot|Thin targets that robots knocked back late in the match.
4|Middle Goal|mid goal|The middle opening of the tower.
4|Low Goal||The easiest and lowest-scoring opening.
4|Starter Stack|ring stack|Zero, one or four rings showed which target zone to use.
4|Target Zone|target zones|Zones A, B and C were chosen by the starter stack.
4|Launch Line|white line|Robots had to stay behind it when launching.
6|Drop Zone||Where wobble goals could be delivered over the wall at the end.`);

P('skystone', 'Games & seasons', 'Name something from SKYSTONE.', `
1|Stone|stones|Yellow bricks that robots stacked.
1|Skystone|skystones|Marked stones worth more in autonomous.
2|Foundation|foundations|The movable base robots built towers on.
3|Skybridge|sky bridge,bridge,alliance bridge|Robots drove under it to deliver stones.
3|Capstone|capstones|A team-made piece for the top of the tower.
4|Quarry|quarries|The row of stones at the start of the match.
3|Skyscraper|tower,towers|Taller stacks earned more points.
5|Building Zone|building site|The half of the field with the foundation.
5|Loading Zone|depot|The half of the field where stones started.
5|Tape Measure|tape measure parking|Many robots shot out a tape measure to park.`);

P('themes', 'Games & seasons', 'Name a FIRST season theme (shared by every FIRST program).', `
2|FIRST CANOPY|canopy|The 2026-27 theme, inspired by nature. FTC plays BIOBUZZ.
2|FIRST AGE|age|The 2025-26 archaeology theme. FTC played DECODE.
2|FIRST DIVE|dive|The 2024-25 ocean theme. FTC played INTO THE DEEP.
3|FIRST IN SHOW|in show|The 2023-24 arts theme. FTC played CENTERSTAGE.
4|FIRST ENERGIZE|energize|The 2022-23 energy theme. FTC played POWERPLAY.
4|FIRST FORWARD|forward|The 2021-22 transportation theme. FTC played FREIGHT FRENZY.
5|FIRST GAME CHANGERS|game changers|The 2020-21 sports theme. FTC played ULTIMATE GOAL.
5|FIRST RISE|rise|The 2019-20 city-building theme. FTC played SKYSTONE.
6|FIRST LAUNCH|launch|The 2018-19 space theme. FTC played ROVER RUCKUS.`);

/* ---------- ROBOT BUILDING AND CODE ---------- */

P('drivetrain', 'Robots & code', 'Name a type of drivetrain.', `
1|Mecanum|mechanum,mecanum drive|Angled rollers let it slide sideways. It is the most common choice in FTC.
1|Tank|tank drive,skid steer|Left and right sides drive separately. Simple and strong.
2|Swerve|swerve drive,coaxial swerve|Every wheel can steer as well as spin.
3|X-Drive|x drive,holonomic,holonomic drive|Omni wheels at 45 degrees move in any direction.
4|H-Drive|h drive,slide drive|A tank drive plus one sideways wheel.
3|Omni Drive|omni,omniwheel|Uses wheels with rollers around the rim that slide sideways.
5|Differential Swerve|diff swerve,diffy swerve|Two motors share the work of steering and driving a module.
5|Kiwi Drive|kiwi|Three omni wheels in a triangle.
5|West Coast Drive|west coast,wcd|A cantilevered tank drive made popular in FRC.
4|Six Wheel Drive|6 wheel,6wd,drop center|A lowered center wheel makes turning easier.
5|Treads|tread,tracks,tank treads|Belts give grip on ramps such as the RES-Q mountain.
6|Butterfly Drive|butterfly|Switches between omni and traction wheels.
6|Octocanum||Switches between mecanum and traction wheels.
4|Four Wheel Drive|4wd,4 wheel drive|All four wheels are powered for better grip.`);

P('sensors', 'Robots & code', 'Name a sensor used on FTC robots.', `
1|Color Sensor|colour sensor,color|Tells game pieces apart by color.
1|Camera|webcam,vision camera|Lets the robot see AprilTags and game pieces.
2|Distance Sensor|distance,tof,time of flight,laser|Measures how far away an object is.
2|Touch Sensor|touch,button|Detects contact, often to reset an arm or slide.
2|IMU|gyro,gyroscope,inertial measurement unit|Tracks heading. One is built into the Control Hub.
2|Encoder|encoders,motor encoder|Counts rotation so code knows how far something moved.
3|Limelight|limelight 3a,ll3a|A smart camera that does its own vision processing.
4|Limit Switch|magnetic limit switch,magnetic switch|Signals when a mechanism reaches its end.
5|Pinpoint|gobilda pinpoint,odometry computer|Combines odometry pods and an IMU to track position.
5|OTOS|optical odometry,optical tracking odometry sensor,sparkfun otos|Watches the floor to track position, like a computer mouse.
5|Potentiometer|pot|Reads an absolute angle, handy on arms.
5|HuskyLens|husky lens|A small AI camera with a simple interface.
5|Beam Break|break beam,ir break beam|Notices when a game piece blocks a light beam.
4|Ultrasonic Sensor|ultrasonic,sonar|Uses sound echoes to measure distance.
5|Absolute Encoder|through bore encoder,through bore|Knows its angle even after a restart.
6|Current Sensor|current sensing,current|A spike in motor current shows that something jammed or was grabbed.
6|Accelerometer||Measures acceleration, and is part of an IMU.
6|Light Sensor|line sensor|Older robots used it to follow tape lines.`);

P('mechanisms', 'Robots & code', 'Name a mechanism you might see on an FTC robot.', `
1|Claw|gripper,grabber|Grabs one piece at a time with good control.
1|Intake|active intake,roller intake,rollers|Spinning rollers or tubing pull pieces in fast.
1|Arm|arms,pivot arm|Rotates to reach up or out.
2|Linear Slide|slides,linear slides,lift,elevator,viper slide,extension|Nested rails that extend to reach high goals.
2|Shooter|launcher,flywheel,catapult|A spinning wheel launches rings or balls.
2|Drivetrain|chassis,drive train,wheels|The base that everything else is built on.
3|Turret|turrets|Rotates a mechanism without turning the robot.
3|Hanger|hang,climber,hanging mechanism|Lifts the robot off the ground in the endgame.
4|Wrist|wrists|Tilts or rotates the claw at the end of an arm.
4|Transfer||Passes a piece from the intake to the outtake.
4|Outtake|deposit,bucket,dumper|The mechanism that scores the piece.
5|Hood|adjustable hood|Changes the angle of a shot.
5|Spindexer|indexer,sorter|A rotating carousel that stores and sorts pieces.
5|Four Bar|4 bar,four bar linkage,virtual four bar,v4b|Keeps the end level while the arm swings.
4|Conveyor|conveyor belt|Moves pieces through the robot on belts.
5|Winch|winches|Winds up string or rope to lift heavy loads.
5|Drone Launcher|airplane launcher|A CENTERSTAGE mechanism, often powered by rubber bands.
6|Differential Wrist|diffy wrist,differential,diffy|Two servos work together to pitch and roll a claw.
6|Scissor Lift|scissor|Crossed bars that extend upward.
6|Power Take-Off|pto,power take off|Shifts drivetrain motors over to another job, such as hanging.
6|Odometry Pod|odometry pods,odo pod,dead wheel,dead wheels|An unpowered wheel used only to track movement.`);

P('vendors', 'Robots & code', 'Name a company that makes or sells parts FTC teams use.', `
1|goBILDA|go bilda|Known for its metric pattern of channel, motors and slides.
1|REV Robotics|rev|Makes the Control Hub, Expansion Hub and Driver Hub.
2|AndyMark|andy mark|Makes the official fields and many game pieces.
3|Pitsco|tetrix,pitsco tetrix|Makers of the TETRIX kit, introduced to FTC in 2008.
3|Axon Robotics|axon|Known for strong programmable servos.
3|Limelight|limelight vision|Makes the Limelight smart camera.
3|Logitech||Its webcams and gamepads are used all over FTC.
4|ServoCity|servo city,actobotics|The sister store of goBILDA, and home of Actobotics.
4|Amazon||Where many teams buy screws, tape and zip ties.
4|McMaster-Carr|mcmaster,mcmaster carr|A huge catalog of hardware with free CAD files.
4|Swyft Robotics|swyft|Sells ready-made slides and drivetrains.
4|Studica||A robotics supplier that serves many countries.
5|SparkFun||Makes the OTOS optical tracking sensor.
5|MISUMI||Known for smooth steel drawer-style slides.
5|DFRobot|df robot|Makes the HuskyLens AI camera.
6|Modern Robotics||Made the core control modules used from 2015.
6|Adafruit||Sells sensors and electronics for makers.
6|Pololu||Sells motors, sensors and motor drivers.
5|West Coast Products|wcp|An FRC supplier whose parts also show up in FTC.
6|DigiKey|digi key|An electronics distributor that also supports FIRST teams.
6|SendCutSend|send cut send|Cuts custom metal and plastic plates from a file.`);

P('software', 'Robots & code', 'Name a programming tool, language or library used in FTC.', `
1|Java||The main text language of the FTC SDK.
1|Blocks|block coding,ftc blocks,blockly|Drag-and-drop coding right in the browser.
1|Android Studio||The full editor used by many advanced teams.
2|OnBot Java|onbot,obj|Write Java in a browser, stored on the robot itself.
2|Road Runner|roadrunner|A motion planning library for smooth autonomous paths.
2|Pedro Pathing|pedro|A path follower first developed by FTC team 10158.
2|FTC Dashboard|dashboard|Shows live graphs and lets you tune values on the fly.
3|Kotlin||A modern language that works alongside Java.
3|GitHub|git|Stores code versions so teams can work together.
3|FTC SDK|sdk|The official code that every robot app is built on.
4|FTCLib|ftc lib|A library of commands, controllers and kinematics.
4|OpenCV|open cv,easyopencv,easy opencv|Computer vision for finding colors and shapes.
4|MeepMeep|meep meep|Previews Road Runner paths on a virtual field.
5|EOCV-Sim|eocvsim,eocv sim|Tests vision pipelines on a computer with no robot.
5|VisionPortal|vision portal|The SDK's built-in tool for cameras and AprilTags.
5|TensorFlow|tensor flow,tfod|Used for machine-learning object detection in earlier seasons.
6|NextFTC|next ftc|A newer command-based library written for Kotlin and Java.
6|SolversLib|solvers lib|A maintained library that grew out of FTCLib.
6|Gradle||The build system behind Android Studio projects.
6|Panels|ftc panels|A customizable dashboard for tuning and telemetry.
6|ADB|android debug bridge|Sends code to the Control Hub, even over Wi-Fi.`);

P('electronics', 'Robots & code', 'Name an electronic part used on or with an FTC robot.', `
1|Control Hub|controlhub|The robot's brain. It runs the code and drives motors.
1|Motor|motors,dc motor|Motors run drivetrains, slides and shooters.
1|Servo|servos|Moves to a set angle. Great for claws.
1|Battery|batteries,12v battery|A 12 volt NiMH pack powers the robot.
2|Expansion Hub|expansionhub|Adds more ports for motors, servos and sensors.
2|Driver Hub|driver station,driverhub|The handheld screen that connects gamepads to the robot.
2|Gamepad|controller,controllers,xbox controller,ps4 controller,ps5 controller|Drivers control the robot with up to two of them.
2|Camera|webcam,limelight|Plugs in to give the robot vision.
2|Sensor|sensors,color sensor,distance sensor,touch sensor,imu|Tells the code what is happening around the robot.
3|Power Switch|main switch,switch|Every robot needs one that is easy to reach.
4|LED|leds,led strip,lights,indicator light|Many teams show robot status with lights.
4|Servo Hub|rev servo hub|Adds servo ports with more power.
4|Encoder|encoders,encoder cable|Reports motor or shaft rotation.
5|Servo Power Module|spm|Boosts the voltage and power available to servos.
5|XT30 Cable|xt30,xt30 connector|The yellow power plug used by REV hubs.
5|Fuse|fuses|Protects the battery and wires from a short circuit.
6|Level Shifter|logic level converter|Lets a 5 volt sensor talk to a 3.3 volt port.
6|SPARKmini|spark mini|A small motor controller driven by a servo signal.
6|RS485 Cable|rs485|Carries data between the Control Hub and Expansion Hub.
5|USB Hub|usb|Adds ports for cameras and other devices.
6|Android Phone|phone,phones|From 2015, phones ran robots before the Control Hub.`);

P('cad', 'Robots & code', 'Name a CAD or 3D modeling program.', `
1|Onshape|on shape|Runs in a browser, so a whole team can edit together.
1|Fusion 360|fusion,autodesk fusion|Free for students, and combines CAD with CAM.
1|SolidWorks|solid works|An industry standard used by many engineers.
2|Tinkercad|tinker cad|A friendly first step into 3D design.
2|Inventor|autodesk inventor|Autodesk's mechanical design program.
4|AutoCAD|auto cad|Famous for 2D drawings and laser-cut parts.
4|Blender||Made for art and animation, and great for reveal videos.
4|SketchUp|sketch up|Popular for architecture and quick pit layouts.
4|Creo|ptc creo|PTC's desktop CAD program.
5|FreeCAD|free cad|Free and open source.
5|Solid Edge||Siemens CAD with a free student version.
6|OpenSCAD|open scad|You write code to create shapes.
6|CATIA||Used to design aircraft and cars.
6|Siemens NX|nx|High-end CAD used in aerospace.
6|Rhino|rhino 3d,rhinoceros|Known for smooth curved surfaces.
6|Shapr3D|shapr|Designed to work with a tablet and pencil.`);

P('materials', 'Robots & code', 'Name a material teams build robots out of.', `
1|Aluminum|aluminium,metal|Light, strong and used in most channel.
1|PLA|plastic|The easiest 3D printing filament.
2|PETG||A tougher filament than PLA that bends before it breaks.
2|Polycarbonate|lexan,polycarb|A clear plastic that flexes instead of shattering.
3|TPU|flexible filament|A rubbery filament for grips and wheels.
2|Wood|plywood,mdf|Cheap and quick to laser cut for prototypes.
2|Steel|stainless steel|Used for shafts and screws that take heavy loads.
3|Carbon Fiber|carbon fibre|Very stiff and light, so it is used for plates and tubes.
3|Acrylic|plexiglass|Looks great but can crack on impact.
3|ABS||A strong filament that handles heat.
4|Nylon||A tough filament that suits gears.
5|Delrin|acetal,pom|A slippery plastic for bearings and spacers.
5|HDPE||A slick plastic for guides and ramps.
5|ASA||Like ABS, but it stands up to sunlight.
4|Cardboard||A favorite for the first prototype.
4|Rubber|surgical tubing,silicone|Adds grip to intakes and claws.
6|Garolite|g10,fr4|A fiberglass sheet that is stiff and does not conduct electricity.
6|Titanium||Strong and light, but expensive.`);

P('transmission', 'Robots & code', 'Name a part or method that transfers motion or power.', `
1|Gear|gears,spur gear|Teeth trade speed for torque.
1|Belt|belts,timing belt|Quiet and light, with little slop.
1|Chain|chains|Strong and easy to resize.
2|Pulley|pulleys|Guides string on slides, or drives a belt.
2|Sprocket|sprockets|The toothed wheel that a chain runs on.
2|Axle|shaft,shafts,axles|Carries rotation from motor to wheel.
3|Bevel Gear|bevel gears,miter gear|Turns rotation around a corner.
4|Worm Gear|worm gears,worm drive|Holds its position when the motor stops.
3|Gearbox|planetary gearbox,planetary gear|Stacked gear stages inside most FTC motors.
4|Rack and Pinion|rack|Turns rotation into straight-line motion.
4|Lead Screw|leadscrew,ball screw|A threaded rod that is slow but very strong.
3|String|rope,spool,cable|Strings most linear slides.
4|Bearing|bearings|Lets shafts spin with little friction.
5|Differential|diffy|Combines or splits the motion of two inputs.
5|Linkage|linkages,four bar|Rigid bars that move something along a set path.
5|Coupler|shaft coupler,hub|Joins a shaft to another part.
6|Capstan|capstan drive|Wrapped cable gives smooth motion with no backlash.
6|Ratchet|ratchet and pawl|Allows motion in one direction only.
6|Universal Joint|u joint,cardan|Connects shafts that meet at an angle.
6|Clutch|slip clutch|Slips under too much load to protect parts.`);

P('concepts', 'Robots & code', 'Name a coding or control concept used in autonomous.', `
1|PID|pid control,pidf,pid controller|Corrects error smoothly to reach a target.
1|Odometry|odo,dead wheels|Tracks the robot's position on the field.
2|AprilTag detection|april tag,apriltags,april tag localization|Tags help a robot work out where it is.
2|Computer Vision|vision,object detection,color detection|Finds game pieces with a camera.
2|Encoder|encoders,encoder counts|Measures wheel rotation to drive set distances.
3|State Machine|finite state machine,fsm|Breaks a routine into clear steps.
3|Field Centric Drive|field centric,field oriented|Forward on the stick is always away from the driver.
3|Path Following|path planning,pathing,path follower,trajectory|Drives along a planned curve.
4|Feedforward|feed forward|Predicts the power needed before any error appears.
4|Motion Profile|motion profiling|Plans smooth acceleration and braking.
4|Spline|splines|A smooth curve through several points.
5|Bezier Curve|bezier|Curves shaped by control points, used by Pedro Pathing.
5|Pure Pursuit||Chases a point that moves along the path ahead.
5|Kalman Filter|kalman|Blends noisy sensors into one better estimate.
5|Bulk Reads|bulk read,bulk caching|Reads many sensors at once to speed up the loop.
4|Localization|localisation|Working out position and heading on the field.
5|Inverse Kinematics|kinematics|Finds the joint angles that reach a point.
6|Dead Reckoning||Estimates position from past movement alone.
6|Gain Scheduling||Uses different PID values in different situations.
6|LQR|linear quadratic regulator|Finds an optimal balance between error and effort.
4|Multithreading|threads,threading|Runs tasks at the same time, and needs care.
4|Command Based|command based programming|Organizes code into subsystems and commands.`);

P('wheels', 'Robots & code', 'Name a type of wheel used on robots.', `
1|Mecanum Wheel|mecanum,mechanum|Rollers at 45 degrees allow sideways driving.
1|Omni Wheel|omni,omniwheel|Side rollers let it slip sideways.
3|Traction Wheel|traction,grip wheel,rubber wheel|High grip, but it does not strafe.
3|Compliant Wheel|compliant|Soft wheels that squish around game pieces.
4|Flex Wheel|flex|Flexible spokes make it a good intake wheel.
3|Flywheel|fly wheel,shooter wheel|A spinning wheel that launches game pieces.
4|Dead Wheel|odometry wheel,tracking wheel|Unpowered, used only for measuring movement.
5|Gecko Wheel|gecko|A grippy goBILDA wheel often used in intakes.
4|Pneumatic Wheel|pneumatic,air filled wheel|Air-filled tires that absorb bumps.
5|Colson|colson wheel|A tough solid wheel, common in FRC and combat robots.
5|Caster|caster wheel,castor|Swivels freely to support one end of a robot.
6|Stealth Wheel|stealth|A small, hard-wearing AndyMark wheel.
6|Rhino Wheel|rhino|A chunky goBILDA wheel for rough ground.
5|Swerve Wheel|swerve module,swerve|A wheel that can both steer and drive.`);

P('pit', 'Robots & code', 'Name a tool, supply or item you would find in a team\'s pit.', `
1|Robot|the robot|The star of the pit, usually getting a last-minute fix.
1|Tools|tool,toolbox,tool box|Every team needs a well-organized set.
1|Laptop|computer|For code changes between matches.
2|Battery|batteries|Label them so you always know which is charged.
2|Battery Charger|charger|Keep batteries charging all day long.
2|Hex Key|allen key,allen wrench,hex driver,screwdriver|The most borrowed tool at any event.
2|Zip Ties|zip tie|They fix almost anything for one more match.
2|Banner|poster,trifold,sign|Shows judges and visitors who you are.
2|Buttons|pins,pin,button,stickers|Teams trade these with new friends.
3|Spare Parts|extra parts,spares|Bring a spare of anything that can break.
3|Safety Glasses|goggles,safety goggles|Wear them whenever the robot is being worked on.
2|Snacks|food,candy,water|Fuel for the drive team, where the venue allows food.
3|Portfolio|engineering portfolio,notebook|Keep a copy ready for judge visits.
3|Tape|gaffer tape,duct tape,electrical tape|For wires, labels and emergencies.
4|Robot Cart|cart|Carries the robot safely to the queue.
4|Power Strip|extension cord|Pits usually share a single outlet.
5|Loctite|thread locker,threadlocker|Stops screws shaking loose in matches.
5|Multimeter|volt meter,voltmeter|Finds dead batteries and broken wires.
5|Checklist|pre match checklist|Prevents silly mistakes before a match.
6|Match Schedule|schedule|Tape it up so nobody misses a match.
6|Mascot|costume,mascot costume|Team spirit that people remember.`);

/* ---------- AWARDS AND EVENTS ---------- */

P('awards', 'Awards & events', 'Name an FTC award.', `
1|Inspire Award|inspire|The top award. It goes to a role model team strong in every category.
2|Think Award|think|Recognizes an excellent engineering portfolio.
2|Connect Award|connect|Recognizes real partnerships with the STEM community.
2|Innovate Award|innovate|Recognizes a creative and reliable robot design. Sponsored by RTX.
2|Design Award|design|Balances form, function and appearance across the whole robot.
2|Control Award|control|Recognizes smart use of sensors and software.
3|Reach Award|reach|Recognizes teams that bring new people into FIRST.
4|Sustain Award|sustain|Recognizes planning that keeps a team going for years.
3|Winning Alliance|winning alliance award,winner|Goes to the alliance that wins the final match.
4|Finalist Alliance|finalist alliance award,finalist|Goes to the alliance that reaches the final and comes second.
4|Judges' Choice|judges choice,judge choice|For a standout team that fits no other category.
4|Motivate Award|motivate|A past award, now replaced by Reach and Sustain.
5|Dean's List|deans list|The earlier name of the student leadership honor.
5|Compass Award|compass|Honors a mentor through a student-made video of up to 60 seconds.
6|FIRST Leadership Award|leadership,first leadership|Honors individual students who lead and serve.
6|Promote Award|promote|A past award for a team's one-minute public message video.
6|Digital Animation Award|digital animation,animation|A global award sponsored by WPI.`);

P('portfolio', 'Awards & events', 'Name something teams put in their engineering portfolio.', `
1|CAD|cad drawings,cad models,renders|Shows how the design came together.
1|Outreach|outreach events,community outreach|Shows how a team shares FIRST with others.
1|Robot Design|design,design process,engineering process|Judges look for how and why you built it.
2|Code|programming,software,autonomous|The Control Award needs a summary of your software and sensors.
2|Sponsors|sponsor,fundraising|Shows who supports the team.
2|Team Members|team roster,roster,members,team bio|Use first names and last initials to protect privacy.
2|Pictures|photos,images|Label them so judges know what they are seeing.
2|Prototypes|prototype,iterations,iteration|Shows ideas that changed along the way.
3|Budget|finances,financial plan|Good evidence for the Sustain Award.
3|Strategy|game strategy,game analysis|Explains what your robot aims to do and why.
3|Math|calculations,equations,physics|Showing math behind a choice helps with the Think Award.
4|Lessons Learned|lessons,failures,reflection|Failures count, if you explain what you learned.
3|Goals|team goals,season goals|Clear goals help show a real plan.
4|Timeline|schedule,gantt chart,season plan|Shows how the season was organized.
4|Cover Page|cover|Allowed on top of the 15 pages, and it needs your team number.
5|Test Data|data,testing,graphs|Evidence beats opinion when explaining a choice.
4|Sustainability Plan|sustainability,recruitment|Shows how the team will last.
5|Decision Matrix|trade off matrix,pros and cons,comparison|Scores ideas side by side.
6|SWOT Analysis|swot|Strengths, weaknesses, opportunities and threats.
6|Risk Management|risk,risk plan,risk mitigation|Shows how you prepared for problems.
5|Table of Contents|contents|Optional on the cover page, and it helps judges find things.`);

P('events', 'Awards & events', 'Name a type or level of FTC event.', `
1|Qualifier|qualifiers,qualifying tournament|A one-day tournament that advances teams.
1|World Championship|worlds,first championship,world championships,championship|Held in Houston each April with teams from around the world.
1|Regional Championship|regionals,state championship,states,state,regional|The step before Worlds.
2|League Meet|league meets,meet,meets|A short event with matches but no judged awards.
2|Scrimmage|scrimmages,scrim|An unofficial practice event.
2|Kickoff|season kickoff,game reveal|Every September, when the new game is revealed.
3|League Tournament|league championship|Finishes a league season and advances teams.
4|Premier Event|premier,first premier event|Extra high-level events for teams after the regular season.
5|Super Qualifier|super qualifying tournament,regional super qualifier|An extra step before regionals in some large regions.
5|Super Regional|super regionals|A level between state and Worlds that ended in 2018.
6|Festival of Champions||Held in New Hampshire when there were two championships.
5|Workshop|workshops,training|Regions and teams run these to help others learn.
4|Off-Season Event|off season,offseason,offseason event|Fun competitions after the season ends.`);

P('cities', 'Awards & events', 'Name a city that has hosted the FIRST Championship.', `
1|Houston|houston texas|Hosts the championship today.
3|Detroit|detroit michigan|Co-hosted in 2018 and 2019, when there were two championships.
3|St. Louis|saint louis,st louis,st louis missouri|Hosted from 2011 through 2017.
4|Atlanta|atlanta georgia|Hosted from 2004 through 2010.
5|Orlando|epcot,disney,disney world,orlando florida,lake buena vista|Epcot at Walt Disney World hosted in the 1990s and early 2000s.
6|Manchester|manchester new hampshire,manchester nh|FIRST has its headquarters here, and held its earliest events in New Hampshire.`);

P('volunteers', 'Awards & events', 'Name a volunteer role at an FTC event.', `
1|Referee|ref,refs,referees|Watches matches and calls fouls.
1|Judge|judges|Interviews teams and chooses the judged awards.
2|Head Referee|head ref|Has the final say on match scores and penalties.
2|Robot Inspector|inspector,inspection|Checks that robots are safe and legal.
2|Emcee|mc,announcer,game announcer|Keeps the crowd excited and calls the match.
2|Scorekeeper|score keeper,scorer|Runs the scoring system.
3|Queuer|queue,queuing,match queuer,queuer lead|Makes sure teams reach the field on time.
3|Field Reset|reset,field resetter|Puts every game piece back between matches.
4|FTA|first technical advisor,field technical advisor|The expert on field, robot and connection problems.
4|Judge Advisor|ja|Trains and guides judges, but does not pick winners.
4|Event Director|tournament director,director|Plans and runs the whole event.
4|Check-In|check in,registration,pit admin,pit administration|The first friendly face you meet.
5|Field Supervisor||Keeps matches running smoothly and the field in shape.
5|CSA|control system advisor,control systems advisor|Helps teams fix control system trouble.
4|Photographer|photography,videographer|Captures the day for everyone.
5|DJ|music,audio visual,av|Keeps the energy up with music.
6|Volunteer Coordinator|volunteer manager|Matches every volunteer to a job.
6|Judge Assistant|judge runner|Helps judging stay on schedule.
6|Practice Field Manager|practice field|Shares practice time fairly.`);

P('inspection', 'Awards & events', 'Name something checked at robot inspection.', `
1|Robot Size|size,dimensions,18 inches,18x18x18,sizing|Robots must fit an 18 inch cube at the start.
2|Team Number|team numbers,number|Must be easy for referees to read.
2|Battery|batteries|Only approved batteries are allowed, and they must be secured.
2|Sharp Edges|sharp corners,sharp|Edges must not hurt people or damage the field.
3|Motors|motor,number of motors,motor count|There is a limit on how many you can use.
3|Servos|servo,number of servos,servo count|Servos are limited too, so plan ahead.
3|Power Switch|main switch,switch|Must be labeled and easy to reach.
3|Alliance Marker|alliance markers,alliance sign|Shows red or blue so everyone knows your alliance.
3|Wiring|wires,wire|Wires should be protected and safely connected.
4|Software Version|app version,software,firmware|Old app versions can cause connection trouble.
4|Robot Name|wifi name,wifi,wi fi|The network name must include your team number.
5|Password|wifi password|Default Control Hub passwords must be changed.
5|Extension Limit|extension,horizontal extension|Some seasons limit how far a robot can reach.
5|Legal Parts|illegal parts,cots|Parts must follow the season's rules.
6|Starting Configuration|preload,starting position|The robot must hold itself in its starting shape.
6|Stored Energy|springs,surgical tubing|Springs and tubing must be safe to work around.`);

P('matchday', 'Awards & events', 'Name an FTC match, ranking or playoff term.', `
1|Autonomous|auto|The first 30 seconds, when robots drive themselves.
1|TeleOp|driver controlled,tele op,driver control|The two minutes when drivers take over.
1|Alliance|alliance partner,alliances,partner|Two teams work together in every match.
2|Endgame|end game|The final stretch, when parking or climbing matters most.
2|Alliance Selection|picking,draft|Top teams invite partners for the playoffs.
2|Scouting|scout|Watching other teams to find good partners.
3|Ranking Points|rp,ranking point|Earned by winning and by completing bonus goals.
3|Cycle|cycles,cycle time,cycling|One trip to collect and score.
3|Defense|defence|Legally slowing down the other alliance.
3|OPR|offensive power rating|An estimate of how many points a team adds.
4|Preload|preloads|Game pieces the robot holds at the start.
4|Penalty|foul,fouls,penalties,minor,major|Fouls give points to the other alliance.
4|Captain|alliance captain|The team that leads a playoff alliance.
5|First Pick|1st pick,second pick|The first partner an alliance captain chooses.
5|Tiebreaker|tie breaker,tie|Decides ranking when teams are level.
5|Surrogate|surrogate match|An extra match that does not count for your ranking.
5|Pinning|pin|Trapping a robot for too long is a foul.
6|Randomization|randomize,randomisation|Many games are randomized before autonomous.
6|Strength of Schedule|schedule strength|How tough your random opponents were.`);

/* ---------- TEAMS AND COMMUNITY ---------- */

P('values', 'Teams & community', 'Name a FIRST Core Value or famous FIRST idea.', `
1|Teamwork|team work|We are stronger when we work together.
1|Gracious Professionalism|gp|Compete hard, and treat everyone with respect.
1|Fun||We enjoy and celebrate what we do.
2|Innovation||We use creativity and persistence to solve problems.
2|Inclusion||We respect each other and embrace our differences.
3|Discovery||We explore new skills and ideas.
3|Impact||We apply what we learn to improve our world.
3|Coopertition|cooperation,co opertition|Teams help each other even while they compete.
5|More than Robots|more than robots|FIRST uses this phrase to say it builds people, not just machines.`);

P('resources', 'Teams & community', 'Name a website or online resource for FTC teams.', `
1|YouTube|you tube|Home of reveal videos, tutorials and match footage.
1|Game Manual 0|gm0,game manual zero|A community guide written by experienced teams.
2|Discord|ftc discord|Where thousands of students swap help every day.
2|FTC Docs|ftc docs,ftcdocs|The official guide to the control system and SDK.
2|FIRST Website|first inspires,firstinspires,firstinspires.org|The official home of manuals and season news.
3|FTCScout|ftc scout,ftcscout.org|Looks up team stats, events and records.
3|Reddit|r/ftc,ftc reddit,rftc|The r/FTC community shares questions and robots.
3|GitHub||Many teams publish their robot code here.
3|Chief Delphi|chiefdelphi|A long-running FIRST forum, named after an FRC team.
4|FTC Events|ftc-events,ftc events website|Official schedules, results and rankings.
4|Instagram|insta|Teams share build progress and meet each other.
4|Learn Java for FTC|learn java|A free book by Alan G. Smith.
4|The Orange Alliance|orange alliance,toa|A volunteer-built archive of FTC results.
5|CTRL ALT FTC|ctrlaltftc,control alt ftc|Explains control theory for FTC programmers.
5|FIRST Updates Now|fun,first updates now,funrobotics|A fan-run network with FIRST shows and streams.
5|Open Alliance|ftc open alliance,the open alliance|Teams that share their full build in public.
5|FTC Q&A|q&a,ftc q and a,question and answer|Official answers to rules questions.
6|Twitch||Many events are streamed live here.`);

P('teams', 'Teams & community', 'Name an FTC team (name or number).', `
6|34749 Autonomous Angels|angels,autonomous angels,34749|You found us! We made this game. Thanks for playing.
2|11115 Gluten Free|gluten free,11115|A famous team known for fast, polished robots.
2|11260 Up-A-Creek Robotics|up a creek,up a creek robotics,11260|From Longmont, Colorado. Captain of the 2025 world champion alliance.
3|9794 Wizards.exe|wizards.exe,wizards exe,9794|Known for strong robots and joyful reveal videos.
3|30030 Exodus|exodus,30030|Part of the 2026 world champion alliance.
3|21087 Velocity|velocity,21087|Part of the 2026 world champion alliance.
4|11228 OverClucked Bots|overclucked,overclucked bots,11228|Part of the 2026 world champion alliance.
4|17792 Amigos Droids|amigos droids,17792|Won the 2026 World Championship Inspire Award.
3|16379 KookyBotz|kookybotz,kooky botz,16379|Known for sharing code and coding tutorials.
4|10158 Scott's Bots|scotts bots,scott's bots,10158|The team where Pedro Pathing was first developed.
4|8367 ACME Robotics|acme,acme robotics,8367|The team behind Road Runner and FTC Dashboard.
4|7236 Recharged Green|recharged green,7236|A respected team from earlier seasons.
4|12331 Scarsdale Robo Raiders|scarsdale robo raiders,12331|A New York team that played at the DECODE World Championship.
5|8565 TechnicBots|technicbots,technic bots,8565|A long-running team from Texas.
5|6165 MSET CuttleFish|cuttlefish,mset cuttlefish,mset,6165|A World Championship Inspire finalist from California.
5|7305 Clague GearCats|clague,clague robotics,clague gearcats,gearcats,7305|From Ann Arbor, Michigan. They share game guides with other teams.
5|8393 BrainSTEM|brainstem,giant diencephalic brainstem,8393|A Pittsburgh team with a brainy name.
6|4220 Landroids|landroids,4220|Won the World Championship Inspire Award in the BOWLED OVER! season.
6|3141 Bears|bears,3141|From Mexico City, and a BLOCK PARTY! season award winner.
5|1 Team Unlimited|unlimited,1|They hold the lowest team number in FTC.`);

P('outreach', 'Teams & community', 'Name an outreach activity an FTC team could do.', `
1|Robot Demo|demo,demonstration,robot demonstration,demos|Let people drive the robot and they will remember it.
1|Mentor a Team|mentoring,mentor,mentor fll,mentor fll team,fll mentoring|Helping an FLL team teaches you as much as them.
2|Summer Camp|camp,stem camp,robotics camp|A great way to teach and raise funds together.
2|Workshop|workshops,class,coding class,teach coding|Teach coding, CAD or building to beginners.
2|Social Media|instagram,tiktok,youtube|Reaches people far beyond your town.
2|School Visit|school visits,visit schools,school presentation,presentation|Show younger students what is possible.
3|Library Event|library,library demo|Libraries love hosting hands-on STEM events.
3|STEM Night|stem fair,science fair,maker faire,stem event|Families can try robots together.
3|Start a Team|starting a team,start a new team,start fll team|One of the strongest ways to grow FIRST.
3|Fundraiser|fundraising,bake sale,car wash|Raises money and spreads the word at once.
4|Parade|parades|Robots and team shirts always get noticed.
3|Volunteer|volunteering,volunteer at event,volunteer at fll event|Events cannot run without volunteers.
4|County Fair|fair,state fair,festival,farmers market|A booth here reaches people new to robotics.
4|Scrimmage|host a scrimmage,host an event,host event|Gives nearby teams a chance to practice.
5|Food Drive|donation drive,community service,book drive|Service shows FIRST values beyond robots.
5|Hospital Visit|hospital,childrens hospital,senior center,nursing home|Brings robots to people who cannot come to you.
5|Webinar|online workshop,online class,virtual workshop|Connects you with teams in other countries.
5|Newsletter|blog,website|Keeps sponsors and families up to date.
6|Meet a Politician|politician,government,advocacy,mayor,congress|Advocacy can bring STEM funding to schools.
6|Podcast|podcasts|Share your team's story in your own words.
6|Company Tour|company visit,visit a company,visit sponsor,sponsor visit|Meet engineers and learn from professionals.`);

P('programs', 'Teams & community', 'Name another robotics competition or program besides FTC.', `
1|FIRST Robotics Competition|frc|The FIRST program with the largest robots.
1|FIRST LEGO League|fll,lego league,fll challenge|LEGO robots, innovation projects and Core Values.
1|VEX Robotics|vex,vex v5,v5rc,vrc|FTC began as the FIRST Vex Challenge.
2|BattleBots|battle bots,combat robotics,combat robots|Fighting robots on television.
3|VEX IQ|viq|VEX's plastic snap-together program for younger students.
4|FLL Explore|explore,fll jr,fll junior|FIRST LEGO League for early elementary students.
5|FLL Discover|discover|The youngest FIRST program, for preschool and kindergarten.
4|FIRST Global|first global challenge|One team from each country competes together.
4|World Robot Olympiad|wro|An international contest held in dozens of countries.
4|RoboCup|robo cup,robocup junior|Robots play soccer. The dream is to beat human champions.
5|BEST Robotics|best|A free US competition where every team gets the same kit.
5|Botball|bot ball|Fully autonomous robots, with no driver control.
5|SeaPerch|sea perch|Students build underwater vehicles.
5|MATE ROV|mate|Underwater robots that solve ocean tasks.
5|Science Olympiad|robot tour,scioly|Includes robot and engineering events.
6|Zero Robotics||Student code runs on robots aboard the Space Station.
6|RoboSub|robo sub|Autonomous underwater robots built by students.
6|Micromouse|micro mouse|Tiny robots race to solve a maze.
6|VEX U|vexu|The VEX competition for college teams.`);

P('roles', 'Teams & community', 'Name a role or job on an FTC team.', `
1|Driver|drivers,robot driver|Controls the robot with a gamepad.
1|Programmer|coder,software,programming,coding,software lead|Writes the autonomous and driver code.
1|Builder|build,hardware,mechanical,build lead|Assembles and repairs the robot.
1|Captain|team captain,leader,president|Keeps everyone moving toward the same goal.
2|Coach|coaches|Supports the team, and must keep things safe.
2|Mentor|mentors|Shares real-world experience.
2|CAD Designer|cad,designer,cad lead,design|Models the robot before it is built.
2|Outreach Lead|outreach,outreach coordinator|Plans events that share FIRST.
3|Drive Coach|drive team coach,field coach|Watches the field and calls the plays.
3|Human Player|human players|Handles game pieces from outside the field.
3|Scout|scouts,scouting,scouting lead|Collects data on other teams.
3|Notebooker|portfolio lead,notebook,documentation,portfolio|Keeps the record that judges read.
4|Business Lead|business,finance,treasurer,fundraising|Handles money and sponsors.
4|Media Lead|media,social media,social media manager,videographer,photographer|Shares the team's story.
4|Electrician|wiring,electrical,electrical lead|Keeps wires neat and connections solid.
5|Strategist|strategy,strategy lead|Works out the best way to score.
5|Web Designer|webmaster,web developer,website|Builds the team website.
5|Safety Captain|safety,safety lead|Makes sure everyone wears glasses.
5|Pit Crew|pit,pit lead|Gets the robot ready between matches.
6|Mascot|mascots|Brings the spirit, often in a costume.
6|Alumni|alumnus,alum|Past members who come back to help.`);
