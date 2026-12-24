// Chapter 11: What is a constellation?
// loc 'greece' again (see Chapter 10). demo 'con' is the star theatre: ex picks the star picture (see FIG11 and chapters/ch11/sky.js). guest is a dressed-up friend who presents it.
// area 'week' is the parade of the seven days: ex is the friend whose day it is.
{
const Z = (title, dates, star, hindi, tamil) => ({tag: 'ZODIAC', title, points: ['The Sun is here: ' + dates, 'Brightest star: ' + star, 'Hindi: ' + hindi + ' · Tamil month: ' + tamil]});
const DAY = (title, latin, eng, hindi, tamil) => ({tag: 'DAY OF THE WEEK', title, points: [latin, eng, 'Hindi: ' + hindi, 'Tamil: ' + tamil]});
defineChapter(11, {
  title: 'What Is a Constellation?',
  blurb: 'Meet the friends behind the days and months. Then sit back in the star theatre and watch bears, lions and heroes light up the sky!',
  start: {moonOut: true, mercuryDown: true, plutoOut: true, friends: false, earthAway: false, aside: true, busHere: true, doorOpen: false, plutoIn: true, jupiterIn: true, marsIn: true, all: true, fly: true, glasses: true, backstage: true, dressed: true},
  endTitle: 'To be continued…',
  endText: 'Is a shooting star hitting our bus? Find out in Chapter 12!',
  learn: [
    'The seven days are named after the Sun, the Moon and the five planets that people could see.',
    'Some months are named after gods, two after Roman rulers, and the last four are just numbers!',
    'A constellation is a group of stars that makes a picture. There are 88 of them.',
    'The stars in a constellation are not really next to each other. Some are much farther away.',
    'The Pole Star always shows you where north is.',
    'The Sun seems to travel through 13 constellations in a year. The zodiac uses only 12.',
    'NASA did not change anybody\'s star sign. Astrology is not a science.',
    'When you look at Sagittarius, you are looking at the middle of the Milky Way.'
  ],
  places: {
    sun: DAY('Sunday', 'Latin: Solis, the day of the Sun', 'English: Sun\'s day', 'Ravivar', 'Nyayiru'),
    moon: DAY('Monday', 'Latin: Lunae, the day of the Moon', 'English: Moon\'s day', 'Somvar', 'Thingal'),
    mars: DAY('Tuesday', 'Latin: Martis, the day of Mars', 'English: the day of Tiw, a god of war', 'Mangalvar', 'Sevvai'),
    mercury: DAY('Wednesday', 'Latin: Mercurii, the day of Mercury', 'English: the day of Woden', 'Budhvar', 'Budhan'),
    jupiter: DAY('Thursday', 'Latin: Jovis, the day of Jupiter', 'English: the day of Thor', 'Guruvar', 'Viyazhan'),
    venus: DAY('Friday', 'Latin: Veneris, the day of Venus', 'English: the day of Frigg', 'Shukravar', 'Velli'),
    saturn: DAY('Saturday', 'Latin: Saturni, the day of Saturn', 'English: Saturn\'s day', 'Shanivar', 'Sani'),
    con: {tag: 'THE WORD', title: 'Constellation', points: ['A picture made by joining stars', 'From Latin words for "stars together"', 'There are 88 in the whole sky']},
    pole: {tag: 'FIND YOUR WAY', title: 'The Pole Star', points: ['Its name is Polaris', 'It stays almost still all night', 'Face it, and you are looking north']},
    sextant: {tag: 'FIND YOUR WAY', title: 'Sextant', points: ['Measures how high a star is', 'Tells sailors where they are', 'Sailors still learn to use it']},
    uma: {tag: 'STAR PICTURE', title: 'The Great Bear', points: ['Also called Ursa Major', 'Seven bright stars make the Big Dipper', 'In India: the Saptarishi, seven wise men']},
    umi: {tag: 'STAR PICTURE', title: 'The Little Bear', points: ['Also called Ursa Minor', 'The Pole Star is the tip of its tail']},
    boo: {tag: 'STAR PICTURE', title: 'The Herdsman', points: ['Also called Boötes. Say it: boh-OH-teez', 'His star Arcturus is orange and very bright']},
    crb: {tag: 'STAR PICTURE', title: 'The Northern Crown', points: ['Also called Corona Borealis', 'Seven stars in a half circle']},
    lyr: {tag: 'STAR PICTURE', title: 'The Lyre', points: ['Also called Lyra', 'Vega is one of the brightest stars of all']},
    cyg: {tag: 'STAR PICTURE', title: 'The Swan', points: ['Also called Cygnus', 'It flies along the Milky Way', 'Deneb is the star in its tail']},
    aql: {tag: 'STAR PICTURE', title: 'The Eagle', points: ['Also called Aquila', 'Altair, Vega and Deneb make the Summer Triangle']},
    aur: {tag: 'STAR PICTURE', title: 'The Charioteer', points: ['Also called Auriga', 'Capella means little goat']},
    ori: {tag: 'STAR PICTURE', title: 'Orion, the Hunter', points: ['Three stars in a row make his belt', 'Red Betelgeuse and blue Rigel']},
    eri: {tag: 'STAR PICTURE', title: 'The River', points: ['Also called Eridanus', 'It ends at the bright star Achernar']},
    hya: {tag: 'STAR PICTURE', title: 'The Water Snake', points: ['Also called Hydra', 'The biggest of all 88 constellations']},
    arg: {tag: 'STAR PICTURE', title: 'The Ship Argo', points: ['So big that it was cut into pieces', 'Now: the Keel, the Stern and the Sails', 'Canopus is the second brightest star at night']},
    cen: {tag: 'STAR PICTURE', title: 'The Centaur', points: ['Half human, half horse', 'The nearest star to the Sun is here: Proxima Centauri']},
    cru: {tag: 'STAR PICTURE', title: 'The Southern Cross', points: ['Also called Crux', 'The smallest of all 88 constellations', 'It is on the flag of Australia']},
    tri: {tag: 'STAR PICTURE', title: 'The Triangle', points: ['Also called Triangulum', 'Just three stars, like the Greek letter delta']},
    path: {tag: 'THE WORD', title: 'Zodiac', points: ['The ring of star pictures behind the Sun', 'The Sun\'s path has a name: the ecliptic']},
    cap: Z('Capricorn, the Sea-Goat', '19 January to 15 February', 'Deneb Algedi', 'Makara', 'Thai'),
    aqr: Z('Aquarius, the Water Carrier', '16 February to 11 March', 'Sadalsuud', 'Kumbha', 'Masi'),
    psc: Z('Pisces, the Fishes', '12 March to 18 April', 'Eta Piscium', 'Meena', 'Panguni'),
    ari: Z('Aries, the Ram', '19 April to 13 May', 'Hamal', 'Mesha', 'Chittirai'),
    tau: Z('Taurus, the Bull', '14 May to 19 June', 'Aldebaran', 'Vrishabha', 'Vaigasi'),
    gem: Z('Gemini, the Twins', '20 June to 20 July', 'Pollux', 'Mithuna', 'Aani'),
    cnc: Z('Cancer, the Crab', '21 July to 9 August', 'Al Tarf', 'Karka', 'Aadi'),
    leo: Z('Leo, the Lion', '10 August to 15 September', 'Regulus', 'Simha', 'Aavani'),
    vir: Z('Virgo, the Maiden', '16 September to 30 October', 'Spica', 'Kanya', 'Purattasi'),
    lib: Z('Libra, the Scales', '31 October to 22 November', 'Zubeneschamali', 'Tula', 'Aippasi'),
    sco: Z('Scorpius, the Scorpion', '23 to 29 November', 'Antares', 'Vrishchika', 'Karthigai'),
    oph: {tag: 'THE FORGOTTEN ONE', title: 'Ophiuchus, the Snake Holder', points: ['Say it: off-ee-YOO-kus', 'The Sun is here: 30 November to 17 December', 'Brightest star: Rasalhague']},
    sgr: Z('Sagittarius, the Archer', '18 December to 18 January', 'Kaus Australis', 'Dhanu', 'Margazhi'),
    here: {tag: 'OUR GALAXY', title: 'Where we live', points: ['In the Orion Arm', 'The Sagittarius Arm is our neighbour', 'The middle is behind the stars of Sagittarius']}
  },
  build(scene, P){
    const {P0} = P;
    const at = (loc, o, lines) => scene(loc, P0, lines, Object.assign({}, o, {keep: {demo: o.demo, page: o.page, shot: o.shot, ex: o.ex, star: o.star, area: o.area, guest: o.guest}}));
    const ride = (o, l) => at('space', o, l), hill = (o, l) => at('greece', o, l), day = (k, l) => at('greece', {area: 'week', ex: k, page: k, act: 'jump11'}, l), con = (ex, guest, l) => at('greece', {demo: 'con', ex, page: ex.toLowerCase(), guest, act: guest ? 'guest11' : undefined}, l);

    hill({cut: true, demo: 'dots'}, [
      ['', 'Previously, in Chapter 10: everybody dressed up for the Great Name Show in ancient Greece!'],
      ['', 'Chapter 11: What is a constellation?'],
      ['abe', 'Okay, Sun. What is a constellation?'],
      ['sun', 'It is a picture that people see in the stars!'],
      ['moon', 'Only stars in the Milky Way?'],
      ['sun', 'Yes! Every star you can see with just your eyes is in our Milky Way. And sometimes a planet walks through the picture too.']]);
    hill({demo: 'dots'}, [
      ['moon', 'But first, you promised to tell us about the days and the months!'],
      ['sun', 'You are right. Everybody, please come out again!']]);

    hill({area: 'week', act: 'cheer11'}, [
      ['', 'Seven friends marched out, and stood in a row.'],
      ['sun', 'Long before telescopes, people saw seven lights that move across the sky. So they made a week of seven days!']]);
    day('sun', [['sun', 'Sunday is the day of the Sun. That is me!']]);
    day('moon', [['moon', 'And Monday is Moon\'s day. That is me!'], ['moon', 'In Hindi it is Somvar. Soma is the Moon, too!']]);
    day('mars', [['mars', 'Tuesday is mine! The Romans called it the day of Mars.'], ['abe', 'Tuesday does not sound like Mars…'], ['mars', 'The English name comes from Tiw, another god of war. In Hindi I am Mangal, so it is Mangalvar!']]);
    day('mercury', [['mercury', 'Wednesday is my day! In English it is named after Woden, a wise god from the north.']]);
    day('jupiter', [['jupiter', 'Thursday is mine! In English it is the day of Thor. He throws thunder, just like me. BOOM!']]);
    day('venus', [['venus', 'Friday belongs to me. In English, it is the day of the goddess Frigg.']]);
    day('saturn', [['saturn', 'And Saturday is my day. They kept my name!'], ['abe', 'So the whole week is a parade of friends!']]);

    hill({demo: 'months', ex: 'q1'}, [
      ['sun', 'Now the months. January is named after Janus, the god of doors. He has two faces: one looks back, and one looks ahead!'],
      ['sun', 'February comes from a Roman festival of cleaning. And March is named after Mars!'],
      ['moon', 'A door, a bath and a soldier. What a funny start!']]);
    hill({demo: 'months', ex: 'q2'}, [
      ['sun', 'April may come from a word for open, because the buds open. May is named after Maia, the goddess of growing plants.'],
      ['sun', 'And June is named after Juno, the queen of the gods.']]);
    hill({demo: 'months', ex: 'q3'}, [
      ['sun', 'July is named after Julius Caesar, and August after Augustus Caesar. They ruled Rome.'],
      ['abe', 'I want a month too! Abetember!'],
      ['sun', 'Haha! September comes from septem. That means seven.']]);
    hill({demo: 'months', ex: 'q4'}, [
      ['sun', 'October comes from eight, November from nine, and December from ten.'],
      ['abe', 'Wait! December is month number twelve, not ten!']]);
    hill({demo: 'roman', ex: 'ten'}, [
      ['sun', 'Well spotted, Abe! The first Roman calendar had only ten months. It started in March, and it had 304 days.'],
      ['moon', 'But a year has 365 days!'],
      ['sun', 'Exactly. So the calendar and the seasons did not match at all!']]);
    hill({demo: 'roman', ex: 'twelve'}, [
      ['sun', 'So they added two more months, January and February. But the old number names stayed.'],
      ['abe', 'That\'s cool! But… what is a constellation?']]);

    hill({demo: 'depth', ex: 'join', page: 'con'}, [
      ['sun', 'Look up. These are just stars. Now join them with lines…'],
      ['sun', 'It is Orion, the Hunter! A constellation is a picture made of stars.']]);
    hill({demo: 'depth', ex: 'turn'}, [
      ['sun', 'But watch what happens when we look from the side!'],
      ['abe', 'The picture is gone!'],
      ['sun', 'Yes. The stars are not next to each other at all. Some are much farther away. They only look close from Earth.']]);
    hill({demo: 'globe', ex: 'all', page: 'con'}, [
      ['sun', 'Astronomers cut the whole sky into 88 constellations. So every star has a home.'],
      ['moon', 'Eighty-eight! That is a lot of pictures.']]);
    hill({demo: 'sextant', page: 'sextant'}, [
      ['sun', 'Sailors used them to find their way. With this tool, a sextant, they measured how high a star is.'],
      ['sun', 'We will need the stars too, to find our way in the Milky Way!']]);

    hill({demo: 'curtain', shot: 'wide'}, [
      ['', 'The lights went out. The sky was dark. Welcome to the Star Theatre!']]);
    con('UMa', null, [
      ['sun', 'Here comes the Great Bear! In the story, a nymph called Callisto was turned into a bear.'],
      ['abe', 'Bears do not have long tails!'],
      ['sun', 'This one does! In India, its seven brightest stars are the Saptarishi, the seven wise men.']]);
    con('UMi', null, [
      ['sun', 'And this is her son, the Little Bear. The star at the tip of his tail is the Pole Star.']]);
    hill({demo: 'pole', page: 'pole'}, [
      ['sun', 'All the other stars turn around the Pole Star, all night long. It always shows where north is.'],
      ['moon', 'So if I get lost, I follow the Little Bear\'s tail!']]);
    con('Boo', null, [
      ['sun', 'The Herdsman follows the Great Bear round the sky, with his dogs.']]);
    con('CrB', 'venus', [
      ['venus', 'Ooh, a crown! It belonged to the princess Ariadne, from the island of Crete.']]);
    con('Lyr', 'mercury', [
      ['mercury', 'I know this one! Hermes made the first lyre. That\'s me! It is a kind of small harp.'],
      ['sun', 'Later, Orpheus played it so sweetly that even the trees listened.']]);
    con('Cyg', 'jupiter', [
      ['jupiter', 'And I once turned into a swan! Look, it is flying along the Milky Way.']]);
    con('Aql', 'jupiter', [
      ['jupiter', 'This eagle is mine as well. It carried my thunderbolts!'],
      ['sun', 'The Eagle, the Swan and the Lyre each have one very bright star. Together they make the Summer Triangle.']]);
    con('Aur', null, [
      ['sun', 'This man drives a chariot. But he is also carrying a goat.'],
      ['moon', 'Of course he is. Who does not?']]);
    con('Ori', null, [
      ['sun', 'You know Orion now! Look for the three stars in his belt. They are easy to find.']]);
    con('Eri', 'neptune', [
      ['neptune', 'A river of stars! People said it was the Nile, or the Euphrates. It flows a long, long way south.']]);
    con('Hya', 'neptune', [
      ['neptune', 'Hydra, the water snake, is the biggest constellation of all.'],
      ['sun', 'In the story it had many heads, and Hercules had to fight it.'],
      ['abe', 'Phew. In the sky it has only one!']]);
    con('Arg', 'neptune', [
      ['neptune', 'All aboard the Argo! Jason sailed in it to look for the Golden Fleece.'],
      ['sun', 'It was so huge that astronomers cut it into smaller constellations.']]);
    con('Cen', null, [
      ['sun', 'This is Chiron, a centaur: half human, half horse. He was a wise and kind teacher.'],
      ['sun', 'My nearest neighbour lives here! It is a small red star called Proxima Centauri.']]);
    con('Cru', null, [
      ['sun', 'The Southern Cross is the smallest constellation. In the south, it helps people find their way.']]);
    con('Tri', null, [
      ['sun', 'And this one is… well… a triangle.'],
      ['abe', 'Haha! Somebody ran out of ideas!']]);

    hill({demo: 'path', ex: 'ring', page: 'path', guest: 'earth'}, [
      ['sun', 'Now, the famous ones! Earth goes around me once a year.'],
      ['earth', 'So I see you in front of different stars every month!'],
      ['sun', 'The star pictures behind me are called the zodiac.']]);
    con('Cap', 'saturn', [
      ['saturn', 'Capricorn: half goat, half fish! In one story, this goat gave milk to the baby Zeus.']]);
    con('Aqr', 'uranus', [
      ['uranus', 'Aquarius pours water out of a big jar. Its stars are faint, so you need a very dark sky.']]);
    con('Psc', 'venus', [
      ['venus', 'Pisces! When a monster came, Aphrodite and her son turned into fish. They tied themselves together, so nobody got lost.']]);
    con('Ari', 'mars', [
      ['mars', 'Aries, the ram with the golden wool! He carried two children away from danger.']]);
    con('Tau', 'venus', [
      ['venus', 'Taurus, the bull. See his red eye? That is the star Aldebaran.'],
      ['sun', 'And the Seven Sisters ride on his back!']]);
    con('Gem', 'mercury', [
      ['mercury', 'Gemini, the twins Castor and Pollux. They loved each other so much that they never wanted to be apart.'],
      ['moon', 'Just like Abe and me!']]);
    con('Cnc', null, [
      ['moon', 'Cancer, the crab. Pinch, pinch! It pinched Hercules on the toe.'],
      ['sun', 'It is small and faint, so it is hard to find.']]);
    con('Leo', null, [
      ['sun', 'Leo, the lion! No arrow could go through his skin. His brightest star is Regulus, the little king.']]);
    con('Vir', 'ceres', [
      ['ceres', 'Virgo is holding wheat! I like her. The bright star in the wheat is called Spica.'],
      ['sun', 'She is very big. I need about 45 days to pass her!']]);
    con('Lib', null, [
      ['sun', 'Libra is a pair of scales, for being fair. It is the only one in the zodiac that is not alive.']]);
    con('Sco', 'pluto', [
      ['pluto', 'Scorpius, the scorpion! It chased Orion. So they were put on opposite sides of the sky.'],
      ['sun', 'When one of them rises, the other one goes to bed!']]);
    con('Oph', 'pluto', [
      ['pluto', 'And who is this? He is holding a giant snake!'],
      ['sun', 'Ophiuchus. In the story he was Asclepius, the best doctor in the world. Doctors still use a snake on a stick as their sign.'],
      ['abe', 'I never heard of him! Is he in the zodiac?'],
      ['sun', 'I pass in front of him every December. But when the zodiac was made, he was left out.']]);
    con('Sgr', 'jupiter', [
      ['jupiter', 'And Sagittarius, the archer. His arrow points almost at the middle of our Milky Way!']]);

    hill({demo: 'path', ex: 'thirteen'}, [
      ['moon', 'So there are thirteen, not twelve?'],
      ['sun', 'Yes. About 3,000 years ago, the Babylonians had twelve months. So they picked twelve pictures, and left one out.']]);
    hill({demo: 'path', ex: 'wobble', guest: 'earth'}, [
      ['sun', 'And there is one more thing. Earth wobbles, very slowly, like a spinning top.'],
      ['earth', 'One wobble takes me 26,000 years. I am not dizzy at all!'],
      ['sun', 'So the dates have moved by about a month since then.']]);
    hill({demo: 'board', ex: 'dates', shot: 'wide'}, [
      ['sun', 'Old dates on the left. The real me on the right!'],
      ['abe', 'Did NASA change my star sign?'],
      ['sun', 'No! NASA studies astronomy. Star signs belong to astrology, and that is not a science.']]);
    hill({demo: 'board', ex: 'names', shot: 'wide'}, [
      ['sun', 'In India, people know the same twelve pictures!']]);

    hill({area: 'temple', act: 'cheer11', set: {backstage: false}}, [
      ['abe', 'Thank you, ancient Greece! That was the best show ever.'],
      ['sun', 'Can we go now? The Milky Way is waiting!'],
      ['jupiter', 'Everybody on the bus!']]);
    ride({cut: true, shot: 'ride', act: 'cheer9'}, [
      ['moon', 'Wheeee! Here we go again!']]);
    ride({demo: 'gal', ex: 'here', page: 'here'}, [
      ['abe', 'So, where is the solar system in all this?'],
      ['sun', 'Here, in the Orion Arm. And when you look at the Archer, you look right at the middle of the galaxy.'],
      ['abe', 'Oh! That\'s cool. Now we know all the directions, thanks to you, Sun!']]);
    ride({shot: 'ride'}, [
      ['moon', 'Yeah! Let\'s go to the Milky Way!']]);
    ride({demo: 'meteor', shot: 'wide'}, [
      ['', 'But suddenly…'],
      ['pluto', 'Um… what is THAT?!'],
      ['', 'Is a shooting star hitting our bus? Find out in Chapter 12!']]);
  }
});
}
