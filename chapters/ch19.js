// Chapter 19: Who made Uranus tilt?
// loc 'space' is the flying bus; Neptune sits in front (exhibits in X9).
// loc 'rubin' is the Rubin Observatory on a mountain in Chile (exhibits in X19, see index.html).
// flags: cap (the Sun wears his nightcap), dome (the dome of the observatory is open).
defineChapter(19, {
  title: 'Who Made Uranus Tilt?',
  blurb: 'Detective Abe opens the case! Was it Neptune, a lost planet or the mysterious Planet Nine? Follow the clues to the biggest star camera in the world.',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, fly: true, glasses: false},
  endTitle: 'To be continued…',
  endText: 'Why is there diamond rain on Uranus and Neptune? Find out in Chapter 20!',
  learn: [
    'Nobody knows yet who made Uranus tilt. Scientists are still looking for clues.',
    'Long ago the giant planets moved around and pulled at each other. Uranus and Neptune may even have changed places.',
    'There may have been one more giant planet that was thrown out of the Solar System.',
    'Neptune was found with maths in 1846, because he pulled at Uranus.',
    'People looked for Planet X, and in 1930 they found little Pluto.',
    'Planet Nine is an idea: a big, hidden planet far beyond Pluto. Nobody has seen it.',
    'The Rubin Observatory in Chile started its big search in 2026. It takes pictures of the southern sky for ten years.',
    'In October 2026 Rubin scientists announced a new icy world beyond Pluto: 2026 ED138.'
  ],
  places: {
    case:    {tag: 'THE CASE', title: 'Who tilted Uranus?', points: ['A clue is a hint', 'A suspect is somebody who may have done it', 'Proof shows that it is really true']},
    nep:     {tag: 'SUSPECT 1', title: 'Neptune', points: ['Almost 4 Earths wide, 16 known moons', 'One trip around the Sun: 165 years', 'So far away that sunlight needs 4 hours to reach him']},
    twins:   {tag: 'ALMOST TWINS', title: 'Two ice giants', points: ['About the same size', 'The same things inside', 'New pictures show that even their colours are similar']},
    swap:    {tag: 'PUSH AND PULL', title: 'Planets on the move', points: ['The young giants did not stay in one place', 'Gravity can pull without touching', 'In some computer models, these two changed places']},
    lost:    {tag: 'SUSPECT 2', title: 'A lost giant', points: ['Computer models work better with five giants', 'One may have come too close to Jupiter', 'Then it flew away into the dark']},
    maths:   {tag: '1846', title: 'Found with maths', points: ['Uranus did not stay on his path', 'Something had to be pulling at him', 'Urbain Le Verrier worked out where to look']},
    planetx: {tag: 'PLANET X', title: 'X means unknown', points: ['More than 100 years ago people began to look for it', 'In 1930 Clyde Tombaugh found Pluto', 'But Pluto is too small to pull at big Neptune']},
    paths:   {tag: 'ON A PLATE', title: 'The paths of the planets', points: ['The planets fly on almost flat rings', 'The asteroid belt is between Mars and Jupiter', 'Pluto’s path leans to one side']},
    herd:    {tag: 'A STRANGE CLUE', title: 'All to one side', points: ['Some icy worlds go very, very far out', 'Many of their paths point the same way', 'Is something big keeping them together?']},
    nine:    {tag: 'SUSPECT 3', title: 'Planet Nine', points: ['An idea from 2016, by two scientists in California', 'As heavy as 5 to 10 Earths', 'Much, much farther away than Neptune']},
    doubt:   {tag: 'BE CAREFUL', title: 'Other ideas', points: ['Maybe we only looked in some parts of the sky', 'Maybe many small worlds pull together', 'A good scientist checks every idea']},
    rubin:   {tag: 'WHERE ARE WE?', title: 'The Rubin Observatory', points: ['On the mountain Cerro Pachón in Chile', 'Named after Vera Rubin', 'She showed that galaxies are full of dark matter']},
    camera:  {tag: 'SAY CHEESE!', title: 'The biggest digital camera', points: ['As big as a small car', '3,200 megapixels', 'It takes pictures of the whole southern sky every few nights']},
    blink:   {tag: 'FIND IT!', title: 'What moved?', points: ['Stars stay in their places', 'Planets and asteroids move', 'Can you find the dot that moves?']},
    ed:      {tag: 'OCTOBER 2026', title: 'A new icy world', points: ['Its name is 2026 ED138', 'One of the biggest finds beyond Neptune in about 20 years', 'It may become a dwarf planet, like Pluto']},
    helix:   {tag: 'EVERYTHING MOVES', title: 'Around the galaxy', points: ['The planets fly around the Sun', 'The Sun flies around the Milky Way', 'One lap takes about 230 million years']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, ex: o.ex}}));
    const ride = (o, l) => at('space', o, l), rubin = (o, l) => at('rubin', o, l);

    ride({cut: true, demo: 'who', shot: 'wide'}, [
      ['', 'Previously, in Chapter 18: Uranus said that one of his friends made him tilt!'],
      ['', 'Chapter 19: Who made Uranus tilt?']]);
    ride({shot: 'ride'}, [
      ['abe', 'Detective Abe is here! Now tell us, Uranus. Who was it?'],
      ['uranus', 'He has been with us for a very long time…'],
      ['moon', 'Is it Neptune?'],
      ['uranus', 'Yes! How did you know?'],
      ['neptune', 'M-m-me? But I would never do that!']]);
    ride({demo: 'case19', ex: '0', page: 'case'}, [
      ['abe', 'Stop! A good detective needs clues first. Let us open the case.'],
      ['moon', 'Ooh, we have three suspects!']]);

    ride({demo: 'nep19', page: 'nep'}, [
      ['abe', 'Suspect number one: Neptune. Please tell us about yourself.'],
      ['neptune', 'I am the last big planet. It is dark and c-c-cold here. And my winds are the fastest of all!'],
      ['earth', 'Two thousand kilometres per hour? Hold on to your scarf!']]);
    ride({demo: 'twins', page: 'twins'}, [
      ['venus', 'You two look almost like twins.'],
      ['neptune', 'Inside too! Gas, then a hot soup of “ice”, and rock in the middle.']]);
    ride({demo: 'swap', page: 'swap'}, [
      ['saturn', 'When we were young, we all moved around. And we pulled at each other with our gravity.'],
      ['uranus', 'Neptune and I may even have changed places!'],
      ['neptune', 'Oh. Then maybe I did pull at you a little bit. But I never touched you!']]);
    ride({shot: 'ride'}, [
      ['abe', 'Uranus, do you have proof that it was Neptune?'],
      ['uranus', 'Hmm. No. I only guessed. I am sorry, Neptune. That was not fair.']]);
    ride({shot: 'ride', act: 'cheer9'}, [
      ['neptune', 'It is okay. Come here. B-b-big hug!']]);

    ride({demo: 'lost19', page: 'lost'}, [
      ['abe', 'Suspect number two! Maybe there was one more giant planet, long ago.'],
      ['jupiter', 'Umm… yes. It came too close to me. And I may have thrown it out.'],
      ['earth', 'Jupiter! You threw away a planet?'],
      ['jupiter', 'I was very young!']]);
    ride({demo: 'maths', page: 'maths'}, [
      ['uranus', 'Something pulled at me once before. In 1846 people saw that my path was a little bit wrong.'],
      ['neptune', 'So they did some maths, pointed a telescope at the sky… and there I was!'],
      ['earth', 'They found a planet with a pencil!']]);
    ride({demo: 'planetx', page: 'planetx'}, [
      ['pluto', 'Then they looked for one more. They called it Planet X. And in 1930 they found… ME!'],
      ['mars', 'So YOU are Planet X?'],
      ['pluto', 'No. I am much too small. The X is still a mystery.']]);
    ride({demo: 'paths', page: 'paths'}, [
      ['neptune', 'Look at our paths. We planets fly on almost flat rings, like on a big plate.'],
      ['pluto', 'Only my path leans. I like to be different!']]);
    ride({demo: 'herd', page: 'herd'}, [
      ['pluto', 'But now look at my neighbours, very far away. Their long paths all point to the same side!'],
      ['moon', 'Like sheep, when a dog keeps them together.'],
      ['neptune', 'Exactly! Maybe a big, hidden planet is the dog.']]);
    ride({demo: 'nine', page: 'nine'}, [
      ['abe', 'Suspect number three: the mysterious PLANET NINE!'],
      ['neptune', 'If it is real, it is so far away that one year there takes ten thousand years, or more.'],
      ['pluto', 'Then you wait a very long time for your birthday cake.']]);
    ride({demo: 'doubt', page: 'doubt'}, [
      ['venus', 'Is it real or not?'],
      ['neptune', 'Nobody knows! Maybe it is only chance. Maybe it is many small worlds. Some people even think of a tiny black hole.'],
      ['mars', 'A black hole as small as a grapefruit? I will not eat that!']]);

    ride({demo: 'dark19', shot: 'wide'}, [
      ['', 'So the bus flew out into the dark, far, far behind Pluto, to look for Planet Nine.']]);
    ride({shot: 'ride'}, [
      ['sun', 'Even I am only a bright star from here. My light is much too weak.'],
      ['abe', 'I cannot see anything! We need a better eye.'],
      ['earth', 'I know where to find one. Press the SILVER button!']]);

    rubin({cut: true, shot: 'wide', set: {cap: true}}, [
      ['', 'WHOOSH! The bus landed on a high mountain in Chile, on planet Earth.']]);
    rubin({page: 'rubin', set: {dome: true}}, [
      ['earth', 'Welcome to my place! This is the Rubin Observatory. Look, the dome is opening!'],
      ['sun', 'I am wearing my nightcap again. Telescopes like it dark.'],
      ['earth', 'It is named after Vera Rubin. She was a great detective of the dark!']]);
    rubin({demo: 'cam', page: 'camera'}, [
      ['mars', 'Wow! What is that giant thing?'],
      ['earth', 'The biggest digital camera in the world. It takes pictures of the sky every night.']]);
    rubin({demo: 'blink', ex: '', page: 'blink'}, [
      ['neptune', 'And then it compares the pictures. Stars stay in their places. But a planet moves!'],
      ['mercury', 'I see many, many dots. Which one is it?']]);
    rubin({demo: 'blink', ex: 'found', page: 'blink'}, [
      ['abe', 'There! That little dot jumped!'],
      ['neptune', 'Well done, Detective Abe!']]);
    rubin({demo: 'ed', page: 'ed'}, [
      ['earth', 'The big search began in the summer of 2026. And in October they already found something, far behind Pluto!'],
      ['pluto', 'A new neighbour? Hello! Do you like snow?'],
      ['moon', 'Is it Planet Nine?'],
      ['neptune', 'No, it is much too small for that. The search goes on.']]);
    rubin({page: null}, [
      ['earth', 'Rubin will look for ten years. Maybe it will find Planet Nine. Or it will show us that there is none.'],
      ['uranus', 'And maybe we will learn who made me tilt. I can wait. I have waited for billions of years!'],
      ['abe', 'So the case stays open. It needs new detectives!']]);
    rubin({page: null, act: 'cheer19'}, [
      ['sun', 'Maybe the one who solves it is reading this story right now. Maybe it is YOU!']]);

    ride({cut: true, demo: 'helix', page: 'helix', set: {cap: false}}, [
      ['mercury', 'Off we go again! Round and round the Sun.'],
      ['sun', 'And I fly too! All of us fly around the Milky Way. One lap takes 230 million years.']]);
    ride({demo: 'dark19', ex: 'eyes', shot: 'wide'}, [
      ['', 'And far, far behind them, in the dark, somebody giggled… hee hee hee.']]);
    ride({shot: 'ride'}, [
      ['moon', 'Brrr! It is so cold out here.'],
      ['uranus', 'And so sparkly! Look at that.'],
      ['abe', 'Wait. Is it raining… DIAMONDS?'],
      ['uranus', 'Yes! Do you know why?']]);
    ride({demo: 'diam19', shot: 'wide'}, [
      ['', 'Why is there diamond rain on Uranus and Neptune? Find out in Chapter 20!']]);
  }
});
