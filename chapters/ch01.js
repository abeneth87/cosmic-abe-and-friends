// Chapter 1: Finding Pluto. Each chapter file calls defineChapter with its story.
// scene(place, party, lines, options): party = who walks with Abe; a line is [speaker, text], or ['', narration].
defineChapter(1, {
  title: 'Finding Pluto',
  blurb: 'Pluto has not come to play for 3 days. Abe and Moon walk the space road to find him.',
  endTitle: 'To be continued…',
  endText: 'Next time on Galaxy News: is Jupiter really fat? Find out in Chapter 2.',
  learn: [
    'Planets are very far away from each other.',
    'Each one lives in its own place, in the same order from the Sun every time.',
    'Mercury, Venus, Earth and Mars are made of rock.',
    'Jupiter, Saturn, Uranus and Neptune are mostly gas and liquid.',
    'Pluto is a dwarf planet, far out with its little friends.'
  ],
  build(scene, P, name){
    const {P0, P1, P2, P3, P4} = P;
    scene('home', ['abe'], [['abe', 'Hey… I am Abe!']], {wave: 'abe', start: true});
    scene('home', P0, [['abe', 'Hey Moon! Why are you jumping through the window? What happened?']], {act: 'moonJump'});
    scene('home', P0, [
      ['moon', "Didn't you know?! Pluto hasn't come to play with us in the last 3 days!! Do you know where he is?"],
      ['abe', "I don't know… Maybe Earth knows. He lives just across from my house. Let's go see him!"]]);
    scene('earth', P0, [
      ['', 'Earth was already outside, waiting for someone…'],
      ['abe', 'Hey Earth! Did you see Pluto in the last 3 days?'],
      ['earth', "I haven't seen Pluto recently…"],
      ['abe', 'Can you tell us who could know about him?'],
      ['earth', 'I think the Sun, our King, knows. You can ask him.'],
      ['abe', "How do we reach the King's castle?"]]);
    scene('earth', P0, [['earth', 'Just follow the milestone. It is 1 Astronomical Unit (1 AU) from me…']], {cam: 'sign'});
    scene('earth', P0, [
      ['abe', 'Thanks Earth!! Can you come along with us?'],
      ['earth', 'I am waiting for my twin to come. She will be here any minute…'],
      ['abe', 'Okay… Bye Earth!'],
      ['earth', 'Bye… See you soon!'],
      ['moon', "Let's follow this road to the castle!"]]);
    scene('sun', P0, [
      ['', 'Abe and Moon walked together for the next few minutes, and reached the castle…'],
      ['abe', 'Hey Moon… I forgot to bring the cooling glasses!'],
      ['moon', 'No problem. I have an extra pair!']], {near: true});
    scene('sun', P0, [
      ['abe', 'Thanks Moon! So thoughtful of you.'],
      ['moon', 'Yeah! We should stay cool…']], {act: 'glasses', near: true, keep: {near: true}});
    scene('sun', P0, [
      ['', "Inside the Sun's castle…"],
      ['abe', 'Hello, your majesty! Greetings of the day!!!'],
      ['moon', 'You look cool with the glasses…'],
      ['sun', 'Thanks! You both look cool too.'],
      ['sun', 'What is the purpose of your visit?'],
      ['abe', 'We are looking for Pluto.'],
      ['moon', 'Have you seen him?'],
      ['sun', "I haven't seen him in a long time…"],
      ['sun', 'Maybe Mercury knows. He is just around the corner…'],
      ['abe', 'Thanks, your majesty!!'],
      ['sun', 'Welcome! Okay, off you go. I have work to do…'],
      ['moon', 'Thank you!']]);
    scene('mercury', P0, [['abe', 'Hey Mercury!! Can you come down from your stone house?']]);
    scene('mercury', P0, [
      ['moon', 'Wow! That was super fast…'],
      ['mercury', 'I know that I am fast… Tell me, buddy!'],
      ['moon', 'Yeah! You should slow down…'],
      ['abe', 'You need to be careful too. Look at the band-aids all over your face!'],
      ['abe', 'Speaking of which! Have you seen Pluto?'],
      ['moon', 'The Sun told us that you might know.'],
      ['mercury', 'The last time I saw him, he was with Mars and the bigger planets.'],
      ['abe', 'Super! Where is Mars now?'],
      ['mercury', "I don't know… Mars is too far from me."],
      ['moon', 'Abe, I think Venus knows.'],
      ['abe', "Yeah Moon, you are right! Let's walk to Venus's house."],
      ['mercury', "Hey, can I join too? It's boring being here all the time…"],
      ['moon', 'Sure, Mercury!']], {act: 'mercuryZip'});
    scene('venus', P1, [
      ['', 'Mercury ran ahead, while Abe and Moon walked together and reached the house of Venus…'],
      ['abe', 'Hey Venus! We heard from Earth earlier…'],
      ['moon', '…that he is waiting for you!'],
      ['abe', 'You look bright and yellow. Are you alright? And why are you spinning backwards?'],
      ['venus', 'Yeah, I am good. Just spinning backwards in time…'],
      ['moon', 'Oh… okay. So strange. Anyway…'],
      ['venus', "Duhh. That's my routine exercise!"],
      ['abe', 'Can you tell us about Mars and Pluto, and where they are?'],
      ['venus', "Sure, but I am already running late. Come walk with me to my brother's house."],
      ['venus', 'I will tell you on the way…']]);
    scene('earth', P2, [
      ['', 'Venus, Abe and Moon walked together and reached the house of Earth…'],
      ['venus', 'Earth… come out!'],
      ['venus', "Now show us the way to Mars's home!"]]);
    scene('mars', P3, [
      ['', "At Mars's house…"],
      ['abe', 'Hey Mars!'],
      ['mars', 'Yes, Earth… What do you want?'],
      ['abe', 'Why are you so angry, Mars?'],
      ['mars', 'I am angry at Earth. Not at you, Abe.'],
      ['earth', "Why? What happened? I didn't do anything to you!"]]);
    scene('mars', P3, [
      ['mars', 'Yes you did! You keep sending rovers and toys to my surface!'],
      ['earth', "What's wrong with that? It's just to keep you busy, like Moon."],
      ['moon', 'I get lots of toys from Earth too!'],
      ['mars', 'Hmm… But I am already filled with lots of storms and dust…'],
      ['abe', 'Guys… guys… Can we discuss this later?'],
      ['earth', 'Yeah, Mars. I am sorry about the toys and rovers.'],
      ['abe', 'Can you tell us where Pluto is?'],
      ['mars', 'He is beyond the house of Neptune…'],
      ['abe', 'Super cool! Can you take us there?'],
      ['earth', 'Yes Mars, I have never been to his house…'],
      ['moon', 'Pretty please…'],
      ['mars', 'Okay… fine. But it is really far, across the smoky place…'],
      ['abe', 'How far??'],
      ['mercury', 'Not a problem. I will run ahead, faster!'],
      ['venus', "No hurry. Let's walk together."],
      ['mars', 'Alright. It is going to be rough and full of smoke…']], {act: 'rover'});
    for (const [k, greet, reply] of [
      ['jupiter', 'Hey Jupiter!', 'Hey guys! Where are you going?'],
      ['saturn', 'Hey Saturn! Beautiful rings you have!', 'Thanks Abe! Where are you going?'],
      ['uranus', 'Hey Uranus! You are still rolling on your side!', "Yeah, that's my thing! Guys, where are you going?"],
      ['neptune', 'Hey Neptune! Still cold and shivering, I see…', "Yeah… It's freezing all the time! Where are you going?"]]){
      const nm = name(k);
      scene(k, P4, [
        ['abe', 'How far are we, Mars?'],
        ['moon', 'Are we near yet?'],
        ['mars', (k === 'neptune' ? 'Almost there! ' : '') + 'We are near ' + nm + '…'],
        ['abe', greet],
        [k, reply],
        ['mars', 'We are going to Pluto.'],
        [k, 'Oh! You carry on. Just say hi to him for me.'],
        ['abe', 'Sure, will do! Bye ' + nm + '!'],
        [k, 'Bye all…']], {smoke: true, keep: {smoke: true}});
    }
    scene('pluto', P4, [
      ['', 'Finally… everyone reaches the home of Pluto. The smoke has cleared and it is pleasant now.'],
      ['mars', 'Pluto… Are you there?'],
      ['mercury', 'Hey buddy… Come out!']]);
    scene('pluto', P4, [
      ['pluto', 'Hey guys!! Welcome to my home!'],
      ['abe', 'Hey Pluto! Thanks for having us!'],
      ['pluto', 'Do you want to see my home from the air? Here is a film!', 'pluto'],
      ['abe', 'Wow! You have mountains made of ice!', 'pluto'],
      ['pluto', 'A robot flew past me and took the photos. I said cheese!', 'pluto'],
      ['moon', 'Hey… Where have you been for the last 3 days?'],
      ['venus', 'Yeah… We were worried about you…'],
      ['pluto', 'Oh!! I am all good!'],
      ['abe', "Why didn't you come to play with us?"],
      ['earth', 'Yeah… Did you ever think about that?'],
      ['moon', 'Hmmm… Are you playing alone?'],
      ['pluto', 'No, no… I have my little friends!'],
      ['mars', 'What? We thought that was us…'],
      ['abe', 'Who are your little friends?'],
      ['venus', 'Little friends?? Who are they?']], {act: 'plutoOut'});
    scene('pluto', P4, [
      ['pluto', 'They are Eris… Haumea… Makemake… and Ceres!'],
      ['abe', "Oh!! That's cool!!"],
      ['moon', 'Can we meet them?'],
      ['earth', 'Can we meet them?'],
      ['venus', 'Can we meet them?'],
      ['pluto', 'I will introduce them later. You go ahead and enjoy your time.'],
      ['abe', 'But… we miss you. Come play with us!'],
      ['earth', 'Yeah… come!'],
      ['pluto', 'No guys! I am their best friend now. You run along and play with the others.'],
      ['abe', 'Who are the others?'],
      ['moon', 'We only know you, little one.'],
      ['pluto', 'Guys… you have bigger planets than me. And you call me a dwarf all the time.'],
      ['abe', "No we don't!!"],
      ['earth', 'I meant you are cute and little. Never a dwarf!'],
      ['pluto', 'Okay then… Tell me. How do you compare me and BIG Jupiter?']], {act: 'friends', keep: {friends: true}});
    scene('pluto', P4, [['jupiter', 'Did you just call me BIG and FAT?!']], {act: 'jupiterVisit', friends: true});
    scene('news', P4, [
      ['', 'Tonight on Galaxy News!!'],
      ['', 'Pluto calls Jupiter FAT!! Is he really fat? Find out in tonight\'s segment…']], {cam: 'tv', tv: 'fat', friends: true, keep: {cam: 'tv', tv: 'fat', friends: true}});
  }
});
