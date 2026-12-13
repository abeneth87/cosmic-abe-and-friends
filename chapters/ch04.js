// Chapter 4: What did Mars Gift Abe & Moon?
// Options on the first line of a scene: act = a one-off animation, set = flags that stay on,
// cut = jump straight there (no walking), cam / tv / scope / view / guide = special camera views.
// guide: a page on Mars's floating "Telescope guide" board (the pictures come from the Chapter 4 deck).
defineChapter(4, {
  title: 'What did Mars Gift Abe & Moon?',
  blurb: "Mars's gift is a telescope! Mars shows Abe and Moon all the kinds of telescopes, until a robot rover zooms in…",
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: true, earthAway: true, telescope: true, gift: true},
  endTitle: 'To be continued…',
  endText: "Earth's robot rover ran off with the new telescope! Where did it go? Find out in Chapter 5: Where did Earth's robot go?",
  learn: [
    'A telescope gathers light (and other kinds of radiation) from far away.',
    'Refracting telescopes use lenses. Reflecting telescopes use mirrors. Compound telescopes use both.',
    'Radio, infrared, ultraviolet, X-ray and gamma-ray telescopes see light our eyes cannot.',
    'A telescope has a tube with optics, a mount, a finder scope and an eyepiece.',
    'Telescopes make things look bigger, show more detail, and gather more light. Bigger is better!',
    'You can make a simple telescope with two magnifying glasses and a cardboard tube.',
    "NASA's Perseverance rover has been exploring Mars since 2021."
  ],
  // pages for the floating guide board: picture (chapters/ch04/<img>.webp), title, short points
  guide: {
    what:     {img: 'spectrum', tag: 'WHAT IS IT?', title: 'What is a telescope?', points: ['It gathers light and other radiation from far away', 'Light is a kind of radiation too!']},
    history:  {img: 'refractor', tag: 'HISTORY', title: 'The first telescopes', points: ['Around 1608, in the Netherlands', '1610: Galileo saw four moons going round Jupiter', 'Isaac Newton made a mirror telescope']},
    spectrum: {img: 'spectrum', tag: 'KINDS', title: 'Telescopes for every kind of light', points: ['Radio, infrared, visible, ultraviolet, X-ray, gamma-ray', 'Some light is blocked by the air, so some telescopes go to space']},
    webb:     {img: 'webb', tag: 'IN SPACE', title: 'James Webb and Hubble', points: ['Webb is the biggest telescope in space', "Its gold mirror is 6.5 m wide, nearly 3 times Hubble's"]},
    radio:    {img: 'radio', tag: 'RADIO', title: 'Radio telescopes', points: ['Giant dishes catch radio waves', 'Very Large Array, New Mexico: 27 dishes working as one']},
    infrared: {img: 'infrared', tag: 'INFRARED', title: 'Infrared telescopes', points: ['They see heat', 'Mauna Kea, Hawaii: high above most of the damp air']},
    optical:  {img: 'optical', tag: 'OPTICAL', title: 'Optical telescopes', points: ['They see the light our eyes see', 'Three kinds: refractor, reflector, compound']},
    refract:  {img: 'refractor', tag: 'OPTICAL 1', title: 'Refracting telescope', points: ['A lens at the front bends the light', "Like Mars's long telescope"]},
    reflect:  {img: 'reflector', tag: 'OPTICAL 2', title: 'Reflecting telescope', points: ['A curved mirror at the back bounces the light', "Like Abe and Moon's gift"]},
    compound: {img: 'compound', tag: 'OPTICAL 3', title: 'Compound telescope', points: ['Uses a mirror and a lens', 'Schmidt-Cassegrain, Maksutov-Cassegrain', 'Short and easy to carry']},
    uv:       {img: 'uv', tag: 'ULTRAVIOLET', title: 'Ultraviolet telescopes', points: ['Our air blocks most UV light, so they work in space', 'They spot very hot, young stars']},
    xray:     {img: 'xray', tag: 'X-RAY', title: 'X-ray telescopes', points: ["Like NASA's Chandra", 'They see the hottest, wildest places, like gas round black holes']},
    gamma:    {img: 'gamma', tag: 'GAMMA-RAY', title: 'Gamma-ray telescopes', points: ['The most powerful light of all', 'Some fly in space; some on the ground watch for flashes in our air']},
    tube:     {img: 'tube', tag: 'PARTS 1', title: 'The tube and optics', points: ['Holds the lenses or mirrors']},
    mount:    {img: 'mount', tag: 'PARTS 2', title: 'The mount', points: ['Holds the tube steady and lets it turn']},
    finder:   {img: 'finder', tag: 'PARTS 3', title: 'The finder scope', points: ['A small helper telescope for aiming']},
    eyepiece: {img: 'eyepieces', tag: 'PARTS 4', title: 'The eyepiece', points: ['Where you look', 'Swap eyepieces to change how big things look']},
    magnify:  {img: 'magnify', tag: 'WHY? 1', title: 'Make things look bigger', points: ['Saturn at 200x and at 50x', 'Too much magnification just makes things blurry']},
    resolve:  {img: 'resolve', tag: 'WHY? 2', title: 'Resolving power', points: ['Shows two close stars as two dots, not one blob']},
    light:    {img: 'light', tag: 'WHY? 3', title: 'Light gathering', points: ['A bigger lens or mirror catches more light', 'Faint things look brighter. Bigger is better!']},
    diy:      {img: 'diy', tag: 'MAKE ONE', title: 'Build a simple telescope', points: ['Two magnifying glasses and a cardboard tube', 'Big glass at the front, small one near your eye', 'Ask a grown-up to help with the cutting!']},
    moonview: {img: 'moonview', tag: 'LOOK!', title: 'The Moon through a simple telescope', points: ['You can see craters and dark, flat plains']},
  },
  build(scene, P){
    const {P0} = P;
    const guide = (key, lines) => scene('mars', P0, lines, {cut: true, cam: 'guide', guide: key, keep: {cam: 'guide', guide: key}});
    scene('mars', P0, [
      ['', 'Previously, in Chapter 3: Is Mars Safe from Asteroids?…'],
      ['', 'A gift came floating down from the sky on a parachute!'],
      ['moon', 'What is it?'],
      ['', 'Chapter 4: What did Mars gift Abe & Moon?']], {cut: true});
    scene('mars', P0, [
      ['', 'Abe and Moon open the box…'],
      ['abe', 'Wow… Thanks, Mars!'],
      ['moon', "It's a telescope… But it looks different from yours!"],
      ['mars', "It's a reflecting telescope. Mine is a refracting telescope."]], {act: 'unbox'});
    scene('mars', P0, [
      ['moon', 'I can tell one difference… One is short and fat, and the other is long and thin!'],
      ['mars', "That's not all! There are many types of telescope."],
      ['abe', 'We never knew there were so many kinds…'],
      ['mars', 'Have you heard of a radio telescope?'],
      ['moon', 'A telescope that plays music?!'],
      ['mars', 'Haha! Not quite. Let me show you on my telescope guide…']]);

    guide('what', [
      ['mars', 'A telescope is an instrument that gathers electromagnetic radiation, like light, from things far away.'],
      ['moon', "Radiation?? Isn't radiation harmful?"],
      ['mars', 'Not all radiation! Light is a kind of radiation too. Only some kinds, like gamma rays, X-rays and UV, can be harmful.']]);
    guide('history', [
      ['mars', 'Nobody knows for sure who made the very first telescope. Spectacle makers in the Netherlands made some around 1608.'],
      ['mars', 'Then Galileo Galilei built his own and pointed it at the sky. In 1610 he saw four moons going round Jupiter!'],
      ['mars', 'Later, Isaac Newton built a telescope that used a curved mirror instead of a lens.']]);
    guide('spectrum', [
      ['mars', 'Different telescopes catch different kinds of light: radio, infrared, the light we see, ultraviolet, X-rays and gamma rays.'],
      ['mars', 'Our air blocks some of these kinds of light. So those telescopes have to go up into space.']]);
    guide('webb', [
      ['mars', 'The James Webb Space Telescope is the biggest telescope in space. Its gold mirror is 6.5 metres wide!'],
      ['mars', "That's nearly three times as wide as the mirror on the Hubble Space Telescope."],
      ['abe', 'Is that the biggest telescope of all?'],
      ['mars', 'Not yet! Some radio telescopes on the ground are even bigger.']]);
    guide('radio', [
      ['mars', 'Radio telescopes are giant dishes that catch radio waves from space.'],
      ['mars', 'The Very Large Array in New Mexico has 27 dishes, each 25 metres wide. They all work together like one huge telescope!']]);
    guide('infrared', [
      ['mars', 'Infrared telescopes see heat. Many sit on high mountains, like Mauna Kea in Hawaii, above most of the damp air.']]);

    // back at the house: the two real telescopes show the two main optical kinds
    scene('mars', P0, [
      ['mars', 'Optical telescopes see the same light our eyes see. There are three main kinds.'],
      ['mars', 'A refracting telescope, like my long one, has a lens at the front that bends the light to a focus.'],
      ['mars', 'A reflecting telescope, like your new one, has a curved mirror at the back that bounces the light to a focus.'],
      ['abe', "So that's why ours is open at the top!"]], {cut: true, act: 'scopesLook'});
    guide('compound', [
      ['mars', 'A compound telescope uses a mirror and a lens together. Schmidt-Cassegrain and Maksutov-Cassegrain telescopes are this kind.'],
      ['mars', 'They are short and easy to carry around.']]);
    guide('uv', [
      ['mars', 'Ultraviolet telescopes work in space, because our air blocks most ultraviolet light. They help us find very hot, young stars.']]);
    guide('xray', [
      ['mars', "X-ray telescopes, like NASA's Chandra, look at the hottest and wildest places, like the gas swirling round black holes."]]);
    guide('gamma', [
      ['mars', 'Gamma-ray telescopes catch the most powerful light of all, from things like exploding stars.'],
      ['mars', 'Some fly in space. Others stay on the ground and watch for the faint flashes gamma rays make high in our air.']]);

    guide('tube', [
      ['abe', 'What are the parts of a telescope?'],
      ['mars', 'First, the tube. It holds the optics: the lenses or mirrors.']]);
    guide('mount', [['mars', 'The mount holds the tube steady, and lets it turn to follow the stars.']]);
    guide('finder', [['mars', 'The finder scope is a small helper telescope on the side. It makes aiming easy.']]);
    guide('eyepiece', [['mars', 'The eyepiece is where you look. Changing the eyepiece changes how big things look.']]);
    guide('magnify', [
      ['moon', 'So why do we use a telescope?'],
      ['mars', 'One: to make far-away things look bigger. But too much magnification just makes things blurry!']]);
    guide('resolve', [['mars', 'Two: resolving power. A good telescope can show two stars that are very close together as two dots, not one blob.']]);
    guide('light', [['mars', 'Three: light gathering. A bigger lens or mirror catches more light, so faint things look brighter. Bigger is better!']]);
    guide('diy', [
      ['moon', 'Can we build our own telescope?'],
      ['mars', 'Yes! With two magnifying glasses and a cardboard tube, you can make a simple refracting telescope.'],
      ['mars', 'Put the bigger glass at the front and the smaller one near your eye. Slide them until the picture looks sharp.'],
      ['mars', 'Ask a grown-up to help with the cutting and taping!']]);
    guide('moonview', [['moon', "Hey… That's me, through the simple telescope!"]]);

    scene('mars', P0, [
      ['abe', 'You are awesome, Mars!'],
      ['moon', 'Wow…'],
      ['mars', 'Thanks guys… I hope you learnt something today!']], {cut: true});
    scene('mars', P0, [
      ['', 'Vroom… vroom… A sound in the background…'],
      ['mars', 'Oh no! Earth is playing with his robot toys at my place again!'],
      ['mars', 'Earth… are you playing with your toys here?']], {act: 'roverIn'});
    scene('mars', P0, [
      ['moon', 'It is running all around your place…'],
      ['abe', 'Oh no… Our telescope!']], {act: 'roverGrab'});
    scene('mars', P0, [
      ['abe', 'Where did they go?'],
      ['moon', 'They ran away with our new telescope!'],
      ['', "That robot is NASA's Perseverance rover. It is real! It landed on Mars in February 2021 and has been exploring ever since."],
      ['', "Where did Earth's robot go? Find out in Chapter 5!"]]);
  }
});
