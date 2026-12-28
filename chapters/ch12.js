// Chapter 12: Is a shooting star hitting our bus?
// loc 'space' is the flying bus (exhibits in X9). loc 'camp' is the stargazing camp in the desert (exhibits in X12, see index.html). ex picks a detail, shot 'wide' fills the screen.
defineChapter(12, {
  title: 'Is a Shooting Star Hitting Our Bus?',
  blurb: 'WHOOSH! Phew… it missed! Camp under a sky full of meteors with Smart Mars, and find out what shooting stars really are.',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, fly: true, glasses: true},
  endTitle: 'To be continued…',
  endText: 'Why are we following the comet? Find out in Chapter 13!',
  learn: [
    'A shooting star is not a star. It is a meteor: a bit of dust or rock that burns up in the air.',
    'Most meteors are as small as a grain of sand. Some are as big as a boulder.',
    'In space it is a meteoroid. In the air it is a meteor. On the ground it is a meteorite.',
    'The colour of a meteor can tell you what it is made of.',
    'In a meteor shower, Earth flies through the dust that a comet or an asteroid left behind.',
    'Many meteoroids are pieces of asteroids that crashed into each other.',
    'Meteorites are very old. They tell us how the solar system began, about 4.6 billion years ago.',
    'Some meteorites are pieces of Mars!'
  ],
  places: {
    camp:   {tag: 'WHERE ARE WE?', title: 'The Atacama Desert', points: ['In Chile, high in the mountains', 'One of the driest places on Earth', 'Clear, dark skies for stargazing']},
    meteor: {tag: 'THE WORD', title: 'Meteor', points: ['Another name for a shooting star', 'A bit of dust or rock, burning up in the air', 'Not a star at all!']},
    speed:  {tag: 'SO FAST!', title: 'How fast is it?', points: ['Up to about 70 km every second', 'It lights up about 100 km above you', 'Most are gone in one second']},
    size:   {tag: 'HOW BIG?', title: 'Meteor sizes', points: ['Most: like a grain of sand', 'Some: like a pea or a marble', 'A few: like a boulder']},
    shower: {tag: 'SKY SHOW', title: 'Meteor shower', points: ['Many meteors in one night', 'They all seem to come from one place in the sky', 'You need no telescope, just your eyes!']},
    colour: {tag: 'CLUES', title: 'Meteor colours', points: ['Yellow: iron or sodium', 'Green: nickel', 'Blue-green: magnesium', 'Purple: calcium']},
    oid:    {tag: 'THE M WORDS', title: 'Meteoroid', points: ['A small rock in space', 'Smaller than an asteroid', 'It travels around the Sun']},
    or:     {tag: 'THE M WORDS', title: 'Meteor', points: ['The flash of light in the sky', 'The rock is burning up in the air']},
    ite:    {tag: 'THE M WORDS', title: 'Meteorite', points: ['The piece that lands on the ground', 'Usually less than 5% of the rock is left']},
    stone:  {tag: 'LOOK CLOSER', title: 'A stony meteorite', points: ['A thin black crust, melted by the heat', 'Tiny round beads inside', 'Little specks of shiny metal']},
    kuiper: {tag: 'FAR, FAR AWAY', title: 'The Kuiper Belt', points: ['A ring of icy worlds past Neptune', 'Named after the astronomer Gerard Kuiper', 'Pluto lives here!']},
    old:    {tag: 'TIME CAPSULE', title: 'Older than Earth', points: ['Some are more than 4.5 billion years old', 'They have hardly changed since then']},
    mars:   {tag: 'FROM MARS!', title: 'Mars meteorites', points: ['More than 350 have been found', 'A crash on Mars threw them into space', 'Some have Mars air trapped inside']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, ex: o.ex}}));
    const ride = (o, l) => at('space', o, l), camp = (o, l) => at('camp', o, l);

    ride({cut: true, demo: 'meteor', shot: 'wide'}, [
      ['', 'Previously, in Chapter 11: a ball of fire was racing towards the bus!'],
      ['', 'Chapter 12: Is a shooting star hitting our bus?']]);
    ride({demo: 'meteor', ex: 'miss', shot: 'wide'}, [
      ['', 'WHOOOOSH!!!']]);
    ride({shot: 'ride', act: 'boom9'}, [
      ['moon', 'Phew! The shooting star missed us!'],
      ['mars', 'There is no such thing as a shooting star!'],
      ['abe', 'What?! But I just saw one!'],
      ['mars', 'You saw something much more exciting. Come on, let me show you. We need a dark place!'],
      ['sun', 'Dark? Then I will wait on the other side of Earth. Good night, everyone!']]);

    camp({cut: true, shot: 'wide'}, [
      ['', 'The bus landed in a desert, far away from all the city lights.'],
      ['abe', 'Wow… Look at all those stars!']]);
    camp({page: 'camp'}, [
      ['earth', 'Welcome to the Atacama Desert in Chile. It is one of the best places on me to watch the sky!'],
      ['moon', 'What are those giant dishes?'],
      ['mars', 'They are radio telescopes. They catch radio waves from space.']]);
    camp({act: 'look12'}, [
      ['mercury', 'There! A shooting star! Quick, make a wish!'],
      ['mars', 'Ahem. As I was saying… it is not a star.']]);
    camp({demo: 'notstar', page: 'meteor'}, [
      ['mars', 'A star is a giant ball of hot gas, very far away. This is just a tiny bit of dust or rock, and it is close to us.'],
      ['mars', 'Its real name is meteor.']]);
    camp({demo: 'burn', page: 'speed'}, [
      ['mars', 'In space, it is dark and cold. But then it hits the atmosphere, the air around Earth, very, very fast.'],
      ['mars', 'The air in front gets squeezed and super hot. So the rock glows, and burns up!'],
      ['abe', 'How fast is it?'],
      ['mars', 'The fastest ones could fly from Delhi to Agra in 3 seconds!']]);
    camp({demo: 'sizes', ex: 'sand', page: 'size'}, [
      ['pluto', 'Then it must be really big!'],
      ['mars', 'No! Most of them are as small as a grain of sand.'],
      ['pluto', 'Smaller than me? I like them already!']]);
    camp({demo: 'sizes', ex: 'boulder', page: 'size'}, [
      ['mars', 'But a few are as big as a boulder. Those make a very bright light. We call it a fireball.'],
      ['moon', 'Like the one that nearly hit us!']]);
    camp({demo: 'shower', page: 'shower', act: 'cheer12'}, [
      ['venus', 'Ooh! There are so many of them now!'],
      ['mars', 'This is a meteor shower! These are the Geminids. They come every December.'],
      ['abe', 'Gemini… the Twins! I know them!'],
      ['mars', 'Yes! It looks as if they all fly out of that constellation.']]);
    camp({demo: 'trail'}, [
      ['jupiter', 'Where does all this dust come from?'],
      ['mars', 'Comets and some asteroids leave a trail of dust behind them. And once a year, Earth flies right through it!'],
      ['earth', 'It tickles!']]);
    camp({demo: 'nights', shot: 'wide'}, [
      ['mars', 'So you can put meteor showers in your calendar!']]);
    camp({demo: 'colours', page: 'colour'}, [
      ['venus', 'Why do they have different colours?'],
      ['mars', 'Because they are made of different minerals. Iron glows yellow. Nickel glows green.'],
      ['mars', 'Magnesium is blue-green, and calcium is purple.'],
      ['abe', 'It is like fireworks!']]);
    camp({demo: 'three', page: 'meteor'}, [
      ['moon', 'Meteor, meteoroid, meteorite… I am so mixed up!'],
      ['mars', 'It is one rock with three names. It depends on where it is.']]);
    camp({demo: 'three', ex: 'oid', page: 'oid'}, [
      ['mars', 'Out in space, it is a meteoroid. It is a small rock that goes around the Sun.']]);
    camp({demo: 'three', ex: 'or', page: 'or'}, [
      ['mars', 'When it burns up in the air, it is a meteor.']]);
    camp({demo: 'three', ex: 'ite', page: 'ite'}, [
      ['mars', 'And if a piece lands on the ground, it is a meteorite.'],
      ['moon', 'I know how to remember it! Meteoroid is in the void. Meteorite… all right, it landed!'],
      ['mars', 'That is… actually very good.']]);
    camp({act: 'thump12', set: {stone: true}}, [
      ['', 'THUMP!'],
      ['saturn', 'What was that?!'],
      ['mars', 'No way… A real meteorite! Right here!'],
      ['mercury', 'Careful! It must be super hot!'],
      ['mars', 'Surprise! Small ones are usually not hot when they land. Only the outside melted, for a few seconds.']]);
    camp({demo: 'stone', page: 'stone'}, [
      ['mars', 'See the thin black crust? That is from the trip through the air.']]);
    camp({demo: 'stone', ex: 'cut', page: 'stone'}, [
      ['mars', 'And look inside! Little round beads, and specks of metal.'],
      ['abe', 'It is beautiful!'],
      ['mars', 'If you ever find a strange rock like this, show it to a grown-up. Scientists love them.']]);

    ride({cut: true, shot: 'ride', act: 'cheer9'}, [
      ['sun', 'Good morning! Did you see any shooting… ehm… meteors?'],
      ['abe', 'Hundreds! But where do they come from, Mars?'],
      ['mars', 'Follow me!']]);
    ride({demo: 'smash'}, [
      ['mars', 'Asteroids sometimes crash into each other. CRASH! The broken pieces become meteoroids.']]);
    ride({demo: 'orbits', ex: 'in'}, [
      ['mars', 'They travel around the Sun, just like us. Some are near the rocky planets: Mercury, Venus, Earth and me.'],
      ['uranus', 'And some are out here with us!']]);
    ride({demo: 'orbits', ex: 'kuiper', page: 'kuiper'}, [
      ['pluto', 'There are many in my neighbourhood too, in the Kuiper Belt!'],
      ['pluto', 'It is named after Gerard Kuiper, an astronomer.']]);
    ride({demo: 'origin', page: 'old'}, [
      ['moon', 'Why do scientists care about old rocks?'],
      ['mars', 'Because they are leftovers from when the solar system was born, about 4.6 billion years ago.'],
      ['sun', 'I remember that! I was a baby. There were rocks everywhere.']]);
    ride({demo: 'marsrock', ex: 'hit', page: 'mars'}, [
      ['mars', 'And now, the best part. Long ago, big rocks hit me. Ouch! Pieces of me flew into space.'],
      ['mars', 'And some of them landed on Earth!'],
      ['abe', 'So there are pieces of YOU on Earth?!']]);
    ride({demo: 'marsrock', ex: 'air', page: 'mars'}, [
      ['mars', 'Yes! Some have tiny bubbles inside, with my air in them. That is how scientists knew they came from me.'],
      ['earth', 'I will take good care of them, Mars.']]);
    ride({shot: 'ride'}, [
      ['mars', 'See? That is why I know so much about meteors.'],
      ['moon', 'Everything is related to you, Smart Mars!']]);
    ride({demo: 'comet', shot: 'wide'}, [
      ['', 'The bus flew on. And then, something bright and beautiful came into view…']]);
    ride({demo: 'comet'}, [
      ['pluto', 'Is that a comet?'],
      ['sun', 'Yes! We are following it slowly to the outer solar system.'],
      ['moon', 'Why are we following the comet?'],
      ['', 'Why are we following the comet? Find out in Chapter 13!']]);
  }
});
