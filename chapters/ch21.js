// Chapter 21: What kinds of rain fall on other worlds?
// loc 'space' is the flying bus; Uranus sits in front (exhibits in X9). Everybody wears a yellow rain hat.
// loc 'iron' is a raft with a giant umbrella, in the clouds of a planet where it may rain iron (see PLACE21 in index.html).
defineChapter(21, {
  title: 'What Kinds of Rain Fall on Other Worlds?',
  blurb: 'Put on your rain hat! Catch a raindrop that looks like a burger bun, meet square snowflakes, and hide from iron rain under the biggest umbrella ever.',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, fly: true, glasses: false},
  endTitle: 'To be continued…',
  endText: 'Those faraway worlds have a special name: exoplanets! What are they? Find out in Chapter 22!',
  learn: [
    'A cloud is made of tiny drops. They join and get heavy. Then they fall: rain!',
    'A big raindrop looks like a burger bun, not like a tear.',
    'Drizzle, rain, snow, hail, fog and dew are all made of water.',
    'You can catch rain in a bottle and measure how deep it is.',
    'On Venus it rains acid, but the drops dry up before they reach the ground.',
    'In winter on Mars, tiny cubes of dry ice fall as snow.',
    'On Titan, big drops of methane fall very slowly.',
    'Even the Sun has rain. It is made of hot gas!',
    'Far away, there may be planets with rain of glass or iron.'
  ],
  places: {
    born:    {tag: 'HOW IT STARTS', title: 'A drop is born', points: ['A cloud is made of tiny drops', 'They bump into each other and join', 'When a drop is too heavy, it falls']},
    bun:     {tag: 'SURPRISE!', title: 'The shape of rain', points: ['Small drops are little balls', 'Air pushes big drops flat from below', 'So they look like a burger bun!']},
    kinds:   {tag: 'WATER IN THE AIR', title: 'All made of water', points: ['Drizzle and rain are drops', 'Snow and hail are ice', 'Fog is a cloud that sits on the ground']},
    flake:   {tag: 'ICE STAR', title: 'Snowflakes', points: ['Tiny ice crystals that grow in cold clouds', 'They have six sides or six arms', 'Catch one on a dark glove!']},
    hail:    {tag: 'ICE BALL', title: 'Hail', points: ['Strong wind lifts the ice up again and again', 'Every time, it gets a new coat of ice', 'Then it is too heavy, and it falls']},
    gauge:   {tag: 'TRY IT!', title: 'Make a rain catcher', points: ['Ask a grown-up to cut a plastic bottle', 'Put it outside in the rain', 'Measure the water with a ruler']},
    sat:     {tag: 'HELPERS', title: 'Rain watchers', points: ['Satellites look at rain from space', 'Radar looks at it from the ground', 'So we know when to take an umbrella']},
    venus:   {tag: 'VENUS', title: 'Acid rain', points: ['It falls from thick, yellow clouds', 'The air below is hotter than an oven', 'So the drops dry up on the way down']},
    mars:    {tag: 'MARS', title: 'Square snow', points: ['It is made of dry ice, not water', 'The flakes are tiny cubes', 'It falls near the poles in winter']},
    jupiter: {tag: 'JUPITER', title: 'Mushballs', points: ['Big, slushy hailstones', 'Made of water and ammonia', 'They fall during huge storms']},
    titan:   {tag: 'TITAN', title: 'Slow rain', points: ['Drops of methane, bigger than on Earth', 'They fall as slowly as snowflakes', 'They fill rivers and lakes']},
    saturn:  {tag: 'SATURN', title: 'Ring rain', points: ['Tiny bits of the rings fall into Saturn', 'So the rings get a little lighter', 'It takes millions of years']},
    sun:     {tag: 'THE SUN', title: 'Sun rain', points: ['Hot gas flies up in giant loops', 'It cools a little and falls back down', 'One drop is as wide as a country']},
    glass:   {tag: 'FAR, FAR AWAY', title: 'Maybe glass rain', points: ['A blue planet of another star', 'The wind is much faster than a jet plane', 'So the glass may fly sideways!']},
    iron:    {tag: 'WHERE ARE WE?', title: 'The iron rain planet', points: ['One side always has day. It is so hot that iron turns into gas', 'The other side always has night', 'There, the iron may fall as rain']},
    think:   {tag: 'HONEST SCIENCE', title: 'We think so', points: ['Nobody has been here', 'Telescopes found iron in the air', 'Scientists are still checking']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, ex: o.ex}}));
    const ride = (o, l) => at('space', o, l), iron = (o, l) => at('iron', o, l);

    ride({cut: true, demo: 'rains20', shot: 'wide'}, [
      ['', 'Previously, in Chapter 20: it rained diamonds! And Moon wants to see every kind of rain.'],
      ['', 'Chapter 21: What kinds of rain fall on other worlds?']]);
    ride({shot: 'ride'}, [
      ['uranus', 'Rain hats on, everybody! Today we go on a rain safari.'],
      ['moon', 'Yippee! Yellow hats!'],
      ['earth', 'Let us start with my rain. It is the best one, because it makes flowers grow.']]);
    ride({demo: 'born21', page: 'born'}, [
      ['abe', 'Where does the rain come from?'],
      ['earth', 'From clouds! Tiny drops bump and join. They get bigger and bigger…'],
      ['earth', '…until they are too heavy. And then they fall. PLOP!']]);
    ride({demo: 'bun21', page: 'bun'}, [
      ['uranus', 'Quick question. What does a raindrop look like?'],
      ['mercury', 'Easy! Like a tear, with a pointy top.'],
      ['earth', 'No! Air pushes it flat from below. It looks like a burger bun!'],
      ['jupiter', 'Did somebody say burger?']]);
    ride({demo: 'kinds21', ex: 'drizzle', page: 'kinds'}, [
      ['earth', 'My water can fall in many ways. Tiny drops are called drizzle.']]);
    ride({demo: 'kinds21', ex: 'rain', page: 'kinds'}, [
      ['earth', 'Big drops are rain. Splish, splash, splosh!']]);
    ride({demo: 'kinds21', ex: 'snow', page: 'kinds'}, [
      ['earth', 'When it is very cold, we get snow.']]);
    ride({demo: 'flake21', page: 'flake'}, [
      ['pluto', 'Ooh, look closely! Every snowflake has six arms.'],
      ['pluto', 'One, two, three, four, five, six!']]);
    ride({demo: 'kinds21', ex: 'hail', page: 'kinds'}, [
      ['earth', 'And this is hail. Balls of ice! Ouch!']]);
    ride({demo: 'hail21', page: 'hail'}, [
      ['mars', 'How do they get so big?'],
      ['earth', 'The wind lifts them again and again. Each time, they get a new coat of ice!']]);
    ride({demo: 'kinds21', ex: 'fog', page: 'kinds'}, [
      ['earth', 'Fog is a cloud that sits on the ground.'],
      ['abe', 'So I can walk through a cloud? Cool!']]);
    ride({demo: 'kinds21', ex: 'dew', page: 'kinds'}, [
      ['earth', 'And dew does not fall. It just appears on cold grass.']]);
    ride({demo: 'gauge21', page: 'gauge'}, [
      ['moon', 'How do people know how much it rained?'],
      ['earth', 'They catch it! You only need a bottle and a ruler.']]);
    ride({demo: 'sat21', page: 'sat'}, [
      ['uranus', 'And high up in space, satellites watch the rain on the whole Earth.'],
      ['neptune', 'So they can tell you to bring an umbrella!']]);

    ride({demo: 'venus21', page: 'venus'}, [
      ['uranus', 'Next stop: Venus!'],
      ['venus', 'My rain is made of acid. It would burn holes in your hat. But do not worry…'],
      ['venus', 'It is so hot here that the drops dry up in the air. My ground never gets wet.']]);
    ride({demo: 'mars21', page: 'mars'}, [
      ['mars', 'And I have SQUARE snow! It is made of dry ice.'],
      ['mercury', 'Square snowflakes? You are joking.'],
      ['mars', 'No joke! They are tiny cubes. You need a microscope to see one.']]);
    ride({demo: 'mush21', page: 'jupiter'}, [
      ['jupiter', 'I throw MUSHBALLS! Ice outside, and slush inside.'],
      ['abe', 'Like a giant ice cream ball?'],
      ['jupiter', 'Yes. But it smells like floor cleaner. Yuck!']]);
    ride({demo: 'race21', page: 'titan'}, [
      ['saturn', 'On my moon Titan, methane falls from the sky. In big, slow drops!'],
      ['pluto', 'So slow that you can walk away from the rain!']]);
    ride({demo: 'ringrain21', page: 'saturn'}, [
      ['saturn', 'And I have ring rain. Tiny bits of my rings fall down on me.'],
      ['venus', 'Oh no! Will your rings disappear?'],
      ['saturn', 'One day. But that takes millions and millions of years.'],
      ['saturn', 'And my little moon Enceladus sprays ice into space. Look, real photos!', 'plume'],
      ['pluto', 'And it falls back as snow? So the snow goes UP first. Crazy!', 'plume']]);
    ride({demo: 'sunrain21', page: 'sun'}, [
      ['sun', 'Do not forget me! I have rain too.'],
      ['mercury', 'You? But you are made of fire!'],
      ['sun', 'Not fire, hot gas! It flies up in big loops, and then it rains down again.']]);
    ride({demo: 'glass21', page: 'glass'}, [
      ['uranus', 'Now we fly to another star. Look at this pretty blue planet!'],
      ['neptune', 'It looks like me. Can we land?'],
      ['uranus', 'Better not! There may be rain of GLASS. And the wind blows it sideways.']]);
    ride({shot: 'ride'}, [
      ['moon', 'I want to see one more. The craziest rain of all!'],
      ['uranus', 'All right. But for this one we need… the BIG umbrella!']]);

    iron({cut: true, shot: 'wide'}, [
      ['', 'POP! The biggest umbrella in the universe opened. Just in time!']]);
    iron({page: 'iron', act: 'cheer21'}, [
      ['', 'TING! TANG! TONG!'],
      ['abe', 'What is that noise? That is not water!'],
      ['uranus', 'It is IRON! Like a cooking pot. But here it is so hot that iron melts and falls like rain.']]);
    iron({page: 'iron'}, [
      ['earth', 'Where does the iron come from?'],
      ['uranus', 'Look to the right. That side always has day. It is so hot that iron turns into gas!'],
      ['uranus', 'The wind blows it over here, to the night side. It cools down, and it rains.']]);
    iron({page: 'iron'}, [
      ['mars', 'My red dust has iron in it too. But my iron stays on the ground!'],
      ['sun', 'Even I would not like to live here. And I am the Sun!']]);
    iron({page: 'think'}, [
      ['pluto', 'Has anybody ever been here?'],
      ['uranus', 'Never. It is much too far away. But telescopes saw iron in the air. So scientists think that it rains iron.'],
      ['neptune', 'They are still checking. That is what good scientists do.']]);
    iron({page: null}, [
      ['jupiter', 'My umbrella hat has a hole. Can we go now?'],
      ['earth', 'You know what? I like my wet, soft water rain the best.'],
      ['abe', 'Me too. You can jump in it!']]);

    ride({cut: true, shot: 'ride', act: 'cheer9'}, [
      ['moon', 'Best rain safari ever! But what are those faraway planets?'],
      ['abe', 'Do they have names?'],
      ['neptune', 'Yes! They are called…'],
      ['uranus', 'EXOPLANETS!']]);
    ride({demo: 'many21', shot: 'wide'}, [
      ['', 'What are exoplanets? Find out in Chapter 22!']]);
  }
});
