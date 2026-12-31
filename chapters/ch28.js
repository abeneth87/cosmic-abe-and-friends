// Chapter 28: what is a black hole?
// It starts where Chapter 27 ended (loc 'roll27', on the rolling stone houses) and flies on (loc 'space').
// loc 'deck28' is the lookout with the fence. Flags: hole 1 far / 2 middle / 3 near, gas, jet, tags, edge, ask (1..6: how many questions are ticked, plus one), toy 1..3 (the toy rocket falls in), neb (the pink cloud of Chapter 29).
// loc 'play28' is the Sun's playground. Flags: tr 1..3 (trampoline), wgh 1..5 (the scale), beam 1..3 (light), sqz 1..3 (squeezing machine), star 1..3, size 1..4, solar 1..2, gal 1..2, dance 1..2, dish. Everything is drawn by code in index.html (ch28.part.js).
defineChapter(28, {
  title: 'What Is a Black Hole?',
  blurb: 'Follow the Sun to a safe lookout next to a black hole! Bounce on bendy space, step on a silly scale, and send a toy rocket over the edge of no return.',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, suit: false, party: false, X: 0, hs: 4, wheels: true, sp: 4, bus: 4, sit: true, wear: '', hole: 0, gas: false, jet: false, tags: false, edge: false, ask: 0, toy: 0, neb: false, tr: 0, wgh: 0, beam: 0, sqz: 0, star: 0, size: 0, solar: 0, gal: 0, dance: 0, dish: false},
  endTitle: 'To be continued…',
  endText: 'A pink cloud is glowing far away in space. What is it? Find out in Chapter 29: What Is a Nebula?',
  learn: [
    'A black hole is a lot of stuff squeezed into a very small place. Its gravity is so strong that not even light can get out.',
    'The edge is called the event horizon. It is not a wall. It is the line of no return.',
    'Some black holes are born when a giant star dies in a huge explosion, a supernova.',
    'The biggest ones are as heavy as millions or billions of Suns. How they grew so big is still a mystery.',
    'A black hole is not a vacuum cleaner. Far away, its gravity is like the gravity of any other thing that is just as heavy.',
    'Our Sun will never turn into a black hole. It is not heavy enough.',
    'In the middle of our galaxy sits Sagittarius A*. It is as heavy as about 4 million Suns, and 26,000 light-years away.',
    'We find black holes by hot glowing gas, by fast jets, and by stars that circle around something dark.',
    'In 2019, people showed the first picture of a black hole. Radio dishes all around the Earth worked together.'
  ],
  places: {
    ring:   {tag: 'LOOK UP', title: 'A ring of light', points: ['The stars behind it look bent', 'The middle is black', 'It is really very far away']},
    near:   {tag: 'HOW FAR?', title: 'The nearest one we know', points: ['It is called Gaia BH1', 'More than 1,500 light-years away', 'So we are safe']},
    look:   {tag: 'SAFE PLACE', title: 'The lookout', points: ['We stay behind the fence', 'Far away, it cannot hurt us', 'Real people have never been to one']},
    ask:    {tag: 'BE CURIOUS', title: 'Five big questions', points: ['What? Where from?', 'What if you fall in?', 'Are we safe? How do we know?']},
    bend:   {tag: 'REMEMBER?', title: 'Bendy space', points: ['Heavy things bend space', 'Heavier: a bigger dip', 'Mister Einstein’s idea, 1915']},
    name:   {tag: 'A GOOD NAME', title: 'Black hole', points: ['Black: no light comes out', 'The name got famous in 1967', 'It is not really a hole!']},
    scale:  {tag: 'STEP ON!', title: 'How heavy is Abe?', points: ['Earth: 30 kg', 'Moon: 5 kg, Jupiter: 76 kg', 'Abe stays the same. The pull changes!']},
    light:  {tag: 'FASTEST OF ALL', title: 'Even light is caught', points: ['Nothing is faster than light', 'Heavy things bend its path', 'Too close to a black hole: gone!']},
    squeeze:{tag: 'SQUEEZE!', title: 'Very, very small', points: ['The Sun: a ball only 6 km wide', 'The Earth: as small as a marble', 'Just a game. It will not happen!']},
    edge:   {tag: 'NO WAY BACK', title: 'The event horizon', points: ['It is the edge of a black hole', 'It is not a wall', 'Inside, nothing can come back out']},
    born:   {tag: 'BOOM!', title: 'How one is born', points: ['A giant star runs out of fuel', 'Its middle falls in on itself', 'The outside explodes: a supernova']},
    sizes:  {tag: 'S, M, XL', title: 'Three sizes', points: ['Small: 3 to about 100 Suns', 'Medium: very rare', 'Extra large: millions or billions of Suns']},
    toy:    {tag: 'JUST A TOY', title: 'Falling in', points: ['The front is pulled more than the back', 'So it gets long and thin', 'Scientists call it spaghettification!']},
    swap:   {tag: 'WHAT IF?', title: 'Sun out, black hole in', points: ['Just as heavy as the Sun', 'The planets stay on their roads', 'But it gets dark and icy']},
    home:   {tag: 'OUR GALAXY', title: 'Sagittarius A*', points: ['Say it: Sagittarius A-star', 'As heavy as about 4 million Suns', '26,000 light-years from home']},
    gas:    {tag: 'CLUE 1', title: 'Hot gas and jets', points: ['Gas swirls around before it falls in', 'It gets so hot that it glows', 'Some gas shoots away in jets']},
    dance:  {tag: 'CLUE 2', title: 'Dancing stars', points: ['Stars circle something dark', 'One star needs only 16 years', 'This won a Nobel Prize in 2020']},
    photo:  {tag: 'CLUE 3', title: 'The first picture', points: ['Shown to the world in 2019', 'Radio dishes all around Earth', 'In 2022: the one in our galaxy']},
    next:   {tag: 'WHAT IS THAT?', title: 'A pink cloud', points: ['It is not a normal cloud', 'It is bigger than you can imagine', 'New stars are hiding inside…']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {page: o.page, shot: o.shot}}));
    const road = (o, l) => at('roll27', o, l), ride = (o, l) => scene('space', P0, l, Object.assign({}, o, {keep: {page: o.page, shot: o.shot, demo: o.demo}})), deck = (o, l) => at('deck28', o, l), play = (o, l) => at('play28', o, l);
    const NO = {tr: 0, wgh: 0, beam: 0, sqz: 0, star: 0, size: 0, solar: 0, gal: 0, dance: 0, dish: false, ask: 0}, only = o => Object.assign({}, NO, o);

    // ---- on the rolling houses
    road({cut: true, shot: 'sky', page: null, set: {hole: 1}}, [
      ['', 'Previously, in Chapter 27: four stone houses on wheels, a line that never stops, and a very strange ring in the sky…'],
      ['', 'Chapter 28: What Is a Black Hole?']]);
    road({shot: 'sky', page: 'ring'}, [
      ['moon', 'Who switched off that part of the sky?'],
      ['mercury', 'It was not me! I was driving.'],
      ['abe', 'And why do the stars make a ring around it?']]);
    road({page: 'ring'}, [
      ['sun', 'Ah. That, my friends, is a BLACK HOLE.'],
      ['pluto', 'Is it going to eat us?'],
      ['sun', 'No, no. It only looks near. It is very, very far away.'],
      ['mars', 'I am not scared. My knees are just… dancing.'],
      ['sun', 'Shall I show you? We will keep a safe distance.']]);
    road({page: null, act: 'cheer21', set: {sit: false}}, [
      ['abe', 'YES! Everybody on the bus!'],
      ['mercury', 'Bye-bye, houses! Keep rolling. Do not stop!']]);

    // ---- on the bus
    ride({cut: true, shot: 'wide', page: null, set: {hole: 0}}, [
      ['', 'The flying bus leaves Mercury behind. This time, the Sun shows the way.']]);
    ride({shot: 'ride', page: null, demo: 'near28'}, [
      ['abe', 'How far is it?'],
      ['sun', 'Even the nearest one we know is more than 1,500 light-years away.']]);
    ride({shot: 'ride', page: 'near', demo: 'near28'}, [
      ['pluto', 'So far! I did not even pack a toothbrush.'],
      ['earth', 'Good news: that means it is much too far away to bother us.'],
      ['moon', 'But our bus is magic. Hold on tight!']]);

    // ---- the lookout
    deck({cut: true, shot: 'wide', page: null, set: {hole: 1}}, [
      ['', 'WHOOSH! The bus lands on a lookout. It has a fence, and a sign: NOT CLOSER!']]);
    deck({shot: 'sky', page: 'look', set: {hole: 2}}, [
      ['moon', 'Oh… It is so dark. And so quiet.'],
      ['saturn', 'It has a ring. Hmm. Mine is prettier.'],
      ['earth', 'Look, the light of the stars bends all around it!'],
      ['sun', 'We stop here. At this distance, a black hole cannot hurt us.']]);
    deck({page: 'ask', set: {ask: 1}}, [
      ['abe', 'I have so many questions! I wrote them down.'],
      ['jupiter', 'Five questions? Then I need five snacks.'],
      ['sun', 'Let us go to my playground. There we can try everything out!']]);

    // ---- question 1: what is it?
    play({cut: true, shot: 'wide', page: null, set: {ask: 0, hole: 0}}, [
      ['', 'The Sun has a playground for big ideas! A swing, a slide, and a very stretchy trampoline.']]);
    play({page: 'bend', set: only({tr: 1})}, [
      ['sun', 'Question one: what is a black hole? This trampoline is space.'],
      ['moon', 'I am light. I make only a little dip.']]);
    play({page: 'bend', set: only({tr: 2})}, [
      ['jupiter', 'My turn! BOING!'],
      ['mercury', 'Whoa! That is a big dip. The ball rolls around it!'],
      ['earth', 'That is gravity. Mister Einstein had this idea in 1915.']]);
    play({page: 'name', set: only({tr: 3})}, [
      ['sun', 'And a black hole makes a dip with no way out.'],
      ['abe', 'Bye-bye, little ball…'],
      ['pluto', 'So is it a hole with nothing in it?'],
      ['sun', 'No! It is full. It is a lot of stuff in a tiny place.']]);
    play({page: 'scale', set: only({wgh: 1})}, [
      ['abe', 'Let me step on the scale. Here on Earth, I weigh 30 kilograms.']]);
    play({page: 'scale', set: only({wgh: 2})}, [
      ['moon', 'With my small pull, only 5! You could jump so high.']]);
    play({page: 'scale', set: only({wgh: 3})}, [
      ['jupiter', 'With my big pull, 76! Sorry, Abe.']]);
    play({page: 'scale', set: only({wgh: 4})}, [
      ['sun', 'And with mine, 840. As much as a cow and a pony!']]);
    play({page: 'scale', set: only({wgh: 5})}, [
      ['', 'BOING! Next to a black hole, the scale gives up.'],
      ['abe', 'But I did not eat anything!'],
      ['earth', 'You are still the same Abe. Only the pull is different.']]);
    play({page: 'light', set: only({beam: 1})}, [
      ['sun', 'Now we use a torch. Nothing is faster than light. It flies past a planet, almost straight.']]);
    play({page: 'light', set: only({beam: 2})}, [
      ['sun', 'When it flies past a star like me, it bends a little.']]);
    play({page: 'light', set: only({beam: 3})}, [
      ['moon', 'And past a black hole… it is gone!'],
      ['sun', 'If light comes too close, it can never get out again.'],
      ['abe', 'No light comes out. So that is why it is BLACK!']]);
    play({page: 'squeeze', set: only({sqz: 1})}, [
      ['mars', 'What does this machine do?'],
      ['sun', 'It squeezes! To make me a black hole, you must press me into a ball only 6 kilometres wide.'],
      ['venus', 'That is smaller than a city!']]);
    play({page: 'squeeze', set: only({sqz: 2})}, [
      ['earth', 'And me? Oh! As small as a marble!'],
      ['mercury', 'Can I play with it?'],
      ['sun', 'Do not worry. It is only a game. This will never happen to you, or to me.']]);
    deck({cut: true, shot: 'sky', page: 'edge', set: only({hole: 3, edge: true})}, [
      ['sun', 'Now look at the real one. Its edge is called the event horizon.'],
      ['neptune', 'Is it a wall?'],
      ['sun', 'No. It is a line of no return. Outside, you can still fly away. Inside, nobody can.']]);
    deck({page: 'ask', set: {hole: 1, edge: false, ask: 2}, act: 'cheer21'}, [
      ['abe', 'Question one: done!'],
      ['jupiter', 'Snack one: also done.']]);

    // ---- question 2: where do they come from?
    play({cut: true, page: 'born', set: only({star: 1, hole: 0})}, [
      ['sun', 'Question two: where do they come from? This is a giant star. It is much, much heavier than me.'],
      ['uranus', 'One day it has no more fuel…']]);
    play({page: 'born', set: only({star: 2})}, [
      ['', 'BOOM! The middle falls in. The outside explodes. This is a supernova!'],
      ['neptune', 'What a goodbye party!']]);
    play({page: 'born', set: only({star: 3})}, [
      ['sun', 'And what is left in the middle can be a new black hole.'],
      ['pluto', 'Will you do that too, Sun?'],
      ['sun', 'Never. I am too light for that. I will end as a small white star, in billions of years.'],
      ['moon', 'Phew!']]);
    play({page: 'sizes', set: only({size: 1})}, [
      ['venus', 'They come in sizes, like dresses!']]);
    play({page: 'sizes', set: only({size: 2})}, [
      ['earth', 'Small ones are as heavy as 3 to about 100 Suns. They come from giant stars.']]);
    play({page: 'sizes', set: only({size: 3})}, [
      ['saturn', 'Medium ones are very hard to find.']]);
    play({page: 'sizes', set: only({size: 4})}, [
      ['sun', 'And extra large ones sit in the middle of big galaxies. Millions or even billions of Suns!'],
      ['abe', 'How did they get so big?'],
      ['sun', 'Nobody knows for sure. Maybe you will find out one day.']]);
    deck({cut: true, page: 'ask', set: only({hole: 1, ask: 3})}, [
      ['abe', 'Question two: done!'],
      ['mars', 'Now the scary one. What happens if you fall in?']]);

    // ---- question 3: falling in
    deck({shot: 'sky', page: 'toy', set: {ask: 0, hole: 2, toy: 1}}, [
      ['sun', 'We only try this with a toy. Here is a toy rocket with a clock.'],
      ['mercury', 'Three, two, one… GO!']]);
    deck({shot: 'sky', page: 'toy', set: {toy: 2}}, [
      ['moon', 'Look! It gets longer and longer!'],
      ['sun', 'The front is pulled much more than the back.'],
      ['abe', 'It looks like a noodle!'],
      ['earth', 'Scientists really call it spaghettification.'],
      ['jupiter', 'Now I am hungry again.']]);
    deck({shot: 'sky', page: 'toy', set: {toy: 3}}, [
      ['uranus', 'Its clock is getting slower… and the toy turns red.'],
      ['sun', 'From here it seems to stop at the edge. Then it gets too dark to see.'],
      ['pluto', 'Goodbye, little rocket. You were very brave.']]);
    deck({page: 'ask', set: {toy: 0, hole: 1, ask: 4}}, [
      ['abe', 'Question three: done. I will stay behind the fence!'],
      ['earth', 'But there is one in our own galaxy. Will it swallow us all?']]);

    // ---- question 4: are we safe?
    play({cut: true, page: 'swap', set: only({solar: 1, hole: 0})}, [
      ['mars', 'A black hole is like a giant vacuum cleaner. Right?'],
      ['sun', 'Wrong! Let us play a game. I go away, and a black hole takes my place. It is just as heavy as me.']]);
    play({page: 'swap', set: only({solar: 2})}, [
      ['earth', 'I am still going around… and nobody falls in!'],
      ['mars', 'It pulls just like the Sun did. So everybody stays on the same road.'],
      ['neptune', 'But it is dark. And now you are all as cold as me!'],
      ['mercury', 'Brrr! Please come back, Sun!']]);
    play({page: 'home', set: only({gal: 1})}, [
      ['sun', 'Here I am again! And this is our galaxy, the Milky Way.'],
      ['abe', 'In the middle sits Sagittarius A-star. I remember!'],
      ['sun', 'It is as heavy as about 4 million of me.']]);
    play({page: 'home', set: only({gal: 2})}, [
      ['earth', 'And we live out here, 26,000 light-years away.'],
      ['sun', 'We go around the middle, all together. We do not fall in.'],
      ['venus', 'So we are safe, my darlings!']]);
    deck({cut: true, page: 'ask', act: 'cheer21', set: only({hole: 1, ask: 5})}, [
      ['abe', 'Question four: done! Only one is left.'],
      ['moon', 'If it is black, and space is black… how do we know it is there?']]);

    // ---- question 5: how do we know?
    deck({shot: 'sky', page: 'gas', set: {ask: 0, hole: 3, gas: true, tags: true}}, [
      ['sun', 'Like detectives! Clue one: hot gas swirls around it.'],
      ['saturn', 'Oh! NOW it has a real ring. All right, that one is pretty too.'],
      ['sun', 'It goes around so fast that it gets super hot. It glows, even in X-rays.']]);
    deck({shot: 'sky', page: 'gas', set: {jet: true}}, [
      ['mercury', 'WOW! What shoots out there?'],
      ['earth', 'Jets! They come from the gas outside, not from inside the hole.'],
      ['mercury', 'Almost as fast as light? I want a race!']]);
    play({cut: true, page: 'dance', set: only({dance: 1, hole: 0, gas: false, jet: false, tags: false})}, [
      ['sun', 'Clue two: these stars dance around… nothing?'],
      ['pluto', 'They dance with somebody who is invisible!']]);
    play({page: 'dance', set: only({dance: 2})}, [
      ['sun', 'Yes. Sagittarius A-star! It holds them all.'],
      ['earth', 'People watched these stars for many years. Look!', 'sgra'],
      ['abe', 'That star turns so fast! One trip takes only 16 years.']]);
    play({page: 'photo', set: only({dish: true})}, [
      ['sun', 'Clue three: a picture!'],
      ['earth', 'Radio dishes all around me worked together, like one giant eye.'],
      ['earth', 'In 2019 they showed the first picture of a black hole. It looks like this.', 'm87'],
      ['jupiter', 'It looks like a doughnut!'],
      ['earth', 'And in 2022 came a picture of the one in our own galaxy.']]);
    deck({cut: true, page: 'ask', act: 'cheer21', set: only({hole: 1, gas: true, ask: 6})}, [
      ['abe', 'Five questions. Five answers. HOORAY!'],
      ['jupiter', 'And zero snacks left.']]);

    // ---- the end
    deck({shot: 'sky', page: 'look', set: {ask: 0, hole: 2}}, [
      ['moon', 'I am not scared any more. It is even beautiful.'],
      ['sun', 'When you understand a thing, it is not so scary.']]);
    deck({shot: 'sky', page: null, act: 'cheer21'}, [
      ['', 'Good night, black hole. Everybody waves, and walks back to the bus.']]);
    deck({cut: true, shot: 'sky', page: 'next', set: {hole: 0, gas: false, neb: true}}, [
      ['mercury', 'Wait! What is that on the other side?'],
      ['venus', 'A pink cloud! In space! It goes so well with my dress.'],
      ['abe', 'A cloud… with little stars inside?'],
      ['', 'Find out in Chapter 29: What Is a Nebula?']]);
  }
});
