// Chapter 10: How did the solar system get its name?
// loc 'space' is the flying bus (Chapter 9's machinery). loc 'greece' has two places: the temple, where star picks the friend on the podium (see GOD10 in index.html),
// and the cliff, where demo picks the exhibit in the sky (see X10) and ex a detail of it. shot 'wide' hides everybody and fills the screen.
defineChapter(10, {
  title: 'How Did the Solar System Get Its Name?',
  blurb: 'Fly back in time to ancient Greece! Meet the gods behind the planets, with all your friends dressed up for the show.',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, fly: true, glasses: true},
  endTitle: 'To be continued…',
  endText: 'What is a constellation? Find out in Chapter 11!',
  learn: [
    'Solar means "of the Sun". The Romans called the Sun Sol, so the solar system is the Sun\'s family.',
    'The word planet comes from a Greek word for wanderer, because planets wander among the stars.',
    'Astronomy is the science of space. Astrology is an old belief, not a science.',
    'The Romans had their own names for the Greek gods. Most planets have the Roman names.',
    'Mercury was the messenger, Venus the goddess of love, Mars the god of war, and Jupiter the king.',
    'Saturn was the god of farming, Uranus the god of the sky, and Neptune the god of the sea.',
    'Earth is the only planet that is not named after a god. Its name comes from an old word for ground.',
    'Pluto was named in 1930 by Venetia Burney. She was 11 years old!'
  ],
  places: {
    astronomy: {tag: 'A SCIENCE', title: 'Astronomy', points: ['Studies stars, planets and moons', 'Tests ideas by watching and measuring', 'From Greek: astron, a star, and nomos, a law']},
    astrology: {tag: 'AN OLD BELIEF', title: 'Astrology', points: ['Says the sky changes our lives', 'Horoscopes and zodiac signs', 'Not a science: tests do not back it up']},
    homer:   {tag: 'OLD BOOKS', title: 'The Odyssey', points: ['A very old story by the poet Homer', 'The hero Odysseus sails home', 'He steers by the stars']},
    hesiod:  {tag: 'OLD BOOKS', title: 'Works and Days', points: ['A poem by Hesiod, a farmer and poet', 'It uses the stars like a calendar']},
    planet:  {tag: 'THE WORD', title: 'Planet', points: ['From a Greek word for wanderer', 'Five can be seen without a telescope', 'Mercury, Venus, Mars, Jupiter and Saturn']},
    mercury: {tag: 'NAME STORY', title: 'Mercury', points: ['Greek name: Hermes', 'The messenger of the gods', 'One lap of the Sun: 88 days, the fastest!']},
    venus:   {tag: 'NAME STORY', title: 'Venus', points: ['Greek name: Aphrodite', 'The goddess of love and beauty', 'The brightest planet in our sky']},
    earth:   {tag: 'NAME STORY', title: 'Earth', points: ['Greek name: Gaia, Mother Earth', '"Earth" comes from an old word for ground', 'The only planet we know with life']},
    mars:    {tag: 'NAME STORY', title: 'Mars', points: ['Greek name: Ares', 'The god of war', 'Red because of rust in its soil']},
    jupiter: {tag: 'NAME STORY', title: 'Jupiter', points: ['Greek name: Zeus', 'The king of the gods', 'Heavier than all the other planets together', 'More than 100 moons']},
    saturn:  {tag: 'NAME STORY', title: 'Saturn', points: ['Greek name: Kronos', 'The god of farming', 'Winds of more than 1,000 km an hour']},
    uranus:  {tag: 'NAME STORY', title: 'Uranus', points: ['Greek name: Ouranos', 'The god of the sky', 'Found with a telescope in 1781']},
    neptune: {tag: 'NAME STORY', title: 'Neptune', points: ['Greek name: Poseidon', 'The god of the sea', 'Found with the help of maths in 1846']},
    pluto:   {tag: 'NAME STORY', title: 'Pluto', points: ['Greek name: Hades', 'The god of the underworld', 'Named by Venetia Burney, aged 11, in 1930']},
    ceres:   {tag: 'DWARF PLANET', title: 'Ceres', points: ['Roman goddess of farming', 'The word cereal comes from her name!']},
    eris:    {tag: 'DWARF PLANET', title: 'Eris', points: ['Greek goddess of quarrels', 'Finding it made astronomers argue about what a planet is']},
    haumea:  {tag: 'DWARF PLANET', title: 'Haumea', points: ['Hawaiian goddess of birth', 'Shaped a bit like an egg']},
    makemake:{tag: 'DWARF PLANET', title: 'Makemake', points: ['Say it: mah-kay mah-kay', 'He made people, in the stories of Easter Island']},
    sun:     {tag: 'NAME STORY', title: 'The Sun', points: ['Greek name: Helios', 'Roman name: Sol', 'Solar means "of the Sun"']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, ex: o.ex, star: o.star, area: o.area}}));
    const ride = (o, l) => at('space', o, l), hill = (o, l) => at('greece', o, l), god = (star, o, l) => at('greece', Object.assign({star, page: star}, o), l);

    ride({cut: true, shot: 'ride'}, [
      ['', 'Previously, in Chapter 9: the flying bus went all around the Milky Way!'],
      ['', 'Chapter 10: How did the solar system get its name?'],
      ['sun', 'So you want to know how the solar system got its name?'],
      ['abe', 'Not only that. We want all the names!'],
      ['moon', 'And their reasons!']]);
    ride({shot: 'ride'}, [
      ['sun', 'Then we have to go to ancient Greece.'],
      ['earth', 'Greece? That is on me! It is easy to find.'],
      ['sun', 'Ah, but we also have to go back in time. Hold on tight!']]);
    ride({demo: 'time', shot: 'wide'}, [
      ['', '100 years ago… 1,000 years ago… 2,500 years ago…'],
      ['moon', 'Okay! Let\'s gooooo!']]);

    hill({cut: true, shot: 'wide'}, [
      ['', 'Ancient Greece, about 2,500 years ago.'],
      ['abe', 'Wow… Look at that temple!']]);
    hill({}, [
      ['sun', 'Here, people watched the sky every single night. And they told wonderful stories about it.'],
      ['jupiter', 'Abe, Moon, you go with the Sun. We have a surprise to get ready!'],
      ['mercury', 'Hee hee! No peeking!']]);

    hill({demo: 'astro', set: {backstage: true}}, [
      ['abe', 'What are they up to?'],
      ['sun', 'You will see! First, here are two words that sound almost the same.']]);
    hill({demo: 'astro', ex: 'nomy', page: 'astronomy'}, [
      ['sun', 'Astronomy is a science. It studies stars and planets, where they are and how they move.'],
      ['sun', 'It explains things like eclipses, comets and meteorites.']]);
    hill({demo: 'astro', ex: 'logy', page: 'astrology'}, [
      ['sun', 'Astrology is an old belief that the stars and planets change our lives.'],
      ['moon', 'Do I change your life, Abe?'],
      ['abe', 'You are my best friend, so yes! But that is not astrology.'],
      ['sun', 'Haha! Long ago, people mixed the two together. Today we know that only astronomy is a science.']]);

    hill({demo: 'disc', ex: 'flat'}, [
      ['sun', 'Very long ago, the Greeks thought that the world was a flat disc.'],
      ['sun', 'Mount Olympus, the home of the gods, was in the middle. And a great ocean ran all around the edge.'],
      ['abe', 'But Earth is round!']]);
    hill({demo: 'disc', ex: 'round'}, [
      ['sun', 'Yes! And the Greeks worked that out too. In an eclipse, they saw that Earth\'s shadow on Moon is always round.'],
      ['moon', 'I helped! I was the screen!']]);
    hill({demo: 'farm', ex: 'reap', page: 'hesiod'}, [
      ['sun', 'They had no phones and no clocks. So the stars were their calendar.'],
      ['sun', 'When these little stars rose just before the Sun, farmers knew: it is time to harvest!']]);
    hill({demo: 'farm', ex: 'plough', page: 'hesiod'}, [
      ['sun', 'And when the same stars set at dawn, months later, it was time to plough the fields.'],
      ['abe', 'A farming app, made of stars!']]);
    hill({demo: 'ship', page: 'homer'}, [
      ['sun', 'Sailors used the stars to find their way. In the Odyssey, the hero steers his ship by the Great Bear.'],
      ['sun', 'The Great Bear and Orion are both constellations.']]);
    hill({demo: 'ship', ex: 'ask'}, [
      ['abe', 'What is a constellation?'],
      ['sun', 'Wait, wait! I will tell you. But planets first!']]);
    hill({demo: 'wander', page: 'planet'}, [
      ['sun', 'Every night, the stars keep their places in the pattern. But a few bright lights moved around!'],
      ['sun', 'The Greeks called them wanderers. That is where our word planet comes from.'],
      ['moon', 'So planets are the ones who cannot sit still!']]);
    hill({demo: 'family'}, [
      ['sun', 'The wanderers were so special that people named them after their gods.'],
      ['sun', 'Later the Romans came. They had their own names for the same gods.'],
      ['abe', 'So every god has two names?'],
      ['sun', 'Yes! Zeus is Jupiter. Ares is Mars. And most planets use the Roman name.']]);

    hill({area: 'temple', act: 'horn10'}, [
      ['', 'Ta-daaa! A trumpet sounded from the temple.'],
      ['jupiter', 'Ladies and gentlemen… welcome to the Great Name Show!']]);

    god('mercury', {act: 'enter10'}, [
      ['mercury', 'Zooom! Me first! I am the messenger of the gods. The Greeks called me Hermes.'],
      ['abe', 'You have wings on your hat!'],
      ['mercury', 'And on my shoes! I am the fastest. I run around the Sun in only 88 days.'],
      ['sun', 'He moves across the sky so quickly that people named him after the messenger.']]);
    god('venus', {act: 'enter10'}, [
      ['venus', 'Hello, darlings! I am the goddess of love and beauty. The Greeks called me Aphrodite.'],
      ['sun', 'Venus is the brightest planet in the sky. It shines like a jewel.'],
      ['venus', 'I am almost as big as Earth, and I spin the other way round. Slowly… like a dancer.'],
      ['moon', 'So pretty! But under those clouds, it is hotter than an oven.']]);
    god('earth', {act: 'enter10'}, [
      ['earth', 'The Greeks called me Gaia, Mother Earth.'],
      ['abe', 'And which god is called Earth?'],
      ['earth', 'None! I am the only planet that is not named after a god. Earth comes from an old word for the ground.'],
      ['earth', 'My air is like a blanket. Not too hot by day, not too cold by night. Just right for life!']]);
    god('mars', {act: 'enter10'}, [
      ['mars', 'Attention! I am the god of war. The Greeks called me Ares.'],
      ['sun', 'Mars looks red, like fire. So it made people think of battles.'],
      ['mars', 'It is only rust, really. My ground is very dry and rusty.'],
      ['moon', 'A rusty soldier! Do you need some oil?']]);
    god('jupiter', {act: 'enter10'}, [
      ['jupiter', 'BOOM! I am the king of the gods, with my thunderbolt! The Greeks called me Zeus.'],
      ['sun', 'And here is the funny part. Back then, nobody knew that Jupiter is the biggest planet!'],
      ['jupiter', 'Lucky guess! More than 1,000 Earths would fit inside me.'],
      ['sun', 'In 1610, Galileo looked at Jupiter through a telescope and found four moons. Now we know more than 100!']]);
    god('saturn', {act: 'enter10'}, [
      ['saturn', 'I am the god of farming. The Greeks called me Kronos. I am Jupiter\'s father!'],
      ['jupiter', 'Hi, Dad!'],
      ['saturn', 'My winds blow at more than 1,000 kilometres an hour. And at my north pole, they make a shape with six sides!'],
      ['abe', 'And your rings look great with that outfit.']]);
    god('uranus', {act: 'enter10'}, [
      ['uranus', 'I am the god of the sky. My name is Greek: Ouranos. And I am Saturn\'s father!'],
      ['abe', 'So… Jupiter, his dad, and his grandpa. All in a row!'],
      ['uranus', 'I was found with a telescope in 1781. The man who found me wanted to call me George!'],
      ['moon', 'Planet George?! Hahaha!'],
      ['uranus', 'He wanted to thank his king. And from my place, the Sun looks like a very, very bright star.']]);
    god('neptune', {act: 'enter10'}, [
      ['neptune', 'Splash! I am the god of the sea. The Greeks called me Poseidon.'],
      ['sun', 'Neptune is as blue as the ocean, so the name fits perfectly.'],
      ['neptune', 'People found me with maths! They worked out where I should be. Then they looked, and there I was.'],
      ['abe', 'Okay… I will do my maths homework.']]);
    god('pluto', {act: 'enter10'}, [
      ['', 'The podium was empty…'],
      ['pluto', 'Boo! I am the god of the underworld. The Greeks called me Hades. My helmet makes me invisible!'],
      ['pluto', 'My world is far away, dark and cold. So the name suits me.'],
      ['sun', 'And do you know who thought of it? A girl called Venetia Burney. She was only 11 years old!'],
      ['abe', 'Eleven?! Then I can name a planet too!'],
      ['pluto', 'And this is my puppy, Cerberus. He has three heads, so he needs three times the cuddles.']]);

    hill({area: 'dwarfs', act: 'jump10'}, [
      ['pluto', 'I am a dwarf planet, and I brought my friends!']]);
    hill({area: 'dwarfs', ex: 'ceres', page: 'ceres', act: 'jump10'}, [
      ['ceres', 'I am the Roman goddess of farming. Your breakfast cereal is named after me!']]);
    hill({area: 'dwarfs', ex: 'eris', page: 'eris', act: 'jump10'}, [
      ['eris', 'I am the Greek goddess of quarrels. No, I am not! Yes, I am!'],
      ['sun', 'When Eris was found, astronomers had a big argument: what is a planet?']]);
    hill({area: 'dwarfs', ex: 'haumea', page: 'haumea', act: 'jump10'}, [
      ['haumea', 'Aloha! I am a goddess from Hawaii. Not every name comes from Greece or Rome.']]);
    hill({area: 'dwarfs', ex: 'makemake', page: 'makemake', act: 'jump10'}, [
      ['makemake', 'And I come from the stories of Easter Island. I made the first people!']]);
    hill({demo: 'names', shot: 'wide'}, [
      ['sun', 'Here they all are! Who was the god of the sea?']]);

    hill({demo: 'sol', page: 'sun'}, [
      ['abe', 'And you, Sun? What is your story?'],
      ['sun', 'The Greeks called me Helios. They said that I drive a golden chariot across the sky, every day!'],
      ['sun', 'And the Romans called me… Sol.'],
      ['abe', 'Sol… Solar… Oh!!!']]);
    hill({demo: 'solar', page: 'sun'}, [
      ['sun', 'Yes, Abe! Solar means of the Sun. So the solar system is Sol\'s system: me, and my whole family!'],
      ['abe', 'So cool, Sun! That\'s nice to know.'],
      ['moon', 'That is the best name of all.']]);
    hill({area: 'temple', set: {backstage: false, dressed: true}, act: 'cheer10'}, [
      ['', 'And everybody came out for a big bow. Bravo! Bravo!'],
      ['jupiter', 'Thank you! Thank you! You are too kind.'],
      ['sun', 'Thank you, Abe. What else do you want to know?']]);

    hill({demo: 'cal', set: {backstage: true}}, [
      ['moon', 'Now tell us about the days and the calendar!'],
      ['sun', 'Well, Sunday is my day. And Monday is Moon\'s day!'],
      ['moon', 'I have my own day?! Every Monday is my party!'],
      ['saturn', 'And Saturday is mine!']]);
    hill({demo: 'cal', ex: 'months'}, [
      ['abe', 'We want every one of the 12 months too!'],
      ['moon', 'And their reasons!'],
      ['sun', 'That is all because of time, and the constellations of the stars…']]);
    hill({demo: 'dots'}, [
      ['abe', 'But what is a constellation?'],
      ['moon', 'You still haven\'t told us that!'],
      ['sun', 'Haha! You are right. Next time, I promise!'],
      ['', 'What is a constellation? Find out in Chapter 11!']]);
  }
});
