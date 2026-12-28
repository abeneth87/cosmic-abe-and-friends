// Chapter 26: can we live in the clouds of Venus?
// loc 'top26' is above the clouds. loc 'lift26' is a glass lift: flag km is the height (0 ground, 25 below the clouds, 50 in them, 56 near the top); flags can 1/2, bot, rain, rule.
// loc 'cloud26' is a deck out in the clouds: flags tank 1/2, ship, hole, vega, havoc. loc 'balc26' is the balcony of the flying home: flags mask, fast.
// loc 'home26' is the big room inside: flags lab, party, zoom. Everything is drawn by code in index.html (ch26.part.js).
defineChapter(26, {
  title: 'Can We Live in the Clouds of Venus?',
  blurb: 'Venus gives a party, but nobody may land! Ride a glass lift over oven-hot rocks, find rain that never lands, and move into a home that is a balloon.',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, suit: false, km: 0, can: 0, bot: false, rain: false, rule: false, tank: 0, ship: false, hole: false, vega: false, havoc: false, eve: false, fast: false, mask: false, lab: false, party: false, zoom: false},
  endTitle: 'To be continued…',
  endText: 'Mercury wants a party too. Bring sunglasses AND a winter coat! Why? Find out in Chapter 27.',
  learn: [
    'The ground of Venus is about 467 °C. That is hot enough to melt lead.',
    'Venus is hotter than Mercury, because her thick air keeps the heat in.',
    'On the ground, the air of Venus presses about 93 times harder than the air on Earth.',
    'The clouds of Venus are made of sulfuric acid. Her rain dries up long before it reaches the ground.',
    'About 55 km up, it is as warm as on Earth and the air presses like at home.',
    'The air that we breathe is lighter than the air of Venus. So a big ball of our air would float there.',
    'Two robot balloons, Vega 1 and Vega 2, flew in the clouds of Venus in 1985.',
    'Venus turns very slowly, and the other way round.'
  ],
  places: {
    top:    {tag: 'WELCOME!', title: 'Venus', points: ['Almost as big as Earth', 'Thick clouds cover all of her', 'The brightest planet in our sky']},
    ground: {tag: 'DOWNSTAIRS', title: 'The ground of Venus', points: ['About 467 °C, day and night', 'Flat rocks, dim orange light', 'Many, many volcanoes']},
    coat:   {tag: 'THE HOT COAT', title: 'Why is she so hot?', points: ['Her air is mostly carbon dioxide', 'It lets sunlight in', 'It does not let the heat out']},
    press:  {tag: 'HEAVY AIR', title: 'Crunch!', points: ['It presses about 93 times harder than on Earth', 'Like being 900 metres deep in the sea', 'It would squash a lunch box']},
    lander: {tag: 'BRAVE ROBOTS', title: 'The Venera landers', points: ['They took photos of the ground', 'The heat broke them quickly', 'Venera 13 worked for about two hours, in 1982']},
    acid:   {tag: 'THE CLOUDS', title: 'Clouds of acid', points: ['Yellow clouds of sulfuric acid', 'It rains acid inside them', 'Never touch it!']},
    virga:  {tag: 'STRANGE RAIN', title: 'Rain that never lands', points: ['The drops fall into hot air', 'They turn into gas about 30 km up', 'The ground stays bone dry']},
    ruler:  {tag: 'GOING UP', title: 'Higher is cooler', points: ['On the ground: 467 °C', '50 km up: about 75 °C', '56 km up: about 20 °C']},
    float:  {tag: 'TRY IT', title: 'Our air floats', points: ["Venus's air is heavier than ours", 'So a ball of our air goes up', 'Just like a ball in water']},
    home:   {tag: 'THE FLYING HOME', title: 'You ARE the balloon', points: ['The air inside lifts it up', 'You can breathe that same air', 'Garden, beds and a dance floor']},
    leak:   {tag: 'OOPS!', title: 'A little hole', points: ['Inside and outside press the same', 'So the air leaks out slowly', 'There is time to fix it']},
    skin:   {tag: 'SPECIAL SKIN', title: 'Acid-proof', points: ['A smooth skin, like on a frying pan', 'Acid cannot eat it', 'The Vega balloons had a skin like that']},
    vega:   {tag: 'IN 1985', title: 'Vega 1 and Vega 2', points: ['Two robot balloons', 'About 54 km up, for about 46 hours', 'A third of the way around Venus']},
    havoc:  {tag: 'AN IDEA', title: 'HAVOC', points: ['A study by NASA engineers', 'Airships with people inside', 'Nobody has built it']},
    out:    {tag: 'ON THE BALCONY', title: 'No bulky suit!', points: ['The air presses like at home', 'But you cannot breathe it: wear a mask', 'Cover your skin, because of the acid']},
    wind:   {tag: 'FAST WIND', title: 'Around Venus in 4 days', points: ['High up, the wind is faster than a race car', 'It carries the home around the planet', 'So day and night come quickly']},
    slow:   {tag: 'SLOW GROUND', title: 'The slowest spin', points: ['One turn takes 243 Earth days', 'And she turns the other way round', 'There, the Sun comes up in the west']},
    lab:    {tag: 'THE BIG QUESTION', title: 'Ocean or oven?', points: ['Earth and Venus are almost the same size', 'One got oceans, one got an oven', 'Why? Nobody knows for sure yet']},
    next:   {tag: 'NEW ROBOTS', title: 'Back to Venus', points: ['DAVINCI should fall through her air', 'VERITAS and EnVision should map her ground', 'Scientists are still preparing them']},
    party:  {tag: 'PARTY!', title: 'Above the clouds', points: ['Not too hot, not too cold', 'The air presses like at home', 'And the best view on Venus']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {page: o.page, shot: o.shot}}));
    const top = (o, l) => at('top26', o, l), lift = (o, l) => at('lift26', o, l), sky = (o, l) => at('cloud26', o, l), balc = (o, l) => at('balc26', o, l), home = (o, l) => at('home26', o, l);

    top({cut: true, page: null}, [
      ['', 'Previously, in Chapter 25: a golden letter came from Venus. “Do NOT land!”'],
      ['', 'Chapter 26: Can we live in the clouds of Venus?']]);
    top({cut: true, shot: 'wide', page: null}, [
      ['', 'Zoom! The flying bus stops above a bright, creamy yellow planet.']]);
    top({page: 'top', act: 'cheer21'}, [
      ['venus', 'Welcome, darlings! The hottest party in the Solar System!'],
      ['abe', 'I will just jump down and…']]);
    top({page: 'top'}, [
      ['venus', 'STOP! Nobody goes downstairs in those shoes. Or in any shoes.'],
      ['jupiter', 'What is wrong with downstairs?'],
      ['venus', 'Come into my glass lift. You can look, but do not touch!']]);

    lift({cut: true, page: 'ground', set: {km: 0}}, [
      ['', 'Ping! The glass lift goes all the way down.'],
      ['venus', 'My ground is about 467 °C. That is hot enough to melt lead.'],
      ['mercury', 'But I am closer to the Sun! Why are you hotter?']]);
    lift({page: 'coat'}, [
      ['venus', 'I wear a very thick coat of carbon dioxide.'],
      ['venus', 'Heat comes in and cannot get out.']]);
    lift({page: 'press', shot: 'can', set: {can: 1}}, [
      ['venus', 'And my air is heavy. It presses about 93 times harder than the air on Earth.']]);
    lift({page: 'press', shot: 'can', set: {can: 2}}, [
      ['', 'A tin box goes down on a string… CRUNCH! It comes back as flat as a coin.']]);
    lift({page: 'press'}, [
      ['moon', 'That was my lunch box.']]);
    lift({page: 'lander', set: {can: 0, bot: true}}, [
      ['saturn', 'Brave robots landed here long ago.'],
      ['saturn', 'The one that lasted longest worked for about two hours.']]);

    lift({page: 'acid', set: {bot: false, km: 25, rain: true}}, [
      ['', 'The lift goes up a little. Look, it is raining!'],
      ['venus', 'My clouds are made of sulfuric acid. It rains acid too.'],
      ['abe', 'Acid rain on the ground? Ouch!']]);
    lift({page: 'virga'}, [
      ['venus', 'No, darling. It never gets there!'],
      ['venus', 'It is so hot below that the drops turn into gas on the way down.'],
      ['pluto', 'I brought an umbrella for nothing?']]);

    lift({cut: true, page: 'ruler', shot: 'rule', set: {rain: false, rule: true, km: 0}}, [
      ['uranus', 'Let us measure! On the ground: 467 °C.'],
      ['neptune', 'Too hot. Higher!']]);
    lift({page: 'ruler', shot: 'rule', set: {km: 50}}, [
      ['uranus', 'At 50 kilometres, about 75 °C. The air presses just like at home.'],
      ['moon', 'Higher!']]);
    lift({page: 'ruler', shot: 'rule', act: 'cheer21', set: {km: 56}}, [
      ['uranus', 'At 56 kilometres, about 20 °C.'],
      ['abe', 'That is like a nice spring day!']]);
    lift({page: 'ruler', set: {rule: false}}, [
      ['venus', 'You see? My balcony is lovely.'],
      ['pluto', 'But what holds it up?']]);

    sky({cut: true, page: 'float', shot: 'tank', set: {tank: 1}}, [
      ['', 'Abe has a drawing board, and a tank full of air from Venus.'],
      ['earth', 'Abe, blow some air into this little ball!']]);
    sky({page: 'float', shot: 'tank', set: {tank: 2}}, [
      ['', 'Pffff… Pop! The ball goes up, all by itself!'],
      ['abe', 'It floats! What is in it? A magic gas?'],
      ['earth', 'Just air. The air you are breathing now!'],
      ['earth', "The air of Venus is heavier. So our air floats in it, like a ball in water."],
      ['moon', 'So we live INSIDE the balloon?'],
      ['venus', 'Darling, you ARE the balloon.']]);
    sky({page: 'home', shot: 'ship', set: {tank: 0, ship: true}}, [
      ['', 'Whoosh! A huge silver ship glides out of the clouds.'],
      ['', 'It has a garden, beds and a dance floor. And its belly is clear!']]);
    sky({page: 'home', act: 'cheer21'}, [
      ['pluto', 'A flying house! With trees in it!']]);
    sky({page: 'leak', set: {hole: true}}, [
      ['jupiter', 'What if I make a hole? By accident. With my elbow.'],
      ['earth', 'It would not go bang. The air inside and outside press the same.'],
      ['earth', 'So it leaks very slowly. There is time to fix it.']]);
    sky({page: 'skin', set: {hole: false}}, [
      ['abe', 'And the acid?'],
      ['venus', 'A special skin, like the coat on a frying pan. Acid cannot eat it.']]);
    sky({page: 'vega', set: {vega: true}}, [
      ['moon', 'Has anybody done this before?'],
      ['saturn', 'Yes! Two robot balloons flew here in 1985.'],
      ['saturn', 'They floated 54 kilometres up for about 46 hours.'],
      ['saturn', 'And they flew a third of the way around Venus!']]);
    sky({page: 'havoc', set: {vega: false, havoc: true}}, [
      ['earth', 'Later, NASA engineers drew airships for people.'],
      ['earth', 'The idea was called HAVOC. It is a study. Nobody has built it.']]);

    balc({cut: true, page: 'out', set: {havoc: false, mask: true}}, [
      ['', 'A day in the cloud home. Abe steps out on the balcony.'],
      ['abe', 'Look! No bulky spacesuit!'],
      ['venus', 'The air presses nicely on you. But bring your own air to breathe.'],
      ['venus', 'And cover your skin, because of the acid.']]);
    balc({page: 'wind', set: {fast: true}}, [
      ['', 'The clouds race by. The Sun goes down… and comes up again!'],
      ['moon', 'Are we moving?'],
      ['venus', 'The wind is carrying us! It runs all around me in about four Earth days.']]);
    balc({page: 'slow', set: {fast: false}}, [
      ['mercury', 'And your ground?'],
      ['venus', 'My ground needs 243 Earth days to turn once. Slow is elegant.'],
      ['uranus', 'She also spins backwards.'],
      ['venus', 'DIFFERENTLY, darling.']]);

    home({cut: true, shot: 'big', page: 'lab', set: {mask: false, lab: true}}, [
      ['', 'Inside, there is a laboratory with big windows. Everybody has a job.']]);
    home({page: 'lab'}, [
      ['abe', 'What do we study here?'],
      ['earth', 'The big question! Venus and I are almost the same size.'],
      ['earth', 'Why did I get oceans, and she got an oven?'],
      ['mars', 'I will drop little robots, and listen on the way down.'],
      ['pluto', 'I will catch cloud drops. With tongs.'],
      ['saturn', 'I will look for volcanoes through the clouds.']]);
    home({page: 'next'}, [
      ['venus', 'New robots are being prepared to visit me. I am already choosing a dress.']]);

    home({cut: true, shot: 'big', page: 'party', act: 'cheer21', set: {lab: false, party: true}}, [
      ['', 'Boom, boom, boom! Music! Lights! The party starts, and everyone dances.'],
      ['venus', 'Did I not say it? The hottest party in the Solar System!']]);
    sky({cut: true, shot: 'ship', page: 'party', set: {party: false, ship: true, eve: true}}, [
      ['', 'The nicest place on Venus is not on Venus at all. It is ABOVE her!']]);
    home({cut: true, shot: 'big', page: null, set: {party: true, eve: false, zoom: true}}, [
      ['', 'Zoooom! What is that? Mercury runs so fast that he becomes a line.'],
      ['mercury', 'My turn, my turn! Come to my place!'],
      ['mercury', 'Bring sunglasses AND a winter coat!'],
      ['', 'Sunglasses and a winter coat? Find out why in Chapter 27!']]);
  }
});
