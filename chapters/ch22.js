// Chapter 22: What are exoplanets?
// loc 'space' is the flying bus; the Sun flies in front (exhibits in X9, names ending in 22).
// loc 'cousin' is a beach on Kepler-452b, only as we imagine it (see PLACE21.cousin in index.html).
// flag dot: our own Sun is shown as a little star. flag peek: somebody looks out from behind the rock.
defineChapter(22, {
  title: 'What Are Exoplanets?',
  blurb: 'Fly to the planets of other stars! Meet a planet as fluffy as candy floss, find a planet by yourself, and stand on a beach where Earth is the alien world.',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, fly: true, glasses: true, dot: false, peek: false},
  endTitle: 'To be continued…',
  endText: 'Three visitors from Earth are at Mars! What are we searching for there? Find out in Chapter 23!',
  learn: [
    'An exoplanet is a planet that goes around another star, not our Sun.',
    'People have found more than 6,000 exoplanets.',
    'The nearest one is Proxima b. Its light needs 4 years to reach us.',
    'Exoplanets are hard to see. They are small and dark, and their star is very bright.',
    'A big planet pulls its star. So the star wobbles!',
    'When a planet moves in front of its star, the star looks a little darker.',
    'Not too hot and not too cold: there, a planet could have lakes and seas.',
    'Kepler-452b is like a big cousin of Earth.',
    'For somebody on an exoplanet, Earth would be an exoplanet too!'
  ],
  places: {
    exo:     {tag: 'BIG WORD', title: 'Exoplanet', points: ['Exo means: outside', 'It is a planet outside our solar system', 'It goes around another star']},
    count:   {tag: 'HOW MANY?', title: 'More than 6,000', points: ['A long time ago, nobody knew a single one', 'Now we find new ones all the time', 'Most stars have at least one planet, we think']},
    near:    {tag: 'OUR NEIGHBOUR', title: 'Proxima b', points: ['The nearest exoplanet we know', 'Its star is small and red', 'One year there takes only 11 days!']},
    hot:     {tag: 'STRANGE WORLDS', title: 'Hot Jupiter', points: ['As big as Jupiter, but very hot', 'It is very close to its star', 'One year takes only a few days']},
    lava:    {tag: 'STRANGE WORLDS', title: 'Lava world', points: ['So hot that the rock melts', 'There may be a whole sea of lava', 'Do not forget your fireproof boots!']},
    puffy:   {tag: 'STRANGE WORLDS', title: 'Puffy planet', points: ['As big as Jupiter, but very light', 'It is made of thin, warm gas', 'You could not stand on it']},
    two:     {tag: 'STRANGE WORLDS', title: 'A planet with two suns', points: ['It is called Kepler-16b', 'Its two suns dance around each other', 'Every evening has two sunsets']},
    dark:    {tag: 'STRANGE WORLDS', title: 'The dark planet', points: ['It is called TrES-2b', 'It swallows almost all the light', 'It is darker than coal']},
    hard:    {tag: 'TRY IT!', title: 'Too bright!', points: ['A star is like a car lamp at night', 'A planet is like a tiny fly next to it', 'Cover the lamp, and you can see the fly']},
    photo:   {tag: 'REAL PHOTOS', title: 'Four planets in one photo', points: ['The star is called HR 8799', 'Astronomers covered its light', 'They saw four big planets!']},
    tug:     {tag: 'CLUE NUMBER 1', title: 'Wobbly stars', points: ['Planets pull their star a little', 'So the star wobbles', 'It works best with big planets']},
    transit: {tag: 'CLUE NUMBER 2', title: 'A tiny shadow', points: ['The planet moves in front of the star', 'The star looks a little bit darker', 'If it happens again and again, it is a planet!']},
    kepler:  {tag: 'PLANET HUNTER', title: 'Kepler', points: ['A space telescope, sent up in 2009', 'It watched the same stars for four years', 'It found more than 2,700 planets']},
    play:    {tag: 'YOUR TURN!', title: 'Find the planet', points: ['Look at the green lines', 'Two lines stay almost flat', 'One line makes a dip']},
    bend:    {tag: 'BIG IDEA', title: 'Bendy space', points: ['The Sun is very heavy', 'It bends the space around it', 'Mister Einstein found this out']},
    zone:    {tag: 'JUST RIGHT', title: 'The cosy place', points: ['Too close: the water boils away', 'Too far: the water freezes', 'In the middle, there can be seas']},
    ghost:   {tag: 'HONEST SCIENCE', title: 'The ghost planet', points: ['People thought they had found it', 'Then they looked again, very carefully', 'Most of them now say: it was only the star']},
    letter:  {tag: 'SPACE MAIL', title: 'A message from Earth', points: ['Sent by radio in the year 2008', 'It arrives in 2029', 'An answer cannot be here before about 2050']},
    sunset:  {tag: 'GOOD EVENING!', title: 'Faraway sunsets', points: ['Every star has its own colour', 'So every sunset looks different', 'We made these pictures. Nobody has been there!']},
    cousin:  {tag: 'EARTH\'S BIG COUSIN', title: 'Kepler-452b', points: ['Its star is much like our Sun', 'Its year is only 20 days longer', 'It is bigger than Earth']},
    dream:   {tag: 'WHERE ARE WE?', title: 'A dream of Kepler-452b', points: ['Nobody knows how it looks there', 'It may have seas, or not', 'We painted this beach ourselves!']},
    dot:     {tag: 'LOOK UP!', title: 'Our Sun, from far away', points: ['From here it is only a small dot', 'All the friends live around that dot', 'Light needs about 1,800 years to get here']},
    life:    {tag: 'BIG QUESTION', title: 'Is anybody out there?', points: ['Nobody has found life outside Earth yet', 'Telescopes keep looking', 'Maybe you will find it one day!']},
    tianwen: {tag: 'VISITORS', title: 'Tianwen-1', points: ['It came to Mars in February 2021', 'First it flew around Mars', 'In May its rover Zhurong landed']},
    hope:    {tag: 'VISITORS', title: 'Hope', points: ['It came to Mars in February 2021', 'It flies around and never lands', 'It watches the weather on Mars']},
    percy:   {tag: 'VISITORS', title: 'Perseverance', points: ['It landed on Mars in February 2021', 'It looks for signs of very old life', 'It brought a little helicopter!']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, ex: o.ex}}));
    const ride = (o, l) => at('space', o, l), beach = (o, l) => at('cousin', o, l);

    ride({cut: true, demo: 'many21', shot: 'wide'}, [
      ['', 'Previously, in Chapter 21: iron rain, a giant umbrella, and a very big word!'],
      ['', 'Chapter 22: What are exoplanets?']]);
    ride({shot: 'ride'}, [
      ['moon', 'Ex-o-pla-net. What a funny word!'],
      ['sun', 'Today I lead the way. Because it is all about stars!'],
      ['abe', 'You are a star too, Sun!']]);
    ride({demo: 'exo22', page: 'exo'}, [
      ['earth', 'We planets go around our Sun.'],
      ['mars', 'But the sky is full of stars. Do they have planets too?'],
      ['sun', 'Yes! And those are called exoplanets.']]);
    ride({demo: 'count22', page: 'count'}, [
      ['jupiter', 'How many are there?'],
      ['sun', 'People have found more than 6,000!'],
      ['pluto', '6,000 new planets? And I still have to stay a dwarf planet?']]);
    ride({demo: 'near22', page: 'near'}, [
      ['mercury', 'I am the fastest! I will run to the nearest one.'],
      ['earth', 'Take a sandwich. Our fastest spaceship would need thousands of years!'],
      ['mercury', 'Hmm. Then let us take the magic bus.']]);

    ride({demo: 'zoo22', ex: 'hot', page: 'hot'}, [
      ['jupiter', 'Look, that one is big, like me! But why is it glowing?'],
      ['sun', 'It is too close to its star. Hot, hot, hot!']]);
    ride({demo: 'zoo22', ex: 'lava', page: 'lava'}, [
      ['earth', 'Here even the rocks melt. The sea may be made of lava!'],
      ['moon', 'No swimming today.']]);
    ride({demo: 'zoo22', ex: 'puffy', page: 'puffy'}, [
      ['pluto', 'This one is as light as candy floss.'],
      ['jupiter', 'Can I have a bite? Just a small one!']]);
    ride({demo: 'zoo22', ex: 'two', page: 'two'}, [
      ['mercury', 'This planet has TWO suns!'],
      ['sun', 'Two suns? And I thought I was special.']]);
    ride({demo: 'zoo22', ex: 'dark', page: 'dark'}, [
      ['moon', 'And this one is blacker than coal. It is hard to see.'],
      ['abe', 'How do people find planets like that?']]);

    ride({demo: 'hard22', ex: 'glare', page: 'hard'}, [
      ['sun', 'It is not easy. A star is very bright.'],
      ['earth', 'And the planet next to it is tiny and dark. Like a fly next to a big lamp.']]);
    ride({demo: 'hard22', ex: 'cover', page: 'photo'}, [
      ['abe', 'What if we cover the star?'],
      ['earth', 'Good idea! That is how people took a photo of four planets.'],
      ['sun', 'But it only works for a few. So we need clues.']]);
    ride({demo: 'tug22', ex: 'big', page: 'tug'}, [
      ['jupiter', 'I know a clue! When I dance around the Sun, I pull him.'],
      ['sun', 'It is true. I wobble a little!'],
      ['abe', 'So if a star wobbles, it has a secret planet!']]);
    ride({demo: 'tug22', ex: 'small', page: 'tug'}, [
      ['earth', 'I pull him too. But only a tiny, tiny bit.']]);
    ride({demo: 'transit22', page: 'transit'}, [
      ['sun', 'Here is clue number two. Watch the star!'],
      ['abe', 'Something moves in front of it. The star gets darker!'],
      ['sun', 'Bravo! That is the planet.']]);
    ride({demo: 'kepler22', page: 'kepler'}, [
      ['earth', 'Kepler is my planet hunter. It watched 150,000 stars!'],
      ['moon', 'Without blinking? I cannot even do that for one minute.']]);
    ride({demo: 'play22', ex: 'ask', page: 'play'}, [
      ['abe', 'Now it is your turn! Which star has a planet? Star 1, 2 or 3?']]);
    ride({demo: 'play22', ex: 'yes', act: 'cheer9'}, [
      ['abe', 'It is Star 1! Its line makes a dip. Did you find it?']]);

    ride({demo: 'bend22', page: 'bend'}, [
      ['pluto', 'But why do planets go around a star at all?'],
      ['earth', 'Think of a trampoline. A heavy ball makes a dip.'],
      ['earth', 'And little balls roll around it. Round and round!'],
      ['mercury', 'And what is space-time?'],
      ['earth', 'That is a topic for another day!']]);

    ride({demo: 'zone22', ex: 'one', page: 'zone'}, [
      ['moon', 'Could somebody live on an exoplanet?'],
      ['earth', 'Not too close, that is too hot. Not too far, that is too cold.'],
      ['earth', 'Here in the green ring it is just right. Like me!']]);
    ride({demo: 'zone22', ex: 'stars', page: 'zone'}, [
      ['sun', 'Every star has its own green ring.'],
      ['pluto', 'A hot star is like a big campfire. Sit far away!']]);
    ride({demo: 'ghost22', page: 'ghost'}, [
      ['earth', 'People found a planet and called it Gliese 581 d. But was it real?'],
      ['moon', 'Boo! A ghost planet!'],
      ['earth', 'They looked again. It was probably only dark spots on the star.']]);
    ride({demo: 'msg22', ex: 'go', page: 'letter'}, [
      ['earth', 'But its neighbour, Gliese 581c, is real. In 2008, people sent a message to it!'],
      ['mercury', 'And what did it say?'],
      ['earth', 'Hello! It will arrive in 2029.']]);
    ride({demo: 'msg22', ex: 'back', page: 'letter'}, [
      ['abe', 'When will they write back?'],
      ['earth', 'If somebody lives there, maybe in 2050. You must be patient!']]);
    ride({demo: 'sunset22', page: 'sunset'}, [
      ['moon', 'Ooh! What does a sunset look like far away?'],
      ['earth', 'Near a red star, the sun looks huge!'],
      ['earth', 'And with two suns, you get two sunsets!']]);
    ride({demo: 'cousin22', page: 'cousin'}, [
      ['earth', 'And this is Kepler-452b. I call it my big cousin!'],
      ['abe', 'Can we go there? Please, please, please?']]);

    beach({cut: true, shot: 'wide'}, [
      ['', 'WHOOSH! And the bus landed on a beach, far, far away from home.']]);
    beach({page: 'dream', act: 'cheer21'}, [
      ['earth', 'Wow! Is it really like this here?'],
      ['sun', 'Nobody knows. So we close our eyes and imagine it.']]);
    beach({page: 'dot', set: {dot: true}}, [
      ['abe', 'Look, I found a tiny star in the telescope.'],
      ['sun', 'That is ME! That is our Sun, seen from here.'],
      ['pluto', 'And we all live around that little dot.']]);
    beach({page: 'dot'}, [
      ['mars', 'Wait. Is Earth an exoplanet too?'],
      ['sun', 'For us, no. But for somebody who lives here: YES!'],
      ['earth', 'I am an alien world! Beep beep!']]);
    beach({page: 'life', set: {dot: false}}, [
      ['moon', 'Does somebody live here?'],
      ['sun', 'We do not know. Nobody has found life outside Earth yet.'],
      ['jupiter', 'If they ever visit us, we will bake a cake!']]);
    beach({page: null, set: {peek: true}}, [
      ['', 'Psst! Look behind the rock! Do you see somebody?'],
      ['abe', 'Did you hear something? Hmm, it was only the wind.']]);

    ride({cut: true, demo: 'news22', ex: 'on', set: {peek: false}}, [
      ['', 'BREAKING NEWS!']]);
    ride({demo: 'news22', ex: 'mars'}, [
      ['mercury', 'Good evening! We are going to Mars!']]);
    ride({demo: 'news22', ex: 'again'}, [
      ['mercury', 'AGAIN!!!'],
      ['mars', 'To me? But I did not clean my room!']]);
    ride({demo: 'trio22', ex: 'tianwen', page: 'tianwen'}, [
      ['mercury', 'Three spacecraft came to Mars in only one month!']]);
    ride({demo: 'trio22', ex: 'hope', page: 'hope'}, [
      ['mercury', 'Number two is called Hope. It flies around Mars.']]);
    ride({demo: 'trio22', ex: 'percy', page: 'percy'}, [
      ['mercury', 'And number three has wheels, and a little helicopter!']]);
    ride({shot: 'ride', act: 'cheer9'}, [
      ['venus', 'What is so special at Mars? I want visitors too!'],
      ['mars', 'They are searching for something. But I will not tell you yet.'],
      ['abe', 'To Mars! Faster, bus, faster!']]);
    ride({demo: 'exo22', shot: 'wide'}, [
      ['', 'What are we searching for on Mars? Find out in Chapter 23!']]);
  }
});
