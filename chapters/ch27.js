// Chapter 27: is Mercury hot or cold?
// It starts at the party of Chapter 26 (loc 'home26', then 'top26' where everybody hops on the bus) and flies to Mercury (loc 'space').
// loc 'merc27' is the open ground with Mercury's stone house (the same house as in Chapter 1). Flag X says where the line between day and night lies (left of it is night): -60 is full day, 45 is full night. Other flags: start, marsh 1..4, beds, cake 1/2, orb 1/2, line, tea, heat, slow, away (they run into the night, so house and bus stay behind), wear ('sun' sunglasses, 'wool' woolly hats).
// loc 'roll27' is the road along the line: flags hs (how many stone houses, 0..4), wheels, bus (how many big planets are on it, 1..4), sit, sp (speed), lev 1 too fast / 2 too slow, cold, hot, dim, bepi, wd, earth, hole. loc 'pole27' is the ice stop: flags buck 1/2, msg, tank.
// loc 'lab27' is the laboratory inside the stone house. Everything is drawn by code in index.html (ch27.part.js).
defineChapter(27, {
  title: 'Is Mercury Hot or Cold?',
  blurb: 'Hop on the bus at the party on Venus! Toast a marshmallow at noon, freeze at midnight, and drive four stone houses on wheels that must never stop.',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, suit: false, party: true, zoom: false, hop: false, X: -60, away: false, start: false, marsh: 0, beds: false, cake: 0, orb: 0, line: false, tea: false, heat: false, slow: false, wear: '', hs: 0, wheels: false, bus: 0, sit: false, sp: 4, lev: 0, cold: false, hot: false, dim: false, bepi: false, buck: 0, msg: false, tank: false, wd: false, earth: false, hole: false},
  endTitle: 'To be continued…',
  endText: 'Something is bending the light of the stars. What is it? Find out in Chapter 28: What Is a Black Hole?',
  learn: [
    'Mercury is the smallest planet, and the fastest. One trip around the Sun takes 88 Earth days.',
    'By day, his ground gets up to 430 °C. At night it drops to about −180 °C.',
    'He has almost no air, so nothing keeps his heat in at night.',
    'From one noon to the next takes 176 Earth days. That is two of his years!',
    'The line between day and night is called the terminator. It moves, because the planet turns.',
    'There is water ice at his poles, in deep holes where the Sun never shines.',
    'The Sun shines about 10,000 times brighter on Mercury than on Pluto. Noon on Pluto is as dim as just after sunset on Earth.',
    'Inside, he has a giant heart of metal.',
    'BepiColombo, two robots from Europe and Japan, reached Mercury in November 2026.'
  ],
  places: {
    party:  {tag: 'TIME TO GO', title: 'What to pack', points: ['Sunglasses for the day', 'A woolly hat for the night', 'Yes, both for the same planet!']},
    trip1:  {tag: 'ON THE WAY', title: 'From Venus to Mercury', points: ['Venus is planet number two', 'Mercury is planet number one', 'Every kilometre, the Sun looks bigger']},
    size:   {tag: 'LOOK UP', title: 'How big is the Sun?', points: ['The Sun is always the same size', 'Far away it looks small', 'Close by it looks huge']},
    home:   {tag: 'REMEMBER?', title: 'The stone house', points: ['Abe came here in Chapter 1', 'Stairs go up to the flat roof', 'Soon it will learn to walk…']},
    fast:   {tag: 'READY, STEADY…', title: 'Mercury', points: ['The smallest planet', 'The closest to the Sun', 'Once around the Sun: 88 Earth days']},
    nomoon: {tag: 'ALL ALONE', title: 'No moon', points: ['Mercury has no moon', 'Venus has none either', 'He is only a little bigger than our Moon']},
    sun:    {tag: 'WOW!', title: 'A huge Sun', points: ['About three times as wide as from Earth', 'The sky is black, even by day', 'Because there is almost no air']},
    hot:    {tag: 'NOON', title: 'The hot side', points: ['Up to 430 °C', 'Hot enough to melt lead', 'Only Venus is hotter']},
    cold:   {tag: 'MIDNIGHT', title: 'The cold side', points: ['Down to about −180 °C', 'Much colder than the South Pole', 'The night lasts 88 Earth days']},
    coat:   {tag: 'NO BLANKET', title: 'Why so cold?', points: ['Air is like a blanket', 'Venus has very thick air', 'Mercury has almost none']},
    day:    {tag: 'HAPPY BIRTHDAY!', title: 'Two years in one day', points: ['One year: 88 Earth days', 'Noon to noon: 176 Earth days', 'So one day has two birthdays!']},
    line:   {tag: 'THE LINE', title: 'The terminator', points: ['Bright on one side, dark on the other', 'Earth has one too', 'When it passes you, it is sunrise or sunset']},
    pnight: {tag: 'HOW LONG?', title: 'Three nights', points: ['Earth: about 12 hours', 'Pluto: about 3 Earth days', 'Mercury: 88 Earth days']},
    walk:   {tag: 'LEFT, RIGHT…', title: 'A very long walk', points: ['Once around Mercury: about 15,000 kilometres', 'It takes 176 Earth days', 'The line never waits for you']},
    copy:   {tag: 'FOUR THE SAME', title: 'The rolling street', points: ['Mercury and Abe, with Pluto', 'Venus, with the cake', 'Earth with Moon, and Mars']},
    dim:    {tag: 'BRIGHT AND DIM', title: 'Two noons', points: ['Pluto is about 100 times farther from the Sun', 'So his noon is like just after sunset on Earth', 'You could still read a book there']},
    move:   {tag: 'IT MOVES!', title: 'As fast as a walk', points: ['Mercury turns slowly', 'So the line moves slowly', 'Up to 6 kilometres an hour at his middle']},
    wheels: {tag: 'A REAL IDEA', title: 'Follow the line', points: ['In 2026, two scientists suggested a robot car', 'It would stay near the line', 'Our rolling houses are a story idea']},
    lever:  {tag: 'CAREFUL!', title: 'Just right', points: ['Too fast: into the cold night', 'Too slow: into the hot day', 'So follow the line!']},
    trip:   {tag: 'A LONG DRIVE', title: 'Around Mercury', points: ['One trip takes 176 Earth days', 'A robot drives while you sleep', 'You see the sunrise all the time']},
    pole:   {tag: 'THE ICE STOP', title: 'The pole of Mercury', points: ['The Sun is always very low there', 'Some holes are always dark', 'They are colder than −170 °C']},
    ice:    {tag: 'SURPRISE!', title: 'Ice next to the Sun', points: ['1991: radio dishes saw bright spots', '2011 to 2015: MESSENGER flew around Mercury', 'It found more proof of water ice']},
    lab:    {tag: 'INSIDE THE STONE HOUSE', title: 'The rolling lab', points: ['A microscope for little stones', 'A telescope with a dark filter', 'Never look straight at the Sun!']},
    heart:  {tag: 'LOOK INSIDE', title: 'A heart of metal', points: ['Mostly iron', 'It fills most of the planet', 'Part of it is liquid']},
    comet:  {tag: 'A GUESS', title: 'Who brought the ice?', points: ['Perhaps comets did', 'Comets are made of ice and dust', 'Scientists still want to find out']},
    bepi:   {tag: 'NOVEMBER 2026', title: 'BepiColombo', points: ['It left Earth in 2018', 'Two robots: Europe and Japan', 'Big science planned from April 2027']},
    homes:  {tag: 'THREE HOMES', title: 'Which one is best?', points: ['Mars: a cave with a glass roof', 'Venus: a palace in the clouds', 'Mercury: a stone house on wheels']},
    earth:  {tag: 'HOME', title: 'Our Earth', points: ['Air that we can breathe', 'Water in the sea and the rivers', 'The only home that we have']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {page: o.page, shot: o.shot}}));
    const party = (o, l) => at('home26', o, l), deck = (o, l) => at('top26', o, l), ride = (o, l) => scene('space', P0, l, Object.assign({}, o, {keep: {page: o.page, shot: o.shot, demo: o.demo}})), gr = (o, l) => at('merc27', o, l), road = (o, l) => at('roll27', o, l), pole = (o, l) => at('pole27', o, l), lab = (o, l) => at('lab27', o, l);

    // ---- at the party on Venus
    party({cut: true, shot: 'big', page: null}, [
      ['', 'Previously, in Chapter 26: music, lights, and the hottest party in the Solar System!'],
      ['', 'Chapter 27: Is Mercury hot or cold?']]);
    party({cut: true, shot: 'big', page: null}, [
      ['', 'The party on Venus is nearly over. One last dance!'],
      ['mercury', 'Now it is my turn! Everybody, come to my place!']]);
    party({page: 'party', set: {party: false, zoom: false}}, [
      ['', 'The music stops. Everybody looks at Mercury.'],
      ['abe', 'Is it hot or cold at your place?'],
      ['mercury', 'Yes!'],
      ['moon', 'That is not an answer.'],
      ['mercury', 'Pack sunglasses AND a woolly hat. You will see.'],
      ['venus', 'Then my party dress stays here, darlings. Too much dust over there.'],
      ['jupiter', 'Will there be cake?'],
      ['mercury', 'TWO cakes!'],
      ['jupiter', 'I am coming.']]);
    deck({cut: true, page: null}, [
      ['', 'Outside, above the clouds, the yellow bus is waiting.'],
      ['sun', 'I will go ahead and turn on the light!'],
      ['earth', 'All aboard! Next stop: Mercury!']]);
    deck({shot: 'hop', page: null, set: {hop: true}}, [
      ['', 'Hop, hop, hop! One after the other, they jump onto the roof of the bus.'],
      ['venus', 'Bye-bye, clouds! Water my flowers!']]);

    // ---- on the way
    ride({cut: true, demo: 'trip27', page: 'trip1', set: {hop: false}}, [
      ['', 'The bus flies from Venus to Mercury, closer and closer to the Sun.'],
      ['mercury', 'Follow me! Faster, faster!'],
      ['earth', 'Venus is planet number two. Mercury is planet number one.'],
      ['neptune', 'Is it getting warm in here? I am melting!']]);
    ride({demo: 'size27', page: 'size'}, [
      ['mars', 'Look, the Sun gets bigger and bigger!'],
      ['jupiter', 'From my home, he looks like a little button.'],
      ['pluto', 'From my home, he is only a very bright dot.'],
      ['mercury', 'From my home, he looks about three times as wide as from Earth!']]);
    ride({demo: null, page: null}, [
      ['moon', 'Are we there yet?'],
      ['abe', 'I see it! It is grey and full of holes. It looks like you, Moon!'],
      ['moon', 'You mean: it is beautiful.'],
      ['mercury', 'I will run ahead and open the door. See you there!']]);

    // ---- the start line
    gr({cut: true, shot: 'wide', page: null, set: {start: true}}, [
      ['', 'The bus lands. Mercury already waits at a start line. He wears running shoes.']]);
    gr({page: 'home'}, [
      ['abe', 'I know this stone house! We were here in Chapter 1.'],
      ['mercury', 'Welcome back! Wait, I will just do my morning run.']]);
    gr({page: 'fast', act: 'run27'}, [
      ['', 'ZOOM! He is back before anybody can sit down.'],
      ['mercury', 'Hi! Bye! Hi again! I just ran around the Sun!'],
      ['abe', 'Already?'],
      ['mercury', 'I need only 88 Earth days. I am the smallest planet and the fastest!'],
      ['saturn', 'I need 29 years.'],
      ['mercury', 'I know. I have waved at you many times.']]);
    gr({page: 'nomoon'}, [
      ['moon', 'You have no moon?'],
      ['mercury', 'None. Who could keep up?']]);

    // ---- the hot side
    gr({cut: true, page: 'sun', set: {start: false, wear: 'sun', marsh: 1}}, [
      ['', 'Noon on Mercury. The sky is black and the Sun is huge. Sunglasses on!'],
      ['sun', 'Hello, neighbours! Is the light bright enough?'],
      ['abe', 'He really is enormous!']]);
    gr({shot: 'marsh', page: 'hot', set: {marsh: 4}}, [
      ['', 'Abe holds out a marshmallow. It goes golden, brown, black. Pfff!']]);
    gr({page: 'hot'}, [
      ['mercury', 'By day, my ground gets up to 430 °C.'],
      ['moon', 'Oh. And I was proud of my 120 °C.'],
      ['venus', 'Mine is still hotter, darlings. Even at night.']]);

    // ---- the cold side
    gr({page: 'cold', set: {marsh: 0}}, [
      ['abe', 'So it is hot here! Who needs a woolly hat?']]);
    gr({page: 'cold', set: {marsh: 0, X: 1, away: true}}, [
      ['', 'They run over a sharp line, into the dark.']]);
    gr({page: 'cold', set: {X: 45, wear: 'wool'}}, [
      ['', 'Brrr! Sunglasses off, woolly hats on!'],
      ['moon', 'Who switched off the heating?'],
      ['mercury', 'At night I drop to −180 °C.'],
      ['neptune', 'Aaah. Now this is a holiday.'],
      ['pluto', 'Cold? That is warmer than my best summer day!']]);
    gr({page: 'pnight'}, [
      ['pluto', 'And when does the Sun come up again? My night takes about three Earth days.'],
      ['mercury', 'Mine takes 88 Earth days.'],
      ['pluto', '88?! That is a LOT of bedtime stories.'],
      ['abe', 'But you are right next to the Sun! How can you be so cold?']]);
    gr({page: 'coat', set: {beds: true}}, [
      ['', 'Mercury runs home and brings two beds.'],
      ['venus', 'It is easy. He has no blanket.'],
      ['mercury', 'It is true. I have almost no air.'],
      ['mercury', 'Nothing keeps my heat in when the Sun goes down.'],
      ['', 'Venus sleeps under ten blankets. Mercury has none.']]);

    // ---- two birthdays
    gr({cut: true, page: 'day', act: 'cheer21', set: {beds: false, wear: '', X: -60, away: false, cake: 1}}, [
      ['', 'After 88 days of night, the Sun is back. And there is cake! Happy birthday, Mercury!']]);
    gr({page: 'day', set: {orb: 1}}, [
      ['mercury', 'I run once around the Sun. That is one year: 88 Earth days.'],
      ['pluto', 'And look, now it is midnight at your flag!']]);
    gr({page: 'day', set: {orb: 2}}, [
      ['mercury', 'I run around once more. Now it is noon again. That took 176 Earth days.'],
      ['moon', 'So your day is longer than your year?!']]);
    gr({page: 'day', act: 'cheer21', set: {orb: 0, cake: 2}}, [
      ['mercury', 'Two birthdays every day! Cake for breakfast, cake for dinner!'],
      ['jupiter', 'Can I live here?'],
      ['mercury', 'Yes, stay! Please stay, all of you!']]);

    // ---- the line
    gr({cut: true, page: 'line', set: {cake: 0, X: 1, line: true}}, [
      ['moon', 'But where? One side is an oven, the other side is a freezer.'],
      ['', 'Abe looks at the ground and draws a line, right past the stone house.'],
      ['abe', 'Here! Not too hot, not too cold. We live on the line!'],
      ['uranus', 'That line has a name: the terminator. It sounds scary, but it is only sunrise or sunset.']]);
    gr({shot: 'house', page: 'line', set: {line: false, tea: true}}, [
      ['', 'Mercury puts a table in front of his house. Tea time! Everybody is happy.']]);
    gr({shot: 'house', page: 'move', set: {slow: true, X: -20, heat: true}}, [
      ['', 'But slowly, slowly, the line walks away. The roof begins to smoke!'],
      ['moon', 'Abe! The line is moving!']]);
    gr({page: 'move'}, [
      ['uranus', 'Mercury turns, so the line moves.'],
      ['uranus', 'At his middle it goes at up to 6 kilometres an hour, like a fast walk.'],
      ['abe', 'Then we walk with it! Everybody, come on!']]);

    // ---- everybody walks, until the big planets are tired
    road({cut: true, page: 'walk', set: {sp: 4, tea: false, heat: false, slow: false, X: 0}}, [
      ['', 'Left, right, left, right. Everybody walks after the line.'],
      ['moon', 'My feet hurt! How far is it?'],
      ['mercury', 'Not far! Only 15,000 kilometres to go.'],
      ['jupiter', 'Phew! I am too big and too tired to walk. I will just take the bus and come.']]);
    road({cut: true, shot: 'bus', page: null, set: {bus: 1, sp: 0}}, [
      ['', 'Beep beep! The yellow bus rolls up, and Jupiter climbs on the roof.']]);
    road({shot: 'bus', page: null, set: {bus: 2}}, [
      ['saturn', 'Me too! I have little stones in my rings.']]);
    road({shot: 'bus', page: null, set: {bus: 3}}, [
      ['uranus', 'I only know how to roll on my side. I will sit.']]);
    road({shot: 'bus', page: null, set: {bus: 4}}, [
      ['neptune', 'Is there a seat in the shade? Then I am coming too.'],
      ['jupiter', 'Wake me up when there is cake.']]);
    road({cut: true, page: 'walk', set: {sp: 4}}, [
      ['abe', 'But we cannot walk all the time! When do we eat? When do we sleep?'],
      ['earth', 'And Mercury, you left your house behind!'],
      ['mercury', 'Oops! Back in a second!']]);

    // ---- one stone house, then four
    road({page: 'wheels', set: {hs: 1, sp: 0}}, [
      ['', 'ZOOM! Mercury comes back, and he pulls his whole stone house along!']]);
    road({page: 'wheels', set: {wheels: true}}, [
      ['', 'Clank! Six big wheels pop out.'],
      ['abe', 'A house that can walk! Can we have more of them?']]);
    road({page: 'copy', set: {hs: 4}, act: 'cheer21'}, [
      ['', 'Pop, pop, pop! Three more, exactly the same. One for each inner planet.'],
      ['venus', 'Stone? How simple. But I love the roof terrace.'],
      ['earth', 'Moon, you ride with me.'],
      ['moon', 'Of course. I always go around with you.'],
      ['mars', 'Six wheels! Just like my rovers.'],
      ['pluto', 'And I will pull the lever!']]);
    road({cut: true, shot: 'all', page: 'wheels', set: {sp: 4}}, [
      ['', 'Four stone houses and one yellow bus roll off, side by side, after the line.']]);
    road({page: 'wheels'}, [
      ['earth', 'It is a real idea. In 2026, two scientists suggested a robot car that follows this line.']]);

    // ---- the lever
    road({cut: true, shot: 'lead', page: 'lever', set: {lev: 1, sp: 13, X: 16, cold: true, wear: 'wool'}}, [
      ['', 'Oops! Pluto pulls the wrong lever. Too fast, into the cold. Icicles!'],
      ['pluto', 'Mmm. Feels like home.']]);
    road({shot: 'lead', page: 'lever', set: {lev: 2, sp: .8, X: -26, cold: false, hot: true, wear: 'sun'}}, [
      ['', 'Now too slow, into the heat. The cake melts!'],
      ['venus', 'Feels like MY home.'],
      ['abe', 'Pluto! FOLLOW THE LINE!']]);
    road({page: 'lever', set: {lev: 0, sp: 4, X: 0, hot: false, wear: ''}}, [
      ['mercury', 'Not too fast. Not too slow. Just right!']]);
    road({page: 'trip'}, [
      ['moon', 'And who drives when we sleep?'],
      ['mars', 'A robot! My rovers can drive by themselves, too.'],
      ['mercury', 'One trip all the way around me takes 176 Earth days.'],
      ['mercury', 'And you see the sunrise the whole time!']]);
    road({cut: true, shot: 'sky', page: 'dim', set: {dim: true}}, [
      ['pluto', 'So much light! At my home, even noon is dim, like just after sunset on Earth.'],
      ['pluto', 'Here, even your sunrise is brighter than all my noons together!'],
      ['mercury', 'Then stay a little longer. I have enough light for two.']]);

    // ---- the ice stop
    pole({cut: true, shot: 'wide', page: 'pole', set: {dim: false}}, [
      ['', 'The four houses and the bus roll north. The shadows are long, and the craters are deep and black.']]);
    pole({page: 'pole'}, [
      ['moon', 'We are out of water!'],
      ['mercury', 'Park here, at my pole. I stand almost perfectly straight.'],
      ['mercury', 'So the Sun always stays low. It never shines into some of these holes.'],
      ['pluto', 'Dark, all the time? Let me look!']]);
    pole({shot: 'hole', page: 'ice', set: {buck: 1}}, [
      ['', 'A bucket goes down on a long rope. A torch shines into the black…']]);
    pole({shot: 'hole', page: 'ice', set: {buck: 2}}, [
      ['', 'Something sparkles!'],
      ['moon', 'ICE?! Next to the SUN?!']]);
    pole({page: 'ice', set: {buck: 0, msg: true}}, [
      ['earth', 'Radio dishes on Earth saw bright spots there in 1991.'],
      ['earth', 'Then a NASA robot called MESSENGER found more proof.']]);
    pole({page: 'ice', act: 'cheer21', set: {msg: false, tank: true}}, [
      ['abe', 'Fill the tanks! Next stop: everywhere!'],
      ['neptune', 'One ice cube for me, please.']]);

    // ---- inside the stone house
    lab({cut: true, page: 'lab', set: {tank: false}}, [
      ['', 'Everybody squeezes into the first stone house. It is a laboratory! There is a microscope, a telescope and a map.'],
      ['abe', 'What shall we study first?']]);
    lab({page: 'heart'}, [
      ['mars', 'What is inside him! Mercury has a giant heart of metal. It fills most of him.'],
      ['mercury', 'I have a big heart. It is official.']]);
    lab({page: 'comet'}, [
      ['saturn', 'And how the ice got there. Perhaps comets brought it.']]);
    lab({page: 'lab'}, [
      ['', 'Knock, knock! The Sun looks in through the window.'],
      ['sun', 'And me! You have the best seat for watching me.']]);

    // ---- visitors
    road({cut: true, shot: 'sky', page: 'bepi', set: {bepi: true}}, [
      ['', 'Outside, two shining robots fly over the houses and wave.'],
      ['mercury', 'My visitors! BepiColombo!'],
      ['mercury', 'After eight years on the way, it reached me in November 2026.'],
      ['earth', 'It split into two robots, one from Europe and one from Japan.'],
      ['earth', 'Their big science work is planned to begin in April 2027.']]);

    // ---- three homes
    road({cut: true, page: 'homes', set: {bepi: false, sit: true, wd: true}}, [
      ['', 'Bedtime! They sit on the edge of the roofs and swing their feet. Two little lights shine in the sky.'],
      ['mars', 'A cave with a glass roof.'],
      ['venus', 'A palace in the clouds.'],
      ['mercury', 'A house that never stops walking!'],
      ['moon', 'So which one is the best?']]);
    road({page: 'earth', set: {wd: false, earth: true}}, [
      ['', 'They all look at Earth. Earth blushes.'],
      ['abe', 'The one where I can go outside without a helmet!'],
      ['', 'We can dream of homes on many worlds. But there is only one Earth. Let us take good care of her.']]);
    road({cut: true, shot: 'sky', page: null, set: {earth: false}}, [
      ['', 'So, is Mercury hot or cold? Both! And the four stone houses roll on and on…']]);
    road({shot: 'sky', page: null, set: {hole: true}}, [
      ['', 'Suddenly the stars far away bend into a ring. In the middle there is… nothing.'],
      ['moon', 'Abe… who switched off that part of the sky?'],
      ['', 'Find out in Chapter 28: What Is a Black Hole?']]);
  }
});
