// Chapter 7: Who is coming in the school bus?
// Options on the first line of a scene: demo = what floats in the middle (nh, cassini, ibex, philae, route, orbit, edge, dive, huygens, titan,
// comet, duck, rosetta, landing, sleep, or a photo from chapters/ch07/pics), page = the info panel, shot = camera (types, bus), lit = which of the 8 kinds glow.
defineChapter(7, {
  title: 'Who is coming in the school bus?',
  blurb: 'The school bus has special guests! Pluto, Saturn and Jupiter each bring something amazing: spacecraft that visited them, and a comet shaped like a duck…',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: true},
  endTitle: 'To be continued…',
  endText: 'Who is coming in the school bus next? Find out in Chapter 8!',
  learn: [
    'A flyby spacecraft zooms past a world and never stops. New Horizons flew past Pluto in July 2015.',
    'An orbiter goes round and round a world. Cassini went round Saturn from July 2004 to September 2017.',
    'IBEX is an orbiter that goes round Earth and maps the edge of the solar system.',
    'An atmospheric spacecraft studies the air of a world. Huygens floated down to Titan in January 2005.',
    'A comet is a ball of ice, dust and rock. Comet 67P is shaped a bit like a rubber duck!',
    'A lander touches down and stays in one place. In November 2014, Philae made the first landing on a comet.'
  ],
  places: {
    nh:      {tag: 'FLYBY SPACECRAFT', title: 'New Horizons', points: ['Left Earth in January 2006', 'The first spacecraft to visit Pluto', 'About as big as a piano']},
    route:   {tag: 'NEW HORIZONS', title: 'A very long trip', points: ['2007: past Jupiter', '2015: past Pluto', '2019: past Arrokoth', 'It is still flying away from us!']},
    cassini: {tag: 'ORBITER SPACECRAFT', title: 'Cassini', points: ['Left Earth in October 1997', 'Reached Saturn in July 2004', 'It carried Huygens on its side']},
    orbit:   {tag: 'CASSINI', title: '13 years at Saturn', points: ['The first spacecraft to orbit Saturn', 'It went round more than 290 times']},
    ibex:    {tag: 'ORBITER SPACECRAFT', title: 'IBEX', points: ['Left Earth in October 2008', 'As small as a bus tyre', 'Maps the edge of the solar system']},
    huygens: {tag: 'ATMOSPHERIC SPACECRAFT', title: 'Huygens', points: ['Built to study the air of Titan', 'It rode with Cassini for 7 years']},
    titan:   {tag: 'HUYGENS', title: 'Landing on Titan', points: ['14 January 2005', 'About 2½ hours to float down', 'The farthest landing ever made']},
    comet:   {tag: 'COMET', title: 'Comet 67P', points: ['About 4 km wide', 'One trip round the Sun: about 6½ years']},
    rosetta: {tag: 'ORBITER SPACECRAFT', title: 'Rosetta', points: ['Left Earth in March 2004', 'The first spacecraft to orbit a comet']},
    philae:  {tag: 'LANDER SPACECRAFT', title: 'Philae', points: ['As big as a washing machine', 'Landed on 12 November 2014', 'The first landing on a comet']}
  },
  build(scene, P){
    const {P0} = P;
    const go = (o, lines) => scene('field', P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, lit: o.lit}}));

    go({cut: true, shot: 'bus'}, [
      ['', 'Previously, in Chapter 6: Who is controlling the helicopter?…'],
      ['', 'A school bus stopped near the open field…'],
      ['', 'Chapter 7: Who is coming in the school bus?'],
      ['earth', 'Any guess who is in it?'],
      ['abe', 'Is it someone we know?'],
      ['earth', 'Yes! Someone we found not long ago…']]);
    go({act: 'guest', guest: 'pluto', set: {plutoIn: true}}, [
      ['abe', "Hey… It's Pluto!"],
      ['moon', 'Nice to see you!'],
      ['pluto', 'Hey, everyone!'],
      ['earth', 'Hey Pluto, thanks for coming! What have you brought with you?']]);

    go({demo: 'nh', page: 'nh', set: {busHere: false, doorOpen: false}}, [
      ['abe', "Woah! What's this?"],
      ['pluto', 'This is New Horizons. It is a flyby spacecraft!'],
      ['moon', 'What is a flyby?']]);
    go({shot: 'types', lit: [1]}, [
      ['pluto', 'A flyby spacecraft zooms past a world, takes lots of pictures, and never stops!']]);
    go({demo: 'route', page: 'route'}, [
      ['pluto', "It left Earth in 2006. A year later, Jupiter's gravity gave it a big push."],
      ['pluto', 'In July 2015 it flew past me! It was my very first visitor from Earth.'],
      ['pluto', 'Then, on New Year\'s Day 2019, it flew past Arrokoth, a small world very far away.'],
      ['moon', 'Is it still flying?'],
      ['pluto', 'Yes! It is going farther and farther away.']]);
    go({demo: 'ice'}, [
      ['pluto', 'Look, these are its pictures of me! I have mountains made of ice.']]);
    go({demo: 'glacier'}, [
      ['pluto', 'And glaciers that move very, very slowly.']]);
    go({demo: 'haze'}, [
      ['pluto', 'With the Sun behind me, my thin air glows blue.'],
      ['abe', 'So pretty!']]);
    go({demo: 'charon'}, [
      ['pluto', 'This is Charon, my biggest moon.']]);
    go({demo: 'duo'}, [
      ['pluto', 'And here we are together. Can you see my big heart?'],
      ['moon', 'Aww… Pluto has a heart!'],
      ['pluto', 'And now, fly over me! This film is made from real photos.', 'pluto'],
      ['abe', 'I feel like I am in the spaceship!', 'pluto']]);
    go({demo: 'arrokoth'}, [
      ['pluto', 'And this is Arrokoth. It looks like two pancakes stuck together!'],
      ['pluto', 'The robot came closer and closer. Look how it turns!', 'arrokoth'],
      ['moon', 'Ha ha! A tumbling snowman!', 'arrokoth']]);
    go({demo: 'nh', page: 'nh'}, [
      ['abe', "That's so cool!"],
      ['earth', 'What else do you want to know?'],
      ['pluto', 'I want to know more too! Can I stay here for some time?'],
      ['abe', 'Yeah, Pluto! Spend some time with us!']]);
    go({shot: 'types', lit: [2]}, [
      ['earth', "Now let's see what an orbiter is…"]]);

    go({act: 'busIn', set: {busHere: true}, shot: 'bus'}, [
      ['moon', 'Is someone else coming now?'],
      ['earth', 'Yes! Any guess who it is?']]);
    go({act: 'doorOpen', set: {doorOpen: true}, shot: 'bus'}, [
      ['', 'Squeeze… squeak… squeeze…']]);
    go({act: 'guest', guest: 'saturn', set: {saturnIn: true}}, [
      ['abe', "Hey… It's Saturn!"],
      ['saturn', 'Phew! My rings only just fit through that door!'],
      ['earth', 'Hey Saturn! What have you brought?']]);
    go({demo: 'cassini', page: 'cassini', set: {busHere: false, doorOpen: false}}, [
      ['saturn', 'This is the Cassini–Huygens spacecraft!'],
      ['abe', 'A spacecraft with such long antennas!']]);
    go({demo: 'orbit', page: 'orbit'}, [
      ['saturn', 'Cassini is an orbiter. It does not zoom past. It goes round and round!'],
      ['moon', 'Just like I go round Earth!'],
      ['saturn', 'It orbited me from July 2004 to September 2017. We were best friends!']]);
    go({demo: 'saturn'}, [
      ['saturn', 'It took this picture of me in January 2010. Look at my rings!']]);
    go({demo: 'tethys'}, [
      ['saturn', 'This is my icy moon Tethys. Can you spot the giant crater? It is called Odysseus.']]);
    go({demo: 'ringmoons'}, [
      ['saturn', 'These are my little ring moons: Atlas, Daphnis and Pan.'],
      ['abe', 'They look like dumplings!']]);
    go({demo: 'rhea'}, [
      ['saturn', 'This is Rhea, another icy moon.']]);
    go({demo: 'storm'}, [
      ['saturn', 'And in 2011 I had a giant storm. It went all the way round me!']]);
    go({demo: 'ibex', page: 'ibex'}, [
      ['earth', 'I have an orbiter too! This is IBEX.'],
      ['moon', 'Aww, it is tiny!'],
      ['earth', 'Yes, it is only as big as a bus tyre.']]);
    go({demo: 'edge', page: 'ibex'}, [
      ['earth', 'IBEX goes round me and makes maps of the edge of the solar system.']]);
    go({demo: 'dive'}, [
      ['saturn', 'In 2017 Cassini had almost no fuel left. So it dived into my clouds.'],
      ['abe', 'Oh… So sad.'],
      ['saturn', 'It sent messages home until the very last moment. That was the end of Cassini…'],
      ['saturn', '…but not the end of Huygens!']]);
    go({shot: 'types', lit: [3]}, [
      ['moon', 'What is Huygens? Where is it now?'],
      ['earth', 'It is the 3rd kind: an atmospheric spacecraft. It studies the air around a world.']]);
    go({demo: 'huygens', page: 'huygens'}, [
      ['moon', 'It looks like a disc…'],
      ['earth', 'It has everything it needs: a heat shield, a parachute, and instruments to study the air.']]);
    go({demo: 'titan', page: 'titan'}, [
      ['saturn', 'It went to my biggest moon, Titan. It floated down through thick orange air.'],
      ['saturn', 'And it took photos all the way down. This is what it saw!', 'titan'],
      ['moon', 'Hills! And river beds! And round stones!', 'titan'],
      ['abe', 'So it is still sitting there, on Titan?!'],
      ['saturn', 'Yes! Someday you can come and visit us.'],
      ['abe', 'Sure, Saturn! We will come.']]);

    go({act: 'busIn', set: {busHere: true}, shot: 'bus'}, [
      ['moon', 'Is someone else coming now?'],
      ['earth', "Yes! But first, let's say goodbye to Saturn."],
      ['saturn', 'Bye, guys! See you soon!']]);
    go({act: 'board', set: {saturnIn: false, doorOpen: true}, shot: 'bus'}, [
      ['moon', 'Bye, Saturn!'],
      ['', 'Squeeze… squeak… POP!']]);
    go({act: 'guest', guest: 'jupiter', set: {jupiterIn: true}}, [
      ['abe', "Hey… It's Jupiter!"],
      ['earth', 'Hey Jupiter! What have you brought?']]);
    go({demo: 'comet', page: 'comet', set: {busHere: false, doorOpen: false}}, [
      ['abe', 'A shooting star! So cool!'],
      ['jupiter', 'It looks like one, but it is a comet: a ball of ice, dust and rock.'],
      ['jupiter', 'A shooting star is just a tiny bit of space dust, burning up in the air.'],
      ['moon', 'What is it called?'],
      ['jupiter', 'Churyumov–Gerasimenko! Or just Comet 67P.']]);
    go({demo: 'duck'}, [
      ['abe', 'Haha! It looks like a rubber duck!'],
      ['moon', 'Quack, quack!'],
      ['jupiter', 'It has two big lumps stuck together. It belongs to the Jupiter family of comets. My family!'],
      ['moon', 'Were we not learning about spacecraft?'],
      ['jupiter', 'Right! I have one to show you. It is called Philae.']]);
    go({shot: 'types', lit: [4]}, [
      ['earth', 'It is the 4th kind: a lander. It touches down and stays in one place.']]);
    go({demo: 'philae', page: 'philae'}, [
      ['abe', 'Is this Philae?'],
      ['jupiter', 'Yes! And it has a long story…']]);
    go({demo: 'rosetta', page: 'rosetta'}, [
      ['jupiter', 'A spacecraft called Rosetta carried Philae. They travelled for 10 years to catch the comet!']]);
    go({demo: 'surface'}, [
      ['jupiter', 'Rosetta stayed with the comet for two years, and took beautiful pictures.']]);
    go({demo: 'landing'}, [
      ['jupiter', 'In November 2014, Philae came down to land. But it bounced… and bounced again!'],
      ['jupiter', 'It stopped in a dark spot, away from the Sun.'],
      ['earth', 'Without sunlight, its solar panels could not make enough power.']]);
    go({demo: 'sleep'}, [
      ['moon', 'Oh… So Philae is asleep?'],
      ['jupiter', 'Yes, for a very long time. It rides the comet, round and round the Sun.'],
      ['', 'The real Rosetta found Philae hiding in the dark in September 2016, almost two years after the landing!']]);
    go({}, [
      ['abe', 'Wait! What about the other four kinds of spacecraft?'],
      ['jupiter', "Well… That's it for today, guys!"]]);
    go({shot: 'types', lit: [5, 6, 7, 8]}, [
      ['moon', 'Tell us about the other four!'],
      ['earth', 'You have to wait a little. See you next time!']]);
    go({act: 'busIn', set: {busHere: true}, shot: 'bus'}, [
      ['abe', 'Look! The bus is back again!'],
      ['', 'Who is coming in the school bus next? Find out in Chapter 8!']]);
  }
});
