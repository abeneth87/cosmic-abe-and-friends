// Chapter 3: Is Mars Safe from Asteroids?
// Options on the first line of a scene: act = a one-off animation, set = flags that stay on,
// cut = jump straight there (no walking), cam / tv / scope / view = special camera views.
defineChapter(3, {
  title: 'Is Mars Safe from Asteroids?',
  blurb: 'Two asteroids near Mars turn out to be his moons, and Mars teaches Abe and Moon all about asteroids.',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: true, earthAway: true, telescope: true},
  endTitle: 'To be continued…',
  endText: 'Mars sent a gift down by parachute! What is inside? Find out in Chapter 4: What did Mars gift Abe & Moon?',
  learn: [
    'Mars has two small moons: Phobos and Deimos.',
    'They may once have been asteroids. Scientists are still finding out.',
    'An asteroid is a small, rocky body that goes round the Sun.',
    'Most asteroids are lumpy. Very few are round, like the dwarf planet Ceres.',
    'Asteroids are made of rock, carbon, or metals like iron and nickel.',
    'Most asteroids are in the asteroid belt between Mars and Jupiter.',
    'Scientists study asteroids to keep Earth safe and to learn how the planets were made.'
  ],
  build(scene, P){
    const {P0} = P;
    scene('mars', P0, [
      ['', 'Previously, in Chapter 2: Is Jupiter Fat?…'],
      ['abe', 'Yeah… definitely!'],
      ['mars', 'Would you guys like to try my telescope?'],
      ['moon', 'Yes! Count me in…']], {cut: true});
    scene('mars', P0, [
      ['moon', 'Mars… I see 2 asteroids close to us…'],
      ['abe', 'Are they going to hit us?'],
      ['', 'Chapter 3: Is Mars safe from asteroids?'],
      ['mars', 'What?? Let me see…']], {scope: 'asteroids', keep: {scope: 'asteroids'}});
    scene('mars', P0, [
      ['mars', "Haha! They won't hit us… Not now and not yet! Maybe in about 50 million years one of them will!"]], {act: 'moonsShow'});
    scene('mars', P0, [
      ['abe', 'What are they, Mars?'],
      ['mars', 'They are my moons! The bigger one is Phobos, and the smaller one is Deimos.'],
      ['moon', 'Are they asteroids or moons?'],
      ['mars', 'Yeah buddy! They are my moons… Maybe, long ago, they used to be asteroids…'],
      ['moon', "Why aren't they round like me?"],
      ['moon', 'Are they my distant cousins??'],
      ['mars', 'Haha! If you can call them that… Do you want to know the whole story?'],
      ['mars', 'Remember I told you about Jupiter tossing asteroids?'],
      ['abe', 'Yes…'],
      ['moon', 'Tell us more…']]);

    scene('jupiter', [], [
      ['', 'Back in time… One day, while walking…'],
      ['', 'Two small asteroids drifted out of the asteroid belt, close to Jupiter…']], {cut: true, act: 'flashback', set: {mmAt: 'jupiter'}});
    scene('jupiter', [], [['jupiter', 'Whoa, you are too close! My gravity is swinging you round!']], {act: 'toss2'});
    scene('jupiter', [], [
      ['jupiter', 'Oh no… I tossed 2 asteroids by mistake!'],
      ['', "Jupiter's strong gravity flung the two asteroids away, towards Mars!"]]);
    scene('mars', [], [
      ['mars', 'Oh! They look like a peanut and a potato… Let me catch them!']], {cut: true});
    scene('mars', [], [
      ['mars', 'There… That looks much better…'],
      ['', "Mars's gravity held on to them, and now they go round and round him as his two moons."],
      ['', 'This is one idea. Some scientists think the moons were made from rocks thrown up when something big crashed into Mars. They are still finding out!']], {act: 'catch'});
    scene('mars', [], [
      ['', 'The asteroid belt goes round the Sun between Mars and Jupiter. Mars and Jupiter go round the Sun too.']], {cut: true, view: 'solar'});

    scene('mars', P0, [
      ['abe', 'Wow…'],
      ['mars', "Well… That's just one of the many cool things about Deimos and Phobos."],
      ['moon', "That's so cool…"],
      ['abe', 'Tell us more about them…']], {cut: true, act: 'flashback'});
    scene('mars', P0, [
      ['mars', 'Phobos is about 22 km wide. Deimos is only about 12 km wide. Both are tiny next to our Moon!'],
      ['mars', 'Phobos is slowly spiralling closer to me. In tens of millions of years it will crash into me or break up into a ring.'],
      ['moon', 'What are they made of?'],
      ['mars', "That is a lot to take in… Where do I begin?"]], {scope: 'phobos', keep: {scope: 'phobos'}});

    scene('mars', P0, [
      ['mars', "Let's start with: what's an asteroid?"],
      ['mars', 'An asteroid is a small, rocky body going round the Sun.'],
      ['mars', "It is too small to be called a planet, and most asteroids aren't round like planets."],
      ['mars', 'But some are still big enough to do serious damage if they hit Earth.'],
      ['moon', 'What if they hit Earth?! Oh no! Poor Earth!!!']]);
    scene('mars', P0, [
      ['mars', 'Nearly all asteroids are rough, lopsided and covered in craters.'],
      ['abe', 'What are craters??'],
      ['mars', 'Craters are round holes, made when smaller rocks crash into them.'],
      ['mars', 'Asteroids are nearly always lumpy, like Vesta. Very rarely they are round, like Ceres.'],
      ['moon', 'It looks like Pluto…'],
      ['mars', 'Yeah! Ceres is called a dwarf planet, just like Pluto.']], {cut: true, view: 'lab', lab: 'shapes', keep: {view: 'lab', lab: 'shapes'}});
    scene('mars', P0, [
      ['mars', 'Asteroids are made of many elements.'],
      ['mars', 'C-type asteroids have lots of carbon, so they look very dark, like charcoal. They are the most common kind. Mathilde is one.'],
      ['mars', 'S-type asteroids are made of stony rock, and look grey-brown. Eros is one, and it is shaped a bit like a peanut.'],
      ['mars', 'M-type asteroids are full of metals, like iron and nickel. Psyche is the biggest one we know, and NASA is sending a spacecraft to visit it!'],
      ['moon', 'Psyche is huge next to the others!']], {cut: true, view: 'lab', lab: 'types', keep: {view: 'lab', lab: 'types'}});
    scene('mars', P0, [
      ['mars', 'Most asteroids are solid, because they were melted at some point long ago.'],
      ['mars', "Others, like Bennu, are rubble piles: loose rocks held together by the asteroid's own gravity."],
      ['abe', 'How do we know Bennu is a rubble pile?'],
      ['mars', 'Because a spacecraft went and touched it! Let me show you…']], {cut: true, view: 'lab', lab: 'rubble', keep: {view: 'lab', lab: 'rubble'}});
    scene('mars', P0, [
      ['', 'NASA sent a spacecraft called OSIRIS-REx to asteroid Bennu. Bennu is only about 490 metres wide, and shaped like a spinning top.'],
      ['mars', 'It has big solar panels for power, a dish antenna to talk to Earth, and a long arm with a round sampler on the end.']], {cut: true, view: 'bennu'});
    scene('mars', P0, [
      ['', 'In October 2020, OSIRIS-REx slowly came down, folded its solar panels up out of the way, and touched Bennu with its arm for just a few seconds.'],
      ['mars', 'It puffed out gas to stir up the dust and pebbles, and caught some in the sampler!'],
      ['', 'Bennu was so loose that the arm sank in, like stepping into a ball pit. Rocks sprayed everywhere!'],
      ['mars', 'Then it backed away, flew home, and dropped its sample to Earth in a capsule with a parachute, in 2023.'],
      ['moon', 'A parachute! Like a present falling from the sky!']], {view: 'bennu', act: 'tag', keep: {view: 'bennu'}});
    scene('mars', P0, [
      ['mars', 'Most asteroids go round the Sun in the asteroid belt, between me and Jupiter.'],
      ['mars', "Heat from the Sun can slowly nudge an asteroid closer to Jupiter or Saturn. Their gravity can pull it right out of the belt."],
      ['mars', 'Then it may end up going round the Sun near Earth. These are called near-Earth objects, or NEOs.'],
      ['mars', "NEOs don't stay long. They hit the Sun or a planet, or get thrown out of the solar system."]], {cut: true, view: 'solar', keep: {view: 'solar'}});
    scene('mars', P0, [
      ['abe', 'Will one of them hit Earth?'],
      ['mars', 'Most asteroids are not heading for Earth. A few, like Bennu, have a small chance of hitting Earth a couple of hundred years from now.'],
      ['mars', 'So scientists study asteroids, to learn how to push one away from Earth if they ever need to.'],
      ['mars', "In 2022, NASA's DART spacecraft bumped into a small asteroid on purpose, and changed its path!"],
      ['mars', 'Asteroids are also leftovers from when the planets were made. They are some of the oldest rocks in the solar system.'],
      ['mars', "They may even help us find out where Earth's water first came from!"]], {cut: true});

    scene('mars', P0, [
      ['abe', 'Wow… Mars…'],
      ['mars', 'Thanks guys… I have got a gift for you both…'],
      ['moon', 'You are awesome…'],
      ['abe', 'Awesome, Mars!'],
      ['mars', 'I want you to open it… Here it comes…']]);
    scene('mars', P0, [
      ['', 'A gift came floating down from the sky on a parachute!'],
      ['moon', 'What is it?']], {act: 'gift'});
    scene('mars', P0, [['', 'What did Mars gift Abe & Moon? Find out in Chapter 4!']]);
  }
});
