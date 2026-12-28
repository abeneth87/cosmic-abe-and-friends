// Chapter 16: Do any of Saturn's moons have water?
// loc 'space' is the flying bus; Saturn is the guide (exhibits in X9).
// loc 'snow' is the south pole of Enceladus, loc 'sea' is the ocean under its ice (exhibits in X16, see index.html).
// flags: down (the friends are standing in the snow), hop (slow, high jumps), man (the snowman is there).
defineChapter(16, {
  title: 'Do Any of Saturn’s Moons Have Water?',
  blurb: 'Follow the clues with Cassini the detective, jump over giant fountains of ice, and dive under the ice in a school bus submarine!',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, fly: true, glasses: true},
  endTitle: 'To be continued…',
  endText: 'What is on the far side of Saturn? Find out in Chapter 17!',
  learn: [
    'Many of Saturn’s moons are made mostly of ice. Ice is frozen water.',
    'Little Enceladus hides a whole ocean of salty water under its ice.',
    'Four long cracks near its south pole are called the tiger stripes.',
    'About 100 fountains of water and ice shoot out of the cracks, far into space.',
    'Some of the spray falls back as snow. That is why Enceladus is so bright.',
    'The rest of the spray makes a ring around Saturn: the E ring.',
    'Saturn’s gravity squeezes Enceladus again and again. That keeps it warm inside.',
    'Nobody knows yet if anything lives in the ocean of Enceladus.'
  ],
  places: {
    ice:     {tag: 'ICE, ICE, ICE', title: 'Moons made of ice', points: ['Tethys, Dione and Rhea are mostly ice', 'Ice is frozen water', 'It is as hard as rock out here']},
    smooth:  {tag: '1981', title: 'Voyager 2 flies past', points: ['It took pictures of Enceladus', 'Some parts have many craters', 'Other parts are smooth. Strange!']},
    guess:   {tag: 'A GOOD GUESS', title: 'Fountains of ice?', points: ['In 1981 artists already painted ice fountains there', 'But nobody had seen one', 'A guess needs clues!']},
    clue1:   {tag: 'CLUE 1', title: 'Something in the way', points: ['Saturn has a magnetic field', 'Near Enceladus it was bent', 'So something had to be there: gas!']},
    clue2:   {tag: 'CLUE 2', title: 'Four long cracks', points: ['14 July 2005', 'Cassini flew only 175 km above the ice', 'The cracks are about 135 km long']},
    clue3:   {tag: 'CLUE 3', title: 'A warm south pole', points: ['A heat camera shows warm and cold', 'The south pole should be very cold', 'But the cracks are warm!']},
    clue4:   {tag: 'CLUE 4', title: 'The fading star', points: ['A star moved behind Enceladus', 'Near the south pole it faded slowly', 'Its light went through water vapour']},
    found:   {tag: 'SOLVED!', title: 'Fountains!', points: ['A picture from November 2005', 'The Sun shines from behind', 'So the spray lights up']},
    snow:    {tag: 'WHERE ARE WE?', title: 'On Enceladus', points: ['Near the south pole', 'About minus 200 degrees', 'Only 500 km from side to side']},
    jets:    {tag: 'WOW!', title: 'The fountains', points: ['About 100 of them', 'Faster than a jet plane', 'Water vapour and tiny bits of ice']},
    fall:    {tag: 'WEATHER', title: 'Snow from below', points: ['Most of the ice falls back down', 'It covers everything in white', 'So Enceladus is the brightest world of all']},
    hop:     {tag: 'SUPER JUMP', title: 'You are so light!', points: ['Gravity is more than 80 times weaker than on Earth', 'You could jump over a tall house', 'You would be in the air for almost a minute']},
    man:     {tag: 'SNOW TIME', title: 'A snowman', points: ['The snow here is ice from the ocean', 'It is as fine as powder', 'He will never melt!']},
    sea:     {tag: 'WHERE ARE WE?', title: 'Under the ice', points: ['A real ocean of liquid water', 'It goes all around the moon', 'It is completely dark down here']},
    inside:  {tag: 'LOOK INSIDE', title: 'Inside Enceladus', points: ['Outside: ice, about 20 km thick', 'Then the ocean', 'In the middle: rock']},
    mix:     {tag: 'WHAT IS IN IT?', title: 'Ocean water', points: ['About nine parts in ten are water', 'Gases, like the fizz in soda water', 'And salt!']},
    vents:   {tag: 'DEEP DOWN', title: 'Hot springs', points: ['Hot rock warms the water', 'Tiny grains of sand in the spray gave it away', 'Earth has hot springs on the sea floor too']},
    life:    {tag: 'BIG QUESTION', title: 'Is anybody there?', points: ['Life needs water, energy and the right chemicals', 'Enceladus has all three', 'But nobody has found life here']},
    squeeze: {tag: 'WHY IS IT WARM?', title: 'Squeeze, let go!', points: ['One trip around Saturn takes 33 hours', 'Sometimes closer, sometimes farther', 'The squeezing makes heat inside']},
    hot:     {tag: 'HOW HOT?', title: 'Heat from the ground', points: ['Most of the Earth: a tiny bit', 'Yellowstone, with its hot springs: much more', 'The tiger stripes: five times more than Yellowstone']},
    ering:   {tag: 'RING MAKER', title: 'The E ring', points: ['Made of spray from Enceladus', 'Wide, thin and very faint', 'Far outside the bright rings']},
    webb:    {tag: '2023', title: 'Webb takes a look', points: ['The cloud of water is huge', 'About 10,000 km long', 'That is 20 times as wide as Enceladus!']},
    others:  {tag: 'WHO ELSE?', title: 'More hidden water', points: ['Enceladus: yes!', 'Mimas: probably, a young ocean', 'Titan: maybe slush, with pockets of water']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, ex: o.ex}}));
    const ride = (o, l) => at('space', o, l), snow = (o, l) => at('snow', o, l), sea = (o, l) => at('sea', o, l);

    ride({cut: true, demo: 'encel', shot: 'wide'}, [
      ['', 'Previously, in Chapter 15: little Enceladus has a secret…'],
      ['', 'Chapter 16: Do any of Saturn’s moons have water?']]);
    ride({shot: 'ride'}, [
      ['moon', 'Saturn, please tell us! Is there water on your moons?'],
      ['earth', 'Or are they only made of ice?'],
      ['saturn', 'Good questions! Let me tell you, one by one.']]);
    ride({demo: 'icy', page: 'ice'}, [
      ['saturn', 'Many of my moons are made mostly of ice. And ice is frozen water.'],
      ['earth', 'But I mean water that goes SPLASH!'],
      ['saturn', 'Aha! Then we must visit little Enceladus.']]);

    ride({demo: 'smooth', page: 'smooth'}, [
      ['saturn', 'In 1981, the spacecraft Voyager 2 flew past him. Some parts of him were very smooth.'],
      ['mars', 'No craters there? I have thousands! Who cleaned them up?'],
      ['saturn', 'That was the big mystery.']]);
    ride({demo: 'guess', page: 'guess'}, [
      ['saturn', 'Some people guessed: maybe there are fountains of ice! But nobody could prove it.'],
      ['abe', 'We need a detective!'],
      ['saturn', 'We had one. Her name was Cassini.']]);
    ride({demo: 'field', page: 'clue1'}, [
      ['saturn', 'Clue number one! Cassini felt that my magnetic field was bent near Enceladus.'],
      ['jupiter', 'Bent? Then something was pushing against it!']]);
    ride({demo: 'stripes', page: 'clue2'}, [
      ['saturn', 'Clue number two! She flew very close, and saw four long blue cracks near his south pole.'],
      ['pluto', 'They look like the stripes of a tiger!'],
      ['saturn', 'That is their name: the tiger stripes. Roar!']]);
    ride({demo: 'heat', page: 'clue3'}, [
      ['saturn', 'Clue number three! Her heat camera showed that the cracks are warm.'],
      ['sun', 'Warm? That was not me! I am much too far away.']]);
    ride({demo: 'star', page: 'clue4'}, [
      ['saturn', 'Clue number four! A star went behind Enceladus. Near the south pole, its light faded slowly.'],
      ['venus', 'So there was water vapour in the way. Clever!']]);
    ride({demo: 'found', page: 'found'}, [
      ['saturn', 'And then, in November 2005, she took this picture.'],
      ['moon', 'FOUNTAINS! Giant fountains!'],
      ['saturn', 'Yes! That is his secret. He is spraying water into space!'],
      ['saturn', 'And these are real photos, one after the other. The spray glows in the sunlight.', 'plume'],
      ['venus', 'He is puffing like a little kettle!', 'plume'],
      ['abe', 'I want to see that! Can we go there? Please?']]);

    snow({cut: true, shot: 'wide', act: 'land16'}, [
      ['', 'Crunch! The bus landed in the snow of Enceladus.']]);
    snow({page: 'snow', set: {down: true}}, [
      ['neptune', 'Snow! Ice! Minus 200 degrees! It is just like home!'],
      ['mercury', 'B-b-brrr. Not like MY home.']]);
    snow({page: 'jets'}, [
      ['abe', 'Look at those fountains! They go up and up and up!'],
      ['saturn', 'There are about 100 of them. They shoot water vapour and ice hundreds of kilometres into space.'],
      ['earth', 'So there must be real water down there!']]);
    snow({page: 'fall'}, [
      ['pluto', 'Hey, now it is snowing!'],
      ['saturn', 'Most of the spray falls back down as snow. That is why Enceladus is so white and bright.'],
      ['mars', 'So THAT is who cleaned up the craters. The snow covered them!']]);
    snow({page: 'hop', set: {hop: true}, act: 'hop16'}, [
      ['saturn', 'And now, everybody, jump!'],
      ['abe', 'Wheeeee! I am still going up!'],
      ['jupiter', 'Look at me! For once, I am as light as a feather!'],
      ['saturn', 'He is so small that his gravity is tiny. One jump takes almost a minute!']]);
    snow({page: 'man', set: {hop: false, man: true}, act: 'cheer16'}, [
      ['moon', 'We made a snowman!'],
      ['saturn', 'He has a ring! He looks just like me!']]);
    snow({page: null}, [
      ['mars', 'And what is under all this ice?'],
      ['abe', 'Can we go down through the crack and look?'],
      ['saturn', 'Hee hee. Press the BLUE button!'],
      ['sun', 'I will wait up here. If I go in, the whole ocean will boil!']]);

    sea({cut: true, shot: 'wide', act: 'dive16'}, [
      ['', 'SPLASH! The bus is a submarine now!']]);
    sea({page: 'sea'}, [
      ['abe', 'Wow… there is a whole ocean under the ice!'],
      ['earth', 'Real water! It goes SPLASH! I am so happy!'],
      ['saturn', 'And it goes all the way around the moon.']]);
    sea({demo: 'inside', page: 'inside'}, [
      ['saturn', 'Outside there is thick ice. Then comes the ocean. And in the middle there is rock.'],
      ['uranus', 'And at the south pole the ice is thin. So the water can squeeze out!']]);
    sea({demo: 'mix', page: 'mix'}, [
      ['saturn', 'Cassini flew through the spray and tasted it. Mostly water, some gas, and a pinch of salt.'],
      ['earth', 'Salty, like my sea!'],
      ['pluto', 'And fizzy, like soda water!']]);
    sea({page: 'vents'}, [
      ['mercury', 'Ooh, it is nice and warm here! What is that?'],
      ['saturn', 'Hot springs! We think that hot rock at the bottom warms the water.']]);
    sea({page: 'life'}, [
      ['venus', 'Does anybody live here?'],
      ['saturn', 'Nobody knows. But water, energy and the right chemicals are all here. So people want to come and look.'],
      ['abe', 'Hello? Is anybody there?']]);
    sea({act: 'bloop16'}, [
      ['', 'Bloop!'],
      ['moon', 'Oh. It was only a bubble.']]);

    ride({cut: true, demo: 'squeeze', page: 'squeeze'}, [
      ['uranus', 'But why is he warm inside? He is so far away from the Sun.'],
      ['saturn', 'That is me! My gravity pulls on him. When he comes closer, I squeeze him more.'],
      ['saturn', 'Squeeze, let go, squeeze, let go! All that squeezing makes him warm.'],
      ['abe', 'Like when I rub my hands together!']]);
    ride({demo: 'hot', page: 'hot'}, [
      ['earth', 'I have hot places too. Do you know Yellowstone, with its hot springs?'],
      ['saturn', 'The tiger stripes give off five times more heat than that!']]);
    ride({demo: 'ering', page: 'ering'}, [
      ['saturn', 'And the spray that does not fall back makes a ring all around me. It is called the E ring.'],
      ['jupiter', 'A tiny moon that makes a giant ring? Respect!']]);
    ride({demo: 'webbjet', page: 'webb'}, [
      ['saturn', 'In 2023, the Webb telescope looked at him. The cloud of water was 10,000 kilometres long!'],
      ['abe', 'Webb! We know you from Chapter 8!']]);
    ride({demo: 'others', page: 'others'}, [
      ['moon', 'And your other moons? Do they hide water too?'],
      ['saturn', 'Mimas probably has a young ocean. Scientists found the signs in 2024. And Titan may have slush, with pockets of water.'],
      ['mars', 'Mimas! You never said a word!']]);

    ride({shot: 'ride', act: 'cheer9'}, [
      ['earth', 'So YES! Saturn’s moons have water!'],
      ['moon', 'That is so cool. But we only saw this side of you, Saturn. What is on the other side?'],
      ['saturn', 'My far side? Ooh. Hold on tight. I will show you!']]);
    ride({demo: 'far', shot: 'wide'}, [
      ['', 'What is on the far side of Saturn? Find out in Chapter 17!']]);
  }
});
