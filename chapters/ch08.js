// Chapter 8: Who is coming in the school bus? Part 2
// Options work like Chapter 7. demo can be epoxi, di, webb, travel, impact, silent, relay, planets, the real picture films approach, flash and flypast,
// or a photo from chapters/ch08/pics. set.roverMid shows the rover in the middle; set.all brings everybody on the bus; set.fly lifts the bus.
defineChapter(8, {
  title: 'Who is coming in the school bus? Part 2',
  blurb: 'A spacecraft that punched a hole in a comet, the biggest telescope in space, and a school bus full of planets that can… fly?!',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true},
  endTitle: 'To be continued…',
  endText: 'Where is the Milky Way? Find out in Chapter 9!',
  learn: [
    'A penetrator hits a world hard, so scientists can see what is inside.',
    "On 4 July 2005, Deep Impact's copper-nosed impactor hit Comet Tempel 1. It made a hole about 150 metres wide.",
    'Deep Impact flew past a second comet, Hartley 2, in November 2010. In August 2013 it went silent.',
    'An observatory spacecraft is a telescope in space. The James Webb is the largest: its mirror is 6.5 metres wide.',
    'A communications spacecraft passes messages on, from one side of the world to the other.',
    'The four planets closest to the Sun are small and rocky. The next four are giants.',
    "Pluto's path is tilted by about 17 degrees."
  ],
  places: {
    epoxi:   {tag: 'PENETRATOR SPACECRAFT', title: 'Deep Impact', points: ['Left Earth on 12 January 2005', 'It carried an impactor to hit a comet', 'Later it got a new name: EPOXI']},
    di:      {tag: 'DEEP IMPACT', title: 'The impactor', points: ['About 370 kg in all', 'About 100 kg of it was copper', 'It steered itself to the comet']},
    impact:  {tag: 'DEEP IMPACT', title: 'Big bang!', points: ['4 July 2005', 'It hit at about 37,000 km an hour', 'The hole: about 150 m wide']},
    hartley: {tag: 'DEEP IMPACT', title: 'Comet Hartley 2', points: ['Flew past on 4 November 2010', 'About 700 km away', 'The comet looks like a bowling pin!']},
    webb:    {tag: 'OBSERVATORY SPACECRAFT', title: 'James Webb', points: ['Left Earth on 25 December 2021', 'Mirror: 6.5 m wide', '18 mirrors, covered in gold']},
    hubble:  {tag: 'SPACE TELESCOPES', title: 'Webb and Hubble', points: ["Webb's mirror: 6.5 m", "Hubble's mirror: 2.4 m", 'Webb sees infrared light best']},
    far:     {tag: 'JAMES WEBB', title: 'Far from home', points: ['1.5 million km from Earth', 'About 4 times as far as the Moon']},
    arecibo: {tag: 'RADIO TELESCOPE', title: 'Arecibo', points: ['In Puerto Rico', 'The dish was 305 m wide', 'It fell down in December 2020']},
    vla:     {tag: 'RADIO TELESCOPE', title: 'Very Large Array', points: ['In New Mexico, USA', '27 dishes, each 25 m wide']},
    relay:   {tag: 'COMMUNICATIONS SPACECRAFT', title: 'Passing it on', points: ['Dish to satellite', 'Satellite to satellite', 'And down to the other side!']}
  },
  build(scene, P){
    const {P0} = P;
    const go = (o, lines) => scene('field', P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, lit: o.lit}}));

    go({cut: true, shot: 'bus'}, [
      ['', 'Previously, in Chapter 7: Who is coming in the school bus?…'],
      ['', 'The bus came back again!'],
      ['', 'Chapter 8: Who is coming in the school bus? Part 2'],
      ['moon', 'Vroom vroom! Something is coming…']]);
    go({act: 'roverIn', set: {busHere: false, roverMid: true}}, [
      ['abe', "Hey… It's our Mars rover!"],
      ['earth', 'Yes, it is! And since we know about him and the helicopter…'],
      ['jupiter', '…we will skip to the next spacecraft!']]);
    go({shot: 'types', lit: [6], set: {roverMid: false}}, [
      ['abe', "Okay… It's the penetrator now."],
      ['moon', "What's a penetrator?"],
      ['earth', 'Something that punches deep into a world, and leaves a hole.']]);
    go({demo: 'epoxi', page: 'epoxi'}, [
      ['abe', 'So we are going to see a big hole…'],
      ['earth', 'Exactly! Meet the next spacecraft: Deep Impact.']]);
    go({demo: 'tempel'}, [
      ['jupiter', 'It went to Comet Tempel 1. This comet is also from my family!']]);
    go({demo: 'glow'}, [
      ['abe', 'What just happened? Why is it so bright?'],
      ['earth', 'Deep Impact was programmed to make a hole, and study the inside of the comet.'],
      ['jupiter', 'That glow is the light from the big crash!'],
      ['abe', 'Show us how it did that!'],
      ['jupiter', "Sure! Let's see it one by one…"]]);
    go({demo: 'travel'}, [
      ['jupiter', 'It left Earth in January 2005 and travelled for six months to catch the comet.']]);
    go({demo: 'di', page: 'di'}, [
      ['jupiter', 'This is the impactor. It was riding on the front of the spacecraft.'],
      ['moon', 'It looks heavy!'],
      ['jupiter', 'It is! It has about 100 kg of copper inside, to punch the hole.']]);
    go({demo: 'impact', page: 'impact'}, [
      ['jupiter', 'It let go… and… BOOM!'],
      ['abe', 'Woah!!!']]);
    go({demo: 'approach'}, [
      ['jupiter', 'This is what the impactor saw, on its way to the comet.'],
      ['moon', 'Closer… closer… closer… Eek!']]);
    go({demo: 'flash'}, [
      ['jupiter', 'And this is what Deep Impact saw from far away.'],
      ['', 'There was so much dust that nobody could see the hole! Another spacecraft, Stardust, went back to look in 2011.']]);
    go({demo: 'flypast', page: 'hartley'}, [
      ['abe', 'Was that the end of it?'],
      ['earth', 'No! It went on to study another comet from the Jupiter family.'],
      ['jupiter', 'Hartley 2! It flew past in November 2010.']]);
    go({demo: 'hartley'}, [
      ['jupiter', 'Look how small Hartley 2 is, next to Tempel 1!']]);
    go({demo: 'silent'}, [
      ['jupiter', 'Then, in August 2013, Deep Impact went silent.'],
      ['abe', 'Maybe someday we will hear from it…'],
      ['jupiter', 'Yeah… Maybe someday.']]);

    go({act: 'busIn', set: {busHere: true}, shot: 'bus'}, [
      ['abe', 'The bus is back!'],
      ['earth', 'Any guess who is in it?'],
      ['abe', 'It has to be one of our friends…']]);
    go({act: 'doorOpen', set: {doorOpen: true}, shot: 'bus'}, [
      ['earth', 'Yes! Our close friend is here…']]);
    go({act: 'guest', guest: 'mars', set: {marsIn: true}}, [
      ['abe', "Hey… It's Mars!"],
      ['moon', 'Nice to see you!'],
      ['earth', 'Hey Mars, thanks for coming! What have you brought with you?'],
      ['mars', 'Nothing! I am just here to remind you about what you already know.'],
      ['abe', 'Oh… Did we forget something?'],
      ['mars', 'No, no. We just have a different name for it…']]);
    go({shot: 'types', lit: [7, 8], set: {busHere: false, doorOpen: false}}, [
      ['abe', 'We already know the last two?'],
      ['earth', 'Yeah! I remember the gift you gave Abe and Moon…'],
      ['mars', "Yes, that's right. A telescope!"]]);
    go({demo: 'webb', page: 'webb'}, [
      ['earth', 'This is the James Webb observatory spacecraft!'],
      ['abe', "But that's a telescope, not a spacecraft…"],
      ['mars', 'It is both! A telescope that flies in space is an observatory spacecraft.']]);
    go({demo: 'nebula'}, [
      ['mars', 'It is good to have many telescopes. Look, the same cloud in two kinds of light!'],
      ['earth', 'On the left is light you can see. On the right is infrared, and we can see the stars hiding inside!']]);
    go({demo: 'hubble', page: 'hubble'}, [
      ['mars', "This is Webb with the Hubble telescope. Webb's mirror is much wider."]]);
    go({demo: 'distance', page: 'far'}, [
      ['moon', 'Woah! Webb is even farther away than me!']]);
    go({demo: 'tennis'}, [
      ['mars', 'And its sunshield is as big as a tennis court.'],
      ['moon', 'Is that the biggest telescope?'],
      ['mars', 'It is the biggest in space. But on Earth there are even bigger ones: radio telescopes!']]);
    go({demo: 'dish'}, [
      ['mars', 'Big dishes like these catch radio waves. Spacecraft talk to us with radio waves too.']]);
    go({demo: 'arecibo', page: 'arecibo'}, [
      ['earth', 'This was Arecibo. For more than 50 years it was the biggest dish of all!']]);
    go({demo: 'vla', page: 'vla'}, [
      ['earth', 'And this is the Very Large Array. Many dishes work together like one giant one.']]);
    go({demo: 'relay', page: 'relay'}, [
      ['mars', 'And number 8: communications spacecraft! They pass messages on.'],
      ['abe', 'Like when Ingenuity called the rover, and the rover called the orbiter!'],
      ['mars', 'Exactly!']]);
    go({demo: 'link'}, [
      ['mars', 'Some even send messages to each other with laser light.']]);

    go({shot: 'types', lit: [1, 2, 3, 4, 5, 6, 7, 8]}, [
      ['abe', 'So… we have seen all eight!'],
      ['moon', 'Hooray! Where are we going next?']]);
    go({demo: 'planets'}, [
      ['earth', 'Somewhere far away! Look, this is our home. Mercury, Venus, Mars and I are the small, rocky planets.'],
      ['jupiter', 'Saturn, Uranus, Neptune and I are the giants, farther out.'],
      ['pluto', 'And me! My path is tilted.'],
      ['earth', 'Next time, we are going far, far beyond all this…']]);
    go({act: 'busIn', set: {busHere: true, all: true}, shot: 'bus'}, [
      ['abe', 'Why is the bus here again?'],
      ['earth', 'Because we are going on a journey!']]);
    go({act: 'cheer', shot: 'bus'}, [
      ['abe', 'Wow… Everyone is here!'],
      ['sun', 'Hello, my little ones! Who wants a ride?']]);
    go({set: {fly: true}, shot: 'bus'}, [
      ['earth', 'We are going to the Milky Way, in our flying bus!'],
      ['moon', 'But… where is the Milky Way?'],
      ['', 'Where is the Milky Way? Find out in Chapter 9!']]);
  }
});
