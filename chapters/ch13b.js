// Bonus chapter 13b (between 13 and 14): colours, eyes and sizes. A break to remember what we learned.
// loc 'space' is the flying bus (exhibits in X9). loc 'picnic' is a floating island (see PLACE21 in index.html).
// flag bee: the flowers look the way a bee may see them. flag fruit: the planets as fruit.
defineChapter(13.5, {
  title: 'Colours and Sizes of the Planets',
  blurb: 'Time for a break! Have a picnic under a rainbow, look through the eyes of a bee, and turn the planets into fruit. What do you still remember?',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, fly: true, glasses: true, bee: false, fruit: false},
  endTitle: 'The break is over!',
  endText: 'Back on the bus! Can we ride on the ring of Saturn? Find out in Chapter 14!',
  learn: [
    'White light is a mix of all the colours of the rainbow.',
    'A red apple throws the red light back to your eyes. It swallows the other colours.',
    'Light goes into your eye through the pupil. At the back, the picture is upside down. Your brain turns it around.',
    'In the dark your pupils get big. In bright light they get small.',
    'Your eyes have three kinds of colour helpers. Together they can see all the colours.',
    'Bees can see a colour that we cannot see. It is called ultraviolet.',
    'Mars is red because of rusty dust. Earth is blue because of water.',
    'If Earth were a cherry tomato, Jupiter would be a watermelon.',
    'The order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.'
  ],
  places: {
    picnic:  {tag: 'BREAK TIME', title: 'The rainbow island', points: ['Time to eat, look and remember', 'A rainbow needs sunshine and drops of water', 'Red is always on the outside']},
    light:   {tag: 'LIGHT', title: 'White is a mix!', points: ['Sunlight looks white', 'But all the colours are hiding in it', 'Glass or raindrops can open it up']},
    bounce:  {tag: 'COLOUR', title: 'Why is an apple red?', points: ['All the colours land on the apple', 'It swallows most of them', 'Only the red light bounces to your eye']},
    eye:     {tag: 'YOUR EYES', title: 'How you see', points: ['Light goes in through the pupil', 'The lens makes a sharp picture', 'The picture lands at the back of the eye']},
    flip:    {tag: 'SURPRISE!', title: 'Upside down', points: ['The picture in your eye is upside down!', 'Your eye tells your brain about it', 'Your brain puts everything the right way up']},
    pupil:   {tag: 'TRY IT!', title: 'The magic black dot', points: ['Look in a mirror in a dark room', 'Then turn on the lamp', 'Watch your pupils get small!']},
    cones:   {tag: 'TINY HELPERS', title: 'Red, green and blue', points: ['Three kinds of helpers live in your eye', 'They are called cones', 'A screen also uses only these three colours']},
    paint:   {tag: 'TRY IT!', title: 'Mixing paint', points: ['Blue and yellow make green', 'Pink and yellow make red', 'Mix all of them and it gets very dark']},
    bee:     {tag: 'BEE GLASSES', title: 'What a bee can see', points: ['Bees see ultraviolet light', 'Many flowers have a secret pattern', 'It shows the bee where the food is']},
    warm:    {tag: 'COLOURS', title: 'Warm and cool', points: ['Red, orange and yellow feel warm', 'Blue and green feel cool', 'But with stars, blue is the hottest!']},
    why:     {tag: 'DO YOU REMEMBER?', title: 'Colours of the planets', points: ['Every colour is a clue', 'It tells us what a planet is made of', 'Rock, rust, water, clouds or gas']},
    blues:   {tag: 'BLUE-GREEN TWINS', title: 'Uranus and Neptune', points: ['Methane gas swallows the red light', 'In old pictures Neptune was painted too blue', 'Really, they look almost the same']},
    trick:   {tag: 'TRICK COLOURS', title: 'Painted by a computer', points: ['Scientists paint some pictures on purpose', 'Every colour shows something else', 'So hidden things are easy to see']},
    fruit:   {tag: 'FRUIT PLANETS', title: 'If planets were fruit', points: ['Mercury: a pea. Mars: a blueberry', 'Venus and Earth: cherry tomatoes', 'The Sun would be taller than an elephant!']},
    size:    {tag: 'HOW BIG?', title: 'Small and giant', points: ['Smallest planet: Mercury', 'Biggest planet: Jupiter', 'But the Sun is much bigger than all of us']},
    order:   {tag: 'REMEMBER!', title: 'The monkey trick', points: ['Say this funny sentence', 'My Very Eager Monkey Just Sat Under Nuts', 'The first letters are the planets!']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, ex: o.ex}}));
    const ride = (o, l) => at('space', o, l), isle = (o, l) => at('picnic', o, l);

    ride({cut: true, demo: 'saturn', shot: 'wide'}, [
      ['', 'Previously, in Chapter 13: the friends saw Saturn, far away.'],
      ['', 'Bonus Chapter 13b: Colours and Sizes of the Planets']]);
    ride({shot: 'ride'}, [
      ['jupiter', 'Stop the bus! My tummy is empty.'],
      ['sun', 'Good idea. We have learned so much. Let us have a break!'],
      ['moon', 'A picnic! A picnic!']]);

    isle({cut: true, shot: 'wide'}, [
      ['', 'And there it was: a little green island, right under a rainbow.']]);
    isle({page: 'picnic', act: 'cheer21'}, [
      ['venus', 'Oh, what a beautiful rainbow! Who painted it?'],
      ['sun', 'I did! With my light, and with tiny drops of water.'],
      ['abe', 'But your light is white. Where do the colours come from?']]);

    ride({cut: true, demo: 'prism13', page: 'light'}, [
      ['sun', 'My white light is a secret mix. All the colours are inside!'],
      ['sun', 'Glass can open the mix. And a raindrop can do it too. That makes a rainbow.']]);
    ride({demo: 'bounce13', page: 'bounce'}, [
      ['mars', 'So why is an apple red? Like me?'],
      ['sun', 'The apple swallows most colours. Only the red light bounces off, into your eye.'],
      ['pluto', 'So the apple gives away the colour that it does not keep!']]);
    ride({demo: 'eye13', ex: 'look', page: 'eye'}, [
      ['abe', 'And how do my eyes see it?'],
      ['sun', 'Light goes in through the little black hole. It is called the pupil. Then the lens makes a sharp picture.']]);
    ride({demo: 'eye13', ex: 'flip', page: 'flip'}, [
      ['sun', 'And here is a secret. The picture in your eye is upside down!'],
      ['abe', 'What? Then why am I not standing on my head?'],
      ['sun', 'Because your brain is very clever. It turns everything around again.']]);
    ride({demo: 'pupil13', page: 'pupil'}, [
      ['mercury', 'Why are your eyes so black at night, Abe?'],
      ['earth', 'In the dark, the pupil opens wide to catch more light.'],
      ['moon', 'Try it at home, with a mirror and a lamp!']]);
    ride({demo: 'cones13', page: 'cones'}, [
      ['sun', 'In your eye live three kinds of tiny helpers. One for red, one for green and one for blue.'],
      ['sun', 'When they work together, you can see all the colours.'],
      ['jupiter', 'Red and green make YELLOW? Wow!']]);
    ride({demo: 'paint13', page: 'paint'}, [
      ['earth', 'But that is light. With paint, it works in another way.'],
      ['abe', 'I know! Blue and yellow paint make green. I tried it on my shirt.']]);

    isle({cut: true, page: 'bee'}, [
      ['', 'Bzzzzzz!'],
      ['mercury', 'Look, a bee! Does she see the same yellow flower as we do?'],
      ['earth', 'No! Bees can see a colour that is invisible for people. It is called ultraviolet. Put on the bee glasses!']]);
    isle({page: 'bee', set: {bee: true}, act: 'cheer21'}, [
      ['abe', 'Woooow! The flower has a secret pattern!'],
      ['earth', 'It says: Food is here! We do not know how it feels to be a bee. But she can see that sign.']]);
    ride({cut: true, demo: 'wheel13', page: 'warm', set: {bee: false}}, [
      ['venus', 'Red and yellow are warm colours. Blue is a cool colour.'],
      ['sun', 'Yes. But with stars it is the other way round. Blue stars are the hottest!'],
      ['neptune', 'And blue planets are f-f-freezing.']]);

    ride({demo: 'why13', ex: 'mercury', page: 'why'}, [
      ['sun', 'Now let us see what you remember. Why do the planets have these colours?'],
      ['mercury', 'I am grey. I am made of rock, and I am very dusty.']]);
    ride({demo: 'why13', ex: 'venus', page: 'why'}, [
      ['venus', 'I am pale yellow. You only see my thick clouds. I am a bit shy.']]);
    ride({demo: 'why13', ex: 'earth', page: 'why'}, [
      ['earth', 'I am blue, because I have so much water.']]);
    ride({demo: 'why13', ex: 'mars', page: 'why'}, [
      ['mars', 'I am red, because my dust is rusty. Like an old bicycle!']]);
    ride({demo: 'why13', ex: 'jupiter', page: 'why'}, [
      ['jupiter', 'I have stripes of clouds. Orange, brown and white. They look yummy, right?']]);
    ride({demo: 'why13', ex: 'saturn', page: 'why'}, [
      ['saturn', 'I am golden. My clouds are covered in yellow haze.']]);
    ride({demo: 'why13', ex: 'uranus', page: 'blues'}, [
      ['uranus', 'I have a gas called methane. It swallows the red light. So I am blue-green.']]);
    ride({demo: 'why13', ex: 'neptune', page: 'blues'}, [
      ['neptune', 'Me too! In old pictures I am dark blue. But really, I look almost like Uranus.']]);
    ride({demo: 'trick13', page: 'trick'}, [
      ['pluto', 'Venus, did you paint your face?'],
      ['venus', 'No! A computer did it. Scientists use trick colours, so that they can see hidden things.']]);

    isle({cut: true, page: 'fruit', set: {fruit: true}, act: 'cheer21'}, [
      ['jupiter', 'FOOD! Finally!'],
      ['earth', 'Wait! First, look at the sizes. If I am a cherry tomato, then Jupiter is a watermelon.'],
      ['jupiter', 'I am the biggest! And the yummiest.'],
      ['mercury', 'And I am a pea. That is not fair.'],
      ['sun', 'And I would be taller than an elephant!']]);
    ride({cut: true, demo: 'row13', page: 'size', set: {fruit: false}}, [
      ['sun', 'Here you all are, in your real sizes. And that is me, on the left.'],
      ['moon', 'Mercury is not much bigger than me!']]);
    ride({demo: 'fit13', page: 'size'}, [
      ['jupiter', 'More than one thousand Earths can fit inside me!'],
      ['earth', 'Please do not try it.']]);
    ride({demo: 'sunfit13', page: 'size'}, [
      ['sun', 'And 109 Earths fit in a line, from one side of me to the other.']]);
    ride({demo: 'order13', page: 'order'}, [
      ['mars', 'I always forget who comes first.'],
      ['sun', 'Then remember the monkey! My Very Eager Monkey Just Sat Under Nuts.'],
      ['pluto', 'I am not in the sentence. But I am in your heart!']]);

    ride({demo: 'guess13', ex: 'mars', page: null}, [
      ['sun', 'Quiz time! Who is behind the curtain? This one is red and dusty.']]);
    ride({demo: 'guess13', ex: 'mars_open', act: 'cheer9'}, [
      ['mars', 'It is me! Did you know it?']]);
    ride({demo: 'guess13', ex: 'saturn'}, [
      ['sun', 'Number two is gold, and is wearing something round.']]);
    ride({demo: 'guess13', ex: 'saturn_open', act: 'cheer9'}, [
      ['saturn', 'Ta-daa! It was me, with my rings.']]);
    ride({demo: 'guess13', ex: 'earth'}, [
      ['sun', 'Number three is blue, white and green. And you are standing on it right now!']]);
    ride({demo: 'guess13', ex: 'earth_open', act: 'cheer9'}, [
      ['earth', 'Hello! That was easy, I think.']]);
    ride({demo: 'guess13', ex: 'jupiter'}, [
      ['sun', 'And the last one has orange stripes. It is the biggest planet of all.']]);
    ride({demo: 'guess13', ex: 'jupiter_open', act: 'cheer9'}, [
      ['jupiter', 'BURP! Surprise! I ate all the fruit.'],
      ['abe', 'Jupiter! Even the monkey nuts?']]);
    ride({shot: 'ride', act: 'cheer9'}, [
      ['sun', 'You remembered so much. I am proud of you! Now, everybody back to the trip.'],
      ['moon', 'Next stop: the ring of Saturn!']]);
    ride({demo: 'saturn', shot: 'wide'}, [
      ['', 'Can we ride our bus on the ring of Saturn? Find out in Chapter 14!']]);
  }
});
