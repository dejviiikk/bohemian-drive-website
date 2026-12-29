# Changelog

## 0.1.12 DEV - Visual Fix (2026-12-29)

### Fixed
- Surfaces of two materials in exactly one plane, which flickered (z-fighting): gates of garages, the fire station and the paint shop, doors in the socles of houses,
  shop windows, facades and balconies, 57 models. The surface behind stepped back by 15 mm in the Blender sources, only where the surfaces overlap and can be seen
  (`tools/blender/separate_faces.py`). The export refuses such surfaces from now on.
- Bushes, fences, hedges and other small objects vanished when their sector came nearer than 165 m and returned a moment later, because the joined piece of a
  sector showed them farther than their own distance. The last model of a joined object now stays as long as the joined piece.
- Joined pieces of distant sectors fade out instead of vanishing in one picture.

### Changed
- The cross-fade between models of houses, plants and cars begins at 85 % of the distance instead of 92 %. The distances themselves are the same.
- Leaves and needles get a little light of the night sky, so that trees at night are not black shapes.

## 0.1.11 DEV - First Journey (2026-12-28)

### Added
- Optional trip *First journey* for new players with one short hint at each stop (`core/tours.rs`). It uses the usual trips, navigation and discoveries.
- Card with ideas during a free drive (`ui/suggest.rs`): the first journey, the closest job, the closest unknown place, a trip. The key J accepts it or asks for another one; during a trip or a job it leads the navigation back.
- Rest place Nad Javorovou at the road III/3521 with a car park, a shelter, benches and a view of the river.
- Around 155 family houses: bins, meter pillars, vegetable beds, greenhouses, firewood, flower beds and bushes; bicycle racks in Javorov. Seven own prototype models (`create_rest.py`).
- Esc, System: diagnostic values, a report for the clipboard without personal data and a link to the public form for bug reports.
- Setting for the ideas in Driving.

### Changed
- The places of trees in the forests have moved, because the generator places them around the new rest place again.

## 0.1.10 DEV - Open Road (2026-12-28)

### Added
- Public repository `bohemian-drive-downloads` with the finished game and a form in which rights holders can ask for a change or removal.
- Packaging searches every file for keys, the user name of the computer and the e-mail of the author.

### Changed
- Updates come from the public repository without any key. Versions 0.1.1 to 0.1.9 move to it by themselves with this version.

### Removed
- The key for the updates; the game and the installer also delete the one of an older version.

## 0.1.9 DEV - Javorov Expansion (2026-12-28)

### Added
- Quarter Za Parkem of Javorov on the slope east of the park: the streets Za Parkem, Slunečná and Sadová, which go on from Na Stráni and lead to II/187.
- 18 buildings: 14 family houses with gardens, 3 blocks of flats and a ROSSMANN drugstore with an own model, a car park with two gates, a pylon and a pin on the maps.
- Two residential car parks, a playground, a bus stop, two footpaths, crossings, lamps, signs, trees, benches and containers.
- Pavements along III/1875 and II/187 up to the quarter.
- Kind of a place `quarter`; its name stands over the drive, on the big map and under the minimap.
- Two regional drives through the quarter and a test that it belongs to the town.

### Changed
- The area of Javorov covers the Old Town and the zones too. The sign of the town on II/187 stands behind the quarter.
- A saved car that would stand in a new building or under the ground continues from the nearest road.

### Fixed
- Cars of the traffic no longer end their way before a closed road, where they stood and held everybody behind them.
- The list of the news stays in its place when a version is opened or closed and when the mouse moves over it; a touchpad scrolls it at a normal speed.

## 0.1.8 DEV - Weekend Drives (2026-12-28)

### Added
- Three voluntary trips over places of the region (`core/tours.rs`, `ui/tours.rs`), chosen on the big map: to the hills, through the forest and around Javorov. No time limit and no penalty.
- Card of the running trip with the next stop, its distance and the number of visited stops.
- The list on the big map says which places are discovered, and counts discovered places and completed trips.
- A key (U) hides the panels for a calm drive. Prompts, notices and warnings stay.
- A key (P) saves a screenshot into the folder of the player's data.

### Changed
- A running job waits during a trip and gets the navigation back after it. It is never cancelled by a trip.
- After another goal chosen during a trip the navigation returns to the next stop.
- Trips are part of the saved drive; older drives begin without any.
- The smoke test of the traffic follows another car and no longer waits for a chance meeting.

## 0.1.7 DEV - Fuel & Car Life (2026-12-28)

### Added
- Fuel for all three cars (`vehicle/fuel.rs`): own tank, consumption from the work of the engine, its speed and the style of driving.
- Refuelling at ORLEN, Shell, OMV, MOL and EuroOil (`ui/pump.rs`), on the `refuel` outlets of `map.json`: amount or full tank, own price of every station, paid from the money of the jobs.
- Gauge with the range over the dial, a warning at the reserve and notices after refuelling.
- Help for a car with an empty tank: the key of the engine brings 5 litres for 250 Kč, or for whatever the player has.
- Switch of the fuel consumption in Settings, Driving.
- Odometer of every car, shown in the garage. A car that is put back on the road has not driven there.

### Changed
- Fuel and kilometres are part of the saved drive. Older drives go on with 30 % of the tank and 0 km.

### Fixed
- The window has the exact size after a change between 720p and 1080p.

## 0.1.6 DEV - Life in the World (2026-12-28)

### Added
- Offers of jobs in the world (`ui/counter.rs`): the key for the car opens the card of a company, accept or refuse. Works from the car and on foot.
- Money in the upper right corner with changes in green and red, and the running job under it (`ui/wallet.rs`).
- Coffee for 29 to 49 Kč at the till and the machine of EuroOil. Without enough money nothing is sold.
- A seventh job, letters to Lesná, that can be repeated.
- Pins of free jobs on both maps.

### Changed
- The page of the jobs behind Esc is an overview; it leads to the company and cancels the running job.
- The menu behind Esc has eight items; the settings are under one of them.
- Coffee is no longer free.

## 0.1.5 DEV - First Activities (2026-12-28)

### Added
- Six voluntary deliveries (`core/jobs.rs`, `ui/jobs.rs`): accept in the menu, load, drive, hand over, get paid. One at a time, each is paid once.
- Money in Czech crowns, saved with the drive and shown in the menus.
- Discovered places with their count (`ui/discoveries.rs`).
- `scripts\test.ps1 -Small` leaves out the regional drives when nothing since `main` could change driving.

### Changed
- The saved drive holds money, jobs and discovered places; files from older versions are read as before. A new game clears them.

## 0.1.4 DEV - Performance & Freedom (2026-12-27)

### Added
- The gesture (O) from the car: the window of the driver slides down, the left arm goes out; seen from outside and from the seat.
- Navigation over field, forest and gravel roads. Other drivers still stay on asphalt.
- `target\times.csv` with the time of every step of the scripts, printed by `scripts\times.ps1`.

### Changed
- A jump lifts the walker by 0.95 m instead of 0.52 m: onto the bonnet of a car and from there onto its roof.
- People near the player walk around posts, walls and cars, and a car that moves into them pushes them aside.
- `test.ps1` runs unit tests, project tests and regional drives as separate steps and leaves out those that already passed
  with the same sources and assets.

### Fixed
- The front badge of the Focus was hidden under the edge of the bonnet and its letters inside the metal.

### Optimised
- Lists of draws are made by the processor (`NoIndirectDrawing`); the ones made by the graphics card took half of a picture on Intel.
- Distant pieces of a sector are joined by material, a parked car is one mesh, wheels of other cars one mesh each.
- The physics no longer looks for changed sizes of 37 000 fixed shapes in every step.

## 0.1.3 DEV - Living City (2026-12-27)

### Added
- Javorov grew by 65 buildings: the old town with a square, a town hall with a clock tower, 48 burgher houses and a street
  without cars, the estate Na Stráni with blocks, towers and newer flats, a bus station, a town park, a paint shop.
- BILLA, dm drogerie markt and KFC, each with an own building, a car park, pins and navigation goals.
- People in the streets. They follow a graph of pavements, squares, crossings and paths, stop at lively places, wait at the
  kerb for a gap, hurry before a car and jump out of its way. Pedestrian density is a setting; at most 6, 12, 24 or 40 people
  by the graphics preset. Drivers stop at painted crossings and for anybody on the road.
- 4.6 km of forest and field roads in passable loops and 2.4 km of footpaths along the river, in the park and to
  viewpoints. Footpaths have own dashes on the maps and cars are never navigated over them.
- Main menu with a saved drive: car, place, time, weather and a car left behind return after a new start.
- Character editor with faces, hair, clothes, shoes and colours; passers-by are made of the same parts.
- Garage with the Octavia II, the Fabia II and the Focus, and a paint shop that changes the colour.
- News in the game, for all released versions, also without a connection.
- Jumping, swimming with a view under water, a clerk and coffee that can be carried at EuroOil, a gesture (O).

### Changed
- Other cars are as detailed as the car of the player, windows are transparent and drivers sit behind them.
- Other drivers overtake a slow or standing car when the other side of the road is free for long enough, and honk at a
  player who blocks them.
- A new building of the Javor department store. Embankments and abutments under every bridge.
- A natural way of running; the old funny one is a choice in the character editor.
- The update window shows the news of the version in Czech or English, the size, the speed and the remaining time.

### Fixed
- Cars with priority stopped at junctions for cars from side roads.
- A strip of gravel ran across the mouth of side roads and roads that met at a sharp angle left a wedge of grass.
- Back to the road (R) could put the player into another car, which threw both of them away.
- Cones and barriers were as solid as walls; now they fly and return after a while.

## 0.1.2 DEV - Beyond the Wheel (2026-12-27)

### Added
- The driver can leave the car. E gets out of the standing car and back in; on foot the same keys walk, left Shift runs,
  the mouse looks around and C changes between a view over the shoulder and from the eyes. Works with a pad as well (X).
- A walker with a body of 13 pieces that stands, walks, runs and turns. It steps over kerbs, slides along walls, cannot
  walk through buildings and cars and does not fall under the land.
- The car stays where it was left, with its engine, gear and lights, however far the player goes. The maps show it.
- The shop of EuroOil can be entered: door, counter, till, shelves, coolers, coffee machine and lamps.
- The cabin of the Octavia and a camera from the seat of the driver, with a turning steering wheel, a working rev counter
  and speedometer, and softer sounds.
- Paths of slabs, benches and tables at the viewpoints of Hrádek and Nad Rybníkem.
- Drivers of other cars brake for a person on the road.

### Changed
- E opens doors, so the free camera and the big map now use Page Up and Page Down. Settings of older versions are
  adapted; keys that the player chose stay. On a pad X opens doors and the kind of the gearbox is in the menu.
- On foot the dial and the speed limit are hidden, and the area shows the distance to the car.

## 0.1.1 DEV - Installer & Updates (2026-12-27)

### Added
- An installer in Czech and English with pictures of the game. No administrator rights, an icon on the desktop and in the
  Start menu, an uninstaller that keeps the settings.
- Updates before the game starts: a small window finds, downloads, verifies and installs the newest version from a private
  repository of packages and then starts it. An older version does not start when a newer one is known. Without a
  connection the game starts as long as it knows about nothing newer.
- An exchange of files that was cut off, for example by a power failure, is taken back at the next start.
- The program has an icon and a description, also in the taskbar.
- `scripts/publish.ps1` offers a verified package to the installed games.

### Changed
- A second start brings the running game to the front.

### Removed
- The switch of automatic updates in the settings and the installation after the end of the game.

## 0.1.0 DEV - World & Interface Overhaul (2026-12-27)

### Added
- The region grew to the east: 4 x 3 km instead of 3 x 3 km, 7.3 km of new paved roads and 1.0 km of new tracks, hills
  up to 112 m above the lowest place, serpentines, forests and a viewpoint over the valley.
- The village Hrádek with a green, a chapel, a pub, a farm, firemen, two bus stops and 35 houses. Roads lead there from
  Lesná and from the border road; the building site that used to close the second one is finished.
- EuroOil at the main road and a village shop Hruška, both with own models, access, lights, pins and navigation goals.
- Speed limiter, 20 to 200 km/h. It takes the power away smoothly, brakes gently downhill and after a lower choice, and
  works with every input and both gearboxes. A small sign beside the dial shows the limit. It is off by default.
- Questions before leaving the game and after a change of the window or the resolution. Without an answer the old picture
  comes back after 15 s.

### Changed
- The menu behind Esc and all settings are new: one list of pages, sliders, switches and choices beside each other, an
  explanation of every option and defaults of every page. Mouse, keyboard and gamepad work everywhere. The paused world
  stays visible. Ultra Low does without the movements of the menu.
- A held cross of a gamepad repeats in menus.
- A busy or slow computer gets up to 90 s instead of 30 s to prepare the first picture.
- The legend of the map is low, so that it does not cover villages.

## 0.0.9 DEV - Driving & Collision Overhaul (2026-12-26)

### Fixed
- The car hardly turned at higher speeds. The angle of the front wheels was limited by a fixed table: at 120 km/h a
  held key turned them by 1.7 degrees. The limit now follows the grip of the ground and the way the car really moves.
- Keys were read after the physics of a frame, so every one came one frame late.
- Guard rails lifted the car into the air instead of holding it, because their collision shape was a strip 30 cm high.
- Wheels no longer climb on rails and walls higher than 30 cm.
- Other cars went on pushing the player after a collision. They stop now and drive on after 2.5 s.
- Car parks are straight and roads bend, so there was grass up to 1.1 m wide in the drives of companies and up to
  3.9 m at other yards. Every car park now follows the real edge of its road.
- Pylons of OMV stood over the road. All pylons now keep 1.4 m from the real edge of the road.
- The car wash of OMV stood in half of its own drive in.
- Albert is a new model after real stores: larch cladding that rises to the corner, dark glazing with green stripes, a
  pergola and round signs with the real mark. It used to have a mark that Albert does not use.
- The mark of Lidl has its heavy letters with serifs and the red leaning i, also on the flags.

### Added
- Page Steering in the settings: style Relaxed (default) or Simulation, sensitivity 25 to 200 %, response, return speed
  and assistance that depends on the speed. They are for the keyboard; a gamepad and a wheel keep their own sensitivity
  and calibration and share only the style.
- Stability help like the ESP of the real car. The hand brake turns it off.
- Bushes slow the car down.
- Tests of all of this, among them a crash into every solid model at 190 km/h, the drives in of all companies and the
  distance of their signs from the road.

## 0.0.8 DEV - Intel GPU Compatibility (2026-12-26)

### Fixed
- The game did not start with older Intel graphics: their Vulkan driver (`igvk64.dll`) crashes while the device is being
  created. The same crash was reproduced here with Intel HD Graphics P630.

### Added
- DirectX 12 as the second backend; chosen by itself for older Intel graphics and after a crash of Vulkan.
- Recovery after a crash of a driver: the game runs in a process of its own and is started again with another backend.
- `--dx12`, `--vulkan`, `--safe-mode`, `Start-DX12.bat` and `Start-Safe-Mode.bat`.
- `startup.log` and `crash.log` in `%APPDATA%\BohemianDrive`, and a message that says what to do.
- Preset Ultra Low: 720p, 30 FPS, no shadows, no bloom and spray, smaller textures, shorter view, a third of the grass.
  It is the default on Intel graphics. (The game has never had SSAO.)
- On a monitor with 768 lines the 720p window has no title, so the taskbar does not cover it.

## 0.0.7 DEV - Real Brands & Regional Expansion (2026-12-25)

### Fixed after 0.0.6
- The picture no longer flashes black for one frame when the light of the sky changes with the weather.
- `Slepá ulice` stands only at roads that really are dead ends.
- Other and parked cars were modelled again: Octavia II, Fabia II and Focus with clean shapes at every distance.
- Guard rails are continuous along the whole bend and both ends lean into the ground.
- Bus stops are on both sides of the road.
- Direction signs show real towns and distances; both are computed from the road network.
- Mouths of junctions are wider, with rounded corners and edge lines.
- Random destination goes through all places before any repeats.
- Pylons of shops and petrol stations have their marks and prices on both sides; letters shine at night.
- Parked cars have their lights off and shelters for trolleys do not shine like windows.
- Short jerks of 40 to 70 ms are gone in our measurements and the countryside runs faster, see `docs/PERFORMANCE.md`.
- Other cars never stop for good in the middle of a junction any more, and they and the automatic driver see a car that
  stands across the road in its whole length.
- The navigation knows one-way roads and no longer plans turning round at a junction as if it took no time.
- A wheel exactly on the edge of a kerb no longer pushes the car away or holds it in place.
- Forest floor and forest roads are brown and mossy instead of orange.

### Companies
- 17 outlets of 16 real companies. New: Kaufland, PENNY, Albert, McDonald's with a drive-through lane, OMV, MOL,
  Česká pošta, Auto Kelly, Škoda dealer, PPL depot and a second COOP. Each has its own building, access,
  car park, pin on the map and a navigation goal at the car park.
- Outlets are data in `map.json` with interaction points for later versions.

### World
- The map grew to 3 x 3 km (9 km2) with 28.5 km of paved roads and 10.2 km of tracks.
- Retail zone and industrial zone of Javorov.
- Kamenice, the fourth settlement, with 33 buildings, halls, a farm, a shop and a railway stop.
- Railway with rails, ballast and five level crossings with crosses, lights and barriers. No trains yet.
- Five kinds of road works: repair of the surface, potholes, mowing, narrowed road and a street sweeper.
- Up to 18 other cars; they use indicators and slow down before level crossings.

### Weather
- No rain falls under canopies, shelters and roofs. Tyres throw up water on wet roads and dust on dry tracks.

### Controls, map and settings
- Gamepads (XInput) and steering wheels: analog steering and pedals, dead zone, sensitivity, own buttons, automatic
  detection and calibration of a wheel. Not tried with real hardware yet; no force feedback.
- The map has a search by company, town or place and new groups of places.
- Optional automatic updates, see `docs/BUILD_GUIDE.md`. Off by default and offered only when the package knows a
  place with new versions.

## 0.0.6 DEV - Dynamic World & Visual Overhaul (2026-12-25)

### Fixed after 0.0.5
- Things in the distance looked wrong until the car came near. Far trees are now pictures of the real models
  instead of simple shapes, and cars and buildings keep their details about twice as far.
- Pauses are shorter. Only objects near the player exist, about 13 000 instead of 95 000 on the bigger map, they
  come in small steps and hidden surfaces are not shaded. Far forests of a sector are one piece, grass makes no
  shadows and High shadows end sooner. Full HD is still 5 to 9 % slower than in 0.0.5; see `docs/PERFORMANCE.md`.
- Steering. The wheels never turn more than the tyres can hold at that speed, the car straightens at once and
  the rear no longer swings after a fast turn.

### Day, night and weather
- Time of day with sun, moon, stars, dusk and dawn. It can flow, stand still or follow the real time.
- Clear, partly cloudy, overcast, rain and fog with smooth changes: automatic, chosen by hand or random at start.
- Street lamps, lit windows, shops, petrol stations and signs at night. Other cars use their lights and brake lights.
- Rain makes roads wet: longer braking, less grip, puddles, dark surfaces. Other cars slow down in rain and fog.

### World
- The map grew to 3 x 2 km with 5.8 km of new paved roads and 2 km of tracks, all connected to the old ones.
- Village of Lesná: 42 buildings, green, chapel, shop, pub, fire station, gamekeeper's lodge and farm.
- Two ponds, guard rails, new building sites at the new ends of the roads.
- Ground of grass, forest soil, fields and washed-out banks; asphalt of different age with patches and worn paint.
- Water with moving waves and reflections. New trees in 19 variants, undergrowth, stumps and fallen trunks.

### Map
- Button for a random destination: it chooses a place of the shown group at least 400 m away and starts the
  navigation there.

### Sound
- Rain, wind, water, crickets, wet tyres and passing cars. All of them are synthesised by our own script.

### Tests
- Eight more test drives: to Lesná and around it, in rain, at night, in fog and on a wet forest track.
- Tests of grip on wet surfaces and of the steering.

## 0.0.5 DEV - Living Roads & City Realism (2026-12-25)

### Roads
- No road ends in nothing. Five new roads towards the border end in a building site with fences, barriers,
  machines, material and signs. The car cannot drive through and the navigation does not lead there.
- Road events change with every drive: road works at the edge, alternating traffic with portable lights, a
  broken-down car with hazard lights and a closed road. They appear only in places that were checked, never
  near the player and never without another way.
- Up to 16 other cars. They keep to their lane, limits and distance, take turns at junctions, wait for the
  lights and stop behind the player. 46 cars are parked.
- Settings, Traffic: density of traffic and amount of road events.

### Driving
- Every surface has its own physics. Asphalt answers at once, gravel and dirt slide early but softly, grass is
  slippery and slow, wheels dig themselves into mud. Driven wheels spin through an open differential, so one
  wheel on grass takes the pull away from the other. Ruts turn the steering a little.

### Towns
- Javorov grew from 22 to 93 buildings: a centre with terraced houses, square, town hall and fountain, a
  housing estate and an industrial zone. Five new streets.
- Prototypes of ORLEN, Shell, Tesco, Lidl, COOP and DEK.
- Gates, sheds, a playground and more details in Dolany.

### Map and navigation
- Both maps are drawn by one shader from the same pictures and pins. The round one shows places and events too.
- The big map has a list of places with filters, sorted by distance, buttons for zoom and the car, names of
  streets, works and closures. A click in the list starts the navigation.
- The navigation avoids closures, counts with delays and warns of works on the route.

### Tests
- Fifteen regional drives with real physics, traffic and events. They measure which parts of the network were
  really driven and write a report.

## 0.0.4 DEV - Living World Expansion (2026-12-25)

### World
- The map grew from 1 x 1 km to 2 x 2 km without a new level: 11 km of paved roads and 4.7 km of tracks in
  one connected network with a roundabout, car parks and road signs.
- The river Javorová with moving water, four road bridges and a wooden one in the forest.
- Dolany has five streets and 34 buildings: municipal office, pub, shop, church, farm. Javorov is the first
  town, with 22 buildings: roundabout, blocks of flats, supermarket, petrol station.
- New buildings, denser and more natural trees, bushes and grass, Czech signs, rails, village furniture.

### Driving
- Seven surfaces: asphalt, paving, gravel, dirt, mud, grass, forest soil. Each has its own grip, braking,
  resistance, bumps, sound and look; the name of the surface is shown with the road.
- Sounds of the engine are described by a data file of the car.
- Reset returns to the nearest road of the whole network.

### Map and navigation
- M opens a map drawn like a printed one: relief, contour lines, forests, fields, buildings, road numbers,
  places with pins that appear when the view gets closer, legend and scale.
- A click on the map finds the quickest way along the roads. The route is shown on both maps, a panel tells
  the next turn, the exit from the roundabout, the distance and time. A wrong turn gives a new route.

## 0.0.3 DEV, sound hotfix (2026-12-25)

- The engine is a recording of a real TDI. Five engine speeds from one drive are blended in step, cycle by
  cycle, instead of three unrelated synthetic loops.
- Recorded starter that hands over to the engine, recorded horn, squealing tyres and gravel.
- Birds and light wind instead of synthetic wind. They fade away with speed.
- Quieter tyre noise on asphalt, a different sound off the road.

## 0.0.3 DEV - Driving & Visual Overhaul (2026-12-25)

### Game
- No main menu: the program starts directly in the car. Esc opens a new pause menu over the scene.
- Reworked Octavia: bonnet with creases, grille, wrap-around head and tail lamps, bumpers, mirrors,
  wheels, plates, period Škoda badges, OCTAVIA and 1.9 TDI lettering.
- Low and high beam, tail, brake and reversing lamps, indicators that cancel after the bend, hazards.
- New instruments: round rev counter with digital speed, gear, gearbox mode and warning lamps; round
  minimap with the real roads; name of the area. Keys are listed only in the pause menu.
- Dolany, the first village: 16 houses from five models, chapel, square with parking places, side
  street and junction, pavements, fences, gardens, street lamps, bus stop, place-name signs.
- New spruces, pines, birches, lindens and apple trees, frayed forest edges, roadside grass and bushes,
  ditches and guard rails.
- Engine start and stop, horn, optional manual gearbox, engine sound that reacts to load.
- Calmer steering at speed, better damped suspension, smoother chase camera.
- Menu music removed.

### Fixed
- Shadows could stay completely black when the light of the sky was prepared before its shaders.
- Escape during the loading cover opened a menu that could not be used.

## 0.0.2 DEV - First Playable Drive (2026-12-25)

### Game
- Free Roam now starts in a car: a prototype of the Škoda Octavia II 1.9 TDI liftback.
- Driving physics: suspension, tyre grip, engine, automatic five-speed gearbox, brakes, hand brake,
  reverse, air and rolling resistance, collisions with terrain, trees and signs.
- First part of the map, 1 x 1 km: hills, meadows, forests and a closed road loop 3.1 km long.
- Chase, bonnet and free camera, speedometer, rev counter, gear and hand brake indicator.
- Headlights, brake and reversing lamps, return to the road with one key.
- Photographed sky with matching sun, reflections and haze; new asphalt and gravel.
- Temporary synthetic sounds of the engine, starter and tyres.
- Lower default graphics settings.
- The world appears only when it can be drawn completely; the car waits until then.

### Development
- Avian physics. The visible ground and its collision come from the same data.
- Headless driving tests, including a whole automatic lap, and a lap in the running game.
- Scripts that generate the region, the car, plants, textures and sounds.

## 0.0.1 DEV - Project Foundation (2026-12-24)

### Game
- Native Windows application on Vulkan with a clear message on unsupported hardware.
- Main menu, pause menu and settings for mouse and keyboard, in Czech and English.
- Settings: window, resolution, VSync, FPS limit, shadows, anti-aliasing, sensitivity, keys, volumes.
  They are saved in `%APPDATA%\BohemianDrive`.
- Hilly 200 x 200 m test sector with a curved road and a free camera.
- F3 diagnostics.
- Placeholder music and sounds with a low default volume.

### Development
- Blender pipeline with five prototype assets, automatic export and independent GLB validation.
- Automated test of the running game, unit and project tests.
- Scripts that skip unchanged work and refuse to test or package an outdated build.
- Incremental development build shortened from 16 s to 10 s.
