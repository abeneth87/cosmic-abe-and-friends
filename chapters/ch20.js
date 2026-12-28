// Chapter 20: Why is there diamond rain on Uranus and Neptune?
// loc 'space' is the flying bus; Uranus sits in front (exhibits in X9).
// loc 'deep' is an iceberg of diamond, deep inside Uranus (see C20 in index.html). Everybody wears a helmet there.
defineChapter(20, {
  title: 'Why Is There Diamond Rain on Uranus and Neptune?',
  blurb: 'Put on your helmet! The bus dives deep inside Uranus, where it rains real diamonds. And find out what a diamond and your pencil have in common.',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, fly: true, glasses: false},
  endTitle: 'To be continued…',
  endText: 'What kinds of rain fall on other worlds? Find out in Chapter 21!',
  learn: [
    'Diamonds are made of carbon, just like the tip of your pencil.',
    'On Earth, most diamonds were made about 150 kilometres or more under the ground, a very long time ago.',
    'Water goes round and round on Earth: up from the sea, into clouds, down as rain and back to the sea.',
    'Uranus and Neptune have methane. Deep inside, it is squeezed so hard that the carbon can turn into diamonds.',
    'The diamonds are heavy, so they sink. Scientists call it diamond rain.',
    'Nobody has seen it. But scientists made tiny diamonds in a lab with a strong laser and some plastic.',
    'People can also grow diamonds in machines, from methane gas.',
    'Many worlds have their own kind of rain.'
  ],
  places: {
    mine:    {tag: 'ON EARTH', title: 'Where diamonds come from', points: ['Made about 150 to 200 km under the ground', 'Most are 1 to 3 billion years old', 'Special volcanoes carried them up']},
    carbon:  {tag: 'SURPRISE!', title: 'Pencil and diamond', points: ['Both are made only of carbon', 'In a pencil, the carbon is in thin sheets', 'In a diamond, every atom holds on to four others']},
    water:   {tag: 'ROUND AND ROUND', title: 'The water cycle', points: ['The Sun warms the sea, and water goes up', 'It becomes clouds, and falls as rain', 'Rivers take it back to the sea']},
    methane: {tag: 'ANOTHER CYCLE', title: 'Methane', points: ['One carbon and four hydrogens', 'On Earth it comes from swamps, cows and people', 'After some years, the air breaks it up again']},
    split:   {tag: 'THE RECIPE', title: 'How to make diamond rain', points: ['Take some methane', 'Squeeze it more than a million times harder than air', 'The carbon comes together: diamonds!']},
    deep:    {tag: 'WHERE ARE WE?', title: 'Deep inside Uranus', points: ['Thousands of kilometres under the clouds', 'About as hot as the outside of the Sun', 'Only our magic bubble keeps us safe']},
    rain:    {tag: 'SPARKLE TIME', title: 'Diamond rain', points: ['Diamonds are heavier than the soup around them', 'So they sink, down and down', 'Over a long time they may grow big']},
    bergs:   {tag: 'JUST AN IDEA', title: 'Diamond icebergs', points: ['Maybe there is a sea of liquid carbon down here', 'In experiments, diamond floats on liquid carbon', 'Like ice cubes in a glass of water']},
    warm:    {tag: 'A CLUE?', title: 'Why Neptune is warmer', points: ['Neptune gives off more heat than he gets from the Sun', 'Falling diamonds make heat too', 'Maybe that helps to keep him warm inside']},
    laser:   {tag: 'IN THE LAB', title: 'Diamonds from plastic', points: ['2017: scientists shot a laser at plastic', 'It was hot and tight for a tiny moment', 'And there were tiny, tiny diamonds!']},
    grow:    {tag: 'IN A MACHINE', title: 'Growing diamonds', points: ['Start with a thin slice of diamond', 'Let methane gas in and make it very hot', 'The carbon sticks to it, layer by layer']},
    cards:   {tag: 'POSTCARDS', title: 'Where shall we go next?', points: ['Every world is special', 'Which one would you visit?', 'Do not forget your space suit!']},
    rains:   {tag: 'RAINY DAYS', title: 'So many kinds of rain', points: ['Earth: water. Titan: methane', 'Venus: acid, but it never reaches the ground', 'Planets of other stars may have rain of glass or iron']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, ex: o.ex}}));
    const ride = (o, l) => at('space', o, l), deep = (o, l) => at('deep', o, l);

    ride({cut: true, demo: 'diam19', shot: 'wide'}, [
      ['', 'Previously, in Chapter 19: something is sparkling around Uranus and Neptune…'],
      ['', 'Chapter 20: Why is there diamond rain on Uranus and Neptune?']]);
    ride({shot: 'ride'}, [
      ['uranus', 'Ta-daa! Neptune and I have changed places again!'],
      ['neptune', 'This time it was only the seats on the bus.'],
      ['moon', 'But wait. Do diamonds not come from mines on Earth?']]);
    ride({demo: 'mine', page: 'mine'}, [
      ['earth', 'Yes, they do! I make them deep, deep under the ground, where it is hot and everything is squeezed.'],
      ['earth', 'Then a special volcano carries them up. And people dig them out.'],
      ['mars', 'So that is what the big holes are for!']]);
    ride({demo: 'carbon', page: 'carbon'}, [
      ['mercury', 'And what is a diamond made of?'],
      ['uranus', 'Only of carbon. Just like the tip of a pencil!'],
      ['abe', 'What? My pencil is almost a diamond?'],
      ['uranus', 'Almost! It has the same atoms. They only hold hands in another way.']]);
    ride({demo: 'watercyc', page: 'water'}, [
      ['uranus', 'Have you heard of the water cycle?'],
      ['earth', 'Of course! The Sun warms my sea, and the water goes up. It becomes clouds, then rain, and it flows back to the sea.'],
      ['sun', 'Round and round! And I do all the heating.']]);
    ride({demo: 'methcyc', page: 'methane'}, [
      ['pluto', 'Is there a cycle for methane too?'],
      ['earth', 'Yes. It comes from swamps, and from cows when they burp. Later, the air breaks it up again.'],
      ['jupiter', 'BUUUURP! Oh. Excuse me!'],
      ['saturn', 'And on my moon Titan it even rains methane. Remember?']]);
    ride({demo: 'split20', page: 'split'}, [
      ['neptune', 'We have a lot of methane too. Deep inside us, it is squeezed very, very hard.'],
      ['uranus', 'Then it breaks apart. The hydrogen flies away, and the carbon sticks together…'],
      ['venus', '…and becomes a diamond! How beautiful!'],
      ['abe', 'I want to see that! Can we go in?']]);
    ride({shot: 'ride'}, [
      ['uranus', 'Into me? Hee hee, that tickles! Press the DIAMOND button. And put on your helmets!']]);
    ride({demo: 'dive20', shot: 'wide'}, [
      ['', 'Down, down, down! Through the cold clouds, into the thick soup, deeper and deeper…']]);

    deep({cut: true, shot: 'wide', act: 'land20'}, [
      ['', 'CLINK! The bus landed on an iceberg. But it was not made of ice…']]);
    deep({page: 'deep'}, [
      ['abe', 'Woooow! We are standing on a giant DIAMOND!'],
      ['mercury', 'And it is so nice and warm here. At last!'],
      ['uranus', 'It is about 5,000 degrees. Stay inside the magic bubble, please!']]);
    deep({page: 'rain', act: 'cheer20'}, [
      ['moon', 'Look up! It is raining diamonds!'],
      ['uranus', 'They are heavier than the hot soup around them. So they sink, down and down.'],
      ['jupiter', 'Can I eat one? CRUNCH. Ouch! My tooth!']]);
    deep({page: 'bergs'}, [
      ['pluto', 'And what is this dark, shiny sea?'],
      ['neptune', 'Some scientists think that it could be liquid carbon. And diamonds float on it, like icebergs.'],
      ['saturn', 'I have rings of ice. But diamond icebergs? Now I am a little bit jealous.']]);
    deep({page: 'warm'}, [
      ['sun', 'Neptune, why are you so warm inside? You are so far away from me.'],
      ['neptune', 'It is a mystery. Maybe the falling diamonds help to keep me warm.'],
      ['mars', 'And your scarf!']]);
    deep({page: null}, [
      ['earth', 'Uranus, has anybody ever seen this rain?'],
      ['uranus', 'No. It is much too deep, and much too hot. But clever people made it at home, on Earth!'],
      ['abe', 'Before we go… may I take one little diamond? It is for my mum.'],
      ['uranus', 'Of course. Take the one that looks like a star.']]);

    ride({cut: true, demo: 'laser20', page: 'laser'}, [
      ['earth', 'This is how they did it. They shot a very strong laser at some plastic.'],
      ['uranus', 'ZAP! For a tiny moment it was like inside me. And there they were: tiny diamonds!'],
      ['abe', 'Diamonds from plastic, like in a bottle? Amazing!']]);
    ride({demo: 'grow20', page: 'grow'}, [
      ['earth', 'People can also grow diamonds in a machine, from methane gas.'],
      ['venus', 'Like flowers! But you do not water them.']]);

    ride({demo: 'cards20', ex: 'mercury', page: 'cards'}, [
      ['moon', 'Where shall we go next?'],
      ['mercury', 'Come to me! Take your sunglasses!']]);
    ride({demo: 'cards20', ex: 'venus', page: 'cards'}, [
      ['venus', 'My beaches are the hottest of all. Sadly, there is no water.']]);
    ride({demo: 'cards20', ex: 'earth', page: 'cards'}, [
      ['earth', 'I have fish, birds, trees, and you! I am the only place with life that we know.']]);
    ride({demo: 'cards20', ex: 'mars', page: 'cards'}, [
      ['mars', 'I have dust devils. They dance all day!']]);
    ride({demo: 'cards20', ex: 'jupiter', page: 'cards'}, [
      ['jupiter', 'Do you like storms? I have the biggest one!']]);
    ride({demo: 'cards20', ex: 'saturn', page: 'cards'}, [
      ['saturn', 'Come and dance on my rings!']]);
    ride({demo: 'cards20', ex: 'neptune', page: 'cards'}, [
      ['neptune', 'I have wind. Lots and lots of w-w-wind!']]);

    ride({demo: 'rains20', page: 'rains'}, [
      ['uranus', 'And many worlds have their own rain. Water, acid, methane, diamonds…'],
      ['moon', 'All the rain! I want to see every kind of rain!'],
      ['neptune', 'Yes! There are so many kinds!']]);
    ride({shot: 'ride'}, [
      ['abe', 'Where are we going to see them?'],
      ['uranus', 'Somewhere very far away. And somewhere sooo hot!']]);
    ride({demo: 'hot20', shot: 'wide'}, [
      ['', 'What kinds of rain fall on other worlds? Find out in Chapter 21!']]);
  }
});
