// Chapter 25: can Abe build a house on Mars?
// loc 'mars' is Mars's house. loc 'holo25' is his secret holo-table room with every friend on a floating disc (PLACE21.holo25 in index.html).
//   flag home: 1 glass dome, 2 with ice, 3 the ground opens and shows the cave, 4 the finished house. flags push (air arrows), dart (radiation), rocks, therm, straw, lbus.
// loc 'pav25' is the real hole on Pavonis Mons (flags dome 1/2, show ice/moxie, eve = blue sunset). loc 'cave25' is the lava tube (lamps, pic, night, let = Venus's letter).
// loc 'moon25' is the pit on the Moon (flags cave 1/2, warm, dome).
defineChapter(25, {
  title: 'Can Abe Build a House on Mars?',
  blurb: 'Plan a house on the glowing holo-table, find a secret cave under the ground, build it on the real Mars, and give Moon a big surprise.',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, post: false, suit: true, home: 0, push: false, dart: false, rocks: false, therm: false, straw: false, lbus: false, dome: 0, show: '', eve: false, lamps: 7, pic: 0, night: false, let: false, cave: 0, warm: false},
  endTitle: 'To be continued…',
  endText: 'Venus is having a party! But nobody may land. How does that work? Find out in Chapter 26.',
  learn: [
    'On Mars the air is very thin, and you cannot breathe it.',
    'Mars can be 20 °C at a warm noon and about −150 °C at the coldest places.',
    'Radiation is invisible energy and tiny, fast bits. Too much of it can hurt your body.',
    'Water ice stops a lot of radiation, and light can still come through.',
    'A lava tube is a long cave that a river of lava leaves behind.',
    'Thick rock keeps out radiation and small space rocks.',
    'A little box called MOXIE made oxygen from the air of Mars, 16 times.',
    'The Moon has deep pits, and at least one of them seems to lead to a cave.'
  ],
  places: {
    start:   {tag: 'THE PLAN', title: 'A house on Mars', points: ['First we build it in light', 'Then we build it in rock']},
    temp:    {tag: 'PROBLEM 1', title: 'It is cold', points: ['A warm noon: about 20 °C', 'The coldest places: about −150 °C', 'On most days it is far below zero']},
    air:     {tag: 'PROBLEM 2', title: 'The air is thin', points: ['Almost all of it is carbon dioxide', "It is about 100 times thinner than Earth's air", 'You always need a helmet outside']},
    rad:     {tag: 'PROBLEM 3', title: 'Radiation', points: ['Invisible energy and tiny, fast bits', "Earth's thick air and its magnetic shield protect us", 'Mars has no such shield']},
    olympus: {tag: 'VOLCANO', title: 'Olympus Mons', points: ['The tallest volcano we know', 'About 25 km high', 'The air at the top is even thinner'], at: [18.6, 226]},
    korolev: {tag: 'CRATER', title: 'Korolev Crater', points: ['82 km wide', 'Full of water ice, all year round'], at: [72.8, 164.5]},
    storm:   {tag: 'WEATHER', title: 'Dust storm!', points: ['Fine dust gets into everything', 'Some storms cover the whole planet'], at: [-40, 70]},
    pavonis: {tag: 'OLD VOLCANO', title: 'Pavonis Mons', points: ['Wide and gentle, about 14 km high', 'The name means: peacock mountain', 'It sits close to the equator of Mars'], at: [1, 247]},
    hole:    {tag: 'FOUND IN 2011', title: 'A hole in the ground', points: ['About 35 metres wide', 'Seen by a NASA spacecraft from high above', 'Maybe there is a cave under it. Nobody has been inside yet!'], at: [1, 247]},
    dome:    {tag: 'PLAN 1', title: 'A glass dome', points: ['Light comes in, and the view is great', 'The air inside pushes hard against the walls', 'But glass does not stop radiation']},
    ice:     {tag: 'PLAN 2', title: 'The Mars Ice Home', points: ['An idea by NASA engineers', 'A big, light tent with ice in its walls', 'Ice stops a lot of radiation']},
    tube:    {tag: 'PLAN 3', title: 'A lava tube', points: ['Made by a river of hot lava', 'The outside went hard first', 'The hot inside ran away and left a tunnel']},
    tube2:   {tag: 'BIG AND SMALL', title: 'Caves on two planets', points: ['Mars pulls less than Earth does', 'So a cave roof can hold up when it is wider', 'Scientists think some are very big']},
    home:    {tag: 'THE PLAN IS READY', title: 'Up for play, down for sleep', points: ['Upstairs: light and plants', 'Downstairs: thick rock all around', 'A lift goes up and down']},
    real:    {tag: 'WE ARE HERE!', title: 'Pavonis Mons', points: ['This is the real hole', 'Nobody lives here yet', 'So we are the first ones, in our story!'], at: [1, 247]},
    water:   {tag: 'WATER', title: 'Ice in the ground', points: ['There is ice under parts of Mars', 'Dig it out, melt it, clean it', 'Then you can drink it, wash and water the plants']},
    moxie:   {tag: 'AIR', title: 'MOXIE', points: ['A box as big as a toaster, inside the rover Perseverance', 'It made oxygen from the air of Mars', '16 times, from 2021 to 2023']},
    cave:    {tag: 'WELCOME HOME', title: 'Our cave', points: ['Rock keeps out radiation and small space rocks', 'Day and night feel almost the same', 'And there is room for everybody']},
    food:    {tag: 'FOOD', title: 'Potatoes, please!', points: ['Plants need light, water, air and warmth', 'They give us food and fresh oxygen', 'Astronauts already grow salad in space']},
    sunset:  {tag: 'EVENING', title: 'A blue sunset', points: ['On Mars the sky is reddish by day', 'But near the evening Sun it glows blue', 'Fine dust in the air does that']},
    pit:     {tag: 'ON THE MOON', title: 'The deep pit', points: ['It is in the Sea of Tranquility', 'About 100 metres wide and very deep', 'Its walls go almost straight down']},
    mcave:   {tag: 'FOUND IN 2024', title: 'A cave on the Moon', points: ['Old radar pictures showed it', 'They came from a NASA spacecraft', 'A tunnel starts at the bottom of the pit']},
    warm:    {tag: 'COSY', title: 'Shade in the pit', points: ['Out in the open: over 100 °C by day, and icy cold by night', 'In the shade of the pit: about 17 °C', 'Like a nice day in spring']},
    night:   {tag: 'GOOD NIGHT', title: 'The first night', points: ['Rock above, rock below', 'Little Phobos races around Mars three times a day', 'Sleep well, star sailors!']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {page: o.page, shot: o.shot, terrain: o.terrain, fact: o.fact}}));
    const table = (o, l) => at('holo25', o, l), mars = (o, l) => at('pav25', o, l), cave = (o, l) => at('cave25', o, l), moon = (o, l) => at('moon25', o, l);

    scene('mars', P0, [
      ['', 'Previously, in Chapter 24: Abe became an astronaut!'],
      ['', 'Chapter 25: Can Abe build a house on Mars?']], {cut: true});
    scene('mars', P0, [
      ['', 'Rumble, rumble… The rover Perseverance brings a letter from Mars!'],
      ['mars', 'Abe! You are an astronaut now. Will you build a house here?'],
      ['mars', 'I never have guests who stay.'],
      ['abe', 'A house on Mars? Yes! I brought a hammer!'],
      ['moon', 'And I brought curtains.'],
      ['mars', 'Do not hit anything yet! First we need a plan.'],
      ['mars', 'Come inside… you remember this room!']], {act: 'post25', set: {post: true}});

    table({cut: true, shot: 'room', page: 'start', set: {post: false}}, [
      ['', 'Whoosh! The door slides open. The table glows, and all the friends are here!'],
      ['abe', 'The holo-table! We looked for Perseverance here!'],
      ['jupiter', 'I brought lunch. It is finished.'],
      ['mars', 'Today it will build our house in light, before we build it in rock.']]);
    table({page: 'temp', set: {therm: true}}, [
      ['mars', 'Table! What is outside my door?'],
      ['mars', 'A warm noon can be 20 °C. The coldest places drop to about −150 °C.'],
      ['neptune', 'Finally, somewhere cosy!']]);
    table({page: 'air', fact: 'air', set: {therm: false}}, [
      ['mars', 'My air is very thin, and it is mostly carbon dioxide. You cannot breathe it.']]);
    table({page: 'rad', terrain: 'dunes', set: {rocks: true, dart: true}}, [
      ['moon', 'Eek! It is raining rocks! I am small, do not hit me!'],
      ['mars', 'Thin air stops very few space rocks. And it lets in radiation.'],
      ['sun', 'Tiny, fast bits that fly through space. Some come from me.'],
      ['sun', 'Too many of them can hurt your body.']]);

    table({page: 'olympus', terrain: 'olympus', set: {rocks: false, dart: false}}, [
      ['abe', 'Table, show us the top of the tallest volcano!'],
      ['saturn', 'Ouch, my rings! That is too high!']]);
    table({page: 'korolev', terrain: 'korolev'}, [
      ['moon', 'Show us the ice!'],
      ['mercury', 'Brrr! Too cold!']]);
    table({page: 'storm', terrain: 'storm'}, [
      ['uranus', 'Cough, cough! A dust storm!'],
      ['venus', 'My hair!']]);
    table({page: 'pavonis', terrain: 'pavonis'}, [
      ['mars', 'Table… show us Pavonis Mons.'],
      ['mars', 'A wide, gentle old volcano. And look at that tiny black dot!']]);
    table({page: 'hole', terrain: 'pavhole', shot: 'home'}, [
      ['', 'Beep! The table flies closer and closer.'],
      ['mars', 'Here! A NASA spacecraft saw this hole from space in 2011.'],
      ['moon', 'A hole? You want us to live in a HOLE?'],
      ['mars', 'Wait and see.']]);

    table({page: 'dome', shot: 'home', act: 'boom25', set: {home: 1}}, [
      ['abe', 'Ta-da! A glass house! I can see the whole sky!'],
      ['venus', 'So pretty. I would look wonderful in it.']]);
    table({page: 'dome', shot: 'home', set: {push: true}}, [
      ['', 'Creak… creak… What is that?'],
      ['earth', 'The air inside pushes out. And outside, almost nothing pushes back.'],
      ['earth', 'The dome must be very strong.']]);
    table({page: 'rad', shot: 'home', set: {push: false, dart: true}}, [
      ['moon', 'And the radiation walks right in!'],
      ['uranus', 'Put ice around it. Water ice is good at stopping radiation.']]);
    table({page: 'ice', shot: 'home', set: {home: 2}}, [
      ['uranus', 'And light still comes through!'],
      ['mars', 'NASA engineers drew a home like that: the Mars Ice Home.'],
      ['mars', 'Robots would fill it with water from Mars, for about 400 days. Then the people come.'],
      ['abe', 'Yellow is good. But I want green!']]);

    table({page: 'ice', shot: 'home'}, [
      ['mars', 'Then look what is UNDER it!']]);
    table({page: 'tube', shot: 'home', act: 'boom25', set: {home: 3}}, [
      ['', 'The ground opens in layers, like a cake. WHOOOA!'],
      ['moon', 'Who dug this?'],
      ['mars', 'Nobody! Long ago, a river of hot lava ran here.'],
      ['mars', 'The outside went hard first. The inside ran away and left a tunnel.'],
      ['mars', 'It is called a lava tube.']]);
    table({page: 'tube2', shot: 'home', set: {straw: true}}, [
      ['mars', 'Earth has them too. But I pull less than Earth does.'],
      ['mars', 'So my cave roofs can stay up when they are much bigger.'],
      ['earth', 'The rock on top stops radiation and small space rocks.'],
      ['earth', 'And day and night feel almost the same down there.']]);
    table({page: 'home', shot: 'home', act: 'boom25', set: {home: 4, straw: false}}, [
      ['', 'Beds, a kitchen, and a lift up to the dome. Ding! The lamp turns GREEN!'],
      ['moon', 'Play upstairs, sleep downstairs!'],
      ['abe', 'Moon, you are a genius!'],
      ['earth', 'A home that gives you air, water, food and warmth is called a habitat.']]);

    table({cut: true, shot: 'room', page: 'start', terrain: 'pavonis', set: {home: 0, dart: false}}, [
      ['', 'Honk, honk! The magic bus is waiting outside.'],
      ['jupiter', 'All aboard! Is there a snack bar on Mars?']]);
    table({shot: 'dive', terrain: 'pavonis', set: {lbus: true}}, [
      ['', 'On the table, a tiny bus of light starts to roll. Closer… closer…']]);
    mars({cut: true, shot: 'wide', page: null, set: {lbus: false}}, [
      ['', '…and the light turns into real, red land. Bump!']]);
    mars({page: 'real'}, [
      ['moon', 'Are we IN the table?'],
      ['mars', 'No. We are really there!']]);
    mars({shot: 'hole', page: 'real'}, [
      ['mars', 'And here is the real hole. Do not fall in!']]);
    mars({page: 'dome', act: 'cheer21', set: {dome: 1}}, [
      ['abe', 'Helmets on! Now we build. First the dome, right over the hole.'],
      ['venus', 'It grows like a soap bubble!']]);
    mars({page: 'ice', set: {dome: 2}}, [
      ['uranus', 'And now the ice. Shiny!']]);
    mars({page: 'water', set: {show: 'ice'}}, [
      ['mars', 'Dig here. There is ice under parts of my ground.'],
      ['mars', 'That is our water.']]);
    mars({page: 'moxie', set: {show: 'moxie'}}, [
      ['abe', 'And air?'],
      ['mars', 'Ask my rover! Perseverance carried a little box called MOXIE.'],
      ['mars', 'It made oxygen out of my air. It did it 16 times!']]);

    cave({cut: true, shot: 'big', page: 'cave', set: {show: '', lamps: 0}}, [
      ['', 'Down goes the lift. It is dark… and very quiet.'],
      ['moon', 'Hello? …hello? …hello?']]);
    cave({shot: 'big', page: 'cave', act: 'cheer21', set: {lamps: 7}}, [
      ['abe', 'Lamps on! Click, click, click…'],
      ['earth', 'It is as big as a sports hall!']]);
    cave({page: 'food'}, [
      ['pluto', 'I planted potatoes!'],
      ['jupiter', 'I love this house.']]);
    cave({page: 'cave', shot: 'pic', set: {pic: 1}}, [
      ['moon', 'Abe, you still have your hammer.'],
      ['abe', 'Yes! Now I can use it. One nail, please!']]);
    cave({page: 'cave', shot: 'pic', set: {pic: 2}}, [
      ['', 'Bang! Bang! Bang! And there it hangs: all the friends together.'],
      ['mars', 'Now it is a home.']]);

    mars({cut: true, page: 'sunset', set: {eve: true, dome: 2}}, [
      ['venus', 'Look, a blue sunset!'],
      ['moon', 'Mars has caves. I only have holes.'],
      ['earth', 'Moon… some of your holes are doors!'],
      ['moon', 'Doors? Quick, to the bus!']]);
    moon({cut: true, shot: 'wide', page: null, set: {cave: 0, dome: 0, eve: false}}, [
      ['', 'Zoom! The magic bus flies to the Moon.']]);
    moon({page: 'pit'}, [
      ['moon', 'My home! And that is only a hole.'],
      ['earth', 'It is a very deep pit in your Sea of Tranquility.']]);
    moon({page: 'pit', shot: 'hole', set: {cave: 1}}, [
      ['earth', 'Let us look inside. Ping… ping… ping…']]);
    moon({page: 'mcave', shot: 'hole', set: {cave: 2}}, [
      ['earth', 'In 2024, scientists found signs of a cave here.'],
      ['earth', 'They used old radar pictures from a NASA spacecraft.'],
      ['moon', 'I HAVE A CAVE!']]);
    moon({page: 'warm', shot: 'hole', set: {warm: true}}, [
      ['earth', 'And it is cosy! Out in the open, you are boiling by day and freezing by night.'],
      ['earth', 'But in the shade of the pit, it stays near 17 °C.']]);
    moon({page: 'mcave', act: 'cheer21', set: {warm: false, dome: 1}}, [
      ['abe', 'So we can build the same house on you!'],
      ['moon', 'I am going to need more curtains.']]);

    cave({cut: true, page: 'night', set: {night: true, suit: false, pic: 3, dome: 0, eve: false}}, [
      ['', 'Back on Mars. It is the first night in the new house.'],
      ['moon', 'Good night, Mars.'],
      ['mars', 'Good night, everybody. My first guests who stay!'],
      ['', 'Nobody lives on Mars yet. But people are drawing the first homes today.'],
      ['', 'Maybe one of them is yours.']]);
    cave({page: null, set: {let: true}}, [
      ['', 'Psst! A golden letter floats down. It smells of flowers…'],
      ['', '“Party at my place! One rule: whatever you do… do NOT land. Kisses, Venus.”'],
      ['abe', 'A party where nobody may land?']]);
    cave({page: null}, [
      ['', 'How do you visit a planet without landing? Find out in Chapter 26!']]);
  }
});
