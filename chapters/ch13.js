// Chapter 13: Why are we following the comet?
// loc 'space' is the flying bus (exhibits in X9). loc 'comet' is the ground of the comet (exhibits in X13, see index.html).
// flag warm: the comet has woken up and its jets are blowing.
defineChapter(13, {
  title: 'Why Are We Following the Comet?',
  blurb: 'Land the bus on a real comet! Jump super high, wake it up with a little sunshine, and watch it grow two tails.',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, fly: true, glasses: true},
  endTitle: 'To be continued…',
  endText: 'Can we ride our bus on the ring of Saturn? Find out in Chapter 14!',
  learn: [
    'A comet is made of frozen water, frozen gases, dust and rock.',
    'Far from the Sun, a comet is slow, dark and frozen. Near the Sun, it is fast and grows a tail.',
    'The solid middle is the nucleus. The cloud around it is the coma.',
    'Comets have two tails: a dust tail and a blue ion tail.',
    'The tail always points away from the Sun, even when the comet is flying outwards.',
    'Comets come from the Kuiper Belt and from the Oort Cloud.',
    'Halley’s Comet comes back about every 76 years. Look for it in 2061!',
    'Comets are leftovers from the birth of the solar system.'
  ],
  places: {
    tail:    {tag: 'SECRET RULE', title: 'The tail points away', points: ['Always away from the Sun', 'Flying in: the tail is behind', 'Flying out: the tail is in front!']},
    three:   {tag: 'WHAT IS IT?', title: 'Three space things', points: ['Asteroid: a rock in space', 'Comet: ice and dust, with a tail', 'Meteor: a flash of light in the air']},
    halley:  {tag: 'SUPERSTAR', title: 'Halley’s Comet', points: ['Comes back about every 76 years', 'Last time: 1986', 'Next time: 2061']},
    kuiper:  {tag: 'COMET HOME 1', title: 'The Kuiper Belt', points: ['A ring of icy worlds past Neptune', 'Comets from here need less than 200 years for one trip']},
    oort:    {tag: 'COMET HOME 2', title: 'The Oort Cloud', points: ['A giant, faraway shell of icy things', 'Nobody has seen it yet', 'One trip can take millions of years!']},
    comet:   {tag: 'WHERE ARE WE?', title: 'On a comet!', points: ['Only a few kilometres wide', 'Almost no gravity', 'Darker than charcoal']},
    recipe:  {tag: 'RECIPE', title: 'How to make a comet', points: ['Lots of frozen water', 'Some frozen gases', 'Plenty of dust and rock', 'Keep it very, very cold!']},
    size:    {tag: 'HOW BIG?', title: 'Comet sizes', points: ['The solid part: often less than 10 km', 'The cloud: can be bigger than a planet', 'The tail: millions of km long']},
    speed:   {tag: 'ZOOM!', title: 'Halley’s speed', points: ['Far away: about 1 km every second', 'Near the Sun: about 54 km every second']},
    nucleus: {tag: 'COMET PARTS 1', title: 'Nucleus', points: ['The solid middle', 'Ice, dust and rock']},
    coma:    {tag: 'COMET PARTS 2', title: 'Coma', points: ['A cloud of gas and dust', 'It grows when the ice warms up']},
    dust:    {tag: 'COMET PARTS 3', title: 'Dust tail', points: ['Made of tiny bits of dust', 'Pushed away by sunlight', 'Wide, curved and yellow-white']},
    ion:     {tag: 'COMET PARTS 4', title: 'Ion tail', points: ['Made of electric gas', 'Blown away by the solar wind', 'Straight and blue']},
    ice:     {tag: 'ROBOT 1', title: 'ICE', points: ['September 1985', 'The first to fly through the tail of a comet']},
    giotto:  {tag: 'ROBOT 2', title: 'Giotto', points: ['March 1986', 'Flew 596 km from Halley’s Comet', 'Got hit by a lot of dust!']},
    stardust:{tag: 'ROBOT 3', title: 'Stardust', points: ['Caught comet dust in 2004', 'Brought it home to Earth in 2006']},
    impact:  {tag: 'ROBOT 4', title: 'Deep Impact', points: ['July 2005', 'Hit comet Tempel 1 on purpose', 'It was softer than expected!']},
    rosetta: {tag: 'ROBOT 5', title: 'Rosetta and Philae', points: ['Arrived in August 2014', 'Philae landed in November 2014', 'The first landing on a comet!']},
    ison:    {tag: 'TOO CLOSE!', title: 'Comet ISON', points: ['Flew very close to the Sun in 2013', 'It fell to pieces']},
    old:     {tag: 'TIME CAPSULE', title: 'Frozen history', points: ['About 4.6 billion years old', 'Kept cold, far from the Sun']},
    water:   {tag: 'BIG QUESTION', title: 'Gifts from comets?', points: ['Maybe some of Earth’s water', 'Maybe building blocks for life', 'Scientists are still finding out']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, ex: o.ex}}));
    const ride = (o, l) => at('space', o, l), land = (o, l) => at('comet', o, l);

    ride({cut: true, demo: 'guide', shot: 'wide'}, [
      ['', 'Previously, in Chapter 12: the bus met a beautiful comet!'],
      ['', 'Chapter 13: Why are we following the comet?']]);
    ride({shot: 'ride'}, [
      ['moon', 'So, Sun… why ARE we following it?'],
      ['sun', 'Because it knows the way! Its path goes from me to the far end of the solar system.'],
      ['earth', 'But comets are messy! What if all that dust hits our bus?']]);
    ride({demo: 'lead', page: 'tail'}, [
      ['sun', 'Look closely. My light and my solar wind push the tail away from me. Always!'],
      ['sun', 'So when a comet flies outwards, its tail is in FRONT of it.'],
      ['abe', 'And we are behind it, where the road is clear. That is so clever!']]);

    ride({demo: 'quiz', ex: 'ask'}, [
      ['sun', 'Quiz time! One is a comet, one is an asteroid, and one is a meteor. Which is which?'],
      ['mercury', 'Ooh! Me! Number 1 has a tail, so it is the comet!']]);
    ride({demo: 'quiz', ex: 'tell', page: 'three', act: 'cheer9'}, [
      ['sun', 'Perfect! Number 2 is an asteroid, a rock in space. And number 3 is a meteor, a flash of light in the air.'],
      ['mars', 'You were listening! I am so proud.']]);

    ride({demo: 'dates', ex: 'old'}, [
      ['sun', 'Long ago, people thought that a comet comes only once and never returns.'],
      ['sun', 'Then Edmond Halley looked in old books. He found comets in 1531, 1607 and 1682.'],
      ['pluto', 'About 76 years, and then about 76 years again. Hmm…']]);
    ride({demo: 'dates', ex: 'same', page: 'halley'}, [
      ['sun', 'Halley used the maths of his friend, Isaac Newton. It was the same comet, going around me!'],
      ['sun', 'He predicted that it would come back in 1758. And it did! Now it is called Halley’s Comet.'],
      ['abe', 'When will it come back again?'],
      ['sun', 'In 2061! You will be all grown up.']]);

    ride({demo: 'home', ex: 'kuiper', page: 'kuiper'}, [
      ['venus', 'Where do comets live?'],
      ['pluto', 'Some are my neighbours, in the Kuiper Belt!']]);
    ride({demo: 'home', ex: 'oort', page: 'oort'}, [
      ['sun', 'And others come from the Oort Cloud. It is like a giant bubble, very far away, all around us.'],
      ['neptune', 'And I thought that I lived far away!']]);
    ride({demo: 'guide'}, [
      ['moon', 'Can we… land on it?'],
      ['sun', 'I hoped you would ask. Hold on tight!']]);

    land({cut: true, shot: 'wide'}, [
      ['', 'BUMP! The bus landed on the comet.']]);
    land({page: 'comet'}, [
      ['mercury', 'It is so dark! I thought a comet was white, like snow.'],
      ['sun', 'It has a crust of dust, darker than charcoal. Most of the ice is hiding under it.'],
      ['earth', 'There is hardly any gravity. Please be careful, everyone!']]);
    land({act: 'bounce13'}, [
      ['abe', 'WHEEEEE! Look how high I can jump!'],
      ['sun', 'Not too high, Abe! One really big jump, and you would float away into space.']]);
    land({demo: 'recipe', page: 'recipe'}, [
      ['pluto', 'What is a comet made of?'],
      ['sun', 'Frozen water, frozen gases, dust and rock. It is like a big, dirty snowball.'],
      ['venus', 'Eww! Why does it smell like rotten eggs?'],
      ['sun', 'That is the gas! A robot found out that comets are stinky.']]);
    land({demo: 'size', page: 'size'}, [
      ['jupiter', 'Everything here is so small!'],
      ['sun', 'This solid part is only as big as a town. But wait until you see the tail!'],
      ['uranus', 'What tail? I cannot see any tail.']]);
    land({demo: 'life', ex: 'far', page: 'speed'}, [
      ['sun', 'That is because we are far from me now. Out here, a comet is slow and frozen. It is asleep.']]);
    land({demo: 'life', ex: 'near', page: 'speed'}, [
      ['sun', 'When it comes close to me, it goes faster and faster. And then it wakes up!'],
      ['moon', 'Can we see that? Please, please, please?'],
      ['sun', 'All right. I will turn up my heat, just a little…']]);
    land({act: 'wake13', set: {warm: true}}, [
      ['', 'FSSSSSHHHH!!!'],
      ['earth', 'The ground is blowing bubbles!'],
      ['sun', 'Those are jets! The ice turns into gas and shoots out. It takes the dust with it.'],
      ['mars', 'This is the best chapter ever!']]);
    land({demo: 'parts', ex: 'nucleus', page: 'nucleus'}, [
      ['sun', 'Now you can see all the parts. We are standing on the nucleus. It is the solid middle.']]);
    land({demo: 'parts', ex: 'coma', page: 'coma'}, [
      ['sun', 'The gas and the dust make a big, fuzzy cloud. It is called the coma.'],
      ['neptune', 'It looks like a woolly hat!']]);
    land({demo: 'parts', ex: 'dust', page: 'dust'}, [
      ['sun', 'My sunlight pushes the dust away. That makes the dust tail. It is wide and a little curved.']]);
    land({demo: 'parts', ex: 'ion', page: 'ion'}, [
      ['sun', 'And my solar wind blows away the electric gas. That makes the ion tail. It is straight and blue.'],
      ['abe', 'Two tails! Even a cat has only one.']]);
    land({demo: 'melt'}, [
      ['earth', 'Does the comet get smaller?'],
      ['sun', 'Yes, a little bit on every trip. After many, many trips, only rock and dust are left.']]);
    land({act: 'crack13'}, [
      ['', 'CRRRRACK!'],
      ['moon', 'Ehm… was that the ground?'],
      ['sun', 'Everybody, back to the bus! Now!']]);

    ride({cut: true, shot: 'ride', act: 'cheer9'}, [
      ['mercury', 'Phew! That was close!'],
      ['abe', 'Has anybody ever landed on a comet before us?'],
      ['sun', 'Robots have! Let me show you the brave ones.']]);
    ride({demo: 'robot', ex: 'ice', page: 'ice'}, [
      ['sun', 'ICE was the first to fly through the tail of a comet. That was in 1985.']]);
    ride({demo: 'robot', ex: 'giotto', page: 'giotto'}, [
      ['sun', 'In 1986, Giotto flew very close to Halley’s Comet. The dust hit it again and again.'],
      ['pluto', 'Poor little robot!'],
      ['sun', 'But it still sent home amazing pictures!']]);
    ride({demo: 'robot', ex: 'stardust', page: 'stardust'}, [
      ['sun', 'Stardust caught some comet dust, and brought a sample back to Earth.'],
      ['earth', 'It landed by parachute. What a lovely present!']]);
    ride({demo: 'robot', ex: 'impact', page: 'impact'}, [
      ['abe', 'Deep Impact! We know this one, from Chapter 8!'],
      ['sun', 'Yes! It hit a comet on purpose, to see what was inside.']]);
    ride({demo: 'robot', ex: 'rosetta', page: 'rosetta'}, [
      ['sun', 'And Rosetta sent down a small lander called Philae. It bounced, and bounced… and then it stopped in the shade.'],
      ['sun', 'Rosetta took these photos of its comet. They are real!', 'snow'],
      ['moon', 'It is snowing on a comet? I want a snowball!', 'snow'],
      ['sun', 'It is dust and ice. And the many dots that sink down together are stars.', 'snow'],
      ['moon', 'So it jumped, just like Abe!']]);
    ride({demo: 'ison', page: 'ison'}, [
      ['jupiter', 'What happens if a comet flies too close to you, Sun?'],
      ['sun', 'Well… in 2013, Comet ISON came very close to me. And it fell to pieces. Oops.'],
      ['jupiter', 'I will stay over here, thank you.']]);

    ride({demo: 'origin', page: 'old'}, [
      ['mars', 'So why do scientists love comets so much?'],
      ['sun', 'Comets are as old as we are. They stayed in the deep freeze since the solar system was born.'],
      ['abe', 'So they are like frozen history books!']]);
    ride({demo: 'water', page: 'water'}, [
      ['sun', 'And long ago, many comets crashed into the young Earth. They may have brought some of its water.'],
      ['sun', 'And maybe even some building blocks for life!'],
      ['earth', 'So there may be a little bit of comet in every glass of water. Thank you, comets!']]);

    ride({shot: 'ride', act: 'cheer9'}, [
      ['pluto', 'Comets are so cool!'],
      ['sun', 'Of course they are cool. They are full of ICE!'],
      ['moon', 'Sun… that joke was so cold.'],
      ['sun', 'Now sit back, and enjoy the view.']]);
    ride({demo: 'guide', shot: 'wide'}, [
      ['', 'And they flew on and on, behind their shining guide…']]);
    ride({demo: 'saturn', shot: 'wide'}, [
      ['', 'Until something huge and golden came into view.']]);
    ride({demo: 'saturn'}, [
      ['moon', 'Wow… Can we ride our bus on the ring of Saturn?'],
      ['saturn', 'On MY ring?!'],
      ['', 'Can we ride our bus on the ring of Saturn? Find out in Chapter 14!']]);
  }
});
