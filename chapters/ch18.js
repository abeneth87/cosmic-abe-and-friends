// Chapter 18: Why is Uranus tilted to its side?
// loc 'space' is the flying bus; Uranus is the guide (exhibits in X9).
// loc 'early' is a small rock in the young Solar System. The shows in the sky (ev: tilt, crack, moon) are in EV18, see index.html.
// ex on a show: a = quiet, b = something is coming, c = the crash, d = what is left.
// flags: cap and sleep (the Sun is still asleep after Chapter 17).
defineChapter(18, {
  title: 'Why Is Uranus Tilted to Its Side?',
  blurb: 'Uranus has a secret from long ago. Jump into the time machine, take some popcorn and watch giant planets crash. And meet the Moon as a baby!',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, fly: true, glasses: true, cap: true, sleep: true},
  endTitle: 'To be continued…',
  endText: 'Who made Uranus tilt? Find out in Chapter 19!',
  learn: [
    'Mercury, Venus, Earth and Mars are made of rock. Jupiter and Saturn are gas giants. Uranus and Neptune are ice giants.',
    'Uranus looks blue-green because methane gas in his air swallows red light.',
    'All planets lean a little, but Uranus lies on his side: 98 degrees!',
    'He rolls around the Sun like a ball. At his poles, summer and winter last 21 years.',
    'Scientists think that something bigger than Earth crashed into young Uranus.',
    'This idea is called a theory: the best explanation so far. Nobody was there to see it.',
    'The Moon was probably born when a planet as big as Mars hit the young Earth, about 4.5 billion years ago.',
    'When two neutron stars crash, they can make gold.'
  ],
  places: {
    rocky:   {tag: 'FAMILY 1', title: 'The rocky planets', points: ['Mercury, Venus, Earth and Mars', 'Small, with hard ground to stand on', 'Closest to the Sun']},
    giants:  {tag: 'FAMILY 2', title: 'The giants', points: ['Gas giants: Jupiter and Saturn', 'Ice giants: Uranus and Neptune', 'No hard ground to stand on']},
    sizes:   {tag: 'HOW BIG?', title: 'Uranus and Earth', points: ['4 Earths fit side by side across Uranus', 'He is as heavy as 14 and a half Earths', 'Only Jupiter and Saturn are wider']},
    self:    {tag: 'ALL ABOUT ME', title: 'Uranus', points: ['One day: about 17 hours', '13 thin rings and 29 known moons', 'A new little moon was found in 2025']},
    blue:    {tag: 'COLOUR TRICK', title: 'Why he is blue-green', points: ['Sunlight has all the colours in it', 'Methane gas swallows the red light', 'Blue and green come back to your eyes']},
    cold:    {tag: 'BRRR!', title: 'Record cold', points: ['Minus 224 degrees high in his air', 'The coldest air of all the planets', 'A big crash may have let his heat escape']},
    inside:  {tag: 'LOOK INSIDE', title: 'What Uranus is made of', points: ['Outside: hydrogen, helium and some methane', 'Then a thick, hot soup that scientists call “ice”', 'In the middle: rock']},
    tilts:   {tag: 'WHO LEANS HOW MUCH?', title: 'The tilt of the planets', points: ['The yellow line is the axis', 'A planet spins around its axis', 'Venus is almost upside down!']},
    roll:    {tag: 'LIKE A BALL', title: 'A year on Uranus', points: ['One trip around the Sun: 84 years', 'At the pole: summer for 21 years', 'And then winter for 21 years, in the dark']},
    petal:   {tag: 'SPACE FLOWER', title: 'Paths that turn', points: ['A planet’s path is a little like an egg', 'The whole path turns too, very, very slowly', 'So it draws a flower']},
    early:   {tag: 'WHEN ARE WE?', title: 'The young Solar System', points: ['More than 4 billion years ago', 'Dust, rocks and baby planets everywhere', 'Big crashes happened again and again']},
    hit:     {tag: 'THE BIG CRASH', title: 'How it may have happened', points: ['Something bigger than Earth hit young Uranus', 'He tipped over', 'His rings and moons may have formed after that']},
    theory:  {tag: 'BIG WORD', title: 'A theory', points: ['An idea that fits many clues', 'Scientists test it with computers', 'Maybe it was one big crash, or a few smaller ones']},
    spot:    {tag: 'NOT A BRUISE', title: 'The Great Red Spot', points: ['A storm that is wider than Earth', 'It has been turning for a very long time', 'But in 1994 a comet really did hit Jupiter!']},
    crack:   {tag: 'TOO BIG!', title: 'Broken to pieces', points: ['A small rock makes a hole', 'A big one can tip a planet over', 'A giant one can break it']},
    moon:    {tag: 'A BABY IS BORN', title: 'The birth of the Moon', points: ['About 4.5 billion years ago', 'The other planet is called Theia', 'Hot pieces flew around Earth and became the Moon']},
    neutron: {tag: 'STAR CRASH', title: 'Neutron stars', points: ['What is left of a big star that exploded', 'Only as wide as a city, but heavier than the Sun', 'In 2017 scientists saw two of them crash']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, ex: o.ex, ev: o.ev}}));
    const ride = (o, l) => at('space', o, l), early = (o, l) => at('early', o, l);

    ride({cut: true, demo: 'uran', shot: 'wide'}, [
      ['', 'Previously, in Chapter 17: the friends said goodbye to Saturn, and the Sun fell asleep…'],
      ['', 'Chapter 18: Why is Uranus tilted to its side?']]);
    ride({shot: 'ride'}, [
      ['moon', 'Uranus, why are you tilted to your side?'],
      ['uranus', 'Well… I had a collision in my past. And my head started spinning!'],
      ['moon', 'Oh! Did you get hurt?'],
      ['uranus', 'Not so much. It is a long story.']]);
    ride({shot: 'ride', act: 'cheer9', set: {sleep: false}}, [
      ['abe', 'TELL US THE STORY! WE WANT TO KNOW!'],
      ['sun', 'Huh? What? Is it morning already?']]);

    ride({demo: 'rocky', page: 'rocky', set: {cap: false}}, [
      ['uranus', 'All right. First, my family. Close to the Sun live the four small planets. They are made of rock.'],
      ['mars', 'Small, but strong!']]);
    ride({demo: 'giants', page: 'giants'}, [
      ['uranus', 'And far away live the four giants. Jupiter and Saturn are gas giants. Neptune and I are ice giants!'],
      ['neptune', 'Ice giants! That sounds so c-c-cool.']]);
    ride({demo: 'sizes', page: 'sizes'}, [
      ['earth', 'How big are you, Uranus?'],
      ['uranus', 'You need four Earths, side by side, to get from one side of me to the other.']]);
    ride({demo: 'self', page: 'self'}, [
      ['uranus', 'I have rings too! They are thin and dark. And I have 29 moons that people know about.'],
      ['saturn', 'Nice rings, Dad! In the old Greek stories, you are my father.'],
      ['uranus', 'And you still do not call me every Sunday!']]);
    ride({demo: 'blue', page: 'blue'}, [
      ['venus', 'And where did you get that lovely colour?'],
      ['uranus', 'From a gas called methane. It swallows the red light. Only blue and green come back out!']]);
    ride({demo: 'cold18', page: 'cold'}, [
      ['uranus', 'I also have the coldest air of all the planets. Minus 224 degrees!'],
      ['neptune', 'And I only get second place. Even with my scarf on!']]);
    ride({demo: 'inside18', page: 'inside'}, [
      ['jupiter', 'Sniff, sniff. Umm… who brought rotten eggs?'],
      ['uranus', 'Oh. Sorry. Those are my clouds. They really smell like that.']]);

    ride({demo: 'tilts', page: 'tilts'}, [
      ['earth', 'We all lean a little. My tilt gives me summer and winter!'],
      ['uranus', 'But look at me. The others spin like tops. I am lying on my side.']]);
    ride({demo: 'roll', page: 'roll'}, [
      ['uranus', 'So I roll around the Sun like a ball. At my pole, one summer lasts 21 years!'],
      ['pluto', 'Twenty-one years of holidays? I want to move there!'],
      ['uranus', 'But then comes the winter. That is 21 years too, and it is dark all the time.']]);
    ride({demo: 'petal', page: 'petal'}, [
      ['mercury', 'My path is special too. It turns a tiny bit on every trip. Look, I am drawing a flower!'],
      ['uranus', 'Beautiful! You see, in space everything moves. And sometimes… things bump.']]);
    ride({shot: 'ride'}, [
      ['abe', 'Like what bumped into you! What was it?'],
      ['uranus', 'To see that, we must go back in time. Press the GOLD button!'],
      ['sun', 'A time machine? In a school bus? Now I am really awake!']]);
    ride({demo: 'clock18', shot: 'wide'}, [
      ['', 'TICK-TOCK, TOCK-TICK! The clock ran backwards, faster and faster and faster…']]);

    early({cut: true, shot: 'wide', act: 'land18'}, [
      ['', 'WHOOSH! The bus jumped out into the young Solar System, more than 4 billion years ago.']]);
    early({page: 'early', shot: 'sky'}, [
      ['sun', 'Look over there! That is ME! I was such a cute baby!'],
      ['earth', 'And look at all the dust and rocks. What a mess!'],
      ['uranus', 'That is how all of us planets were made. Now sit down, the show begins. Popcorn?']]);
    early({ev: 'tilt', ex: 'a', page: 'early'}, [
      ['uranus', 'There! That is young me. You see? I was standing up straight, like all of you.'],
      ['moon', 'You look so proud!']]);
    early({ev: 'tilt', ex: 'b'}, [
      ['uranus', 'But then something came. It was bigger than Earth…'],
      ['pluto', 'Watch out! Behind you!']]);
    early({ev: 'tilt', ex: 'c'}, [
      ['', 'KA-BOOOOOM!']]);
    early({ev: 'tilt', ex: 'd', page: 'hit'}, [
      ['mars', 'Ouch! He fell over!'],
      ['uranus', 'And I never got up again. Since that day, I roll around the Sun on my side.']]);
    early({ev: 'tilt', ex: 'd', page: 'theory'}, [
      ['venus', 'Are you sure that it happened like this?'],
      ['uranus', 'Nobody was there to take a photo. It is a theory: the best idea that scientists have.']]);
    early({demo: 'spot', page: 'spot'}, [
      ['jupiter', 'Is that how I got my red spot?'],
      ['uranus', 'No, no. Your red spot is a storm, not a bruise!']]);

    early({ev: 'crack', ex: 'b'}, [
      ['uranus', 'Small rocks only make holes. Big ones can tip a planet over. But if a really giant one comes…']]);
    early({ev: 'crack', ex: 'c'}, [
      ['', 'CRRRACK! BOOM!']]);
    early({ev: 'crack', ex: 'd', page: 'crack'}, [
      ['moon', 'It broke the planet into pieces! This looks very scary!'],
      ['uranus', 'Do not worry. For us, this was a very, very long time ago.'],
      ['moon', 'What do you mean, for us?']]);
    early({ev: 'moon', ex: 'b', page: null}, [
      ['uranus', 'Well, look. This is the young Earth. And here comes a planet as big as Mars.'],
      ['earth', 'Oh! I remember this day. Hold my hand, Moon.']]);
    early({ev: 'moon', ex: 'c'}, [
      ['', 'BOOOOOM!']]);
    early({ev: 'moon', ex: 'd', page: 'moon'}, [
      ['uranus', 'Hot pieces flew all around Earth. They came together… and that is how you were born, Moon!'],
      ['moon', 'That is ME? I am made of… you, Earth?'],
      ['earth', 'Mostly, yes. You are my little piece of me. That is why we stay together.']]);
    early({ev: 'moon', ex: 'd', page: null, act: 'cheer18'}, [
      ['', 'Aaaaaaw!']]);

    ride({cut: true, demo: 'neutron', page: 'neutron'}, [
      ['sun', 'Even stars can crash! These are two neutron stars. They dance around each other, faster and faster…'],
      ['sun', 'NASA made a film of it. Round and round and round… and BOOM!', 'kilonova'],
      ['moon', 'So bright! Where are my sunglasses?', 'kilonova'],
      ['venus', 'Gold! They made gold!'],
      ['sun', 'Yes! The gold in a ring may come from a crash like this, long before Earth was born.']]);
    ride({shot: 'ride'}, [
      ['moon', 'Wow! That is so interesting!'],
      ['uranus', 'And that is not all. Do you know who was the reason for my tilt?'],
      ['abe', 'Is it someone we know?'],
      ['uranus', 'Yes. It is one of our friends!']]);
    ride({demo: 'who', shot: 'wide'}, [
      ['', 'One of our friends? But who? Find out in Chapter 19!']]);
  }
});
