// Chapter 23: What are we searching for on Mars?
// loc 'space' is the flying bus; Mars flies in front (exhibits in X9, names ending in 23).
// loc 'delta' is Jezero Crater on Mars (see PLACE21.delta in index.html) with NASA's Perseverance model.
// flag sc: 1 the crane brings the rover, 2 wheels on the ground, 3 the crane flies away. flag past: the old lake is back.
// flags tag / laser / mag / tubes / copter show things around the rover (shot 'rover').
defineChapter(23, {
  title: 'What Are We Searching For on Mars?',
  blurb: 'Find out what gravity is, jump on four worlds, watch a flying crane put a rover on Mars, and see the lake that was there long, long ago.',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, fly: true, glasses: true, sc: 0, past: false, tag: '', laser: false, mag: false, tubes: false, copter: false},
  endTitle: 'To be continued…',
  endText: 'Abe wants to be an astronaut! How do astronauts eat, sleep and brush their teeth? Find out in Chapter 24!',
  learn: [
    'Gravity pulls things together. It keeps our feet on the ground.',
    'Big, heavy worlds pull more. On the Moon you can jump very high!',
    'Gravity keeps the planets on their way around the Sun.',
    'A spaceship must fly to the place where Mars WILL be.',
    'The Hohmann transfer is a clever way to Mars: push, glide, push. It saves fuel.',
    'The rover Perseverance landed in February 2021. A flying crane put it on the ground.',
    'Long ago, there was a lake in Jezero Crater.',
    'The rover searches for signs of very, very old and tiny life.',
    'It found a rock with strange spots. Nobody knows yet if life made them.',
    'A message from Mars needs up to 22 minutes to reach us.'
  ],
  places: {
    aim:    {tag: 'TRY IT!', title: 'Aim ahead', points: ['Your friend is running', 'Throw the ball in front of your friend', 'Spaceships do the same with Mars']},
    trip:   {tag: 'THE TRIP', title: 'From Earth to Mars', points: ['It started in July 2020', 'It arrived in February 2021', 'The way is a long, round curve']},
    hohmann: {tag: 'CLEVER PATH', title: 'The Hohmann transfer', points: ['A half-round way from Earth to Mars', 'Two pushes, and no engine in between', 'It needs the least fuel. The rover flew almost like this']},
    window: {tag: 'WAIT FOR IT…', title: 'The right time to start', points: ['Earth runs faster than Mars', 'Mars must be a little bit ahead', 'This happens only every 26 months']},
    ceres:  {tag: 'MAGIC BUS ONLY', title: 'Around Ceres', points: ['She is the biggest thing in the asteroid belt', 'She is too small to give a real spaceship a big push', 'The spacecraft Dawn got its push from Mars, and then flew to Ceres']},
    newton: {tag: 'BIG WORD', title: 'Gravity', points: ['Gravity is a pull', 'Everything pulls on everything', 'You only feel it from very big things']},
    down:   {tag: 'WHERE IS DOWN?', title: 'Down is to the middle', points: ['Earth is a ball', 'It pulls everybody to its middle', 'So nobody falls off!']},
    jump:   {tag: 'JUMP!', title: 'Four worlds, four jumps', points: ['Moon: up you go!', 'Mars: a big jump', 'Jupiter: you can hardly jump at all']},
    bend:   {tag: 'REMEMBER?', title: 'Bendy space', points: ['The Sun makes a dip in space', 'The planets go around it', 'This was the idea of Mister Einstein']},
    waves:  {tag: 'WOW!', title: 'Waves in space', points: ['Two black holes bumped into each other', 'Space itself wobbled, like jelly', 'In 2015, people on Earth felt it with a machine']},
    float:  {tag: 'WHAT IF?', title: 'A world without gravity', points: ['Cups and cats would float', 'Our air and our seas would fly away', 'Good that we have gravity!']},
    sling:  {tag: 'SPACE TRICK', title: 'A free push', points: ['Fly close to a big planet', 'It pulls you along and you get faster', 'The two Voyagers did this at Jupiter']},
    spin:   {tag: 'SPACE TRICK', title: 'Make your own gravity', points: ['Spin a big wheel in space', 'It pushes your feet to the floor', 'Nobody has built such a big one yet']},
    pack:   {tag: 'PACKED LIKE A LUNCHBOX', title: 'What flew to Mars?', points: ['Everything sits inside something else', 'The rover is right in the middle', 'It is as heavy as a small car']},
    hot:    {tag: 'LANDING 1', title: 'Very fast and very hot', points: ['It rushes into the air of Mars', 'The heat shield gets glowing hot', 'Inside, the rover stays cool']},
    chute:  {tag: 'LANDING 2', title: 'The parachute', points: ['It opens and slows everything down', 'Its red and white pattern is a secret code', 'It says: Dare mighty things']},
    map:    {tag: 'LANDING 3', title: 'Look for a safe place', points: ['A camera looks at the ground', 'A computer compares it with a map', 'Then it flies to a safe place']},
    crane:  {tag: 'LANDING 4', title: 'The flying crane', points: ['Eight little rockets hold it in the air', 'It lets the rover down on ropes', 'Then it flies away']},
    photo:  {tag: 'REAL PHOTO', title: 'A picture from Mars', points: ['Taken on 18 February 2021', 'The crane made it while the rover was hanging', 'Can you count the wheels?']},
    first:  {tag: 'REAL PHOTO', title: 'The first colour picture', points: ['The rover made it after the landing', 'The dark shape is its own shadow', 'The ground is full of little stones']},
    rover:  {tag: 'MEET THE ROVER', title: 'Perseverance', points: ['It has six wheels and one long arm', 'It is as long as a car', 'A schoolboy called Alex gave it its name']},
    air:    {tag: 'CLEVER!', title: 'The air machine', points: ['We cannot breathe the air on Mars', 'The machine made a little good air', 'Like a small tree in a box!']},
    heli:   {tag: 'FLYING FRIEND', title: 'Ingenuity', points: ['The first helicopter on another planet', 'It flew 72 times', 'Now it rests on the sand']},
    lake:   {tag: 'LONG, LONG AGO', title: 'A lake on Mars', points: ['Jezero Crater was full of water', 'A river flowed into it', 'That was more than 3 billion years ago']},
    life:   {tag: 'THE BIG SEARCH', title: 'Tiny, old life', points: ['No green men and no cats!', 'Living things too small for our eyes', 'They may have lived in the lake']},
    spots:  {tag: 'STRANGE ROCK', title: 'The rock with spots', points: ['The rover found it in 2024', 'Maybe tiny living things made the spots', 'Maybe not! We need to look more']},
    tubes:  {tag: 'TREASURE', title: 'Little tubes', points: ['The rover puts bits of rock in tubes', 'It closes them very tightly', 'One day, somebody may bring them home']},
    talk:   {tag: 'SPACE PHONE', title: 'Calling Earth', points: ['The rover talks to a spacecraft above it', 'Big dishes on Earth listen', 'They stand in America, Spain and Australia']},
    drive:  {tag: 'RECORD!', title: 'The longest drive', points: ['More than 45 kilometres', 'No other car drove so far on another world', 'It broke the record in October 2026']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, ex: o.ex}}));
    const ride = (o, l) => at('space', o, l), mars = (o, l) => at('delta', o, l), look = (o, l) => mars(Object.assign({shot: 'rover'}, o), l);

    ride({cut: true, demo: 'news22', ex: 'again', shot: 'wide'}, [
      ['', 'Previously, in Chapter 22: Breaking news! Three spacecraft came to Mars.'],
      ['', 'Chapter 23: What are we searching for on Mars?']]);
    ride({shot: 'ride'}, [
      ['mars', 'Welcome, friends! Today I lead the way. We fly to MY home!'],
      ['abe', 'Hurray! Is it easy to fly to Mars?'],
      ['mars', 'No. I never stand still!']]);
    ride({demo: 'trip23', ex: 'aim', page: 'aim'}, [
      ['earth', 'It is like a ball game. Your friend is running.'],
      ['moon', 'So I throw the ball in front of my friend!']]);
    ride({demo: 'trip23', ex: 'trip', page: 'trip'}, [
      ['earth', 'My spaceship flew to the place where Mars would be.'],
      ['abe', 'And after seven months: hello, Mars!']]);
    ride({demo: 'hoh23', ex: 'path', page: 'hohmann'}, [
      ['earth', '100 years ago, Mister Hohmann found a clever way.'],
      ['earth', 'One push, then glide. At the end, one more push!'],
      ['mercury', 'Gliding? That is so slow!'],
      ['earth', 'But it saves a lot of fuel.']]);
    ride({demo: 'hoh23', ex: 'wait', page: 'window'}, [
      ['moon', 'Can we start right now?'],
      ['earth', 'Wait until Mars is in the right place. Then: GO!'],
      ['abe', 'And if we are too late? Then we wait 26 months!'],
      ['pluto', 'But why do planets go around and around? What holds them?']]);

    ride({demo: 'apple23', page: 'newton'}, [
      ['earth', 'Gravity! A man called Newton thought about a falling apple.'],
      ['moon', 'Plop! Why does it always fall down?'],
      ['earth', 'Because I pull it. That pull is gravity.']]);
    ride({demo: 'down23', page: 'down'}, [
      ['abe', 'But Earth is a ball! Why do people not fall off?'],
      ['earth', 'I pull everybody to my middle. So down is always to me!']]);
    ride({demo: 'jump23', page: 'jump'}, [
      ['moon', 'I am small, so I pull only a little. Come and jump!'],
      ['jupiter', 'I am huge. On me, you can hardly jump at all. Sorry!']]);
    ride({demo: 'bend22', page: 'bend'}, [
      ['earth', 'Remember the trampoline? The Sun makes a dip in space.'],
      ['pluto', 'And we all roll around him. That is what holds us!']]);
    ride({demo: 'waves23', page: 'waves'}, [
      ['mercury', 'What happens if two black holes dance?'],
      ['earth', 'Then space wobbles like jelly! People really measured it.']]);
    ride({demo: 'nograv23', page: 'float'}, [
      ['abe', 'And if there was no gravity at all?'],
      ['moon', 'Meow! Even the cat would float away.']]);
    ride({demo: 'sling23', page: 'sling'}, [
      ['jupiter', 'Spaceships love my gravity. I give them a push. For free!'],
      ['mercury', 'WHEEE! Again, again!']]);
    ride({demo: 'spin23', page: 'spin'}, [
      ['earth', 'In a big, spinning wheel, your feet stick to the floor!'],
      ['moon', 'My head is spinning too. Can we go to Mars now?']]);

    ride({demo: 'pack23', ex: 'open', page: 'pack'}, [
      ['mars', 'Yes! Look what Earth sent me.'],
      ['abe', 'It is packed like a lunchbox! And the rover is inside.']]);
    ride({demo: 'pack23', ex: 'closed', page: 'pack'}, [
      ['earth', 'Lid on! The landing takes seven minutes.']]);
    ride({demo: 'edl23', ex: 'hot', page: 'hot'}, [
      ['moon', 'Oh no, it is burning!'],
      ['earth', 'Only the shield gets hot. The rover inside is fine.']]);
    ride({demo: 'edl23', ex: 'chute', page: 'chute'}, [
      ['abe', 'POP! The parachute is open. It looks funny!'],
      ['earth', 'It is a secret message. It says: Dare mighty things!']]);
    ride({demo: 'edl23', ex: 'map', page: 'map'}, [
      ['pluto', 'Careful, there are big rocks!'],
      ['earth', 'It looks at the ground, checks its map, and finds a safe place.']]);

    ride({demo: 'real24', ex: 'map', page: 'map'}, [
      ['earth', 'NASA made a little film about it. Look!'],
      ['abe', 'Photo, map, and off to the safe place!']]);

    ride({demo: 'ceres23', page: 'ceres'}, [
      ['mars', 'And our bus takes the fun way. We swing around Ceres!'],
      ['pluto', 'Ceres! She is a dwarf planet, just like me.'],
      ['earth', 'She lives behind Mars, and she pulls only a little…'],
      ['mercury', 'But our bus is MAGIC! WHEEE!']]);
    mars({cut: true, shot: 'wide', set: {sc: -1}}, [
      ['', 'The magic bus is faster. It is already on Mars! And now somebody else is coming…']]);
    mars({page: 'crane', set: {sc: 1}}, [
      ['abe', 'Look up! A flying crane!'],
      ['mars', 'And my new visitor hangs on ropes. Slowly, slowly…']]);
    mars({page: 'crane', set: {sc: 2}, act: 'cheer21'}, [
      ['moon', 'Touchdown! It stands on its wheels!']]);
    mars({page: null, set: {sc: 3}}, [
      ['mercury', 'Bye-bye, crane! Look how it zooms away.'],
      ['mars', 'It did all this alone. Earth was too far away to help.']]);
    look({page: 'rover', set: {sc: 0}}, [
      ['mars', 'Hello! My name is Mars. And what is your name?'],
      ['earth', 'This is Perseverance. That means: never give up!']]);
    look({page: 'rover', set: {tag: 'eyes'}}, [
      ['abe', 'It has 23 cameras! I have only two eyes.']]);
    look({page: 'rover', set: {tag: 'ears'}}, [
      ['moon', 'It even has ears! It can hear the wind on Mars.']]);
    look({page: 'air', set: {tag: 'air'}}, [
      ['earth', 'And this machine can make air to breathe.'],
      ['moon', 'Like a little tree in a box!']]);
    look({page: 'heli', set: {tag: '', copter: true}}, [
      ['abe', 'And there is the little helicopter! I know that one.'],
      ['moon', 'Yes! It took me for a ride once.']]);

    mars({page: null, set: {copter: false}}, [
      ['venus', 'But WHAT is it searching for? There is only sand here.'],
      ['mars', 'Close your eyes. I will show you a secret.']]);
    mars({shot: 'wide', set: {past: true}}, [
      ['', 'And the time ran back… more than 3 billion years!']]);
    mars({page: 'lake'}, [
      ['abe', 'WATER! There is a whole lake!'],
      ['mars', 'Yes. Long ago, I had rivers and lakes, just like Earth.'],
      ['earth', 'And where there is water, there can be life…']]);
    mars({page: null, set: {past: false}}, [
      ['mars', 'Then my air got thin, and the water went away.'],
      ['pluto', 'Oh. Now I am a little sad.']]);
    look({page: 'life', set: {mag: true}}, [
      ['earth', 'So the rover searches for very old signs of life.'],
      ['abe', 'Aliens?'],
      ['earth', 'Tiny ones! So tiny that you cannot see them.']]);
    look({page: 'spots', set: {mag: false, laser: true}}, [
      ['moon', 'Look, this rock has spots, like a leopard!'],
      ['earth', 'Maybe tiny living things made them, long ago. Or maybe not.'],
      ['mars', 'Not even I know. That is why we must search more!']]);
    look({page: 'tubes', set: {laser: false, tubes: true}}, [
      ['abe', 'It drills little pieces of rock. They go into tubes.'],
      ['earth', 'One day, somebody may bring them home. Maybe you?']]);

    ride({cut: true, demo: 'photo23', ex: 'crane', page: 'photo', set: {tubes: false, tag: ''}}, [
      ['earth', 'This is a real photo! The rover hangs on its ropes.']]);
    ride({demo: 'photo23', ex: 'first', page: 'first'}, [
      ['abe', 'The ground of Mars! I can see the shadow of the rover.']]);
    ride({demo: 'talk23', page: 'talk'}, [
      ['moon', 'How does the rover call home?'],
      ['earth', 'By radio. Three big dishes listen, all around me.'],
      ['pluto', 'Hello? … … … Hello! That is a slow phone.']]);
    ride({demo: 'drive23', page: 'drive'}, [
      ['earth', 'And it is still driving. More than 45 kilometres!'],
      ['mercury', 'A new record! That one is almost as sporty as me.']]);
    ride({shot: 'ride', act: 'cheer9'}, [
      ['venus', 'Everybody visits Mars. When is it MY turn?'],
      ['mars', 'Soon, Venus. I promise!'],
      ['abe', 'I want to go to Mars for real. I want to be an ASTRONAUT!'],
      ['earth', 'Then you must learn to eat, sleep and wash in space!']]);
    ride({demo: 'nograv23', shot: 'wide'}, [
      ['', 'How does an astronaut live? Find out in Chapter 24!']]);
  }
});
