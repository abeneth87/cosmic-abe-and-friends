// Chapter 6: Who is controlling the helicopter?
// Options on the first line of a scene: ex = a floating explainer next to the helicopter, page = the info panel at the side,
// set.hp = where the helicopter is (hang = carrying Moon, demo = hovering in the middle), shot = camera (field: types, bus, door).
defineChapter(6, {
  title: 'Who is controlling the helicopter?',
  blurb: "A helicopter has picked up Moon! Earth shows how Ingenuity flies all by itself on Mars, and then a school bus comes along…",
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: true, earthAway: true, telescope: true, gift: false, suit: true, hp: 'hang', earthIn: false},
  endTitle: 'To be continued…',
  endText: 'Who is coming in the school bus? Find out in Chapter 7!',
  learn: [
    'Autonomous means it can do its job by itself, following a plan people gave it.',
    "The air on Mars is only about 1% as dense as Earth's, so Ingenuity's blades had to spin very fast: about 2,400 turns a minute.",
    'Ingenuity weighed 1.8 kg on Earth. On Mars it weighed only as much as 0.7 kg does on Earth.',
    'It was planned to fly 5 times. It flew 72 times! Its highest flight was 24 metres.',
    'It used about 350 watts to fly, like six bright 60-watt light bulbs.',
    'Its messages went to the rover, then to an orbiter, and then all the way to Earth.',
    'There are eight kinds of spacecraft: flyby, orbiter, atmospheric, lander, rover, penetrator, observatory and communications.'
  ],
  places: {
    auto:    {tag: 'NEW WORD', title: 'Autonomous', points: ['It does its job by itself', 'People on Earth send the plan first', 'Then it flies with nobody steering']},
    air:     {tag: 'INGENUITY', title: 'Thin air', points: ["Mars's air is about 1% as dense as Earth's", 'Less air to push means it is harder to fly']},
    rotor:   {tag: 'INGENUITY', title: 'Mighty blades', points: ['Two rotors, 1.2 m from tip to tip', 'About 2,400 turns a minute', 'They spin in opposite directions']},
    weight:  {tag: 'INGENUITY', title: 'Weight', points: ['1.8 kg on Earth', 'On Mars it feels like only 0.7 kg']},
    flights: {tag: 'INGENUITY', title: 'Flights', points: ['Plan: 5 flights, 3 to 5 m high', 'Really: 72 flights!', 'Highest: 24 m · Fastest: 36 km/h']},
    camera:  {tag: 'INGENUITY', title: 'Two cameras', points: ['A 13-megapixel colour camera, like in a phone', 'A black-and-white one looks down to find the way']},
    cold:    {tag: 'INGENUITY', title: 'Freezing nights', points: ['Nights in Jezero drop to about −90°C', 'A heater keeps the batteries warm']},
    battery: {tag: 'INGENUITY', title: 'Power', points: ['A small solar panel on top', 'Six lithium-ion batteries', 'About 350 watts to fly']},
    talk:    {tag: 'INGENUITY', title: 'A long-distance chat', points: ['Helicopter to rover to orbiter to Earth', 'A message takes about 4 to 20 minutes']},
  },
  build(scene, P){
    const {P0} = P;
    const jez = (o, lines) => scene('jezero', P0, lines, Object.assign({}, o, {keep: {ex: o.ex, page: o.page}}));
    const fld = (o, lines) => scene('field', P0, lines, Object.assign({}, o, {keep: {shot: o.shot, lit: o.lit}}));

    jez({cut: true}, [
      ['', "Previously, in Chapter 5: Where did Earth's robot go?…"],
      ['', 'A helicopter picked up Moon!'],
      ['', 'Chapter 6: Who is controlling the helicopter?'],
      ['moon', "Abeee! I'm flying!"],
      ['mars', 'Moon… Be careful! This place is windy…'],
      ['abe', 'Who is controlling this?']]);
    jez({page: 'auto'}, [
      ['mars', 'Nobody is steering it! It is an autonomous helicopter.'],
      ['abe', 'What is autonomous?'],
      ['mars', 'It means it can fly by itself. It is a kind of spacecraft. Humans on Earth send it a plan, and it does the rest.'],
      ['abe', 'Oh… Humans like me!']]);
    jez({act: 'earthIn', set: {earthIn: true}}, [
      ['earth', 'Did someone say my name?'],
      ['abe', 'Hey, Earth! Why did your toy run away with our telescope?'],
      ['mars', 'And put Moon down from your flying toy!']]);
    jez({act: 'moonDown', set: {hp: 'demo'}}, [
      ['earth', 'No worries. It will land him in a few seconds…'],
      ['moon', 'Phew! Again, again!'],
      ['abe', 'Cool! How did you know that? Did you write some code for it?'],
      ['mars', 'See? All this Earth does is play with his toys…'],
      ['earth', "Landing softly is one of many things it can do. Do you want to know more?"],
      ['moon', 'Count me in!'],
      ['mars', 'Hmm… Me too. I want to know why you do this.']]);

    jez({ex: 'push'}, [
      ['earth', 'This is Ingenuity. Its body is small, but its blades are mighty!'],
      ['earth', 'The blades push air down, and that pushes the helicopter up.']]);
    jez({ex: 'air', page: 'air'}, [
      ['abe', 'Why does it need such big blades?'],
      ['moon', 'Because Mars has so little air!'],
      ['earth', "Right! Mars's air is only about 1% as dense as mine. There is hardly anything to push."]]);
    jez({ex: 'rotor', page: 'rotor'}, [
      ['earth', 'So the blades are 1.2 metres wide, tip to tip, and they spin about 2,400 times every minute.'],
      ['moon', 'Woah! That is much faster than a helicopter on Earth.']]);
    jez({ex: 'weight', page: 'weight'}, [
      ['abe', 'How much does it weigh?'],
      ['mars', 'On Earth or on Mars? They are different, remember!'],
      ['earth', 'On Earth, 1.8 kg. On Mars, it feels like only 0.7 kg.']]);
    jez({ex: 'height', page: 'flights'}, [
      ['abe', 'How high can it fly?'],
      ['earth', 'We planned 5 flights, about 3 to 5 metres high.'],
      ['earth', 'But it did so well that it flew 72 times! Once it went up to 24 metres.'],
      ['abe', 'Wow! That is taller than a house!']]);
    jez({ex: 'photo', page: 'camera'}, [
      ['earth', 'It takes photos too. Smile!'],
      ['moon', 'Like a smartphone camera?'],
      ['earth', 'Yes! Its colour camera has 13 megapixels, just like many phones.']]);
    jez({ex: 'cold', page: 'cold'}, [
      ['mars', 'Remember how cold my nights are? Here it can drop to −90°C!'],
      ['moon', 'Brrr… Will it freeze?'],
      ['earth', "No. A heater keeps it warm all night, so its batteries don't get too cold."]]);
    jez({ex: 'battery', page: 'battery'}, [
      ['abe', 'Where does it get its power?'],
      ['earth', 'A small solar panel on top catches sunlight and charges six little batteries.']]);
    jez({ex: 'bulbs', page: 'battery'}, [
      ['earth', 'It needs about 350 watts to fly.'],
      ['abe', 'How much is that?'],
      ['earth', 'About as much as six bright light bulbs!']]);
    jez({ex: 'talk', page: 'talk'}, [
      ['moon', "Doesn't it get lonely?"],
      ['earth', 'It talks to me! First it calls the rover. The rover calls an orbiter, and the orbiter calls me.'],
      ['abe', 'What is a rover?'],
      ['earth', "It's the proper name for the robot you called my toy!"],
      ['earth', 'A message takes between 4 and 20 minutes, because Mars is so far away.']]);
    jez({act: 'tour'}, [
      ['earth', 'Now watch it fly!'],
      ['', 'Ingenuity made the first powered flight on another planet on 19 April 2021. Its last flight was on 18 January 2024.'],
      ['earth', 'NASA made a film of it. Look how it takes off!', 'ingenuity'],
      ['moon', 'Fly, little helicopter, fly!', 'ingenuity']]);
    jez({}, [
      ['abe', "That's a lot! But we still don't know about the rover…"],
      ['earth', "Let's take the telescope and the rover to my place."],
      ['mars', 'Yes, please do take them! Bye, guys…'],
      ['abe', 'Are you not coming with us, Mars?'],
      ['mars', "It's okay. I have got work to do. You carry on!"]]);

    scene('earth', P0, [
      ['', "Whoosh! They were all back at Earth's place."],
      ['abe', 'Hey, Earth! I am back in my normal clothes.'],
      ['moon', 'Now tell us about the rover!'],
      ['earth', 'Sure. Let me call it here…']], {cut: true, set: {earthAway: false, suit: false}});
    scene('earth', P0, [
      ['abe', "It's too big in front of the house!"]], {act: 'roverHome', set: {roverHere: true}});
    scene('earth', P0, [
      ['earth', 'Let me put the telescope here…'],
      ['moon', "Let's take the rover somewhere open. Then we can see it better."]], {act: 'scopeOff', set: {scopeOff: true}});

    fld({cut: true}, [
      ['abe', 'Yeah… Now it is better!'],
      ['earth', 'Scientists make these machines, along with me, to explore space.'],
      ['abe', 'Do they drive them?'],
      ['earth', 'They send a plan, and the rover works out the path by itself. It is autonomous too!'],
      ['abe', 'What is it called?'],
      ['earth', 'This one is Perseverance. It is a rover spacecraft that was sent to Mars.'],
      ['moon', 'Are there more kinds?'],
      ['earth', 'Yes! There are eight kinds…']]);
    fld({shot: 'types'}, [
      ['abe', 'Woah… So many!'],
      ['earth', 'Flyby, orbiter, atmospheric and lander…'],
      ['earth', 'Rover, penetrator, observatory and communications!']]);
    fld({shot: 'types', lit: [5, 7]}, [
      ['earth', 'You have met some already. Perseverance is a rover, and the James Webb telescope is an observatory.'],
      ['earth', 'I will tell you about them one by one. And I have a surprise friend who knows all about flybys!']]);
    fld({act: 'horn'}, [
      ['', 'Beep beep! Honk honk!'],
      ['moon', "What's that sound?"],
      ['abe', 'It sounds like a bus…']]);
    fld({act: 'aside', set: {aside: true}}, [
      ['earth', 'You are right! Hey, Rover… Give the bus some space.']]);
    fld({act: 'busIn', set: {busHere: true}, shot: 'bus'}, [
      ['abe', "It's a school bus!"],
      ['moon', 'Look! Somebody is peeking out of the windows…']]);
    fld({act: 'doorOpen', set: {doorOpen: true}, shot: 'door'}, [
      ['earth', 'Any guess who is in it?'],
      ['', 'Who is coming in the school bus? Find out in Chapter 7!']]);
  }
});
