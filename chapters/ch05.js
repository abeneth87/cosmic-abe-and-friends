// Chapter 5: Where did Earth's robot go?
// Most of it happens in Mars's holo-table room. Options on the first line of a scene:
// terrain = the ground shown on the table, fact = a hologram floating over it, page = the wall screen's page,
// shot = how close the camera is (wide, table, close; at Jezero: rover, heli).
defineChapter(5, {
  title: "Where did Earth's robot go?",
  blurb: "Mars switches on his holo-table! Abe and Moon search all over Mars for Earth's robot and the missing telescope…",
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: true, earthAway: true, telescope: true, gift: false},
  endTitle: 'To be continued…',
  endText: 'A helicopter flew away with Moon! Find out what happens in Chapter 6: Who is controlling the helicopter?',
  learn: [
    'Mars is about half as wide as Earth and has about one tenth of its mass.',
    'A year on Mars is 687 Earth days. You would weigh only 38% of what you weigh on Earth.',
    'The air on Mars is thin and almost all carbon dioxide, so you would need a spacesuit.',
    'A vallis is a valley, a planum is a high plain, a mons is a mountain, and a crater is a hole made by a space rock.',
    'Olympus Mons is the tallest volcano in the solar system. Valles Marineris is the largest canyon.',
    'Jezero Crater once held a lake. The Perseverance rover landed there in February 2021.',
    'Ingenuity was the first helicopter to fly on another planet. It made 72 flights.'
  ],
  // pages for the wall screen: at = [latitude, longitude east], for the dot on the little map
  places: {
    start:      {tag: "MARS'S HOLO-TABLE", title: 'Explore Mars!', points: ['The table can show any place on Mars', "Mission: find Earth's robot"]},
    orbit:      {tag: 'MARS FACTS', title: 'Distance and year', points: ['228 million km from the Sun (Earth: 150 million km)', 'One Mars year = 687 Earth days']},
    size:       {tag: 'MARS FACTS', title: 'Size', points: ['Mars is about half as wide as Earth', '…and about twice as wide as the Moon']},
    volume:     {tag: 'MARS FACTS', title: 'Volume', points: ['More than six Marses would fit inside Earth']},
    mass:       {tag: 'MARS FACTS', title: 'Mass', points: ['Mars has about one tenth of the mass of Earth']},
    gravity:    {tag: 'MARS FACTS', title: 'Weight and gravity', points: ['45 kg on Earth feels like 17 kg on Mars', 'You can jump much higher!']},
    moons:      {tag: 'MARS FACTS', title: 'Two little moons', points: ['Phobos: about 22 km wide', 'Deimos: about 13 km wide']},
    core:       {tag: 'MARS FACTS', title: 'Inside Mars', points: ['Crust, mantle and a metal core', "NASA's InSight lander listened to marsquakes to find out"]},
    temp:       {tag: 'MARS FACTS', title: 'Temperature', points: ['Average: about −60°C. Brrr!', 'From about −150°C up to 20°C']},
    air:        {tag: 'MARS FACTS', title: 'The air', points: ['About 95% carbon dioxide', "About 100 times thinner than Earth's air"]},
    korolev:    {tag: 'CRATER · near the north pole', title: 'Korolev Crater', points: ['82 km wide', 'Filled with water ice 1.8 km thick, all year round'], at: [72.8, 164.5]},
    npole:      {tag: 'ICE CAP', title: 'The North Pole', points: ['Layers of water ice in a giant swirl', 'In winter, dry ice (frozen CO₂) covers the top'], at: [88, 0]},
    storm:      {tag: 'WEATHER', title: 'Dust storm!', points: ['No rain on Mars: only wind and dust', 'Some storms cover the whole planet, like in 2001'], at: [-40, 70]},
    mawrth:     {tag: 'VALLIS = VALLEY', title: 'Mawrth Vallis', points: ['An old valley with colourful layers of clay', 'Clay needs water to form!'], at: [22.4, 343]},
    becquerel:  {tag: 'CRATER', title: 'Becquerel Crater', points: ['167 km wide', 'A 1 km tall hill of pale sulphate layers', 'Dark sand blown in by the wind'], at: [22, 352]},
    iani:       {tag: 'CHAOS = JUMBLED LAND', title: 'Iani Chaos', points: ['About 200 km of broken blocks and hills', 'The ground collapsed when water rushed out from below'], at: [-2.5, 342]},
    marineris:  {tag: 'VALLES = VALLEYS', title: 'Valles Marineris', points: ['4,000 km long, 200 km wide', 'The largest canyon in the solar system'], at: [-14, 301]},
    olympus:    {tag: 'MONS = MOUNTAIN', title: 'Olympus Mons', points: ['About 25 km tall: nearly 3 Mount Everests', 'The tallest volcano in the solar system'], at: [18.6, 226]},
    promethei:  {tag: 'PLANUM = HIGH PLAIN', title: 'Promethei Planum', points: ['Near the south pole', 'Ice more than 3.5 km thick'], at: [-76, 105]},
    gale:       {tag: 'CRATER', title: 'Gale Crater', points: ['154 km wide, with Mount Sharp in the middle', 'Curiosity landed here in August 2012'], at: [-5.4, 137.8]},
    murray:     {tag: 'INSIDE GALE CRATER', title: 'Murray Buttes', points: ['Flat-topped hills of old, layered sandstone'], at: [-4.7, 137.4]},
    rubin:      {tag: 'INSIDE GALE CRATER', title: 'Vera Rubin Ridge', points: ['Named after astronomer Vera Rubin'], at: [-4.7, 137.4]},
    dunes:      {tag: 'SAND', title: 'Martian Dunes', points: ['Dark sand dunes that creep along in the wind'], at: [-4.6, 137.3]},
    hale:       {tag: 'CRATER', title: 'Hale Crater', points: ['Steep walls with long, thin gullies'], at: [-35.7, 323.6]},
    nirgal:     {tag: 'VALLIS = VALLEY', title: 'Nirgal Vallis', points: ['A dried-up river, about 700 km long'], at: [-28, 318]},
    marathon:   {tag: 'VALLEY', title: 'Marathon Valley', points: ['Opportunity had driven a full marathon, 42 km, when it got here'], at: [-2.3, 354.7]},
    neukum:     {tag: 'CRATER', title: 'Neukum Crater', points: ['About 100 km wide, with a dark dune field'], at: [-45, 28]},
    victoria:   {tag: 'CRATER', title: 'Victoria Crater', points: ['Wavy edges and rippled sand', 'Explored by the Opportunity rover'], at: [-2, 354.5]},
    jezero:     {tag: 'CRATER', title: 'Jezero Crater', points: ['45 km wide. It once held a lake!', 'A river made the delta on its edge'], at: [18.4, 77.6]},
  },
  build(scene, P){
    const {P0} = P;
    // everybody stays round the table; every line keeps the same terrain, hologram and camera
    const table = (o, lines) => scene('holo', P0, lines, Object.assign({}, o, {cut: !!o.cut, keep: {terrain: o.terrain, fact: o.fact, page: o.page, shot: o.shot}}));
    const jez = (o, lines) => scene('jezero', P0, lines, Object.assign({}, o, {keep: {shot: o.shot}}));

    scene('mars', P0, [
      ['', "Previously, in Chapter 4: What did Mars gift Abe & Moon?…"],
      ['', "Earth's robot zoomed away with the new telescope!"],
      ['', "Chapter 5: Where did Earth's robot go?"],
      ['moon', 'Where did they go?'],
      ['abe', 'They ran away with our telescope…'],
      ['mars', 'They must be somewhere at my place. But Mars is pretty big…'],
      ['moon', 'Can we track them?'],
      ['mars', 'We can! Come inside. I want to show you something cool…']], {cut: true});

    table({cut: true, shot: 'wide', page: 'start'}, [
      ['', "Whoosh! The door slides open. It is Mars's secret holo-table room!"],
      ['abe', 'Whoa… This is SO cool!'],
      ['mars', 'My holo-table can show any place on Mars. We will use it to find that robot.'],
      ['moon', 'How big is Mars, anyway?'],
      ['mars', 'Good question! First, let me tell you about me…']]);
    table({fact: 'orbit', shot: 'close'}, [
      ['mars', 'I am 228 million km from the Sun. Earth is closer: 150 million km.'],
      ['mars', 'So my trip round the Sun takes longer. My year is 687 Earth days!'],
      ['moon', "That's almost two Earth years. You would have fewer birthdays!"]]);
    table({fact: 'size', shot: 'close'}, [['mars', 'I am about half as wide as Earth, and about twice as wide as you, Moon!']]);
    table({fact: 'volume', shot: 'close'}, [['mars', 'More than six of me could fit inside Earth.']]);
    table({fact: 'mass', shot: 'close'}, [['mars', 'And I have only about one tenth of the mass of Earth.']]);
    table({fact: 'gravity', shot: 'close'}, [
      ['mars', 'So my gravity is weaker. If you weigh 45 kg on Earth, you would feel like only 17 kg here!'],
      ['abe', 'Then I can jump super high!']]);
    table({fact: 'moons', shot: 'close'}, [['mars', 'I have two tiny, lumpy moons: Phobos and Deimos.']]);
    table({fact: 'core', shot: 'close'}, [['mars', 'Inside, I have a rocky crust, a hot mantle and a metal core, a bit like Earth.']]);
    table({fact: 'temp', shot: 'close'}, [
      ['mars', 'I am cold! My average temperature is about −60°C.'],
      ['moon', 'Brrr…']]);
    table({fact: 'air', shot: 'close'}, [
      ['abe', 'Mars is full of CO₂?'],
      ['mars', 'Yes! My air is about 95% carbon dioxide, and about 100 times thinner than the air on Earth.'],
      ['moon', "Abe… You can't breathe that!"],
      ['mars', "He can't. In this room the air is fine, but outside he needs a spacesuit."]]);
    table({shot: 'wide', page: 'start', set: {suit: true}}, [
      ['moon', 'It fits perfectly!'],
      ['abe', 'How do I look?'],
      ['mars', 'Great! Now you are protected from the cold, the thin air and the dust.'],
      ['abe', "Now let's find Earth's robot and our telescope!"],
      ['', 'Vroom… vroom… A sound somewhere far away…'],
      ['mars', 'There it is! No time to waste. Table, show us Mars!']]);

    table({terrain: 'korolev', shot: 'close'}, [
      ['abe', 'Whoa, the table is changing! Is that ice?'],
      ['mars', 'Yes, near my north pole. This is Korolev Crater. It is full of water ice, 1.8 km thick!'],
      ['mars', 'Look, now we fly over the real crater!', 'korolev'],
      ['abe', 'It looks like a giant bowl of ice cream!', 'korolev'],
      ['moon', 'No robot here…']]);
    table({terrain: 'npole', shot: 'close'}, [
      ['abe', 'Looks cool…'],
      ['mars', 'It is very cool! This is my north pole. In winter, dry ice covers the top. Dry ice is frozen CO₂.']]);
    table({terrain: 'storm', shot: 'close'}, [
      ['abe', 'Does it rain here?'],
      ['mars', 'No rain. But I get big, windy dust storms!'],
      ['abe', 'Oh… Now everything looks blurry.'],
      ['mars', 'Sometimes a storm covers my whole planet. That happened in 2001.']]);
    table({terrain: 'mawrth', shot: 'close'}, [
      ['abe', 'Is this a valley?'],
      ['mars', 'Yes, Mawrth Vallis. "Vallis" is Latin for valley.'],
      ['moon', 'So many colours!'],
      ['mars', 'Those are layers of clay. Clay needs water, so water was here long ago.'],
      ['', 'Fun fact: "Mawrth" is the Welsh word for Mars!']]);
    table({terrain: 'becquerel', shot: 'close'}, [
      ['abe', 'Oh… A crater! Some of it is so dark.'],
      ['mars', 'That dark part is sand, blown in by the wind. This is Becquerel Crater, 167 km wide.'],
      ['mars', 'A space rock crashed here and made it. The pale hill is made of sulphate layers, left behind by water.']]);
    table({terrain: 'iani', shot: 'close'}, [
      ['moon', 'What happened here? It is such a mess!'],
      ['mars', 'This is Iani Chaos. "Chaos" means jumbled land: hills and blocks with no regular shape.'],
      ['mars', 'Water under the ground rushed out, and the land on top fell in.'],
      ['abe', 'It would be a great place for rock climbing!']]);
    table({terrain: 'marineris', shot: 'close'}, [
      ['abe', 'Wow… So big!'],
      ['mars', 'This is Valles Marineris, the largest canyon in the solar system. It is 4,000 km long!'],
      ['mars', "See the little blue line? That's how long Earth's Grand Canyon is."],
      ['moon', 'It looks like a tiny scratch!']]);
    table({terrain: 'olympus', shot: 'close'}, [
      ['abe', 'How tall is this one?'],
      ['mars', 'This is Olympus Mons. It is the tallest volcano in the solar system, about 25 km high!'],
      ['mars', 'The little blue one is Mount Everest.'],
      ['moon', 'You would need almost three Everests!']]);
    table({terrain: 'promethei', shot: 'close'}, [
      ['abe', 'This is ice, right?'],
      ['mars', 'Yes. This is Promethei Planum, near my south pole. "Planum" means a high, flat plain.'],
      ['mars', 'The ice here is more than 3.5 km thick.']]);
    table({terrain: 'gale', shot: 'close'}, [
      ['mars', "Still no robot… Let's try going through the craters."],
      ['abe', 'I know this place! This is Gale Crater, where the Curiosity rover landed!'],
      ['moon', 'And it took lots of selfies here!']]);
    table({terrain: 'murray', shot: 'table'}, [['mars', 'Faster, table! Murray Buttes…']]);
    table({terrain: 'rubin', shot: 'table'}, [['mars', 'Vera Rubin Ridge…']]);
    table({terrain: 'dunes', shot: 'table'}, [['moon', 'Martian dunes! Any wheel tracks? Nope.']]);
    table({terrain: 'hale', shot: 'table'}, [['mars', 'Hale Crater…']]);
    table({terrain: 'nirgal', shot: 'table'}, [['abe', 'Nirgal Vallis… It looks like a dried-up river!']]);
    table({terrain: 'marathon', shot: 'table'}, [['mars', 'Marathon Valley…']]);
    table({terrain: 'neukum', shot: 'table'}, [['mars', 'Neukum Crater…']]);
    table({terrain: 'victoria', shot: 'table'}, [['moon', 'Victoria Crater… It looks like a pie with wavy edges!']]);
    table({terrain: 'jezero', shot: 'close'}, [
      ['', 'Beep! Beep! Beep!'],
      ['mars', 'A robot signal! It is in Jezero Crater!'],
      ['moon', 'What is that fan shape on the side?'],
      ['mars', 'A river delta. Billions of years ago a river flowed into a lake here.'],
      ['mars', 'And this is the real place. The water came in through that deep valley.', 'jezero'],
      ['moon', 'I can almost hear it splash!', 'jezero'],
      ['abe', "That's where our telescope is. Come on, let's go!"]]);

    jez({cut: true, shot: 'rover'}, [
      ['', 'Jezero Crater, Mars…'],
      ['abe', 'There it is! That\'s our telescope!'],
      ['mars', "And that's Earth's robot, Perseverance. It landed right here, in Jezero Crater, in 2021."]]);
    jez({}, [
      ['', 'Whirr… whirr… whirr…']]);
    jez({act: 'heliIn'}, [
      ['moon', "Heyyy… It's a helicopter!"]]);
    jez({shot: 'heli', set: {heli: true}}, [
      ['mars', 'That is Ingenuity! It was the first helicopter ever to fly on another planet.'],
      ['', 'The real Ingenuity weighed just 1.8 kg. It was built for 5 test flights, but it made 72, from 2021 to 2024!']]);
    jez({}, [
      ['abe', 'Who is controlling it?'],
      ['mars', 'Moon… Be careful! This place is windy…']]);
    jez({act: 'heliGrab', set: {moonGone: true, heli: false}}, [
      ['moon', 'Wheee… Wait! Where are you taking me? Abeee!']]);
    jez({}, [
      ['abe', 'Moon! Come back!'],
      ['mars', 'The helicopter took Moon!'],
      ['abe', 'Who is controlling the helicopter?'],
      ['', 'Find out in Chapter 6!']]);
  }
});
