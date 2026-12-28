// Chapter 17: What is on the far side of Saturn?
// loc 'space' is the flying bus; Saturn is the guide (exhibits in X9).
// loc 'night' is a balloon deck over the night side of Saturn (exhibits in X17, see index.html).
// flags: cap (the Sun wears his nightcap), sleep (the Sun is asleep).
defineChapter(17, {
  title: 'What Is on the Far Side of Saturn?',
  blurb: 'Fly behind Saturn, where the rings glow like a crown. Then float over his clouds in a balloon, on the very first night the Sun has ever seen!',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, fly: true, glasses: true},
  endTitle: 'To be continued…',
  endText: 'Why is Uranus tilted to its side? Find out in Chapter 18!',
  learn: [
    'Saturn spins once in less than 11 hours, so every side gets a day and a night.',
    'From Earth we can never see the night side of Saturn. Only a spacecraft can fly behind him.',
    'In 2006 Cassini spent 12 hours in Saturn’s shadow and found new, faint rings.',
    'Saturn’s rings light up his night, like a giant lamp.',
    'There is lightning in Saturn’s clouds. Cassini filmed it.',
    'Saturn is warm inside. A heat camera can see him glow in the dark.',
    'In winter, it is night at Saturn’s pole for about 15 years.',
    'Titan is wrapped in haze. Radar can look through it, even at night.'
  ],
  places: {
    spin:    {tag: 'ROUND AND ROUND', title: 'Day and night', points: ['Saturn spins once in less than 11 hours', 'The side near the Sun has day', 'The far side has night']},
    never:   {tag: 'HIDDEN', title: 'What Earth can see', points: ['Earth is much closer to the Sun than Saturn is', 'So we always look at his day side', 'To see his night, you must fly behind him']},
    arrive:  {tag: '1 JULY 2004', title: 'Cassini arrives', points: ['She flew up through a gap between two rings', 'She turned her big dish to the front, like a shield', 'Then she used her engine as a brake, for 96 minutes']},
    peaks:   {tag: 'RING MOUNTAINS', title: 'Walls of ice', points: ['Most of the ring is only about 10 metres thick', 'But here the ice piles up to 2.5 km', 'Photo: 2009, when the sunlight came in very low']},
    prop:    {tag: 'LOOK CLOSELY', title: 'Propellers', points: ['Tiny moons hide inside the rings', 'Each one pushes the ice away', 'That makes a shape like a propeller']},
    shadow:  {tag: '15 SEPTEMBER 2006', title: 'In Saturn’s shadow', points: ['Cassini was in the dark for about 12 hours', 'The Sun was hiding behind Saturn', 'So the rings were lit from behind']},
    newring: {tag: 'SURPRISE!', title: 'New rings', points: ['They are made of very fine dust', 'You see dust best with the light behind it', 'Try it with a sunbeam in your room!']},
    dot:     {tag: 'A TINY DOT', title: 'Hello, Earth!', points: ['More than a billion km away', 'On 19 July 2013 Cassini took another photo', 'People on Earth went outside and waved']},
    night:   {tag: 'WHERE ARE WE?', title: 'Saturn at night', points: ['We float in a balloon above the clouds', 'There is no ground down there', 'Turn the picture: can you find the pink lights in the north?']},
    arch:    {tag: 'LOOK UP!', title: 'A bridge in the sky', points: ['These are the rings, seen from Saturn', 'They shine like a lamp at night', 'The black piece is Saturn’s own shadow']},
    storm:   {tag: 'FLASH!', title: 'Lightning', points: ['Cassini took photos of it in 2009', 'It was the first lightning film from another planet', 'One storm lasted for many months']},
    glow:    {tag: 'SECRET LIGHT', title: 'Saturn glows', points: ['He is warm deep inside', 'A heat camera can see this glow', 'Thick clouds block it, so they look dark']},
    pole:    {tag: 'THE DARKEST PLACE', title: 'The pole in winter', points: ['The night lasts about 15 years', 'Cassini’s heat camera could still see the six-sided storm', 'Then comes a day that is just as long']},
    eyes:    {tag: 'THREE WAYS TO LOOK', title: 'Titan', points: ['Visible light: only orange haze', 'Infrared: light and dark land', 'Radar: hills, rivers and lakes']},
    echo:    {tag: 'HOW RADAR WORKS', title: 'Call and listen', points: ['Cassini sent radio waves to Titan', 'They bounced off the ground', 'Bats do the same thing with sound']},
    dunes:   {tag: 'MYSTERY SOLVED', title: 'Dunes on Titan', points: ['The wind makes long rows of dunes', 'The grains are dark, like coffee powder', 'Deserts on Earth have dunes like these too']},
    cook:    {tag: 'SKY KITCHEN', title: 'Where the haze comes from', points: ['Sunlight breaks up the gas high above Titan', 'The pieces join and make bigger ones', 'Slowly they fall down, like dark snow']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, ex: o.ex}}));
    const ride = (o, l) => at('space', o, l), night = (o, l) => at('night', o, l);

    ride({cut: true, demo: 'far', shot: 'wide'}, [
      ['', 'Previously, in Chapter 16: the friends found an ocean under the ice of Enceladus!'],
      ['', 'Chapter 17: What is on the far side of Saturn?']]);
    ride({shot: 'ride'}, [
      ['moon', 'Saturn, what is on your far side? I have a far side too. Nobody on Earth can see it!'],
      ['earth', 'It is true. My Moon always shows me the same face.'],
      ['saturn', 'I am different. I show everybody all my sides, because I spin so fast!']]);
    ride({demo: 'spin', page: 'spin'}, [
      ['saturn', 'I turn around once in less than 11 hours. One side has day, and the far side has night.'],
      ['sun', 'Night? What is that? I have never seen a night!'],
      ['abe', 'Never? Not even one?'],
      ['sun', 'Never! Wherever I look, it is always day.']]);
    ride({demo: 'never', page: 'never'}, [
      ['earth', 'And I have never seen your night side, Saturn. Not even with my best telescope!'],
      ['saturn', 'Of course not. You always look at my sunny side. To see my night, you must fly behind me.'],
      ['sun', 'Can we go there? Please, please, please?']]);

    ride({demo: 'arrive', page: 'arrive'}, [
      ['saturn', 'Then we follow Cassini. In 2004 she flew right through a gap between two of my rings!'],
      ['mars', 'Through the rings? Was she not afraid of the ice?'],
      ['saturn', 'She held her big dish in front of her, like a shield. Hold on tight!']]);
    ride({demo: 'peaks', page: 'peaks'}, [
      ['pluto', 'Look, mountains! Mountains on a ring!'],
      ['saturn', 'They are piles of ice, up to two and a half kilometres high. Do you see their long shadows?']]);
    ride({demo: 'prop', page: 'prop'}, [
      ['mercury', 'And what is that? Did somebody lose a propeller?'],
      ['saturn', 'Hee hee! A tiny moon is hiding in there. It pushes the ice away on both sides.']]);

    ride({demo: 'shadow', shot: 'wide'}, [
      ['', 'And then the bus flew behind Saturn, right into his shadow. It got very, very dark…']]);
    ride({demo: 'shadow', page: 'shadow'}, [
      ['moon', 'Wooow! Saturn, you are wearing a crown of light!'],
      ['saturn', 'The Sun is shining from behind me. The light comes through my rings.'],
      ['sun', 'Wait. That is MY light? It looks so beautiful from here!']]);
    ride({demo: 'shadow', ex: 'new', page: 'newring'}, [
      ['saturn', 'Cassini stayed here for 12 hours. And she found new rings that nobody knew about!'],
      ['venus', 'New rings? Why did nobody see them before?'],
      ['saturn', 'They are made of very fine dust. You can only see it with the light behind it.']]);
    ride({demo: 'dot', page: 'dot'}, [
      ['abe', 'And what is that tiny blue dot?'],
      ['earth', 'That is ME! Hello, everybody at home!'],
      ['saturn', 'In 2013 Cassini took another photo from here. And people on Earth went outside and waved at her!']]);
    ride({demo: 'dot', page: 'dot', act: 'wave17'}, [
      ['abe', 'Come on, let us all wave back!'],
      ['sun', 'But where is the night? I still want to see the night!'],
      ['saturn', 'It is right below us. Press the PURPLE button!']]);

    night({cut: true, shot: 'wide', act: 'land17', set: {cap: true}}, [
      ['', 'POOF! A giant balloon! And softly, softly, the bus came down on the night side of Saturn.']]);
    night({page: 'night'}, [
      ['sun', 'So THIS is a night! I even brought my nightcap. And I made my light very, very small.'],
      ['saturn', 'Good! Shhh. Do not wake up the clouds.'],
      ['jupiter', 'Where is the ground?'],
      ['saturn', 'There is no ground. There are only clouds, all the way down.']]);
    night({page: 'arch', shot: 'up'}, [
      ['moon', 'Look up! There is a bridge in the sky!'],
      ['saturn', 'Those are my rings. They are my night lamp! They shine brighter than a full moon on Earth.'],
      ['pluto', 'But somebody ate a piece of the bridge!'],
      ['saturn', 'That is my own shadow. It falls on the rings.']]);
    night({page: null, act: 'boom17'}, [
      ['', 'FLASH! CRASH! BOOM!']]);
    night({page: 'storm'}, [
      ['mercury', 'Aaah! What was that?'],
      ['saturn', 'Lightning! Deep in my clouds there are giant storms. Cassini even made a film of them.']]);
    night({demo: 'glow', page: 'glow'}, [
      ['neptune', 'It is so dark. How could Cassini see anything here?'],
      ['saturn', 'With her heat camera! I am warm inside, so I glow in the dark. And thick clouds look black.'],
      ['earth', 'You are a giant night light!']]);
    night({demo: 'pole', page: 'pole'}, [
      ['uranus', 'And where is your darkest place?'],
      ['saturn', 'At my pole, in winter. The night there takes about 15 years!'],
      ['abe', '15 years? I would miss a lot of breakfasts!']]);
    night({page: null}, [
      ['sun', 'I love the night. It is so quiet… and so… dark… aaah…']]);
    night({page: null, set: {sleep: true}}, [
      ['sun', 'Zzzzzz…'],
      ['abe', 'Shhh! The Sun is sleeping!'],
      ['moon', 'Good night, Sun. Let us carry him to the bus. Quietly!']]);

    ride({cut: true, demo: 'eyes', page: 'eyes'}, [
      ['saturn', 'On the way out, let us say hello to my moon Titan. He is always wrapped in orange haze.'],
      ['venus', 'Like me! Nobody can see my ground either.'],
      ['saturn', 'So Cassini looked at him in three different ways.']]);
    ride({demo: 'echo', page: 'echo'}, [
      ['saturn', 'The best way was radar. She sent radio waves down, and she listened for the echo.'],
      ['moon', 'Like a bat in the dark!']]);
    ride({demo: 'scratch', ex: 'cat'}, [
      ['saturn', 'And this is what she found. Scientists called them cat scratches.'],
      ['mars', 'Cat scratches? How big was that cat?']]);
    ride({demo: 'scratch', ex: 'dune', page: 'dunes'}, [
      ['saturn', 'It was no cat. It was the wind! They are long rows of dunes.'],
      ['earth', 'I have dunes like that in my deserts!']]);
    ride({demo: 'cook', page: 'cook'}, [
      ['jupiter', 'And who makes all that orange haze?'],
      ['saturn', 'Sunlight! High above Titan it breaks the gas into pieces. The pieces join, and become bigger and bigger.'],
      ['pluto', 'So Titan cooks his own clouds. I hope it tastes good!']]);

    ride({shot: 'ride'}, [
      ['moon', 'That was so cool about this side of Saturn! Can we go somewhere else now?'],
      ['saturn', 'Sure. Let us go!'],
      ['sun', 'Zzz… five more minutes… zzz…']]);
    ride({demo: 'uran', shot: 'wide'}, [
      ['moon', 'Hey, look at Uranus! Why is he tilted to his side?'],
      ['', 'Why is Uranus tilted to its side? Find out in Chapter 18!']]);
  }
});
