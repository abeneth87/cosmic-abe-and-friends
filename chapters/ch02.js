// Chapter 2: Is Jupiter Fat?
// Options on the first line of a scene: act = a one-off animation, set = flags that stay on,
// cut = jump straight there (no walking), cam / tv / scope / view = special camera views.
defineChapter(2, {
  title: 'Is Jupiter Fat?',
  blurb: 'Jupiter storms off, and Mars tells the story of everything the giant planet does for his friends.',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: true, jupiterAt: 'pluto'},
  endTitle: 'To be continued…',
  endText: 'Two asteroids are heading this way! Is Mars going to be hit? Find out in Chapter 3: Is Mars safe from asteroids?',
  learn: [
    'Jupiter is made mostly of gas.',
    'It is the largest planet in the solar system.',
    'It spins the fastest: one day on Jupiter is less than 10 hours.',
    'It has a huge magnetic field, the strongest of any planet.',
    'Its strong gravity pulls many asteroids and comets away from the inner planets.',
    'Galileo found its four biggest moons in 1610: Io, Europa, Ganymede and Callisto.'
  ],
  build(scene, P){
    const {P0, P4} = P;
    scene('pluto', P4, [
      ['', 'Previously, in Chapter 1: Finding Pluto…'],
      ['pluto', 'Okay then… Tell me. How do you compare me and BIG Jupiter?'],
      ['jupiter', 'Did you just call me BIG and FAT?!'],
      ['earth', "Jupiter, he didn't mean fat. He meant big…"],
      ['jupiter', "Yeah! Whatever! You guys don't know half the things I do!"],
      ['abe', "We do know! Guys! Don't we all know the good things Jupiter does?"],
      ['venus', 'Yeah! We do!'],
      ['moon', 'Abe! Do we?']]);
    scene('pluto', P4, [['jupiter', 'No point explaining to you guys then! Bye all!']], {set: {jupiterAt: null}, act: 'jupiterLeave'});

    scene('home', ['abe'], [
      ['', 'The next day, at Abe’s home…'],
      ['abe', 'Hey… Nice to see you again!']], {cut: true, wave: 'abe', set: {moonOut: false, earthAway: true}});
    scene('home', P0, [['abe', 'Hey Moon! Why are you jumping through the window again? What happened today?']], {act: 'moonJump'});
    scene('home', P0, [
      ['moon', "Abe! I thought you saw the news yesterday! I didn't know Jupiter was so good-hearted!"],
      ['abe', "I didn't see the news… Wait… Maybe I can watch the news video on my laptop now…"]]);
    scene('home', P0, [
      ['', 'Galaxy News: Jupiter is not only BIG. He is the fastest-spinning planet!'],
      ['', 'And his strong gravity helps protect the rocky planets, like Mars and Earth.']], {cam: 'tv', tv: 'good', keep: {cam: 'tv', tv: 'good'}});
    scene('home', P0, [
      ['abe', 'Hey Moon! Jupiter protects Mars and Earth! Did you know this?'],
      ['moon', 'Nope… As far as I know, Mars and Earth are pretty safe near us…'],
      ['abe', "Let's go meet Earth! Maybe he can help us understand!"],
      ['moon', "Okay!! Let's go, Abe!"]]);
    scene('earth', P0, [
      ['', 'Earth was nowhere to be seen…'],
      ['abe', 'Hey Moon! I think Earth has left home…'],
      ['moon', "Yeah, perhaps. Let's go to Mars then…"],
      ['abe', 'Okay…']]);
    scene('mars', P0, [
      ['', "Abe and Moon walked together for a few minutes and reached Mars's home…"],
      ['abe', 'Hey Mars!'],
      ['mars', 'Hey Abe! Wassup?'],
      ['abe', 'Wow, Mars! You have…'],
      ['moon', '…a telescope!'],
      ['mars', 'Yeah buddy! I was looking at the Galilean moons.']], {set: {telescope: true}});
    scene('mars', P0, [
      ['abe', 'Whoa… What are those?'],
      ['moon', 'Are they my cousins??'],
      ['mars', 'Haha! If you can call them that… They were found by Galileo Galilei, through his telescope, in January 1610.'],
      ['mars', 'They are named Io, Europa, Ganymede and Callisto.']], {scope: 'galilean', keep: {scope: 'galilean'}});
    scene('mars', P0, [
      ['abe', "Whoa… That's awesome!"],
      ['moon', 'Mars, can you tell us more about Jupiter?'],
      ['mars', 'Sure! What would you like to know?'],
      ['moon', 'Tell us… everything!'],
      ['abe', 'Yeah, all the things about Jupiter!'],
      ['mars', 'Well… Once upon a time…']]);

    scene('track', ['abe', 'moon', 'mars', 'venus', 'earth'], [
      ['', 'When they went back in time… Jupiter at the race track…'],
      ['venus', 'Okay Jupiter! Show us what you’ve got!!']], {cut: true, act: 'flashback', set: {jupiterAt: 'track'}});
    scene('track', ['abe', 'moon', 'mars', 'venus', 'earth'], [
      ['', 'Jupiter entered the race… but instead of running, he started spinning!'],
      ['jupiter', 'Wheeee! One full spin in less than 10 hours!']], {act: 'jupiterSpin'});
    scene('track', ['abe', 'moon', 'mars', 'venus', 'earth'], [
      ['', 'Jupiter spins the fastest of all the planets, and he won the golden cup!']], {act: 'cup'});
    scene('gym', [], [
      ['', 'One day at the gym… Jupiter wanted to work out and get slim. Instead…'],
      ['jupiter', 'Time to lift some weights!']], {cut: true, set: {jupiterAt: 'gym', cup: false}});
    scene('gym', [], [
      ['', 'He pulled in all the metal! Super magnetic Jupiter: his magnetic field is the strongest of any planet.'],
      ['jupiter', 'Oops… Everything is sticking to me!']], {act: 'magnet'});
    scene('jupiter', [], [
      ['', 'One day, while walking…'],
      ['jupiter', "Don't trouble me, asteroid! I will toss you into deep space!"]], {cut: true, set: {jupiterAt: null, magnet: false, rocksNear: true}});
    scene('jupiter', [], [['', 'The asteroid bounced right off Jupiter!']], {act: 'bounce'});
    scene('jupiter', [], [
      ['', "Jupiter's strong gravity tugs on the whole asteroid belt between Mars and Jupiter, and pulls many space rocks away from the inner planets."]], {cut: true, view: 'solar', set: {rocksNear: false}});

    scene('mars', P0, [
      ['abe', 'Wow…'],
      ['mars', "Well, that's just one of the many cool things about Jupiter."],
      ['moon', "That's so cool…"],
      ['mars', 'Look, these are real photos of Jupiter. See the blue lights?', 'aurora'],
      ['moon', 'He is wearing a glowing crown!', 'aurora'],
      ['mars', 'They are called auroras. His strong magnetic field helps to make them.', 'aurora'],
      ['abe', 'We were worried about…'],
      ['moon', '…the Galaxy News last night.'],
      ['mars', 'Relax guys. After that, Pluto and I spoke for a long time…'],
      ['mars', 'He was completely chill. They are both good friends now.'],
      ['abe', 'Yeah, definitely!'],
      ['mars', 'Would you guys like to try my telescope?'],
      ['moon', 'Yes! Count me in…']], {cut: true, act: 'flashback'});
    scene('mars', P0, [
      ['abe', "Wow! I can see Jupiter's stripes and his Great Red Spot!"]], {scope: 'jupiter'});
    scene('mars', P0, [
      ['moon', 'Mars… I see 2 asteroids close to us…'],
      ['abe', 'Are they going to hit us?']], {scope: 'asteroids', keep: {scope: 'asteroids'}});
    scene('mars', P0, [['', 'Is Mars going to be hit by asteroids? Chapter 3: Is Mars safe from asteroids?']]);
  }
});
