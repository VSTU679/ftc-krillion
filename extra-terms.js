// More accepted answers for prompts that already exist. No new prompts here, so the daily order stays the same.
// ADD('id', `rarity|Answer|other spellings|fact`) adds new answers.
// ALSO('id', { 'Answer': 'more spellings' }) teaches an old answer new spellings.
// Load this after data-questions.js and before game.js.

function ALSO(id, more) {
  const p = PROMPTS.find(p => p.id === id);
  for (const [name, list] of Object.entries(more)) {
    const a = p.answers.find(a => a.name === name);
    if (a) a.alias.push(...list.split(',').map(s => s.trim())); else console.warn('ALSO: no answer called', name, 'in', id);
  }
}

/* ---------- ROBOT PARTS ---------- */

ADD('drivetrain', `
4|Two Wheel Drive|2wd,2 wheel drive|Two powered wheels, usually with casters or omnis holding up the other end.
5|Three Wheel Holonomic|3 wheel holonomic,killough,killough drive|Three omni wheels set 120 degrees apart.
5|Crab Drive|crab|An early kind of swerve where all the wheels turn together.
6|Ackermann Steering|ackerman,ackermann,car steering|The way a car steers. Rare in FTC because it cannot turn in place.
6|Mecanum-Tank Hybrid|hybrid drive,hybrid,tilt drive|Switches between mecanum and traction wheels.
6|Diamond Drive|diamond|Four omni wheels in a diamond shape.`);

ADD('sensors', `
4|Lidar|laser scanner|Measures distance by timing reflected light.
4|Voltage Sensor|battery voltage sensor,voltage|Built into the hubs, so code can read the battery.
5|Proximity Sensor|proximity,presence sensor|Notices when something is close without touching it.
5|Hall Effect Sensor|hall effect,hall sensor|Detects a magnet. Magnetic limit switches use one.
5|Compass Sensor|magnetometer,compass|Senses magnetic fields, which motors make tricky.
5|Dead Wheel Encoder|odometry pod,odometry pods,odometry sensor|An encoder on an unpowered wheel that tracks movement.
6|Temperature Sensor|thermometer,temperature|Handy for noticing a motor that is running hot.
6|Brushland Color Rangefinder|brushland,color rangefinder,brushland labs|A fast color and distance sensor used by many FTC teams.
6|Load Cell|force sensor,pressure sensor|Measures how hard something is being pushed.
6|Microphone|sound sensor|Turns sound into a signal.`);

ADD('mechanisms', `
4|Bucket Lift|bucket elevator|Carries pieces up in a bucket.
4|Belt Drive|belts|Moves power from a motor to somewhere else on the robot.
4|Sweeper|brush,broom|Pushes pieces along the floor or into the robot.
5|Ramp|chute|Lets gravity do the work of moving game pieces.
5|Trigger|sear|Holds a launcher back until it is time to fire.
5|Latch|lock|Holds a mechanism in place without using a motor.
5|Ratchet|ratcheting winch|Lets a hang hold after the power goes off.
5|Counterbalance|counterweight,gas spring|Makes a heavy arm easier to lift.
5|Double Reverse Four Bar|dr4b,double four bar,reverse four bar|Stacks linkages to reach very high.
5|Active Hooks|pto hang,hang hooks|Hooks that move to pull the robot up.
6|Six Bar|6 bar,six bar linkage|A linkage with more reach than a four bar.
6|Puncher|linear puncher|Launches pieces by hitting them with a spring-loaded rod.
6|Pantograph|parallel linkage|A linkage that copies motion at a new size.
6|Zipper Mast|telescoping mast|Zips a pole together as it goes up.
6|Tape Measure Lift|tape measure,tape measure hang|A steel tape measure used as a reaching arm.`);
ALSO('mechanisms', { 'Claw': 'pincher,pincers,grabber claw,servo claw', 'Shooter': 'fly wheel,dual flywheel,launching mechanism,ball launcher', 'Linear Slide': 'viper slides,misumi slides,vertical slides,horizontal slides,extendo', 'Intake': 'surgical tubing intake,compliant wheel intake,spinner', 'Drivetrain': 'mecanum,drive base,drivebase', 'Hanger': 'hang mechanism,lifter' });

ADD('electronics', `
3|USB-C Cable|usb c,charging cable|Charges the Driver Hub and connects laptops to the Control Hub.
4|Battery Charger|charger|Keeps your 12V packs ready between matches.
4|Wires|wire,cable,cables|The parts most likely to come loose before a match.
4|Motor Controller|motor driver|Controls how much power a motor gets. Control Hubs have four built in.
5|OTG Cable|otg|Connects USB devices to a phone or tablet.
5|Voltmeter Display|voltmeter,multimeter|Shows the battery voltage at a glance.
5|Ferrite Choke|ferrite bead,ferrite|Clips around a cable to cut electrical noise.
5|Grounding Strap|resistive grounding strap,ground strap|Gives static a safe path to the robot frame.
5|Pinpoint Odometry Computer|pinpoint,odometry computer|Tracks the robot's position by reading odometry pods and an IMU.
6|Blinkin LED Driver|blinkin,led driver|A REV controller for LED strips.
6|I2C Multiplexer|multiplexer,mux,i2c mux|Lets one I2C port talk to several matching sensors.
6|Prism LED Driver|gobilda prism,prism|A goBILDA controller for LED light effects.`);

ADD('actuators', `
2|Servo|standard servo,servos|Turns to an exact position when told to.
2|DC Motor|motor,brushed motor,motors|FTC robots may use up to eight of them.
4|goBILDA Torque Servo|torque servo 2000,2000 series servo,gobilda 2000|Slower than the speed version, but stronger.
5|Studica Maverick|maverick,studica motor|A 12V motor used in FTC and other programs.
5|Savox Servo|savox|A servo brand from the RC car world.
6|Linear Servo|linear actuator,actuonix|Pushes in and out where a normal servo would spin.`);

ADD('wheels', `
3|goBILDA Wheel|gobilda wheels|The hub patterns make them easy to bolt on.
4|Plaction Wheel|plaction|A plastic wheel with grippy tread from AndyMark.
4|Tank Tread|tread,treads,track|A belt that works like one very long wheel.
5|3D Printed Wheel|printed wheel,custom wheel|Often printed with a TPU tire.
5|LEGO Wheel|lego tire|Great on an FLL robot, less great on an FTC robot.
6|Star Wheel|star,paddle wheel|Flexible points sweep pieces in.
6|Mini Mecanum|small mecanum,96mm mecanum,104mm mecanum|A smaller wheel leaves more space inside the robot.`);

ADD('transmission', `
2|Motor|motors|Where the motion starts.
3|HTD Belt|htd,htd5,gt2,gt2 belt|Round teeth stop the belt from slipping.
4|Hex Shaft|hex axle,rex shaft,d shaft|Flat sides stop parts from spinning on it.
4|Idler|idler gear,tensioner,chain tensioner|Keeps a chain or belt tight.
4|Crown Gear|crown|Turns motion by 90 degrees.
5|Helical Gear|helical|Angled teeth make it smoother and quieter.
5|Flywheel|fly wheel|Stores energy as it spins.
5|Crank|crank arm,crank slider|Turns spinning into back-and-forth motion.
6|Cam|cam and follower,cams|An odd-shaped wheel that pushes something as it turns.
6|Cycloidal Drive|cycloidal|Packs a big reduction into a small space.
6|Harmonic Drive|strain wave|Uses a flexing gear to get almost no backlash.
6|Geneva Drive|geneva mechanism|Turns steady spinning into steps.
6|Bowden Cable|bowden,bike cable|A cable in a tube, like on a bike brake.
6|Power Take-Off|pto|Sends drivetrain power to another mechanism.`);

ADD('materials', `
3|Plastic Sheet|plastic sheets|Cuts quickly with a knife, saw or router.
4|Latex Tubing|latex|Stretchy tubing used in intakes.
4|3D Printer Filament|filament|The most common way to make a custom part.
4|Aluminum Extrusion|extrusion,80/20,8020,t slot|Bars with slots, so parts can slide anywhere.
4|U-Channel|channel,u channel,gobilda channel|Aluminum folded into a U with a grid of holes.
4|Zip Ties|zip tie|Technically a fastener, honestly a building material.
5|PVC|pvc pipe|Cheap pipe that is easy to cut.
5|PEEK||A costly plastic that handles heat and force.
5|Coroplast|corrugated plastic|The light plastic in yard signs.
5|Sorbothane|grip tape,friction tape|Adds grip or soaks up shock.
5|Fiberglass|glass fiber,fibreglass|Glass threads held in resin.
5|Teflon|ptfe|A very slippery plastic.
6|Magnesium||Even lighter than aluminum.
6|Onyx|markforged onyx|Nylon mixed with chopped carbon fiber.
6|Carbon Steel|chromoly,4130|Stronger than aluminum, and nearly three times as heavy.`);

ADD('fasteners', `
2|Washer|washers,lock washer|Spreads out the force of a bolt.
3|Socket Head Screw|socket head cap screw,shcs|Has a hex hole in the top, so it fits in tight spots.
3|M4 Screw|m4,m4 bolt|The usual screw size in the goBILDA system.
3|M3 Screw|m3,m3 bolt|The usual screw size in REV's 15 mm system.
4|Button Head Screw|button head|A low, rounded head.
4|Nail|nails|Fine for a game table, not for a robot.
4|String|rope,twine,paracord|Old school, but it works.
5|Hose Clamp|pipe clamp|A metal band that tightens with a screw.
5|Loctite|threadlocker,thread locker|Stops vibration from loosening your screws.
5|Rubber Band|rubber bands,elastic|A quick fix that is also a spring.
5|Hinge|hinges|Holds two parts together but lets them swing.
6|Key|keyway,shaft key|A small bar that locks a gear to its shaft.
6|Dovetail Joint|dovetail,finger joint|Parts shaped to lock together.
6|Press Fit|interference fit|So tight that friction does the holding.`);

ADD('tools', `
2|Scissors|knife,box cutter,utility knife|For tape, tubing and stubborn packaging.
2|Computer|laptop,cad software|Every custom part starts here.
3|Drill Bits|drill bit|They always vanish in the size you need.
3|Jigsaw|jig saw|Cuts curves in wood and plastic.
3|Table Saw|circular saw,miter saw,chop saw|Fast straight cuts. Always use one with an adult.
3|Safety Glasses|goggles|The first tool you should pick up.
4|Belt Sander|bench sander|Shapes parts quickly.
4|Hot Glue Gun|glue gun|Great for prototypes.
4|Flush Cutters|wire cutters,snips,side cutters|Cleans up zip ties and 3D prints.
4|Square|combination square,speed square|Checks that a corner is really 90 degrees.
4|Hole Saw|hole cutter,hole punch|Cuts large round holes.
5|Center Punch|punch|Makes a dent so the drill does not wander.
5|Sheet Metal Brake|metal brake,bending brake|Bends metal in a straight line.
5|Arbor Press|press|Pushes bearings into place.
5|Grinder|angle grinder,bench grinder|Removes metal fast, with sparks.
5|Vinyl Cutter|cricut|Makes stickers and robot numbers.
6|Plasma Cutter|plasma|Cuts metal with very hot gas.
6|Reamer|reamers|Makes a hole exactly the right size.
6|Welder|tig welder,mig welder|Melts metal parts together.
6|Injection Molder|injection molding|Makes the same plastic part over and over.`);

ADD('gears', `
3|Pinion and Rack Set|steering gear|Turns spinning into a straight line.
4|Hub Gear|hub mount gear|Bolts straight onto a hub.
4|Plastic Gear|3d printed gear,nylon gear|Quiet and light, but it wears faster.
4|Driven Gear|output gear,follower gear|The gear that gets turned.
4|Drive Gear|driver gear,input gear|The gear that does the turning.
5|Spiral Bevel Gear|spiral bevel|Curved teeth make it run smoothly.
5|Sector Gear|sector|Has teeth on only part of its edge.
6|Screw Gear|crossed helical gear,crossed helical|Two helical gears meeting at an angle.
6|Non-Circular Gear|elliptical gear,oval gear|Changes speed as it turns.
6|Magnetic Gear|magnetic|Turns without the teeth ever touching.`);

ADD('connectors', `
3|USB-B|usb b|The square plug on many printers.
4|XT90|xt 90|A larger relative of the XT60.
4|Deans Connector|deans,t plug|A small T-shaped power plug from RC cars.
4|Alligator Clip|alligator clips,crocodile clip|Grabs on for quick tests.
5|Ring Terminal|ring terminals,spade connector,fork terminal|Crimps onto a wire and bolts down.
5|DisplayPort|display port|Another way to connect a monitor.
5|Solder Joint|solder|Not a plug, but it holds.
6|Molex|molex connector|A connector family found in PCs and robots.
6|Qwiic|stemma qt,qwiic connector|SparkFun's small I2C plug.
6|Banana Plug|banana|Found on multimeter leads.`);

ALSO('ports', { 'I2C': 'sensor port,imu port,color sensor port', 'Digital': 'touch sensor port,limit switch port', 'Motor': 'jst vh,dc motor', 'Power': 'power port,xt 30' });
ADD('ports', `
4|Status LED|led|Not really a port, but the light tells you how the hub is doing.
5|Micro USB|mini usb|Expansion Hubs use a small USB port.
6|Wi-Fi Antenna|antenna|The hub's link to the Driver Hub.`);

ADD('inspection', `
3|Wheels|wheel damage|Wheels must not damage the field tiles.
4|Main Battery Mount|battery mount,battery secured,battery holder|A loose battery can end your match early.
4|Emergency Stop|stop button|Inspectors want to know the robot stops when it should.
4|Moving Parts|moving mechanisms,range of motion|They watch each mechanism move.
4|Wire Insulation|exposed wires,wire management,insulation|Bare wires can short out.
5|LEDs|lights,light source|Bright lights must not distract anyone.
5|Sponsor Logos|decorations,flags|Decorations are fine if they are safe.
5|Power Module|servo power module|Extra electronics have to be on the legal list.
6|Field Damage|field safety|Robots must not leave marks or scratches.
6|Self Inspect Screen|self inspection,self inspect|The Driver Hub has a screen that checks your setup.`);

/* ---------- CODE ---------- */

ADD('software', `
4|Limelight Web Interface|limelight dashboard,limelight pipeline,limelight software|Set up camera pipelines in a browser.
4|AutoTune|pedro tuner,tuning opmode|Runs the robot to find its own settings.
4|Discord|ftc discord|Not a coding tool, but it is where the answers are.
5|FTC Robot Controller App|robot controller,ftc robot controller,robotcontroller|The app that runs your OpModes.
5|Notepad++|notepad,notepad plus plus,sublime text|A simple text editor.
5|JavaScript|js|Used behind the scenes in some web tools.
5|Desmos|desmos graphing calculator|Great for drawing curves and checking math.
6|PhotonVision|photon vision|Free vision software from the FRC world.
6|Koala Log|koalalog|A logging tool for Java robot code.
6|MATLAB|simulink|Engineers use it to design control systems.
6|Cursor|ai code editor|A code editor with AI built in.`);

ADD('concepts', `
3|Proportional Control|p controller,p control,proportional|The P in PID: a bigger error gives a bigger push.
3|Feedback Loop|closed loop,closed loop control,feedback control|Checks a sensor and corrects as it goes.
3|Coordinates|coordinate system,field coordinates,pose|An x, a y and a heading tell the robot where it is.
3|Heading Lock|heading correction,heading hold|Keeps the robot facing one way.
4|Open Loop Control|open loop,time based,timed auto|Acts without checking a sensor.
4|Tuning|pid tuning,tune pid|Changing numbers until the robot behaves.
4|Bang-Bang Control|bang bang,bang bang controller|Full power below the target, and off or holding above it.
4|Voltage Compensation|battery compensation,voltage comp|Makes the robot act the same on a tired battery.
4|Auto Aim|auto align,auto alignment,target tracking,turret tracking|Uses a sensor to point at a target.
4|Debouncing|debounce,edge detection,rising edge detector|Makes one button press count once.
4|Trapezoidal Profile|trapezoid profile,trapezoidal motion profile|Speeds up, cruises, then slows down.
5|Gravity Compensation|gravity feedforward|Adds just enough power to hold an arm up.
5|Relocalization|relocalize,pose reset|Fixes drift by looking at something known, such as an AprilTag.
5|Object Oriented Programming|oop,classes,inheritance|Keeps robot code in neat, reusable pieces.
5|Homography||Turns a point in a camera image into a spot on the floor.
5|Obstacle Avoidance|collision avoidance|Finding a path that does not hit things.
6|Particle Filter|monte carlo localization,mcl|Makes many guesses about position and keeps the best ones.
6|Guiding Vector Field|gvf,vector field|Pushes the robot back toward its path from anywhere.
6|S-Curve Profile|s curve,jerk limiting|Smooths out acceleration as well as speed.
6|Anti-Windup|integral windup,windup|Stops the I in PID from growing too large.
6|Model Predictive Control|mpc|Plans ahead and picks the best next move.`);
ALSO('concepts', { 'Field Centric Drive': 'field oriented drive,field centric driving', 'State Machine': 'state machines,finite state machines', 'PID': 'pid loop,pids,proportional integral derivative', 'Odometry': 'odometry pods,two wheel odometry,three wheel odometry' });

ADD('sdk', `
3|Gamepad Buttons|gamepad1.a,right bumper,left stick y,gamepad1.left_stick_y|Every button is a value that your code can read.
4|init|init()|Runs once when the driver presses INIT.
4|loop|loop()|Runs over and over in an iterative OpMode.
4|idle|idle()|Lets other tasks run for a moment.
4|isBusy|is busy,isbusy()|True while a motor is still heading to its target.
4|RUN_WITHOUT_ENCODER|run without encoder|Sends raw power to the motor.
4|Limelight3A|limelight|The SDK class for the Limelight 3A camera.
5|init_loop|init loop|Repeats after INIT, until start.
5|HuskyLens|husky lens|The SDK has a driver for this camera.
5|getRuntime|get runtime,resetruntime|Tells you how long the OpMode has been running.
5|setPIDFCoefficients|pidfcoefficients,pidf coefficients,set pidf coefficients|Changes a motor's built-in speed control.
5|AnalogInput|analog input|Reads a voltage from an analog port.
5|DigitalChannel|digital channel|Reads or sets a digital port.
5|Servo.Direction|servo direction,scalerange,scale range|Flips or limits how a servo moves.
6|OpModeManager|op mode manager,opmoderegistrar|Works behind the scenes to list your OpModes.
6|YawPitchRollAngles|yaw pitch roll,getyaw|Holds the three angles from the IMU.
6|RevHubOrientationOnRobot|hub orientation|Tells the IMU which way the hub is mounted.
6|Blinker|setconstant|Controls the light on a hub.
6|@Config|config|Lets FTC Dashboard change values live.`);

ADD('java', `
2|ArrayList|array list,list|A list that can grow.
2|Array|arrays|A row of values with a fixed size.
3|System.out.println|println,print,system.out|Prints text, but on a robot you want telemetry.
3|Object|objects|Something built from a class.
3|Method|function,methods|A named block of code you can call.
4|Math|math.abs,math.pi|A class full of handy math.
4|HashMap|map,hash map|Looks up values by key.
5|Override|@override|Says that you are replacing a method on purpose.
5|Lambda|lambda expression|A tiny function without a name.
5|assert|assertion|Checks that something is true while testing.
5|record||A short way to make a class that only holds data.
6|yield||Hands back a value from a switch expression.
6|strictfp||Once made decimal math match on every computer.
6|sealed|permits|Limits which classes may extend this one.
6|native||Marks a method written in another language.
6|goto|const|Reserved by Java but never used.`);

ADD('git', `
3|Code Review|review,approve|A teammate checks your changes first.
3|GitHub Pages|pages|Free websites. FTCILLION runs on it.
4|Collaborator|contributor,contributors|Someone who can add to the repo.
4|Commit Message|message|A note about what you changed and why.
4|Config|git config|Where Git stores your name and email.
4|HEAD||The commit you are on right now.
5|Codespaces|github codespaces|A coding computer in your browser.
5|License|mit license|Tells people what they may do with your code.
5|Actions Secret|secrets|Hides passwords from your code.
6|Submodule|submodules|A repo inside another repo.
6|Reflog|ref log|A safety net for lost commits.
6|Squash|squash and merge|Turns many commits into one.
6|Worktree|git worktree|Lets you open two branches at once.`);
ALSO('git', { 'Remote': 'git remote', 'Push': 'git push', 'Pull': 'git pull', 'Clone': 'git clone', 'Commit': 'git commit', 'Merge': 'git merge', 'Branch': 'git branch', 'Rebase': 'git rebase', 'Diff': 'git diff' });

/* ---------- MAKING AND CAD ---------- */

ADD('cad', `
4|Fusion Electronics|eagle,autodesk eagle|For designing circuit boards.
5|KiCad|ki cad|Free software for circuit boards.
5|3ds Max|3dsmax,autodesk 3ds max|More for games and films than for robots.
5|Maya|autodesk maya|An animation tool that also models.
5|Revit|autodesk revit|For designing buildings.
6|Alibre|alibre design|A smaller, lower-cost CAD program.
6|LEGO Studio|bricklink studio,studio,ldraw|CAD for LEGO builds.
6|Plasticity||A newer modeling tool for artists.
6|ZBrush|z brush|Digital sculpting.
6|CadQuery|cad query|Makes models with Python code.`);

ADD('cadfeatures', `
2|Part Studio|part,parts|Where parts are drawn in Onshape.
2|Move|rotate,translate,transform|Puts a part where you want it.
3|Trim|extend|Cuts off the extra bit of a line.
3|Cut|remove,extruded cut|Takes material away.
3|Origin|axis,axes|The zero point of the model.
4|Split|split part|Turns one part into two.
4|Thicken||Turns a surface into something solid.
4|Text|engrave,emboss|Adds letters to a part.
4|Configuration|configurations|One part with many sizes.
4|Exploded View|explode|Shows how an assembly comes apart.
4|Version History|versions,history|Lets you go back to an older design.
5|Helix|thread,spiral|A curve like a spring or a screw thread.
5|Mass Properties|mass,weight|Shows how heavy a part will be.
5|Frame|frames,beam|Builds structures from tubes and beams.
5|Interference Detection|interference,collision detection|Finds parts that overlap.
6|Mate Connector|mate connectors|How Onshape lines up two parts.
6|Derived|derive,in context|Uses one part to help build another.`);

ADD('printing', `
2|Print Time|time|Always longer than you hoped.
3|Overhang|overhangs,bridging,bridge|Plastic printed over nothing but air.
3|G-Code File|gcode file,3mf|The instructions for the printer.
3|Z Offset|z height,nozzle height|How far the nozzle sits from the bed.
4|Flow Rate|flow,extrusion multiplier|How much plastic comes out.
4|Under Extrusion|under extruding,underextrusion|Too little plastic leaves gaps.
4|Over Extrusion|over extruding,overextrusion|Too much plastic leaves blobs.
4|Top Layers|bottom layers,top surface|The solid skin of a print.
4|Benchy|3dbenchy,calibration cube|A little boat for testing printers.
4|Enclosure|enclosed printer|Keeps ABS warm so it does not crack.
5|Tree Supports|tree support,organic supports|Supports that grow like branches.
5|Bowden Tube|bowden,ptfe tube,direct drive|Guides filament to the hot end.
5|Ghosting|ringing,vibration|Ripples near sharp corners.
5|Blobs|zits,oozing,ooze|Small bumps where plastic leaked.
6|Pressure Advance|linear advance|Fixes corners by predicting pressure in the nozzle.
6|Purge Tower|prime tower,wipe tower,poop|Plastic wasted on color changes.
6|Delamination|layer separation,layer splitting|When the layers peel apart.
6|Resonance Compensation|input shaping|Cancels shaking so that printers can go fast.`);

ADD('printers', `
5|Kobra|anycubic kobra|A budget-friendly Anycubic line.
5|Phrozen||Makes resin printers.
5|Dremel|dremel digilab|Yes, the rotary tool company made printers too.
5|XYZprinting|xyz printing,da vinci printer|Made beginner printers for schools.
5|Toybox|toy box|A small printer for kids.
6|KINGROON|king roon|One of many small, low-cost brands.
6|Peopoly||Makes large resin printers.
6|FLSUN|fl sun|Known for fast delta printers.
6|RepRap|rep rap|The open project that kicked off home 3D printing.
6|EOS||Makes industrial metal printers.`);

/* ---------- EVENTS, TEAMS AND PEOPLE ---------- */

ADD('pit', `
3|Water Bottle|water bottles,drinks,cooler|Long days need water.
3|Tablecloth|table cloth|Makes a folding table look official.
3|3D Prints|3d printed parts,giveaways,swag|Popular things to hand out.
3|Backpack|backpacks,bags,storage bins,bins|Where everything ends up.
4|Lights|string lights,led lights|Helps people spot your pit.
4|TV|monitor,screen,tv screen|Shows your robot video on a loop.
4|Whiteboard|white board,clipboard,notepad|For match plans.
4|Marker|markers,pen,pens,sharpie|You will need one, and it will be missing.
4|Team Shirts|shirts,jerseys,uniform|So judges know who is who.
4|Soldering Iron|solder|Check the event rules before you plug one in.
4|Speaker|music,speakers|Keep it low so people can hear match calls.
5|Paper Towels|wipes,cleaning supplies,hand sanitizer|For wheels, hands and spilled drinks.
5|Fire Extinguisher|sand bucket|Good to know where the nearest one is.
5|Sponsor Board|sponsors,sponsor poster|A thank-you to the people who paid for the robot.
5|Spare Servo|servos,extra servos,spare motor|The part you hope you will not need.
5|Phone Charger|phone chargers,power bank|Scouting apps drain phones.
6|Fidget Toys|cards,board game,uno|For the long wait before finals.
6|Robot Stand|stand,robot lift|Lifts the wheels so you can test safely.
6|Lanyard|lanyards,pin board|Trading pins is half the fun.`);
ALSO('pit', { 'Tools': 'drill bits', 'Snacks': 'chips,goldfish,granola bars,pizza', 'Hex Key': 'allen wrenches,hex keys,allen keys' });

ADD('portfolio', `
2|Robot Photos|robot pictures,robot image|Judges remember a robot they can see.
3|Community Impact|impact,volunteering|Shows how your team helps others.
3|Autonomous Paths|auto paths,auto routes,path diagram|A drawing of each route says more than a paragraph.
3|Sensors|sensor list,limelight,odometry|The Control Award asks what they do.
4|Awards Won|awards,achievements,history|Good news belongs on the page.
4|Training Plan|training,onboarding,teaching new members|Shows that the team will last.
4|Materials|parts list,bill of materials,3d printed parts|What the robot is made of.
4|Quotes|testimonials,feedback|Kind words from people you helped.
4|Social Media|instagram,website|Shows how many people you reach.
5|Gear Ratios|torque calculations,gear ratio|A favorite of judges who like math.
5|Meeting Notes|meeting log,notebook pages|Proof of the process.
5|Match Data|scouting data,scouting,match results|Numbers from real matches.
5|Awards Checklist|award criteria,rubric|Helps judges find what they need.
6|QR Code|qr codes|Judges will not scan it, so put the content on the page.
6|AI Credit|citations,credits,references|If AI helped write it, the manual asks you to say so.`);

ADD('volunteers', `
3|Timekeeper|timer|Keeps the event on schedule.
3|Concessions|food volunteer,concession stand worker|Runs on coffee and pizza.
4|Pit Runner|runner,pit crew|Finds teams that are late for a match.
4|Greeter|front desk,information desk|The first friendly face of the day.
4|Setup Crew|set up crew,tear down crew,setup and teardown|Builds the field and packs it up again.
4|Safety Manager|safety,safety volunteer,first aid,medic|Watches for tripping hazards and missing glasses.
5|Lead Inspector|lead robot inspector|Settles tough inspection questions.
5|Field Technician|technician|Fixes field parts between matches.
5|Security|crowd control,crowd manager|Keeps walkways clear.
6|Line Manager||Keeps the match lines moving.
6|Interpreter|translator,sign language interpreter|Makes sure everyone can follow along.`);

ADD('matchday', `
2|Driver|drivers,drive team|Two drivers can control one robot.
2|Drive Coach|coach|Calls the plan during the match.
2|Queue|queuing,queueing|Where teams wait for their match.
3|Buzzer|end buzzer,final buzzer|Whatever is still in the air might count.
3|Countdown|3 2 1 go,three two one|The loudest three seconds of the match.
3|Upset|underdog|When the lower seed wins.
3|Human Player|human player station|Handles game pieces from outside the field.
4|Schedule|match schedule|The list that everyone keeps checking.
4|Transition|transition period|The short gap between autonomous and TeleOp.
4|Qualification Points|advancement points,advancement|Help decide who moves on.
4|Average|average score|Smooths out one lucky match.
4|Autonomous Bonus|auto bonus,auto points|Points before the drivers touch a controller.
5|No Show|no-show|A team that never made it to the field.
5|Do Not Pick|dnp,do not pick list,pick list|A list scouts keep to themselves.
5|Descoring|descore|Taking points away from the other side, when the rules allow it.
5|Decline|declined|Turning down an alliance invitation.
6|DPR|defensive power rating|Estimates how much a team gives up.
6|EPA|expected points added,epa rating|Estimates how many points a team adds.
6|CCWM|calculated contribution to winning margin|OPR minus DPR.
6|Bye|bye round|A free pass to the next round.`);

ADD('events', `
2|Practice Day|practice event,practice match|A low-stress day to fix things.
3|Invitational|invitationals|An extra event that teams are invited to.
4|Demo Event|exhibition,demonstration|Shows robots to people who have never seen one.
5|Post-Season Event|post season|Matches after the season is over.
5|Rookie Event|rookie day|Made for first-year teams.
6|Maryland Tech Invitational|mti|A well-known summer event for strong FTC teams.
6|Chezy Champs|chezy|A famous FRC off-season event.
6|European Premier Event|european championship|A premier event outside the United States.`);

ADD('roles', `
4|Assembler|assembly,assembly lead|Puts the CAD into real life.
4|Tool Manager|tool lead,shop manager|Knows where the hex keys are.
4|Autonomous Programmer|auto programmer,autonomous lead|Writes the first 30 seconds of every match.
4|TeleOp Programmer|teleop lead|Makes the robot nice to drive.
5|Vision Lead|vision programmer|Teaches the robot to see.
5|Historian|archivist|Saves the photos and stories.
5|Snack Manager|snack lead,food manager|An underrated job.
5|Recruiter|recruitment,recruitment lead|Finds the next set of teammates.
6|Button Maker|pin designer|Makes the pins everyone wants to trade.
6|Parent Volunteer|parent,parents,driver parent|Drives, feeds and cheers for the team.
6|Judge Prep Coach|practice judge|Asks the hard questions before the judges do.`);

ADD('failures', `
2|Forgot to Charge|forgot to charge battery,uncharged battery,forgot battery|It happens to every team once.
3|Wheel Falls Off|wheel comes off,wheel breaks,lost wheel|Check your set screws.
3|Driver Error|driver mistake,human error,misclick|Practice fixes most of this.
3|Intake Fails|intake breaks,intake doesnt work,intake stops|No pieces in means no points out.
3|Shooter Misses|missed shots,shooter jam,inaccurate shooting,missing shots|Speed, angle or battery is usually to blame.
4|Robot Doesn't Move|robot does not move,robot wont start,does not start,frozen robot,freeze|First check that the right OpMode is running.
4|Slides Get Stuck|slide jam,slides stuck,lift stuck,lift breaks|Often a tangled string.
4|Overheating|motor overheats,overheat,hot motor|Stalled motors turn power into heat.
4|Wi-Fi Interference|wifi interference,bad wifi,connection issues|Crowded gyms have crowded airwaves.
4|Emergency Stop|estop,e stop,robot disabled,disabled|The referee or a crash can stop your robot.
4|Falls Off Field|leaves the field,out of field|Rare, loud and memorable.
5|Blown Fuse|fuse blows,fuse|A small part that ends a match.
5|Encoder Unplugged|encoder fails,encoder cable,encoder comes loose|The robot suddenly has no idea how far it went.
5|Entanglement|tangled robots,robots tangled|When two robots become one.
5|Wrong Alliance Color|wrong color,wrong side,wrong alliance|Red auto on the blue side goes badly.
6|Memory Leak|out of memory,garbage collection|Code that slowly fills up the hub.
6|Magic Smoke|smoke,fire,smoking motor|Once it gets out, you cannot put it back.`);

/* ---------- COMMUNITY ---------- */

ADD('vendors', `
4|eBay|aliexpress,temu|Cheap, but check the shipping time.
4|Onlinemetals|online metals,metal supermarkets|Sells metal cut to size.
5|Fingertech Robotics|fingertech|Better known for combat robots.
5|RobotShop|robot shop|A big online robot store.
5|Printed Solid|matterhackers,matter hackers,polymaker|Sells filament and printer parts.
5|Savox||Makes strong servos for RC cars.
5|Xometry|protolabs,pcbway,jlcpcb,fabworks|Makes custom parts from your files.
5|Harbor Freight Tools|harbor freight tools|Low-cost tools for the pit.
6|Lynxmotion|lynx motion|Makes robot arms and servos.
6|Grainger|fastenal|Sells hardware by the box.
6|Mouser|mouser electronics,newark|A huge electronics store.
6|LEGO|lego store|Where many of us started.`);

ADD('resources', `
3|FTC Manual|game manual,competition manual,rulebook,rules|Reading it is the best free advantage in FTC.
3|Wikipedia||A good place to start on almost anything.
4|Khan Academy|khanacademy|Free math and coding lessons.
4|Facebook|facebook group|FTC has large groups there.
4|Codecademy|w3schools,geeksforgeeks|Learn Java one small step at a time.
4|Limelight Docs|limelight documentation|How to set up pipelines and tags.
4|FTC Dashboard Docs|dashboard docs,acme robotics docs|Shows how to graph values live.
5|Team Websites|other teams websites,team website,portfolio examples|Many teams post their portfolios.
5|FUN Robotics Network|fun ftc|Shows robots from all over the world.
5|Brogan Pratt|brogan m pratt,brogan|Makes Java lessons for FTC on YouTube.
5|FTC Open Source Code|open source code|Read how other teams solved the same problem.
5|Podcast|podcasts|Good for the drive to an event.
6|FTCLib Docs|ftclib|Docs for a popular helper library.
6|Angels Around the World|aatw|A group where FTC teams meet one on one, run by Autonomous Angels.
6|FTCILLION|ftcillion.com|You are playing it right now.`);

ADD('outreach', `
3|Career Day|career fair|Shows students what engineers do.
3|Community Center|boys and girls club,ymca|Reaches kids after school.
4|Robot at a Store|store demo,grocery store,target,walmart,mall demo|Shoppers love to try driving.
4|Mall Event|mall,shopping mall|A robot draws a crowd quickly.
4|Hackathon|host a hackathon,game jam|Builds something new in a day.
4|Elementary School Visit|elementary school,middle school visit|The best audience for a robot.
5|Toy Drive|clothing drive,coat drive|Helps people right away.
5|Build Wheelchair Parts|assistive technology,prosthetics,adaptive toys,toy adaptation|Engineering that helps one person a lot.
5|Meet Other Teams|team meetup,meet with teams,video call with teams|Teams learn fast from each other.
5|Make a Game|video game,make a website,app|This one counts.
6|Pen Pal Team|sister team,partner team|Swap ideas with one team all season.
6|TED Talk|tedx,tedx talk,give a speech|Tell your story on a stage.
6|Write a Book|childrens book,comic book|Some teams have written STEM books for kids.`);

ADD('fundraising', `
2|Ask Family and Friends|family,friends,parents,relatives|Usually the first yes.
3|Snack Sales|sell snacks,snack stand,hot chocolate sale,donut sale,krispy kreme|Cold gyms and warm donuts are a good match.
3|Sell Buttons|sell pins,sell stickers,stickers|Small, cheap and easy to carry.
3|Local Business|local businesses,small businesses,dentist|Ask in person and bring the robot.
4|Sell Plants|plant sale,flower sale,flowers|A spring favorite.
4|Gift Wrapping|gift wrap|Busy in December.
4|Tutoring|tutor,babysitting,pet sitting,dog walking|Trade time for team money.
4|Teach Classes|coding camp,coding classes,stem camp|Raises money and does outreach at once.
4|Festival Booth|booth,craft fair,farmers market|Sell something and show the robot.
5|Penny War|coin drive,change jar,penny wars|Classrooms love to compete.
5|Holiday Cards|christmas trees,wreaths,wreath sale|Seasonal, and easy to sell early.
5|Golf Tournament|sports tournament,charity tournament,gaming tournament|More planning, but bigger totals.
5|Hack Club Bank|hcb,fiscal sponsor,nonprofit,501c3|Lets a youth team accept donations as a nonprofit project.
6|Buy a Brick|adopt a bolt,sponsor a part,name a part|Donors get their name on something.
6|Photo Booth|face painting,carnival|Fun first, funds second.`);

ADD('programs', `
4|Technovation|technovation girls|Teams of girls build apps for their communities.
4|Hour of Code|code.org|A one-hour first step into coding.
4|NASA Space Apps|space apps,space apps challenge,nasa hackathon|A worldwide NASA hackathon.
4|Hack Club|hackclub,hackathon|High schoolers who build things together.
4|Odyssey of the Mind|destination imagination|Creative problem-solving teams.
5|TARC|the american rocketry challenge,rocketry challenge,american rocketry challenge|Teams launch model rockets with an egg on board.
5|Shell Eco-marathon|shell eco marathon,eco marathon|Who can go farthest on the least energy?
5|Formula SAE|fsae,baja sae|College students build race cars.
5|F1 in Schools|formula 1 in schools|Tiny cars, real engineering.
5|NHRL|norwalk havoc|Combat robots of many sizes.
6|RoboGames|robo games|A mix of many robot events.
6|Trinity Firefighting Robot|firefighting robot contest,fire fighting robot|A robot finds and puts out a candle.
6|AUVSI SUAS|suas,drone competition|Students build drones that fly themselves.`);
ALSO('programs', { 'VEX Robotics': 'vex robotics competition,vex worlds', 'FIRST LEGO League': 'first lego league challenge,lego robotics' });

/* ---------- SCIENCE AND MATH ---------- */

ADD('units', `
3|Kilometer|km,kilometers|About 0.62 miles.
3|Mile|miles,mi|5,280 feet.
3|Minute|minutes,min|TeleOp lasts two.
3|Ounce|ounces,oz|Sixteen make a pound.
3|Yard|yards,yd|Three feet.
4|Rotation|rotations,revolution,revolutions,rev|One full turn.
4|Pixel|pixels,px|How cameras measure position.
4|Percent|percentage|Motor power is often shown this way.
4|Frames per Second|fps,frames|How fast a camera works.
4|Pound-Foot|foot pounds,ft lb,pound feet|A torque unit you will see on car engines.
5|Celsius|fahrenheit,degrees celsius,kelvin|Useful when a motor gets hot.
5|Meters per Second|mps,meters per second squared|Used for speed in most math.
5|Radians per Second|degrees per second,rps|How fast something turns.
5|Watt Hour|wh,watt hours,kilowatt|Tells how much energy a battery holds.
5|Pascal|pascals,kilopascal,bar|Pressure in metric units.
5|Decibel|decibels,db|How loud the finals are.
5|Megahertz|mhz,gigahertz,ghz|Wi-Fi runs at 2.4 or 5 GHz.
6|Coulomb|coulombs|Measures electric charge.
6|Henry|henries,henrys|Measures inductance.
6|Horsepower|hp|About 746 watts.
6|G-Force|gs|One is what you feel standing still.
6|Slug|slugs|A real unit of mass. Honest.
6|Thou|mil,thousandth of an inch|A thousandth of an inch, loved by machinists.`);

ADD('physics', `
3|Rotation|spinning,rotational motion|Everything on a robot seems to spin.
3|Collision|collisions,impact|Bumper to bumper physics.
3|Motion|kinematics,movement|How things move, before asking why.
3|Balance|stability,tipping point,tipping|A low, wide robot is hard to tip.
4|Static Friction|kinetic friction,coefficient of friction|It takes more push to start than to keep going.
4|Pressure|air pressure|Force spread over an area.
4|Magnetism|magnetic field,electromagnetism,magnets|What makes a motor turn.
4|Conservation of Energy|energy conservation|Energy changes form but never vanishes.
4|Normal Force|normal|The floor pushing back.
4|Light|optics,reflection|What cameras and color sensors depend on.
5|Impulse||Force multiplied by time.
5|Static Electricity|static|Dry gyms and foam tiles make plenty of it.
5|Vibration|oscillation,resonance|Loosens screws and blurs cameras.
5|Stress|strain,shear,bending|What a part feels before it breaks.
5|Efficiency||How much power reaches the wheels.
5|Backlash|slop|The small gap between gear teeth.
6|Terminal Velocity||When drag matches gravity.
6|Gyroscopic Effect|precession,gyroscopic precession|Spinning things resist being turned.
6|Entropy|thermodynamics|Why your pit gets messy.
6|Coriolis Effect|coriolis|Makes paths look curved when you are turning.`);

ADD('math', `
2|Angles|angle,degrees|Turrets, turns and arms all need them.
2|Area|perimeter,volume,surface area|How much space your robot takes.
3|Circumference|circles,pi|Turns wheel rotations into distance.
3|Distance Formula|distance|Finds how far away the goal is.
3|Percentages|percent,percentage|How often your shots go in.
3|Slope|rise over run,slope intercept|How steep a line is.
3|Measurement|measuring|Measure twice and cut once.
4|Parametric Equations|parametric|Describe a path with time.
4|Functions|function|Put a number in, get a number out.
4|Inequalities|inequality,less than,greater than|Every if statement needs one.
4|Standard Deviation|variance|Shows how consistent you are.
5|Boolean Algebra|boolean logic,logic|The math of true and false.
5|Interpolation|linear interpolation,lerp|Guesses the values in between.
5|Modulo|modulus,remainder|Handy for wrapping angles.
5|Polar Coordinates|polar|An angle and a distance.
5|Dot Product|cross product|Compares the directions of two vectors.
6|Fourier Transform|fourier,fft|Breaks a signal into waves.
6|Laplace Transform|laplace|Used to design control systems.
6|Optimization|optimisation,linear programming|Finds the best choice.
6|Game Theory||The math of strategy.
6|Taylor Series|taylor|Turns a hard function into easy pieces.`);

ADD('engineering', `
3|Electronics|electronic,electronics engineering|Works on circuits and chips.
4|Control Systems|controls engineering,control engineering,controls|Keeps robots, planes and ovens on target.
4|Energy|renewable energy,power engineering,solar|Works on new ways to power things.
4|Data|data engineering|Moves and cleans up huge amounts of information.
4|AI|machine learning,ai engineering,artificial intelligence|Builds systems that learn.
4|Network|telecommunications,telecom,network engineering|Keeps the internet connected.
4|Construction|construction engineering,building|Turns drawings into buildings.
5|Cybersecurity|security,security engineering|Protects computers and networks.
5|Food|food engineering|Makes snacks at a huge scale.
5|Textile|textile engineering|Works on fabrics, from shirts to parachutes.
5|Quality|quality engineering|Makes sure every part is a good part.
5|Test|test engineering|Breaks things on purpose.
5|Design|product design,product engineering|Makes useful things pleasant to use.
6|Nanotechnology|nano,nanoengineering|Works with things smaller than a cell.
6|Metallurgical|metallurgy|The science of metals.
6|Packaging|packaging engineering|A real college major.
6|Theme Park|roller coaster,ride engineering,imagineering|Someone has to design the loops.`);
ALSO('engineering', { 'Mechanical': 'mech eng', 'Aerospace': 'space,aeronautics', 'Computer': 'computer science', 'Civil': 'bridge' });

ADD('robots', `
3|Zipline Drone|zipline|Delivers medical supplies by air.
3|Amazon Robot|kiva,kiva robot,proteus,amazon warehouse robot|Carries shelves to workers.
3|Starship Delivery Robot|starship,starship robot|Small robots that bring food across campuses.
4|Ameca||A humanoid robot known for its faces.
4|Figure 02|figure,figure 01,figure 03|A humanoid robot built for factory and home work.
4|Neo|1x neo,neo robot|A home humanoid robot from 1X.
4|Cozmo|vector,anki|A tiny desk robot with big feelings.
4|Furby|robosapien,tamagotchi|A toy robot that many parents remember.
4|Industrial Robot Arm|robot arm,kuka,kuka robot,fanuc,abb robot,universal robots,ur5|Factory robot arms.
4|LEGO Mindstorms Robot|mindstorms,ev3|A first robot for many FTC members.
5|Valkyrie|nasa valkyrie|A NASA humanoid built for hard places.
5|Handle|boston dynamics handle|Balanced on two wheels.
5|Cassie||A pair of robot legs that ran a 5K.
5|Jibo||A friendly home robot from 2017.
5|TurtleBot|turtle bot|A popular robot for learning.
5|Moxie|embodied moxie|A robot made to talk with children.
5|Astro|amazon astro|Amazon's home robot on wheels.
6|Philae||Landed on a comet in 2014.
6|Stanley|stanford stanley|Won the 2005 DARPA Grand Challenge.
6|Elektro||Wowed visitors at the 1939 World's Fair.
6|Genghis||A six-legged MIT robot from the 1980s.
6|Paro|paro seal|A robot seal that comforts patients.`);
