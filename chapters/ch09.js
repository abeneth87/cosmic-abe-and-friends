// Chapter 9: Where is the Milky Way?
// loc 'field' works like Chapter 8. loc 'space' is the ride on the flying bus: demo picks the stop (see X9 in index.html), ex picks a detail of that stop,
// shot 'wide' hides everybody and fills the screen with the stop, shot 'ride' looks closely at the bus.
defineChapter(9, {
  title: 'Where is the Milky Way?',
  blurb: 'The Sun is our guide! Ride the flying bus through star nurseries, giant stars, a supernova and a black hole, and find our place in the galaxy.',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, fly: true},
  endTitle: 'To be continued…',
  endText: 'How did the solar system get its name? Find out in Chapter 10!',
  learn: [
    'The Milky Way is our home galaxy. We live inside it!',
    'Our address: Planet Earth, the Solar System, the Orion Arm, the Milky Way Galaxy, the Local Group.',
    'The Milky Way is about 100,000 light-years across, with at least 100 billion stars.',
    'Our Sun is a star. It is about 4.6 billion years old, and about halfway through its life.',
    'Stars are born in clouds called nebulas. They shine by fusion: squeezing hydrogen into helium.',
    'Stars like the Sun become red giants, and then white dwarfs. Massive stars explode as supernovas.',
    'Red stars are hot, yellow stars are hotter, and blue stars are the hottest.',
    'The oxygen you breathe and the iron in your blood were made inside stars.'
  ],
  places: {
    name:   {tag: 'THE NAME', title: 'Milky Way', points: ['Old Greek stories said the glow was spilled milk', 'The word galaxy comes from the Greek word for milk']},
    galaxy: {tag: 'OUR GALAXY', title: 'The Milky Way', points: ['At least 100 billion stars', 'About 100,000 light-years wide', 'A spiral with a bar in the middle']},
    here:   {tag: 'OUR GALAXY', title: 'Where we live', points: ['In the Orion Arm', 'About 26,000 light-years from the middle', 'About halfway to the edge']},
    lap:    {tag: 'OUR GALAXY', title: 'Once around', points: ['One lap takes about 230 million years', 'One lap ago, the first dinosaurs were alive!']},
    core:   {tag: 'THE MIDDLE', title: 'Sagittarius A*', points: ['Say it: Sagittarius A-star', 'A giant black hole', 'As heavy as 4 million Suns']},
    local:  {tag: 'OUR NEIGHBOURS', title: 'The Local Group', points: ['The Milky Way, Andromeda, Triangulum', 'And dozens of small galaxies']},
    nursery:{tag: 'STAR LIFE', title: 'Nebula', points: ['A huge cloud of gas and dust', 'Mostly hydrogen and helium', 'New stars are born inside']},
    proto:  {tag: 'STAR LIFE', title: 'Protostar', points: ['A baby star', 'It spins, shrinks and heats up', 'At 15 million °C, it starts to shine']},
    main:   {tag: 'STAR LIFE', title: 'Main sequence star', points: ['The longest part of a star\'s life', 'It can last billions of years', 'Our Sun is one']},
    sun:    {tag: 'LOOK INSIDE', title: 'The Sun', points: ['A ball of hot gas, all the way through', 'No solid ground to stand on!']},
    giant:  {tag: 'STAR LIFE', title: 'Red giant', points: ['The middle shrinks', 'The outside swells up', 'It cools down and glows red']},
    shell:  {tag: 'STAR LIFE', title: 'Planetary nebula', points: ['Gas puffed off by an old star', 'It has nothing to do with planets!']},
    dwarf:  {tag: 'STAR LIFE', title: 'White dwarf', points: ['The hot core that is left', 'About as big as Earth', 'It cools for billions of years']},
    massive:{tag: 'BIG STARS', title: 'Massive star', points: ['More than 8 times as heavy as the Sun', 'It cooks carbon, oxygen and iron', 'Then fusion stops…']},
    nova:   {tag: 'BIG STARS', title: 'Supernova', points: ['A giant star explodes', 'It can shine for weeks', 'It gets hotter than 1 billion °C']},
    pulsar: {tag: 'BIG STARS', title: 'Neutron star', points: ['Heavier than the Sun', 'Only about 20 km wide', 'Some spin hundreds of times a second']},
    hole:   {tag: 'BIG STARS', title: 'Black hole', points: ['Even light cannot get out', 'We find it by the X-rays from hot gas falling in']},
    sizes:  {tag: 'HOW BIG?', title: 'Giant stars', points: ['Both are in Orion, the Hunter', 'You can see them without a telescope']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, ex: o.ex}}));
    const field = (o, l) => at('field', o, l), go = (o, l) => at('space', o, l);

    field({cut: true, shot: 'bus'}, [
      ['', 'Previously, in Chapter 8: the school bus was full of planets, and it could fly!'],
      ['', 'Chapter 9: Where is the Milky Way?'],
      ['abe', 'Wow… Everyone is here!'],
      ['earth', 'Yes! We are going to the Milky Way in our flying bus.'],
      ['moon', 'But… where is the Milky Way?']]);
    field({act: 'cheer', shot: 'bus'}, [
      ['sun', 'I know the way! I am the guide for this trip.'],
      ['sun', 'And I will give you the address of the Milky Way. All aboard!']]);
    field({set: {rise: true, aboard: true}, shot: 'bus'}, [
      ['', 'Everybody climbed on. Three… two… one… and up they went!']]);

    go({cut: true, shot: 'ride', act: 'cheer9'}, [
      ['moon', 'Wheeee! We are flying!'],
      ['jupiter', 'Best seats ever! Right on the roof!'],
      ['sun', 'Hold on tight, and follow me!']]);
    go({demo: 'leave'}, [
      ['sun', 'Look back! That is our home, the solar system.'],
      ['abe', 'It is getting smaller… and smaller…'],
      ['earth', 'Goodbye, home! You look like a tiny dot.']]);
    go({demo: 'milk', page: 'name'}, [
      ['sun', 'From Earth, on a very dark night, you can see a pale band of light across the sky.'],
      ['sun', 'Long ago, people thought it looked like spilled milk. So they called it the Milky Way!'],
      ['moon', 'Yum! A river of milk!'],
      ['sun', 'But it is not milk at all. It is the light of billions and billions of stars.']]);
    go({demo: 'gal', ex: 'spin', shot: 'wide'}, [
      ['sun', 'And from far, far outside… it looks like this!'],
      ['abe', 'Woah!!! It is a giant whirlpool of stars!']]);
    go({demo: 'gal', ex: 'stars', page: 'galaxy'}, [
      ['sun', 'This is our galaxy. A galaxy is a huge family of stars, gas and dust, held together by gravity.'],
      ['sun', 'It has at least 100 billion stars. I am just one of them!']]);
    go({demo: 'gal', ex: 'size', page: 'galaxy'}, [
      ['abe', 'Wow… And how big is this?'],
      ['sun', '100,000 light-years, from one side to the other.'],
      ['sun', 'Light is the fastest thing there is. And even light needs 100,000 years to cross it!']]);
    go({demo: 'gal', ex: 'side'}, [
      ['sun', 'From the side, it is thin and flat, with a bulge in the middle.'],
      ['pluto', 'Like a giant fried egg!']]);
    go({demo: 'gal', ex: 'here', page: 'here'}, [
      ['moon', 'So where are we?'],
      ['sun', 'Right here! In a curling arm called the Orion Arm, about halfway out from the middle.'],
      ['abe', 'Wait… So we were inside the Milky Way all along?'],
      ['sun', 'Yes! You have lived in it your whole life.']]);
    go({demo: 'gal', ex: 'lap', page: 'lap'}, [
      ['sun', 'And I never sit still. I travel round the middle, and I take all of you with me!'],
      ['mars', 'One lap takes about 230 million years. Are we there yet?']]);
    go({demo: 'gal', ex: 'core', page: 'core'}, [
      ['sun', 'In the very middle hides a giant black hole. We will keep far away from that one!']]);

    go({demo: 'address', ex: 3}, [
      ['abe', 'Now, the address please! We live on Planet Earth, in the Solar System…']]);
    go({demo: 'address', ex: 5}, [
      ['sun', '…in the Orion Arm, in the Milky Way Galaxy.'],
      ['abe', 'But this is still just one part of the address…'],
      ['sun', 'Oh… You want the full directions? Okay!']]);
    go({demo: 'local', page: 'local'}, [
      ['sun', 'The Milky Way has neighbours. Together we are called the Local Group of galaxies.'],
      ['saturn', 'Andromeda is even bigger than our galaxy!']]);
    go({demo: 'address', ex: 6}, [
      ['sun', 'So here it is, your full address!'],
      ['moon', "Yes! That's much better. I will send myself a postcard."]]);

    go({shot: 'ride'}, [
      ['abe', "But we don't know much about you, Sun!"],
      ['sun', "That's easy! Let me tell you my story. But glasses first…"]]);
    go({shot: 'ride', act: 'glasses', set: {glasses: true}}, [
      ['moon', 'Right… Staying cool!']]);
    go({demo: 'cycle', shot: 'wide'}, [
      ['sun', 'This is the life cycle of a star. Stars are born, they grow old, and they change.'],
      ['sun', 'Every star starts in a cloud. Then there are two paths: one for stars like me, and one for giants.'],
      ['abe', "Let's fly there and see!"]]);

    go({demo: 'nursery', shot: 'wide'}, [
      ['', 'The bus flew into a cloud so big that light needs years and years to cross it…']]);
    go({demo: 'nursery', page: 'nursery'}, [
      ['sun', 'Welcome to a nebula. It is a star nursery, a place where stars are born!'],
      ['venus', 'So many baby stars! Shhh… do not wake them.']]);
    go({demo: 'nursery', ex: 'gas', page: 'nursery'}, [
      ['sun', 'It is made of gas and dust. The gas is mostly hydrogen, with some helium.']]);
    go({demo: 'proto', ex: 'gather', page: 'proto'}, [
      ['sun', 'Gravity pulls the gas together into a ball…']]);
    go({demo: 'proto', ex: 'spin', page: 'proto'}, [
      ['sun', '…and it begins to spin. Faster, and faster, and hotter!'],
      ['moon', 'I am getting dizzy just looking at it!'],
      ['sun', 'Now it is a baby star. We call it a protostar.']]);
    go({demo: 'pics', ex: 'born'}, [
      ['sun', 'These are pictures of real places where stars are being born.']]);
    go({demo: 'proto', ex: 'hot', page: 'proto'}, [
      ['sun', 'Its middle gets hotter and hotter. And at 15 million degrees…']]);
    go({demo: 'main', page: 'main', act: 'boom9'}, [
      ['sun', 'It starts to shine! Now it is a main sequence star.'],
      ['abe', 'Hey… That star looks just like you!'],
      ['sun', 'It is me! I am a star, and I will shine like this for billions of years.']]);

    go({demo: 'inside', page: 'sun'}, [
      ['sun', 'Do you want to see inside me? Do not worry, it does not hurt!']]);
    go({demo: 'inside', ex: 'core'}, [
      ['sun', 'In the middle is my core. It is the hottest part, and all my light is made here.']]);
    go({demo: 'inside', ex: 'rad'}, [
      ['sun', 'Then the light creeps out through the radiative zone. That takes thousands of years!']]);
    go({demo: 'inside', ex: 'conv'}, [
      ['sun', 'In the convective zone, hot gas bubbles up and sinks down, like soup in a pot.']]);
    go({demo: 'inside', ex: 'photo'}, [
      ['sun', 'This is my photosphere, the bright face you see. From here, light takes only 8 minutes to reach Earth.'],
      ['earth', 'Thank you for the sunshine!']]);
    go({demo: 'inside', ex: 'spots'}, [
      ['moon', 'You have freckles!'],
      ['sun', 'Those are sunspots. They are a little cooler, so they look dark.']]);
    go({demo: 'inside', ex: 'prom'}, [
      ['sun', 'This is a prominence, a loop of hot gas. Many Earths could fit under it!']]);
    go({demo: 'inside', ex: 'flare'}, [
      ['sun', 'And a solar flare is a sudden burst of energy. Achoo!']]);
    go({demo: 'inside', ex: 'corona'}, [
      ['sun', 'My crown is called the corona. You can see it from Earth when Moon hides me, in a total eclipse.'],
      ['moon', 'You are welcome!']]);
    go({demo: 'inside', ex: 'wind'}, [
      ['sun', 'And my solar wind blows past every planet, all the time.'],
      ['neptune', 'Brrr… I can feel it from way out here!']]);

    go({demo: 'fusion'}, [
      ['abe', 'But how do you make all that light?'],
      ['sun', 'Four tiny hydrogens squeeze together and become one helium. That is called fusion.'],
      ['sun', 'And every time, a little burst of energy comes out. That is sunshine!']]);
    go({demo: 'balance'}, [
      ['sun', 'Gravity pulls in. Fusion pushes out. They are equally strong, so I stay nice and round.']]);

    go({demo: 'giant', page: 'giant'}, [
      ['abe', 'What happens when the hydrogen runs out?'],
      ['sun', 'Then the core shrinks… and the outside starts to swell…']]);
    go({demo: 'giant', ex: 'big', page: 'giant'}, [
      ['sun', '…into a red giant! It gets bigger, cooler and redder.'],
      ['mercury', 'Eek! Will that happen to you?'],
      ['sun', 'Yes, but do not worry! Not for about 5 billion years.']]);
    go({demo: 'shell', page: 'shell'}, [
      ['sun', 'At the end, the old star gently puffs its outside away. It makes a glowing bubble!'],
      ['uranus', 'It is called a planetary nebula, but it has nothing to do with us planets.']]);
    go({demo: 'pics', ex: 'ring'}, [
      ['sun', 'Here are some real ones. In the middle of the Ring Nebula is a tiny white dot. That is the old star!']]);
    go({demo: 'pics', ex: 'wing'}, [
      ['sun', 'The Boomerang Nebula is the coldest place we know in space. Its gas is about minus 272 degrees!'],
      ['pluto', 'And I thought I was cold!']]);
    go({demo: 'dwarf', page: 'dwarf'}, [
      ['sun', 'The part that is left is a white dwarf. It is white hot, and about as big as Earth.']]);
    go({demo: 'dwarf', ex: 'spoon', page: 'dwarf'}, [
      ['sun', 'But it is extremely dense! One teaspoon of it weighs more than a truck.'],
      ['jupiter', 'Now that is a heavy spoon!'],
      ['sun', 'It cools down very, very slowly. One day it may go dark, and be a black dwarf. But no star is old enough yet!']]);

    go({demo: 'cycle', ex: 'big', shot: 'wide'}, [
      ['sun', 'Now the other path. Really massive stars do not end quietly…']]);
    go({demo: 'onion', page: 'massive'}, [
      ['sun', 'A massive star keeps squeezing. It makes carbon, then oxygen, then silicon, all in layers.'],
      ['abe', 'It looks like an onion!']]);
    go({demo: 'onion', ex: 'iron', page: 'massive'}, [
      ['sun', 'And last of all, iron. But iron gives no energy. So the fusion stops, and then…']]);
    go({demo: 'nova', shot: 'wide'}, [
      ['', 'KA-BOOOOM!!!'],
      ['abe', 'WOAAAH!!!']]);
    go({demo: 'nova', page: 'nova'}, [
      ['sun', 'That was a supernova! It can light up the sky for weeks.'],
      ['venus', 'It gets hotter than a billion degrees. And I thought I was hot!']]);
    go({demo: 'pics', ex: 'boom'}, [
      ['sun', 'This is what a supernova leaves behind: beautiful clouds, full of new stuff.']]);
    go({demo: 'pulsar', ex: 'city', page: 'pulsar'}, [
      ['sun', 'Sometimes the core is crushed into a neutron star. It is heavier than me, but only as big as a city!']]);
    go({demo: 'pulsar', page: 'pulsar'}, [
      ['sun', 'It spins very fast and sends out radio waves, like a lighthouse. Then we call it a pulsar.'],
      ['moon', 'Blip… blip… blip…']]);
    go({demo: 'hole', shot: 'wide'}, [
      ['sun', 'And the heaviest stars of all leave behind… a black hole.']]);
    go({demo: 'hole', page: 'hole'}, [
      ['sun', 'Its gravity is so strong that even light cannot get out. So nobody can see it!'],
      ['abe', 'Then what is that glow?'],
      ['sun', 'That is gas falling in. It gets super hot and gives off X-rays. That is how we find black holes.'],
      ['mars', 'Um… Can we please drive the other way?']]);

    go({demo: 'colours'}, [
      ['sun', 'Phew! Now look at these. The colour of a star tells you how hot it is.'],
      ['sun', 'Red is hot. Yellow is hotter. And blue is the hottest!'],
      ['moon', 'That is the opposite of the taps in my bathroom!']]);
    go({demo: 'sizes', ex: 'sun'}, [
      ['sun', 'Stars come in many sizes too. This is me. More than 100 Earths fit across my face.'],
      ['abe', 'You are the biggest star!'],
      ['sun', 'Haha! Oh no, Abe. Watch this…']]);
    go({demo: 'sizes', ex: 'rigel', page: 'sizes'}, [
      ['sun', 'This is Rigel, a blue supergiant. I am that tiny dot next to it!']]);
    go({demo: 'sizes', ex: 'betel', page: 'sizes'}, [
      ['sun', 'And this is Betelgeuse, a red supergiant. If it sat in my place, it would swallow Earth and Mars!'],
      ['mars', 'Hey! Not me!']]);
    go({demo: 'atoms', ex: 'first'}, [
      ['abe', 'What are stars made of?'],
      ['sun', 'Mostly hydrogen and helium. They are the simplest elements.']]);
    go({demo: 'atoms'}, [
      ['sun', 'Then stars cook them into new ones: carbon, nitrogen, oxygen, iron…'],
      ['sun', 'The oxygen you breathe and the iron in your blood were made inside stars, long ago.'],
      ['abe', 'So… we are made of stardust?!'],
      ['sun', 'Yes, you are. Every one of you!']]);
    go({demo: 'ages'}, [
      ['moon', 'How old are you, Sun?'],
      ['sun', 'Stars have ages, just like people. A protostar is a baby, and a white dwarf is very, very old.']]);
    go({demo: 'ages', ex: 'bar'}, [
      ['sun', 'I am about 4.6 billion years old. That is about halfway through my life.'],
      ['abe', 'So cool, Sun! Happy young days of your life!']]);

    go({demo: 'gal', ex: 'home', shot: 'wide'}, [
      ['sun', 'So, who can tell me: where is the Milky Way?'],
      ['', 'It is all around us. It is our home!']]);
    go({shot: 'ride', act: 'cheer9'}, [
      ['sun', 'Thanks, Abe! What else do you want to know?'],
      ['moon', 'Tell me how you got your name!'],
      ['sun', 'You mean, how the solar system got its name?'],
      ['abe', 'Not only that. We want all the names!'],
      ['moon', 'And their reasons!'],
      ['', 'How did the solar system get its name? Find out in Chapter 10!']]);
  }
});
