// Chapter 15: What are the moons of Saturn?
// loc 'space' is the flying bus; Saturn is the guide again (exhibits in X9).
// loc 'titan' is the ground of Titan (exhibits in X15, see index.html).
// flags: down (the bus has landed), rain (methane rain and umbrellas), wings (Abe flies), drone (Dragonfly is here).
defineChapter(15, {
  title: 'What Are the Moons of Saturn?',
  blurb: 'Meet a moon like an eye, a moon like a sponge and a moon like a dumpling. Then hold on tight: the bus is landing on Titan with a parachute!',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, fly: true, glasses: true},
  endTitle: 'To be continued…',
  endText: 'Do any of Saturn’s moons have water? Find out in Chapter 16!',
  learn: [
    'Saturn has 293 known moons. Most of them are very small.',
    'Titan is the biggest one. It is even bigger than the planet Mercury!',
    'Mimas has a giant crater, Hyperion looks like a sponge, and Iapetus is half dark and half bright.',
    'Titan is the only moon with thick air. The air is orange and hazy.',
    'Titan has rain, rivers and lakes. But they are not water. They are liquid methane.',
    'The spacecraft Cassini and Huygens left Earth in 1997. People from 17 countries worked together.',
    'Huygens landed on Titan on 14 January 2005, with parachutes.',
    'A flying robot called Dragonfly plans to visit Titan in 2034.'
  ],
  places: {
    family:  {tag: 'THE FAMILY', title: 'The big moons', points: ['This picture shows their true sizes next to each other', 'Titan is by far the biggest', 'Most of the 293 moons are tiny']},
    mimas:   {tag: 'MOON', title: 'Mimas', points: ['About 400 km wide', 'Its giant crater is called Herschel', 'The crater is 130 km wide']},
    hyperion:{tag: 'MOON', title: 'Hyperion', points: ['Full of deep holes', 'It is not round', 'It tumbles, and nobody can say which way up it will be']},
    iapetus: {tag: 'MOON', title: 'Iapetus', points: ['One side dark, one side bright', 'Dark dust from the moon Phoebe falls on it', 'A long mountain wall runs around its middle']},
    pan:     {tag: 'TINY MOON', title: 'Pan', points: ['About 28 km wide', 'It lives in a gap in the rings', 'Ring dust made the belt around it']},
    swap:    {tag: 'TWINS?', title: 'Janus and Epimetheus', points: ['They share almost the same path', 'Every four years they swap places', 'They never crash!']},
    phoebe:  {tag: 'MOON', title: 'Phoebe', points: ['Very dark, and far away', 'It goes around Saturn the other way', 'Many of the small outer moons do that too']},
    icy:     {tag: 'ICE MOONS', title: 'Tethys, Dione and Rhea', points: ['Made mostly of ice', 'Giovanni Cassini found all three', 'Rhea is the second biggest moon of Saturn']},
    encel:   {tag: 'MOON', title: 'Enceladus', points: ['About 500 km wide', 'The brightest world in the solar system', 'White like fresh snow']},
    size:    {tag: 'HOW BIG?', title: 'Titan', points: ['About 5,150 km wide', 'Bigger than Mercury', 'Only Jupiter’s moon Ganymede is a bigger moon']},
    air:     {tag: 'SPECIAL!', title: 'Titan has air', points: ['The only moon with thick air', 'Mostly nitrogen, like the air on Earth', 'But no oxygen, so you cannot breathe it']},
    craft:   {tag: 'THE EXPLORERS', title: 'Cassini and Huygens', points: ['Cassini: 6.7 metres tall', 'Huygens: the little lander', 'Named after the two scientists']},
    launch:  {tag: '1997', title: 'Lift-off!', points: ['15 October 1997', 'From Florida, in the USA', 'Seven years to Saturn']},
    route:   {tag: 'THE LONG WAY', title: 'Four pushes', points: ['Venus, 1998 and 1999', 'Earth, 1999', 'Jupiter, 2000', 'Saturn, 2004!']},
    flags:   {tag: 'TEAMWORK', title: '17 countries', points: ['NASA built Cassini', 'ESA, the space agency of Europe, built Huygens', 'Italy made the big dish']},
    letgo:   {tag: '2004', title: 'Goodbye, Huygens!', points: ['24 December 2004', 'Three weeks alone to Titan', 'It was asleep most of the way']},
    fall:    {tag: '2005', title: 'Down, down, down', points: ['14 January 2005', 'About two and a half hours under parachutes', 'It took pictures all the way']},
    titan:   {tag: 'WHERE ARE WE?', title: 'On Titan', points: ['Orange, dark and hazy', 'Very cold', 'You weigh only a little here']},
    cold:    {tag: 'BRRR!', title: 'How cold is it?', points: ['Your freezer: about minus 18 degrees', 'The coldest place on Earth: minus 89', 'Titan: minus 179!']},
    lander:  {tag: 'HELLO!', title: 'Huygens', points: ['Worked on the ground for more than an hour', 'The farthest landing ever', 'It is still here']},
    lakes:   {tag: 'RADAR MAP', title: 'Lakes on Titan', points: ['Radar can look through the haze', 'Dark means flat and smooth: a lake!', 'The lakes are liquid methane and ethane']},
    rain:    {tag: 'WEATHER', title: 'Methane rain', points: ['Bigger drops than on Earth', 'They fall slowly, like snowflakes', 'The rain fills the rivers and lakes']},
    wings:   {tag: 'SUPER POWER', title: 'You could fly!', points: ['The air is thick', 'You are light', 'With wings on your arms you could fly like a bird']},
    drone:   {tag: 'COMING SOON', title: 'Dragonfly', points: ['A flying robot, as big as a car', 'Plans to start in 2028', 'And to land here in 2034']},
    dive:    {tag: '2017', title: 'The last dive', points: ['Cassini flew around Saturn 294 times', 'On 15 September 2017 it dived into Saturn', 'It sent news until the very end']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, ex: o.ex}}));
    const ride = (o, l) => at('space', o, l), titan = (o, l) => at('titan', o, l);

    ride({cut: true, demo: 'moons', shot: 'wide'}, [
      ['', 'Previously, in Chapter 14: Saturn counted his moons. 293!'],
      ['', 'Chapter 15: What are the moons of Saturn?']]);
    ride({shot: 'ride'}, [
      ['moon', 'Wow, really? 293 moons? What are they?'],
      ['saturn', 'Some are big, some are tiny, and some look very funny. Come and meet my family!'],
      ['earth', 'I have only one Moon.'],
      ['moon', 'One is enough. I am a very good one!']]);

    ride({demo: 'family', page: 'family'}, [
      ['saturn', 'These are my eight big moons. Most of them have the names of giants from old stories.'],
      ['saturn', 'And do you see the biggest one? That is Titan. We will visit him later!']]);
    ride({demo: 'mimas', page: 'mimas'}, [
      ['saturn', 'This is little Mimas. Long ago a big rock hit him and left a giant crater.'],
      ['mars', 'It looks like an eye! Mimas, stop looking at me!']]);
    ride({demo: 'hyperion', page: 'hyperion'}, [
      ['saturn', 'Hyperion is full of holes, like a sponge. And he tumbles all the time.'],
      ['venus', 'Can I borrow him for my bath?']]);
    ride({demo: 'iapetus', page: 'iapetus'}, [
      ['saturn', 'Iapetus has two colours. One side is dark, and the other side is bright like snow.'],
      ['jupiter', 'Like a cookie, half in chocolate! Mmm!']]);
    ride({demo: 'pan', page: 'pan'}, [
      ['saturn', 'Tiny Pan lives inside my rings. Dust from the rings made a belt around him.'],
      ['abe', 'He looks like a dumpling! Now I am hungry.']]);
    ride({demo: 'swap', page: 'swap'}, [
      ['saturn', 'Janus and Epimetheus share one path. Every four years they swap places!'],
      ['pluto', 'And they never bump? They are good at sharing.']]);
    ride({demo: 'phoebe', page: 'phoebe'}, [
      ['saturn', 'And this is Phoebe. She goes around me backwards.'],
      ['mercury', 'Phoebe! Wrong way!']]);
    ride({demo: 'icy', page: 'icy'}, [
      ['saturn', 'Tethys, Dione and Rhea are balls of ice. Tethys has a canyon that is much longer than the Grand Canyon.'],
      ['neptune', 'Balls of ice? I like them already.']]);
    ride({demo: 'encel', page: 'encel'}, [
      ['saturn', 'Enceladus is small, but he shines brighter than fresh snow. And he has a secret…'],
      ['uranus', 'A secret? Tell us, tell us!'],
      ['saturn', 'Not yet! First you must meet my biggest moon.']]);

    ride({demo: 'big', page: 'size'}, [
      ['saturn', 'Here he is: Titan! He is bigger than the planet Mercury.'],
      ['mercury', 'Hey! But I am still a planet!'],
      ['jupiter', 'And my moon Ganymede is a little bit bigger. Just saying.']]);
    ride({demo: 'air', page: 'air'}, [
      ['saturn', 'Titan is the only moon with a thick atmosphere. It is full of orange haze.'],
      ['earth', 'So nobody could see the ground from outside?'],
      ['saturn', 'Nobody! So people sent two explorers.']]);

    ride({demo: 'craft', page: 'craft'}, [
      ['saturn', 'Cassini was as tall as a house with two floors. And she carried little Huygens.']]);
    ride({demo: 'launch', page: 'launch'}, [
      ['abe', 'Three, two, one… lift-off!'],
      ['saturn', 'They left Earth in October 1997. The trip to me took seven years.']]);
    ride({demo: 'route', page: 'route'}, [
      ['sun', 'Seven years? Why did they fly past Venus first? That is the wrong way!'],
      ['saturn', 'Because planets can help! When a spacecraft flies close to a planet, it gets a push from gravity.'],
      ['venus', 'I pushed them twice!'],
      ['earth', 'I pushed them once.'],
      ['jupiter', 'And I gave them a really big one!']]);
    ride({demo: 'flags', page: 'flags'}, [
      ['saturn', 'People from 17 countries worked on it together.'],
      ['moon', 'That is a lot of friends!']]);
    ride({demo: 'letgo', page: 'letgo'}, [
      ['saturn', 'On 24 December 2004, Cassini let go of Huygens. Bye-bye, little one!'],
      ['pluto', 'All alone? He was very brave.']]);
    ride({demo: 'fall', page: 'fall'}, [
      ['saturn', 'Huygens fell into the orange clouds, and his parachutes opened, one after the other.'],
      ['abe', 'I want to do that too! Does the bus have a parachute?'],
      ['saturn', 'Hee hee. Press the red button!']]);

    titan({cut: true, shot: 'wide', act: 'land15'}, [
      ['', 'WHOOOOSH! FLOP! The bus landed on Titan!']]);
    titan({page: 'titan', set: {down: true}}, [
      ['abe', 'We did it! And everything is orange!'],
      ['mercury', 'It is so dark here. Who switched off the light?'],
      ['saturn', 'The haze keeps most of the sunlight out. Welcome to Titan!']]);
    titan({demo: 'cold', page: 'cold'}, [
      ['neptune', 'Ahh, this is nice and cool.'],
      ['earth', 'Cool? It is minus 179 degrees! Brrr!'],
      ['saturn', 'It is so cold that ice is as hard as rock. The pebbles here are made of ice!']]);
    titan({page: 'lander'}, [
      ['moon', 'Look! Over there! Is that Huygens?'],
      ['saturn', 'Yes! He landed here on 14 January 2005. No robot ever landed farther from home.'],
      ['saturn', 'He took photos all the way down. Look!', 'titan'],
      ['abe', 'Dry river beds! And then he sits between round stones.', 'titan']]);
    titan({demo: 'lakes', page: 'lakes'}, [
      ['saturn', 'Titan has rivers and lakes, just like Earth. Cassini found them with radar.'],
      ['earth', 'Ooh, can I go for a swim?'],
      ['saturn', 'Better not! It is not water. It is liquid methane.'],
      ['abe', 'Methane? That is the gas in many kitchen stoves!']]);
    titan({page: 'rain', set: {rain: true}, act: 'rain15'}, [
      ['pluto', 'Plop! Something fell on my head!'],
      ['saturn', 'It is raining methane! The drops are big, and they fall as slowly as snowflakes.'],
      ['venus', 'Umbrellas, everybody!']]);
    titan({page: 'wings', set: {rain: false, wings: true}, act: 'wings15'}, [
      ['saturn', 'And now the best thing. The air is thick, and you are light. So with wings, you can fly!'],
      ['abe', 'Woo-hoo! Look at me! I am a bird!'],
      ['jupiter', 'Me next! Me next!'],
      ['saturn', 'Umm… I think we need bigger wings for you.']]);
    titan({page: 'drone', set: {wings: false, drone: true}}, [
      ['mars', 'What is that? A helicopter?'],
      ['saturn', 'That is Dragonfly, a flying robot. NASA wants to send it here. It should land in 2034!'],
      ['abe', 'In 2034? Then I can watch it on TV!'],
      ['mars', 'My Ingenuity will be so proud.']]);

    ride({cut: true, demo: 'dive', page: 'dive'}, [
      ['moon', 'And what happened to Cassini?'],
      ['saturn', 'She stayed with me for 13 years. Then her fuel was almost gone, and she dived into my clouds.'],
      ['sun', 'Like a shooting star. Goodbye, Cassini, and thank you!']]);
    ride({shot: 'ride', act: 'cheer9'}, [
      ['earth', 'So many moons! But tell me, Saturn… is there water on any of them?'],
      ['saturn', 'Water? Hmmm. Do you remember that Enceladus has a secret?'],
      ['abe', 'Tell us! Please!']]);
    ride({demo: 'encel', ex: 'end', shot: 'wide'}, [
      ['', 'Do any of Saturn’s moons have water? Find out in Chapter 16!']]);
  }
});
