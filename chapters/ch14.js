// Chapter 14: Can we ride our bus on the ring of Saturn?
// loc 'space' is the flying bus; Saturn is the guide today, so he and the Sun swap seats (exhibits in X9).
// loc 'ring' is inside the rings (exhibits in X14, see index.html). flag ice: the friends stand on pieces of ice.
defineChapter(14, {
  title: 'Can We Ride Our Bus on the Ring of Saturn?',
  blurb: 'BONK! BUMP! BOING! Try to drive on the rings, stand on floating ice, and let Saturn show you his secret storm with six sides.',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, fly: true, glasses: true},
  endTitle: 'To be continued…',
  endText: 'What are the moons of Saturn? Find out in Chapter 15!',
  learn: [
    'The rings of Saturn are not solid. They are billions of pieces of ice, and some rock and dust.',
    'Some pieces are smaller than a grain of sand. Some are as big as a house, and a few are as big as a mountain.',
    'The rings are very, very wide, but in most places only about 10 metres thick.',
    'Every piece goes around Saturn, like a tiny moon.',
    'Saturn is about nine Earths wide. It is so light for its size that it could float in water!',
    'At the north pole of Saturn there is a giant storm with six sides.',
    'The big gap in the rings is called the Cassini Division.',
    'Saturn has 293 known moons, more than any other planet.'
  ],
  places: {
    ring:    {tag: 'WHERE ARE WE?', title: 'Inside the rings', points: ['Billions of pieces of ice', 'Some are tiny, some are huge', 'All of them go around Saturn']},
    old:     {tag: 'LONG AGO', title: 'An old friend', points: ['You can see Saturn without a telescope', 'Named after the Roman god of farming', 'Saturday is Saturn’s day']},
    galileo: {tag: '1610', title: 'Galileo Galilei', points: ['He looked at Saturn with a small telescope', 'He saw two strange “ears”', 'He did not know what they were']},
    huygens: {tag: '1655 AND 1659', title: 'Christiaan Huygens', points: ['He built a better telescope', 'He found Titan, the biggest moon of Saturn', 'He found out that the “ears” are a ring!']},
    cassini: {tag: '1675', title: 'Giovanni Cassini', points: ['He saw a dark gap in the ring', 'It is called the Cassini Division', 'He also found four moons']},
    tilt:    {tag: 'MAGIC TRICK', title: 'Now you see them…', points: ['Saturn leans to one side', 'Sometimes we see the rings wide open', 'Sometimes we see only a thin line']},
    voyager: {tag: 'VISITORS 1', title: 'Voyager 1 and 2', points: ['Flew past in 1980 and 1981', 'Took amazing pictures', 'Now they are far beyond the planets']},
    probe:   {tag: 'VISITORS 2', title: 'Cassini', points: ['Arrived in 2004', 'Stayed for 13 years', 'Named after Giovanni Cassini']},
    lander:  {tag: 'VISITORS 3', title: 'Huygens', points: ['Landed on Titan in January 2005', 'The first landing on a moon of another planet']},
    light:   {tag: 'SECRET COLOURS', title: 'Three kinds of light', points: ['Visible: what your eyes see', 'Ultraviolet: the light that gives you sunburn', 'Infrared: light that you feel as heat']},
    size:    {tag: 'HOW BIG?', title: 'Big Saturn', points: ['About 9 Earths wide', 'The second biggest planet', 'Only Jupiter is bigger']},
    float:   {tag: 'SURPRISE!', title: 'It could float', points: ['Saturn is made mostly of very light gas', 'It is lighter than water of the same size', 'But who has a bathtub that big?']},
    layers:  {tag: 'LOOK INSIDE', title: 'Inside Saturn', points: ['No ground to stand on', 'Gas on the outside', 'Deeper down, the gas is squeezed into liquid', 'In the middle: a hot core with rock and metal']},
    hex:     {tag: 'SIX SIDES!', title: 'The hexagon', points: ['A giant storm at the north pole', 'About 30,000 km wide', 'Two Earths fit across it']},
    merge:   {tag: 'STORMY', title: 'Storms on Saturn', points: ['Winds up to 1,800 km per hour', 'Two storms can join into one']},
    aurora:  {tag: 'LIGHT SHOW', title: 'Aurora', points: ['Tiny bits from the Sun hit the air near the poles', 'The air begins to glow', 'Earth and Jupiter have auroras too']},
    chunks:  {tag: 'HOW BIG?', title: 'Pieces of ice', points: ['Smaller than a grain of sand…', '…as big as a house…', '…and a few as big as a mountain']},
    thin:    {tag: 'SUPER THIN', title: 'Wide and flat', points: ['The main rings: about 280,000 km from side to side', 'But only about 10 metres thick']},
    orbit:   {tag: 'ROUND AND ROUND', title: 'Why it stays up', points: ['Every piece goes around Saturn', 'It is falling, but it always misses!', 'The inside pieces go faster']},
    bands:   {tag: 'RING MAP', title: 'Rings with letters', points: ['Named A, B, C… when they were found', 'So they are not in alphabet order', 'The B ring is the brightest']},
    spokes:  {tag: 'MYSTERY', title: 'Spokes', points: ['Dark or bright smudges on the rings', 'Tiny bits of ice, lifted by static electricity', 'They come and go']},
    clump:   {tag: 'ICE DANCE', title: 'Clumps', points: ['Pieces of ice pull on each other', 'They make clumps, and break apart again']},
    gap:     {tag: 'TINY MOON', title: 'Daphnis', points: ['Only about 8 km wide', 'It keeps a gap in the rings clear', 'It makes waves in the ice!']},
    moons:   {tag: 'WORLD RECORD', title: 'So many moons', points: ['293 known moons', 'More than any other planet', 'People keep finding new ones']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, ex: o.ex}}));
    const ride = (o, l) => at('space', o, l), ring = (o, l) => at('ring', o, l);

    ride({cut: true, demo: 'saturn', shot: 'wide'}, [
      ['', 'Previously, in Chapter 13: the bus came to Saturn!'],
      ['', 'Chapter 14: Can we ride our bus on the ring of Saturn?']]);
    ride({shot: 'ride'}, [
      ['sun', 'Saturn, this is your home. Come and sit in front! You are the guide today.'],
      ['saturn', 'Me? Really? Oh, I have waited for this for 13 chapters!'],
      ['moon', 'So… can we ride our bus on your ring?'],
      ['saturn', 'No! It is not a solid road, and it is not a race track.'],
      ['abe', 'But it looks so smooth! Can we just try? Please?'],
      ['saturn', 'Hee hee. All right. But do not say that I did not warn you…']]);

    ring({cut: true, shot: 'wide', act: 'try14'}, [
      ['', 'BONK! BUMP! BOING!']]);
    ring({page: 'ring', set: {ice: true}}, [
      ['pluto', 'We fell right through the ring!'],
      ['saturn', 'I told you! There is no road here. There are only billions of pieces of ice.'],
      ['mercury', 'Look, I am standing on my very own piece!'],
      ['moon', 'So what IS this ring, really?'],
      ['saturn', 'I will show you everything. But first, let me tell you about myself!']]);

    ride({cut: true, demo: 'oldsat', page: 'old'}, [
      ['saturn', 'People have known me for thousands of years. You can see me without a telescope!'],
      ['saturn', 'The Romans named me after their god of farming. And Saturday is named after me too!'],
      ['mars', 'So you are the reason why there is no school. Thank you!']]);
    ride({demo: 'scope', ex: 'ear', page: 'galileo'}, [
      ['saturn', 'In 1610, Galileo looked at me with his small telescope. He was very confused.'],
      ['saturn', 'He thought that I had EARS!'],
      ['jupiter', 'Ha ha ha! Saturn with ears!']]);
    ride({demo: 'scope', ex: 'ring', page: 'huygens'}, [
      ['saturn', 'Then Christiaan Huygens built a better telescope. In 1659 he told everybody that it was a ring!'],
      ['saturn', 'See the little dot? That is Titan, my biggest moon. Huygens found it too.']]);
    ride({demo: 'scope', ex: 'gap', page: 'cassini'}, [
      ['saturn', 'And in 1675, Giovanni Cassini saw a dark gap in my ring. So there is more than one ring!']]);
    ride({demo: 'tilt', page: 'tilt'}, [
      ['earth', 'Sometimes, when I look at you, your rings are gone. How do you do that?'],
      ['saturn', 'It is my best magic trick! I lean to one side. When you see my rings from the edge, they look like a thin line.'],
      ['saturn', 'Cassini flew past the edge of my rings. Watch, they get thinner and thinner…', 'cross'],
      ['abe', 'Gone! Only a line! And… there they are again!', 'cross']]);

    ride({demo: 'visit', ex: 'voyager', page: 'voyager'}, [
      ['saturn', 'Then the first robots came. The two Voyagers flew past me and took wonderful pictures.']]);
    ride({demo: 'visit', ex: 'cassini', page: 'probe'}, [
      ['abe', 'I know this one! It is Cassini, from Chapter 7!'],
      ['saturn', 'Yes! Cassini stayed with me for 13 years. I still miss it.']]);
    ride({demo: 'visit', ex: 'huygens', page: 'lander'}, [
      ['saturn', 'Cassini brought a friend called Huygens. It landed on my moon Titan, with a parachute!']]);
    ride({demo: 'light', page: 'light'}, [
      ['venus', 'Ooh, which one of these is you?'],
      ['saturn', 'All of them! The Hubble Space Telescope can see kinds of light that your eyes cannot see.'],
      ['sun', 'And once, X-rays from my big flare bounced off Saturn, like light from a mirror!']]);

    ride({demo: 'size', ex: 'nine', page: 'size'}, [
      ['saturn', 'I am the second biggest planet. You could put nine Earths next to each other across me!'],
      ['earth', 'Wow. I feel very small now.']]);
    ride({demo: 'size', ex: 'moon', page: 'size'}, [
      ['moon', 'Would you fit between Earth and me?'],
      ['saturn', 'Yes! Even with my rings. But please, do not try it at home.']]);
    ride({demo: 'float', page: 'float'}, [
      ['saturn', 'And here is a secret. I am big, but I am light. In a giant bathtub, I would float!'],
      ['neptune', 'I want to see that bathtub!']]);
    ride({demo: 'layers', page: 'layers'}, [
      ['uranus', 'What is inside you?'],
      ['saturn', 'Mostly hydrogen and helium. There is no ground, so nobody can stand on me.'],
      ['saturn', 'Deep inside, everything is squeezed very hard. And in the middle I have a hot core.']]);
    ride({demo: 'hex', page: 'hex'}, [
      ['saturn', 'Now look at the top of my head. I have a giant storm there, and it has SIX sides!'],
      ['pluto', 'A hexagon! Like in a beehive!'],
      ['saturn', 'Two Earths would fit across it. Nobody knows exactly why it has this shape.']]);
    ride({demo: 'merge', page: 'merge'}, [
      ['saturn', 'I have many storms. In 2004, Cassini watched two of them meet and become one.'],
      ['venus', 'Aww, they hugged!']]);
    ride({demo: 'aurora', page: 'aurora'}, [
      ['saturn', 'And when the Sun sends me his solar wind, I get glowing crowns at my poles. They are called auroras.'],
      ['earth', 'I have them too! People call them the northern lights.'],
      ['sun', 'You are welcome, everybody!']]);

    ring({cut: true, shot: 'wide'}, [
      ['', 'Then they went back into the ring, to look at it very closely.']]);
    ring({demo: 'chunks', page: 'chunks'}, [
      ['saturn', 'My rings are made of ice, with a little rock and dust. Some pieces are smaller than a grain of sand.'],
      ['saturn', 'Some are as big as a house. And a few are as big as a mountain!']]);
    ring({demo: 'thin', page: 'thin'}, [
      ['saturn', 'My rings are very, very wide. But in most places they are only about 10 metres thick.'],
      ['jupiter', 'That is thinner than the thinnest pancake!']]);
    ring({demo: 'orbit', page: 'orbit'}, [
      ['mars', 'Why does the ice not fall down on you?'],
      ['saturn', 'Because it never stops moving. Every piece is in orbit around me, like a tiny moon.']]);
    ring({demo: 'bands', page: 'bands'}, [
      ['saturn', 'I have many rings, and they have letters for names. This dark gap is the Cassini Division.'],
      ['mercury', 'C, B, A? Somebody forgot the alphabet!']]);
    ring({demo: 'spokes', page: 'spokes'}, [
      ['uranus', 'Are those shadows on your ring?'],
      ['saturn', 'They are called spokes. We think that static electricity lifts up tiny bits of ice.'],
      ['abe', 'Like a balloon that makes my hair stand up!']]);
    ring({demo: 'clump', page: 'clump', act: 'cheer14'}, [
      ['saturn', 'And my ice loves to dance! The pieces come together in clumps, and then they drift apart again.']]);
    ring({demo: 'gap', page: 'gap'}, [
      ['moon', 'Hey! Something is hiding in that gap!'],
      ['saturn', 'That is Daphnis, one of my little moons. It sweeps the gap clean, and it makes waves in the ice.'],
      ['saturn', 'And look at my thin outer ring. Two little moons run along with it.', 'fring'],
      ['mercury', 'A race! I want to run too!', 'fring']]);

    ride({cut: true, shot: 'ride', act: 'cheer9'}, [
      ['abe', 'Wow! So your ring is just floating ice!'],
      ['saturn', 'Yes. And there are little moons in between.'],
      ['moon', 'Little moons? How many moons do you have?']]);
    ride({demo: 'moons', page: 'moons'}, [
      ['saturn', 'Hmmm… let me count. One, two, three… 293!'],
      ['moon', 'TWO HUNDRED AND NINETY-THREE?! I have so many cousins!'],
      ['saturn', 'And people keep finding new ones. Would you like to meet them?']]);
    ride({demo: 'moons', shot: 'wide'}, [
      ['', 'What are the moons of Saturn? Find out in Chapter 15!']]);
  }
});
