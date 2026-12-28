// Chapter 24: the life of an astronaut
// loc 'space' is the flying bus; Earth flies in front (exhibits in X9, names ending in 24).
// loc 'station' is a room inside the space station (see PLACE21.station in index.html). Everything floats there.
// loc 'pool', 'plane', 'spin': astronaut school (flag grav: up, zero, down; flag spin: 0, 1, 2; flag show bolt in the pool).
// flag show: what hangs in the middle (fall, win, food, wash, toilet, gym, body, bone, lab, sleep). flag flip: somersaults. flag suit: Abe's spacesuit.
defineChapter(24, {
  title: 'The Life of an Astronaut',
  blurb: 'Float through the space station! Catch your dinner, find out how the space toilet works, go for a spacewalk, and splash down next to dolphins.',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, fly: true, glasses: true, show: '', flip: false, suit: false, grav: 'up', spin: 0},
  endTitle: 'To be continued…',
  endText: 'Two special trips are coming: one to Mars, and one to Venus! Who wants to come along?',
  learn: [
    'Astronaut means: sailor of the stars.',
    'Astronauts train for years: under water, in a special plane and in a spinning machine.',
    'A spacesuit is like a small spaceship. It gives you air and keeps you safe.',
    'Astronauts float because they and the station are always falling around Earth.',
    'The space station goes around Earth 16 times a day.',
    'In space, water does not run down. It makes floating balls.',
    'Astronauts do two hours of sport every day to keep their bones and muscles strong.',
    'On a spacewalk, a rope keeps the astronaut safe.',
    'India is building its own spaceship for people. It is called Gaganyaan.'
  ],
  places: {
    word:   {tag: 'BIG WORD', title: 'Astronaut', points: ['Astro means: star', 'Naut means: sailor', 'So it is a sailor of the stars!']},
    pool:   {tag: 'TRAINING 1', title: 'Under water', points: ['NASA has one that is 12 metres deep', 'In water, the heavy suit feels light', 'Divers help all the time']},
    pool2:  {tag: 'TRAINING 1', title: 'A pretend station', points: ['Under water there is a copy of the space station', 'Astronauts practise every job there', 'For one hour outside, they train about seven hours']},
    plane:  {tag: 'TRAINING 2', title: 'The up-and-down plane', points: ['It flies up steeply, then down steeply', 'Going up, you feel heavy', 'The walls are soft, so nobody gets hurt']},
    plane2: {tag: 'TRAINING 2', title: 'Floating!', points: ['At the top, everybody floats for about 20 seconds', 'Then the plane does it again and again', 'Some people feel sick. So it is called the vomit comet!']},
    spin:   {tag: 'TRAINING 3', title: 'The centrifuge', points: ['A long arm with a cabin at the end', 'When it spins, you are pressed into your seat', 'If it is too much, you press a button and it stops']},
    spin2:  {tag: 'TRAINING 3', title: 'Heavy, heavier!', points: ['A rocket start pushes you into your seat', 'Then you feel three or four times as heavy', 'On Jupiter you would always feel more than twice as heavy']},
    suit:   {tag: 'WHAT TO WEAR', title: 'The spacesuit', points: ['It keeps you warm and cool', 'The golden visor keeps the sunlight out', 'With the radio you can talk to your friends']},
    pack:   {tag: 'WHAT TO WEAR', title: 'The backpack', points: ['It gives you air to breathe', 'It has water to keep you cool', 'A spacewalk can last seven hours. No toilet outside!']},
    launch: {tag: 'LIFT-OFF!', title: 'Up, up and away', points: ['The engines are very loud', 'You are pushed deep into your seat', 'In about ten minutes you are in space']},
    iss:    {tag: 'A HOUSE IN SPACE', title: 'The space station', points: ['People have lived there since the year 2000', 'Many countries built it together', 'Sometimes you can see it at night, like a bright star']},
    fall:   {tag: 'WHY DO WE FLOAT?', title: 'Always falling', points: ['Throw a ball: it falls down', 'Throw it super fast: it falls around Earth', 'The station does that, with everybody inside']},
    win:    {tag: 'THE BEST WINDOW', title: 'The Cupola', points: ['A room with seven windows', 'One trip around Earth takes 90 minutes', 'So you see 16 sunrises every day']},
    food:   {tag: 'YUMMY!', title: 'Space food', points: ['Many meals are dry. You add water', 'Sticky tape holds the food', 'Flat bread is best. It makes no crumbs']},
    wash:   {tag: 'KEEP CLEAN', title: 'No shower!', points: ['Water does not run down in space', 'You use a wet towel', 'And shampoo that needs no rinsing']},
    toilet: {tag: 'EVERYBODY ASKS THIS', title: 'The space toilet', points: ['You hold on tight, so you do not float away', 'Air pulls everything in', 'A machine cleans the pee and makes water from it']},
    body:   {tag: 'FUNNY BODY', title: 'What space does to you', points: ['Water in your body moves up to your head', 'Your face gets round and your legs get thin', 'You grow a few centimetres. On Earth you shrink again']},
    gym:    {tag: 'SPORT', title: 'Run, run, run!', points: ['Rubber bands hold you down', 'There is also a bike without a seat', 'Two hours every day']},
    bone:   {tag: 'SPORT', title: 'Strong bones', points: ['When you float, your legs have nothing to do', 'Then bones and muscles get weak', 'Running and jumping keeps them strong. Yours too!']},
    lab:    {tag: 'WORK', title: 'A flying laboratory', points: ['A flower has bloomed in the station', 'A flame in space is round and blue', 'What we learn there helps people on Earth']},
    sleep:  {tag: 'GOOD NIGHT', title: 'Sleeping in space', points: ['The sleeping bag is tied to the wall', 'There is no up or down, so any way is fine', 'About eight hours, just like at home']},
    walk:   {tag: 'OUTSIDE!', title: 'The spacewalk', points: ['The first one was in 1965', 'You do not walk, you float and pull', 'Every tool has a string too']},
    realp:  {tag: 'REAL VIDEO', title: 'In the training plane', points: ['Filmed by NASA many years ago', 'The walls are soft, so nobody gets hurt', 'They float for about 20 seconds']},
    realc:  {tag: 'REAL VIDEO', title: 'A new crew arrives', points: ['Filmed by NASA in the space station', 'People come from many countries', 'Most crews stay for about six months']},
    realw:  {tag: 'REAL VIDEO', title: 'Hair wash', points: ['A little warm water from a bag', 'Shampoo that needs no rinsing', 'A towel catches the drops']},
    realb:  {tag: 'REAL VIDEO', title: 'Table tennis with water', points: ['The two bats push water away', 'So the water ball bounces', 'Do not try this over your carpet!']},
    photot: {tag: 'REAL PHOTO', title: 'The giant tank', points: ['A real astronaut in a real spacesuit', 'Divers stay close to help', 'It is one of the biggest pools in the world']},
    photol: {tag: 'REAL PHOTO', title: 'A real lift-off', points: ['This was a space shuttle', 'The long white tail is smoke', 'Space shuttles flew until 2011']},
    photoi: {tag: 'REAL PHOTO', title: 'The real space station', points: ['It is as big as a football field', 'The orange wings make power from sunlight', 'It flies 400 km above Earth']},
    photor: {tag: 'REAL PHOTO', title: 'Inside the station', points: ['Things are kept on all the walls', 'Straps and sticky tape hold them', 'So nothing floats away']},
    photof: {tag: 'REAL PHOTO', title: 'A real space lunch', points: ['Biscuits, sweets and green vegetables', 'The food is packed in little bags', 'Scissors are for opening the bags']},
    reale:  {tag: 'REAL VIDEO', title: 'Dinner time', points: ['Filmed in the space station', 'Flat bread flies from friend to friend', 'You can catch your food with your mouth']},
    photoo: {tag: 'REAL PHOTO', title: 'A real space toilet', points: ['The yellow funnel is for pee', 'The small hole is for the rest', 'Air pulls everything down']},
    photow: {tag: 'REAL PHOTO', title: 'Lifting weights', points: ['In space, heavy things have no weight', 'So this machine pulls against you', 'That keeps arms and legs strong']},
    photog: {tag: 'REAL PHOTO', title: 'The glove box', points: ['It is a closed box with a window', 'Your hands go into big gloves', 'So nothing can float out']},
    photob: {tag: 'REAL PHOTO', title: 'Real sleeping bags', points: ['They are tied to the walls', 'Some people cover their eyes', 'Your arms float up when you sleep']},
    photoa: {tag: 'REAL PHOTO', title: 'The robot arm', points: ['It carries astronauts to their work', 'It can move big parts, too', 'It was made in Canada']},
    realo:  {tag: 'REAL VIDEO', title: 'Working outside', points: ['The big white arm is a robot arm', 'It can carry an astronaut', 'A spacewalk is hard work']},
    jet:    {tag: 'WOW!', title: 'The jet backpack', points: ['Small puffs of gas push you around', 'In 1984, Bruce McCandless flew 100 metres away', 'He was the first person to fly free in space']},
    rad:    {tag: 'CAREFUL!', title: 'Sun storms', points: ['Sometimes the Sun throws out tiny, fast bits', 'Earth has an invisible shield', 'On the way to Mars, astronauts need a safe room']},
    land:   {tag: 'COMING HOME', title: 'Eight days or nine months?', points: ['In 2024, two astronauts flew up for about eight days', 'Their ship had trouble, so they stayed nine months', 'In March 2025 they landed safely in the sea']},
    moon:   {tag: 'NEW IN 2026', title: 'Around the Moon again', points: ['Four astronauts flew around the Moon', 'Nobody had done that for more than 50 years', 'They flew farther from Earth than anybody before']},
    gagan:  {tag: 'FROM INDIA', title: 'Gaganyaan', points: ['The name means: sky craft', 'First, a robot will fly in it. Then people', 'In 2025, Shubhanshu Shukla was the first Indian on the space station']},
    you:    {tag: 'YOUR TURN!', title: 'How to become an astronaut', points: ['Ask questions and learn a lot', 'Eat well, sleep well and play sport', 'Be a good friend. Astronauts work as a team!']},
    house:  {tag: 'ONE DAY…', title: 'A house on Mars', points: ['Glass domes full of air and plants', 'Robots to help', 'More in the next chapter!']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, ex: o.ex}}));
    const ride = (o, l) => at('space', o, l), room = (k, l, o = {}) => at('station', Object.assign({page: k, set: {show: k}}, o), l);

    ride({cut: true, demo: 'drive23', shot: 'wide'}, [
      ['', 'Previously, in Chapter 23: a rover on Mars, and a very big wish.'],
      ['', 'Chapter 24: The life of an astronaut']]);
    ride({shot: 'ride'}, [
      ['abe', 'I want to be an astronaut!'],
      ['earth', 'Then come with me. Today you will live like one!'],
      ['jupiter', 'Me too! Will there be snacks?']]);
    ride({demo: 'word24', page: 'word'}, [
      ['moon', 'What does astronaut mean?'],
      ['earth', 'It means: a sailor of the stars.'],
      ['abe', 'Ahoy! That is ME!']]);
    ride({shot: 'ride', page: null}, [
      ['earth', 'First you must train, for years. Welcome to astronaut school!'],
      ['neptune', 'I am your swimming teacher.'],
      ['mercury', 'I am your pilot!'],
      ['jupiter', 'And I will spin you round and round. Hee hee!']]);

    at('pool', {cut: true, page: 'pool', set: {suit: true, show: ''}}, [
      ['neptune', 'Lesson one: my giant water tank. Come on in!'],
      ['moon', 'Glub! But there are no fish in space!'],
      ['neptune', 'No. But in water, your heavy suit feels light.'],
      ['jupiter', 'I brought my rubber ring. Just in case.'],
      ['abe', 'Look, there is a space station down there!']]);
    at('pool', {page: 'pool2', set: {show: 'bolt'}}, [
      ['neptune', 'It is for practice. Now turn that bolt, Abe!'],
      ['abe', 'Turn, turn, turn… Done! And I am upside down!'],
      ['neptune', 'Bravo! In space you will do the same.']]);
    at('pool', {page: 'photot', set: {show: 'tank'}}, [
      ['neptune', 'And this is a REAL astronaut in a real water tank!'],
      ['abe', 'Real divers! But no rubber ring.']]);

    at('plane', {cut: true, page: 'plane', set: {suit: false, show: '', grav: 'up'}}, [
      ['mercury', 'Lesson two! This is your pilot. Hold on, we go UP!'],
      ['mars', 'Uff! Why am I so heavy?']]);
    at('plane', {page: 'plane2', set: {grav: 'zero'}}, [
      ['mercury', 'Over the top! Three, two, one… now you float!'],
      ['abe', 'WHEEE! I can fly!'],
      ['venus', 'Look at me! I am a ballerina!'],
      ['pluto', 'Uh-oh. My tummy does not like this.']]);
    at('plane', {page: 'realp', set: {show: 'real'}}, [
      ['mercury', 'Look, a real video! Real people in a real plane.'],
      ['abe', 'They fly around just like us!']]);
    at('plane', {page: 'plane2', set: {grav: 'down', show: ''}}, [
      ['mercury', 'Feet down! The floating time is over.'],
      ['moon', 'Plop! Again! Again!']]);

    at('spin', {cut: true, page: 'spin', set: {grav: 'up', spin: 0}}, [
      ['jupiter', 'Lesson three: the giant spinning machine!'],
      ['moon', 'It looks like a merry-go-round.']]);
    at('spin', {page: 'spin', set: {spin: 1}}, [
      ['jupiter', 'Round we go! Do you feel heavy now?'],
      ['uranus', 'Spinning is easy. I do it on my side!']]);
    at('spin', {page: 'spin2', set: {spin: 2}}, [
      ['abe', 'My arms… are… sooo… heavy!'],
      ['jupiter', 'It feels like that when a rocket starts.'],
      ['jupiter', 'And at my place, everybody is heavy. All day long!']]);
    at('spin', {page: 'spin2', act: 'cheer21', set: {spin: 0}}, [
      ['jupiter', 'Stop! Well done, Abe. You are ready for space!']]);

    ride({cut: true, demo: 'suit24', ex: 'front', page: 'suit'}, [
      ['abe', 'Wow, what a suit!'],
      ['earth', 'It is your own little spaceship.']]);
    ride({demo: 'suit24', ex: 'back', page: 'pack'}, [
      ['moon', 'What is in the backpack?'],
      ['earth', 'Air, water and power. And yes, astronauts wear a nappy!'],
      ['jupiter', 'Hee hee hee! A nappy!']]);
    ride({demo: 'real24', ex: 'suitp', page: 'suit'}, [
      ['earth', 'This is a real suit, on a real spacewalk.'],
      ['venus', 'What a shiny helmet! It is like a mirror.']]);
    ride({demo: 'launch24', page: 'launch', set: {suit: true}}, [
      ['abe', 'My suit is on. I am ready!'],
      ['earth', 'Five, four, three, two, one…'],
      ['abe', 'LIFT-OFF!']]);
    ride({demo: 'real24', ex: 'lift', page: 'photol'}, [
      ['earth', 'A real lift-off looks like this.'],
      ['pluto', 'WOW! It paints a line up to the sky.']]);
    ride({demo: 'iss24', ex: 'fly', page: 'iss'}, [
      ['moon', 'What is that? It looks like a giant bird.'],
      ['earth', 'It is a house in space. People live there!']]);
    ride({demo: 'real24', ex: 'issp', page: 'photoi'}, [
      ['earth', 'This is a real photo of it. And that blue ball is me!'],
      ['abe', 'It is as big as a football field!']]);
    ride({demo: 'iss24', ex: 'dock', page: 'iss'}, [
      ['pluto', 'Slowly, slowly… do not bump into it!']]);

    room('', [
      ['abe', 'Look, no feet on the floor. I am FLOATING!'],
      ['moon', 'I can turn somersaults! Again and again!'],
      ['pluto', 'Where is up? And where is down?'],
      ['earth', 'There is no up and no down here.']], {cut: true, page: null, set: {show: '', flip: true, suit: false}});
    room('rarrive', [
      ['earth', 'Look, a real video! New astronauts float into the station.'],
      ['moon', 'Look at the hair! It floats too.']], {page: 'realc', set: {show: 'rarrive', flip: false}});
    room('rhug', [
      ['earth', 'And then everybody gets a hug.'],
      ['jupiter', 'Aww! I want a space hug too!']], {page: 'realc'});
    room('rinside', [
      ['moon', 'So many cables! Who tidies up?'],
      ['earth', 'This is a real photo. Every wall is a cupboard.']], {page: 'photor'});
    room('fall', [
      ['mars', 'Is there no gravity here?'],
      ['earth', 'There is! We are falling all the time.'],
      ['earth', 'But we fly so fast that we fall AROUND me!']], {set: {show: 'fall', flip: false}});
    room('win', [
      ['earth', 'Ooh, look down there. That beautiful ball is me!'],
      ['mercury', '16 sunrises a day? So I get 16 breakfasts!']]);
    room('food', [
      ['jupiter', 'Did somebody say breakfast? Where are my snacks?'],
      ['earth', 'Catch them! Your drink is a floating ball.'],
      ['moon', 'Glup! I swallowed it. And no crumbs, please!']]);
    room('rtray', [
      ['earth', 'Here is a real space lunch!'],
      ['jupiter', 'Biscuits! Sweets! And… scissors? I do not eat those.'],
      ['earth', 'They are for opening the little bags.']], {page: 'photof'});
    room('reat', [
      ['earth', 'And this is a real dinner in space.'],
      ['jupiter', 'Flying bread! Throw one to me!'],
      ['moon', 'Look, he catches it with his mouth!']], {page: 'reale'});
    room('wash', [
      ['venus', 'Now I want a nice, long shower.'],
      ['earth', 'Sorry! Water does not fall here. It sticks to you like jelly.']]);
    room('rwash', [
      ['earth', 'This is how real astronauts wash their hair.'],
      ['abe', 'The hair looks like the rays of the Sun!']], {page: 'realw'});
    room('toilet', [
      ['pluto', 'Psst. How do astronauts go to the toilet?'],
      ['earth', 'It works like a vacuum cleaner. WHOOSH!'],
      ['mars', 'And what happens to the pee?'],
      ['earth', 'A machine cleans it. Then you can drink it!'],
      ['jupiter', 'EWWW! I am not thirsty any more.']]);
    room('rloo', [
      ['pluto', 'Is that a real space toilet?'],
      ['earth', 'Yes! The yellow funnel is for the pee.'],
      ['mars', 'And the hole is very small. Better aim well!']], {page: 'photoo'});
    room('body', [
      ['venus', 'Abe, why is your face so round?'],
      ['abe', 'And why are my legs so thin?'],
      ['earth', 'The water in your body moves up. That is normal in space.']]);
    room('gym', [
      ['mars', 'Sport time! Two hours, every day!'],
      ['moon', 'Two HOURS? But I am only floating around…']]);
    room('rgym', [
      ['earth', 'And here a real astronaut runs in space.'],
      ['moon', 'The bands pull her down. Run, run, run!']], {page: 'gym'});
    room('bone', [
      ['earth', 'That is why! Lazy bones and muscles get weak.'],
      ['abe', 'So I run, and I jump, and I stay strong!']]);
    room('rweights', [
      ['mars', 'He lifts weights. But nothing is heavy in space!'],
      ['earth', 'Right! So this machine pulls back.']], {page: 'photow'});
    room('lab', [
      ['abe', 'What do astronauts do all day?'],
      ['earth', 'They try things out. Look, a flower in space!'],
      ['mercury', 'And the flame is a round, blue ball!']]);
    room('rglove', [
      ['earth', 'This is a real astronaut at work.'],
      ['pluto', 'Why are her hands in a box?'],
      ['earth', 'So that nothing floats away.']], {page: 'photog'});
    room('rwater', [
      ['abe', 'Ha ha! He plays table tennis with a ball of WATER!'],
      ['earth', 'This is real too. Water sticks together in space.']], {page: 'realb'});
    room('sleep', [
      ['moon', 'I am tired. Where is my bed?'],
      ['earth', 'On the wall! Tie your sleeping bag, or you float away.'],
      ['uranus', 'Sleeping on the side? I do that all the time!']]);
    room('rbags', [
      ['earth', 'Shhh… This is a real bedroom in space.'],
      ['moon', 'One of them sleeps on the wall. Good night!']], {page: 'photob'});

    ride({cut: true, demo: 'walk24', ex: 'rope', page: 'walk', set: {show: '', suit: true}}, [
      ['abe', 'Good morning! Today I go OUTSIDE.'],
      ['earth', 'Hold on to your rope. And hold on to your tools!'],
      ['moon', 'He is flying above the clouds!']]);
    ride({demo: 'real24', ex: 'walk', page: 'realo'}, [
      ['earth', 'And this is real. They work outside, high above me.'],
      ['moon', 'They look so small!']]);
    ride({demo: 'real24', ex: 'arm', page: 'photoa'}, [
      ['earth', 'Look, a giant robot arm! It holds the astronaut.'],
      ['jupiter', 'I think he is waving at us. Hello!']]);
    ride({demo: 'real24', ex: 'walk2', page: 'realo'}, [
      ['abe', 'One day, that will be me!']]);
    ride({demo: 'walk24', ex: 'jet', page: 'jet'}, [
      ['abe', 'Look! A jet backpack!'],
      ['earth', 'In 1984, somebody flew like that. With no rope at all!']]);
    ride({demo: 'rad24', page: 'rad'}, [
      ['sun', 'Aaa… aaa… ATCHOO! Oh, sorry. That was a sun storm.'],
      ['earth', 'I have an invisible shield. It protects us.'],
      ['mars', 'I lost my shield long ago. So on Mars you need a safe house.']]);
    ride({demo: 'land24', page: 'land'}, [
      ['earth', 'Two astronauts went up for eight days…'],
      ['earth', '…and they stayed nine MONTHS!'],
      ['jupiter', 'Nine months? I hope they had enough snacks.'],
      ['moon', 'Splash! And dolphins came to say hello.']]);
    ride({demo: 'moon24', page: 'moon'}, [
      ['moon', 'And in 2026, four astronauts flew around ME!'],
      ['moon', 'I waited more than 50 years for that.']]);
    ride({demo: 'gagan24', page: 'gagan'}, [
      ['earth', 'And India is building its own spaceship for people.'],
      ['abe', 'Gaganyaan! Maybe one day I will fly in it.']]);
    ride({shot: 'ride', page: 'you', act: 'cheer9', set: {suit: false}}, [
      ['earth', 'So, Abe. Do you still want to be an astronaut?'],
      ['abe', 'YES! Even with the nappy!'],
      ['earth', 'Then stay curious, stay strong, and be a good friend.']]);
    ride({demo: 'mars24', page: 'house'}, [
      ['abe', 'And after that, I will live on Mars!'],
      ['mars', 'With ME? Oh no. Now I must really clean my room.'],
      ['venus', 'Ahem! Do not forget to visit me too!']]);
    ride({demo: 'mars24', shot: 'wide'}, [
      ['', 'Two special trips are coming: Mars and Venus. See you soon, star sailors!']]);
  }
});
