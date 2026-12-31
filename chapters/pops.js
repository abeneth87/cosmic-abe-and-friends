// Sound words for the story. One line each:
//   part of the spoken line | WORD | colour | where (a friend's name, or mid = middle of the picture) | wait in ms
// Colours: y yellow, r red, b blue, g green, p purple, o orange. Leave "where" out and it pops next to the speaker.
window.POPS = {
1: `
Why are you jumping through the window? What happened?|BOING!|r|moon|700
Hey Earth! Did you see Pluto|HEY!|y
I have an extra pair|TA-DA!|b
We should stay cool|COOL!|b
Greetings of the day|TA-DA!|y|sun
That was super fast|ZOOM!|o|mercury
Look at the band-aids|OUCH!|r|mercury
spinning backwards?|WHOOSH!|y|venus
That's my routine exercise|SPIN!|p
You keep sending rovers and toys|VROOM!|r
filled with lots of storms|WHOOSH!|o
I will run ahead, faster|ZOOM!|o
You are still rolling on your side|ROLL!|b|uranus
It's freezing all the time|BRRR!|b
Come out!|KNOCK!|y
Welcome to my home|TA-DA!|p
You have mountains made of ice|WOW!|b
They are Eris|TA-DA!|g
Did you just call me BIG and FAT|STOMP!|r`,
2: `
Yeah! Whatever! You guys|HMPH!|r
Bye all!|STOMP!|r
Why are you jumping through the window again|BOING!|r|moon|700
When they went back in time|WHOOSH!|p
Show us what|GO!|g
he started spinning|WHOOSH!|o|jupiter
Wheeee! One full spin|WHEEE!|y
he won the golden cup|HOORAY!|y|jupiter
He pulled in all the metal|CLANK!|b|jupiter
Everything is sticking to me|CLANG!|b
I will toss you|HEY!|r
bounced right off Jupiter|BOING!|r|jupiter|900
Great Red Spot|WOW!|y
Are they going to hit us|EEK!|p`,
3: `
Are they going to hit us|EEK!|p
They won't hit us|PHEW!|g
Whoa, you are too close|WHOOSH!|o
Let me catch them|GOTCHA!|g
That looks much better|TA-DA!|y
Poor Earth|OH NO!|p
smaller rocks crash into them|CRASH!|r
folded its solar panels|TAP!|b
It puffed out gas|PUFF!|b
Like a present falling|FLOP!|y
Here it comes|TA-DA!|y
A gift came floating down|BUMP!|g|mid|900`,
4: `
A gift came floating|WOW!|y|moon
Abe and Moon open the box|POP!|r|mid|700
A telescope that plays music|WOW!|p
Vroom|VROOM!|r|mid|500
playing with his robot toys|OH NO!|r
running all around your place|ZOOM!|o|mid|400
That robot is NASA|WOW!|b`,
5: `
The door slides open|WHOOSH!|b|mid
I can jump super high|BOING!|r
It fits perfectly|TA-DA!|y|abe
A sound somewhere far away|VROOM!|r|mid
Is that ice|BRRR!|b
windy dust storms|WHOOSH!|o
A space rock crashed here|CRASH!|r
the land on top fell in|CRUMBLE!|o
Wow… So big|WOW!|y
Beep! Beep! Beep|BEEP!|g|mid
That's our telescope|AHA!|y
Whirr|WHIRR!|b|mid
It's a helicopter|WOW!|p
Where are you taking me|WHEEE!|y|moon|700
Come back|OH NO!|p`,
6: `
I'm flying|WHEEE!|y
Again, again|PHEW!|g
that pushes the helicopter up|WHOOSH!|b
they spin about 2,400|WHIRR!|b
That is taller than a house|WOW!|y
Will it freeze|BRRR!|b
six bright light bulbs|DING!|y
Now watch it fly|WHIRR!|b
They were all back|WHOOSH!|p|mid
too big in front of the house|UH-OH!|r
Honk honk|HONK!|y|mid
Give the bus some space|VROOM!|r
It's a school bus|WOW!|y
Any guess who is in it|KNOCK!|p`,
7: `
A school bus stopped|SCREECH!|y|mid
Hey… It's Pluto|TA-DA!|p|pluto
gave it a big push|WHOOSH!|o
A tumbling snowman|HA HA!|b
Spend some time with us|YAY!|g
Is someone else coming now|HONK!|y
Squeeze… squeak… squeeze|SQUEAK!|p|mid|500
Hey… It's Saturn|TA-DA!|y|saturn
My rings only just fit|PHEW!|g
It goes round and round|WHOOSH!|b
squeak… POP|POP!|r|mid|700
Hey… It's Jupiter|TA-DA!|o|jupiter
A shooting star! So cool|WHOOSH!|b
rubber duck|QUACK!|y
bounced… and bounced again|BOING!|r
The bus is back again|HONK!|y`,
8: `
Something is coming|VROOM!|r
It's our Mars rover|BEEP!|g
Why is it so bright|FLASH!|y
light from the big crash|CRASH!|r
It let go… and|BOOM!|r|mid|800
Woah!!!|WOW!|y
The bus is back|HONK!|y
Hey… It's Mars|TA-DA!|o|mars
Webb is even farther|WOW!|b
Spacecraft talk to us|BEEP!|g
Hooray! Where are we going|HOORAY!|g
Everyone is here|YAY!|p`,
9: `
I am the guide for this trip|HONK!|y
We are flying|WHEEE!|y
Right on the roof|YAY!|g
A river of milk|YUM!|y
giant whirlpool of stars|WOW!|b
Staying cool|COOL!|b
Faster, and faster, and hotter|WHOOSH!|o
Now it is a main sequence star|TA-DA!|y
a sudden burst of energy|ACHOO!|r
a little burst of energy|DING!|y
KA-BOOOOM|KABOOM!|r|mid|300
WOAAAH|WOW!|y
it would swallow Ea|GULP!|r
Hey! Not me|EEK!|p
What else do you want to know|HOORAY!|g`,
10: `
Let's gooooo|WHOOSH!|b
We have a surprise|SHHH!|p
No peeking|HEE HEE!|g
I was the screen|TA-DA!|y
A trumpet sounded|TA-DAAA!|y|mid
Me first|ZOOM!|o
goddess of love and beauty|MWAH!|r
Mother Earth|TA-DA!|g
I am the god of war|CLANG!|r
I am the king of the gods|BOOM!|y
I am the god of farming|SNIP!|g
I am the god of the sky|WHOOSH!|b
I am the god of the sea|SPLASH!|b
Planet George|HA HA!|y
I am the god of the underworld|BOO!|p
I brought my friends|TA-DA!|g
Your breakfast cereal|CRUNCH!|y
No, I am not! Yes, I am|GRRR!|r
Aloha|ALOHA!|g
Sol… Solar… Oh|AHA!|y
Bravo! Bravo|BRAVO!|r|mid
Every Monday is my party|YAY!|b`,
11: `
Seven friends marched|STOMP!|r|mid
Sunday is the day of the Sun|DING!|y
Monday is Moon's day|DING!|b
Tuesday is mine|DING!|r
Wednesday is my day|ZOOM!|o
Thursday is mine|BOOM!|y
Friday belongs to me|MWAH!|r
Saturday is my day|DING!|g
Abetember|YAY!|g
December is month number twelve|HUH?|p
The picture is gone|POOF!|p
Hermes made the first lyre|PLING!|y
turned into a swan|HONK!|b
It carried my thunderbolts|ZAP!|y
A river of stars|SPLASH!|b
the water snake|HISS!|g
All aboard the Argo|AHOY!|b
Somebody ran out of ideas|HA HA!|y
half goat, half fish|BAAA!|g
Aquarius pours water|SPLISH!|b
When a monster came|EEK!|p
the ram with the golden wool|BAAA!|y
Taurus, the bull|MOOO!|r
Scorpius, the scorpion|SNAP!|r
holding a giant snake|HISS!|g
Sagittarius, the archer|TWANG!|o
the best show ever|BRAVO!|r
Here we go again|WHEEE!|y
Let's go to the Milky Way|WHOOSH!|p`,
12: `
WHOOOOSH|WHOOSH!|o|mid|200
missed us|PHEW!|g
The bus landed in a desert|BUMP!|y|mid
make a wish|ZIP!|b
Those make a very bright light|FLASH!|y
There are so many of them|WOW!|p
Gemini… the Twins|AHA!|y
THUMP|THUMP!|r|mid|600
A real meteorite|WOW!|y
It must be super hot|SSSS!|r
Good morning! Did you see|YAWN!|y
sometimes crash into each other|CRASH!|r
Long ago, big rocks hit me|OUCH!|r
The bus flew on|WHOOSH!|b|mid`,
13: `
push the tail away from me|WHOOSH!|y
so it is the comet|AHA!|g
number 3 is a meteor|FLASH!|y
BUMP! The bus landed|BUMP!|r|mid|300
I thought a comet was white|CRUNCH!|b
Look how high I can jump|BOING!|r|abe|500
comets are stinky|POOH!|g
FSSSS|FSSSH!|b|mid|200
CRRRRACK|CRACK!|r|mid|200
back to the bus! Now|RUN!|r
That was close|PHEW!|g
The dust hit it again|TICK!|y
What a lovely present|FLOP!|p
We know this one, from Chapter 8|BOOM!|r
And it fell to pieces|CRUMBLE!|o
Comets are so cool|HOORAY!|b`,
13.5: `
A picnic! A picnic|YUM!|y
what a beautiful rainbow|WOW!|p
That makes a rainbow|TA-DA!|g
Bees can see a colour|BZZZ!|y
The flower has a secret pattern|WOW!|p
FOOD! Finally|YUM!|r
It is me! Did you know it|TA-DA!|r
It was me, with my rings|TA-DA!|y
That was easy, I think|DING!|g
I ate all the fruit|BURP!|o
I am proud of you|HOORAY!|y`,
14: `
It is not a solid road|OOPS!|p
BONK! BUMP! BOING|BONK!|r|mid|400
We fell right through the ring|FLOP!|b
Saturn with ears|HA HA!|y
It is my best magic trick|POOF!|p
Gone! Only a line|POOF!|b
It landed on my moon Titan|BUMP!|o
Like in a beehive|BZZZ!|y
my ice loves to dance|TWIRL!|b
Something is hiding in that gap|EEK!|p
I want to run too|ZOOM!|o
your ring is just floating ice|AHA!|g
TWO HUNDRED AND NINETY-THREE|WOW!|y`,
15: `
Long ago a big rock hit him|BONK!|r
Like a cookie, half in chocolate|YUM!|y
Wrong way|HONK!|r
he shines brighter than|TWINKLE!|b
one… lift-off|WHOOSH!|o
it gets a push|WHEEE!|y
his parachutes opened|POOF!|p
The bus landed on Titan|FLOP!|o|mid|500
everything is orange|HOORAY!|o
minus 179 degrees|BRRR!|b
Something fell on my head|PLOP!|b
It is raining methane|SPLISH!|b
So with wings|FLAP!|g
I am a bird|FLAP!|y
a flying robot|WHIRR!|b
Tell us! Please|DRUM ROLL|r`,
16: `
water that goes SPLASH|SPLASH!|b
Then we must visit little Enceladus|AHA!|y
Giant fountains|WOW!|b
He is spraying water|WHOOSH!|b
landed in the snow|CRUNCH!|b|mid|500
It is just like home|BRRR!|b
They go up and up|WHOOSH!|b
cleaned up the craters|AHA!|r
everybody, jump|BOING!|r|saturn|600
I am still going up|WHEEE!|y
as light as a feather|BOING!|o
We made a snowman|TA-DA!|g
The bus is a submarine|SPLASH!|b|mid|400
It goes SPLASH! I am so happy|YAY!|g
Bloop|BLOOP!|b|mid|300
You never said a word|HEY!|r
So YES!|HOORAY!|y`,
17: `
I spin so fast|WHOOSH!|y
Mountains on a ring|WOW!|p
wearing a crown of light|WOW!|y
Hello, everybody at home|HELLO!|g
let us all wave back|HELLO!|b
A giant balloon|POOF!|r|mid|500
There is a bridge in the sky|WOW!|b
ate a piece of the bridge|CHOMP!|p
FLASH! CRASH! BOOM|BOOM!|y|mid|300
giant storms|CRACKLE!|b
The Sun is sleeping|SHHH!|p
cat scratches|MEOW!|o`,
18: `
WE WANT TO KNOW|PLEASE!|r
The others spin like tops|WHOOSH!|b
things bump|BUMP!|r
TICK-TOCK|TICK!|y|mid|200
The bus jumped out into the young|WHOOSH!|p|mid|400
I was such a cute baby|AWWW!|y
Behind you|EEK!|r
He fell over|FLOP!|b
CRRRACK! BOOM|BOOM!|r|mid|300
It broke the planet|OH NO!|p
Aaaaaaw|AWWW!|r|mid
two neutron stars|TWIRL!|b
They made gold|BLING!|y
That is so interesting|WOW!|g`,
19: `
A good detective needs clues|HMMM!|p
I did pull at you|TUG!|b
big hug|HUG!|r
They found a planet with a pencil|AHA!|y
they found… ME|TA-DA!|p
your birthday cake|YUM!|y
I will not eat that|YUCK!|g
WHOOSH! The bus landed on a high|WHOOSH!|b|mid|300
the dome is opening|CREAK!|o
That little dot jumped|AHA!|y
Well done, Detective Abe|BRAVO!|b
A new neighbour|HELLO!|p
Maybe it is YOU|HOORAY!|y`,
20: `
changed places again|TA-DA!|b
It becomes clouds|PLOP!|b
from cows when they burp|MOOO!|g
Excuse me|BURP!|o
becomes a diamond|BLING!|b
Press the DIAMOND button|CLICK!|r
The bus landed on an iceberg|CLINK!|b|mid|500
standing on a giant DIAMOND|WOW!|y
It is raining diamonds|TINKLE!|b
Can I eat one|CRUNCH!|r
there they were: tiny diamonds|ZAP!|y
Take your sunglasses|SIZZLE!|o
They dance all day|WHOOSH!|o
dance on my rings|LA LA!|p
There are so many kinds|SPLASH!|b`,
21: `
Yellow hats|YIPPEE!|y
And then they fall|PLOP!|b
It looks like a burger bun|YUM!|o
Splish, splash|SPLASH!|b
Balls of ice|OUCH!|b
You only need a bottle|DRIP!|b
burn holes in your hat|SSSS!|g
I have SQUARE snow|CLACK!|r
I throw MUSHBALLS|SPLAT!|o
your rings disappear|OH NO!|y
the snow goes UP first|WHOOSH!|b
rain of GLASS|CLINK!|b
The biggest umbrella|POP!|r|mid|400
TING! TANG|TING!|y|mid|200
Like a cooking pot|CLANG!|o
You can jump in it|SPLASH!|b
Best rain safari ever|HOORAY!|g`,
22: `
People have found more than 6,000|WOW!|y
take the magic bus|HONK!|y
The sea may be made of lava|BLOOP!|r
A star is very bright|FLASH!|y
When I dance around the Sun|TUG!|o
Bravo! That is the planet|BRAVO!|g
Its line makes a dip|DING!|y
A ghost planet|BOO!|p
the bus landed on a beach|WHOOSH!|b|mid|400
I am an alien world|BEEP!|g
we will bake a cake|YUM!|y
Look behind the rock|PSST!|p|mid`,
23: `
I throw the ball in front|WHOOSH!|b
At the end, one more push|PUSH!|r
Why does it always fall down|PLOP!|r
Why do people not fall off|HUH?|p
Come and jump|BOING!|b
you can hardly jump|STOMP!|o
I give them a push|WHEEE!|y
WHEEE! Again|WHEEE!|o
The parachute is open|POP!|r
We swing around Ceres|SWISH!|g
But our bus is MAGIC|ZOOM!|o
A flying crane|WOW!|y
It stands on its wheels|THUD!|b
There is a whole lake|SPLASH!|b
Everybody visits Mars|HMPH!|p`,
24: `
Ahoy! That is ME|AHOY!|b
spin you round and round|WHOOSH!|o
But there are no fish|GLUB!|b
And I am upside down|TA-DA!|y
Hold on, we go UP|ZOOM!|o
now you float|WHOOSH!|b
I can fly|WHEEE!|y
I am a ballerina|TWIRL!|p
Plop! Again|PLOP!|b
You are ready for space|HOORAY!|g
A nappy|HEE HEE!|o
LIFT-OFF|KABOOM!|r|mid|400
do not bump into it|CLICK!|b
I can turn somersaults|WHEEE!|b
I want a space hug|HUG!|r
I swallowed it|GULP!|b
Flying bread|YUM!|y
It sticks to you like jelly|SPLOSH!|b
works like a vacuum cleaner|SLURP!|p
Two hours, every day|HUFF!|r
The bands pull her down|PUFF!|b
with a ball of WATER|PING!|y
A jet backpack|PSSSH!|b
Oh, sorry. That was a sun storm|ACHOO!|r
dolphins came to say hello|SPLASH!|b
Even with the nappy|YES!|g
Do not forget to visit me too|AHEM!|p`,
25: `
Rumble, rumble|RUMBLE!|o
A house on Mars? Yes|YES!|g
Whoosh! The door slides|WHOOSH!|b|mid
We looked for Perseverance here|WOW!|y
It is finished|BURP!|g
It is raining rocks|EEK!|p
Ouch, my rings|OUCH!|r
Too cold|BRRR!|b
Cough, cough|COUGH!|o
My hair|EEK!|p
Beep! The table|BEEP!|g|mid
in a HOLE|WHAT?|p
Ta-da! A glass house|TA-DA!|y|sun
Creak… creak|CREAK!|r|mid
walks right in|ZIP!|p
The ground opens in layers|WHOA!|o|saturn
The lamp turns GREEN|DING!|g|venus
Moon, you are a genius|YEAH!|y
Honk, honk|HONK!|y|mid
real, red land. Bump|BUMP!|o|mid
It grows like a soap bubble|BLOOP!|b
Shiny|CRACKLE!|b
Dig here|CRUNCH!|o
It did it 16 times|PUFF!|g
Hello? …hello|HELLO!|b
Lamps on! Click|CLICK!|y
I planted potatoes|YUM!|g
Bang! Bang! Bang|BANG!|r|mid
Zoom! The magic bus|ZOOM!|b|mid
Ping… ping|PING!|g
I HAVE A CAVE|HOORAY!|y
build the same house on you|BOING!|g
Good night, everybody|ZZZ…|b
Psst! A golden letter|PSST!|p|mid`,
26: `
Zoom! The flying bus|ZOOM!|b|mid
Welcome, darlings|TA-DA!|p
I will just jump down|HOP!|g
STOP! Nobody|STOP!|r
Ping! The glass lift|PING!|g|mid
My ground is about 467|SIZZLE!|r
CRUNCH! It comes back|CRUNCH!|r|mid|1500
That was my lunch box|SNIFF!|b
Brave robots landed|BEEP!|g
Acid rain on the ground|OUCH!|r
It never gets there|PUFF!|y
an umbrella for nothing|HUH?|p
Too hot. Higher|PHEW!|r
The air presses just like at home|WHOOSH!|b
That is like a nice spring day|AHHH!|g
Pffff… Pop|POP!|b|mid|1200
Just air. The air|PFFF!|b
you ARE the balloon|BLOOP!|p
A huge silver ship|WHOOSH!|b|mid
A flying house|WOW!|y
With my elbow|OOPS!|o
Two robot balloons flew|HOORAY!|y
No bulky spacesuit|WOOHOO!|y
The clouds race by|WHOOSH!|b|mid
She also spins backwards|HEE HEE!|b
DIFFERENTLY, darling|HMPH!|p
I will drop little robots|PLOP!|r
I will catch cloud drops|SNAP!|g
Boom, boom, boom|BOOM!|p|mid
The hottest party in the Solar System!|YEAH!|y
Zoooom! What is that|ZOOOM!|o|mid
My turn, my turn|ME! ME!|o`,
27: `
One last dance|HOORAY!|p|mid
My feet hurt|OUCH!|p
Will there be cake|YUM?|o
turn on the light|CLICK!|y
Hop, hop, hop|BOING!|g|mid
Follow me! Faster|ZIP!|o
I am melting|DRIP!|b
Are we there yet|YAWN!|p
I know this stone house|OH!|y
ZOOM! He is back|ZOOM!|o|mid|1200
Hi! Bye! Hi again|HI! HI!|y
Already?|HUH?|b
I have waved at you|WAVE!|o
None. Who could keep up|HA HA!|o
Sunglasses on|COOL!|y|mid
It goes golden, brown, black|PFFF!|r|mid|3000
By day, my ground|SIZZLE!|r
into the dark|STEP!|p|mid
woolly hats on|BRRR!|b|mid
At night I drop|SHIVER!|b
Now this is a holiday|AAAH!|b
warmer than my best summer|HEE HEE!|p
That is a LOT|GASP!|p
Mercury has none|ZZZ!|p|mid
Happy birthday, Mercury|HOORAY!|y|mid
longer than your year|WHAT?!|p
Two birthdays every day|YUM!|p
draws a line|SWISH!|y|mid
Tea time|SLURP!|b|mid
The roof begins to smoke|UH-OH!|r|mid|1500
Left, right, left, right|TAP TAP!|y|mid
too tired to walk|PUFF!|r
Beep beep|BEEP!|y|mid
Back in a second|OOPS!|o
pulls his whole stone house|ZOOM!|o|mid|600
Clank! Six big wheels|CLANK!|o|mid|700
Pop, pop, pop|POP!|p|mid|500
side by side, after the line|RUMBLE!|y|mid
Icicles!|CRACK!|b|mid|900
Feels like home|MMM!|b
The cake melts|DRIP!|p|mid|900
FOLLOW THE LINE|WHOA!|r
Just right|PHEW!|g
So much light|WOW!|y
We are out of water|OH NO!|b
A bucket goes down|CREAK!|o|mid
Something sparkles|PING!|b|mid|900
ICE?! Next to|WOW!|b
Fill the tanks|GLUG!|b
One ice cube|CLINK!|b
I have a big heart|BOOM!|r
Knock, knock|KNOCK!|y|mid
two shining robots|BEEP!|g|mid
A house that never stops|TAP TAP!|o
Earth blushes|AWWW!|p|mid
without a helmet|YES!|g
who switched off that part|GULP!|p`,
28: `
Who switched off that part|HUH?|p
It was not me|NOPE!|o
is a BLACK HOLE|OOOH!|y
My knees are just|WOBBLE!|r
Everybody on the bus|HOORAY!|p|mid
Do not stop|BYE-BYE!|o
flying bus leaves Mercury|VROOM!|y|mid
pack a toothbrush|OH NO!|b
Hold on tight|WHEEE!|g
The bus lands on a lookout|WHOOSH!|b|mid
It is so dark|WOW!|p
Mine is prettier|HMPH!|y
Then I need five snacks|YUM!|o
My turn! BOING|BOING!|o|mid
That is a big dip|WHOA!|o
Bye-bye, little ball|WHIRL!|b|mid
You could jump so high|HOP!|g
Sorry, Abe|OOF!|o
a cow and a pony|MOOO!|y
the scale gives up|SPROING!|r|mid|300
I did not eat anything|HEY!|r
it is gone|GULP!|p
why it is BLACK|AHA!|y
It squeezes|SQUEEZE!|o|mid|900
As small as a marble|EEK!|b
Can I play with it|ROLL!|o
Is it a wall|KNOCK?|b
Question one: done|TICK!|g
Snack one|MUNCH!|o
One day it has no more fuel|UH-OH!|r
The outside explodes|BOOM!|r|mid|700
What a goodbye party|WOW!|b
Phew|PHEW!|g
like dresses|TA-DA!|p
Question two: done|TICK!|g
Three, two, one|WHOOSH!|r|mid
longer and longer|STREEETCH!|y|mid|800
like a noodle|SLURP!|y
Now I am hungry again|GRRR!|o
clock is getting slower|TICK… TOCK…|r|mid
Goodbye, little rocket|SNIFF!|b
Question three: done|TICK!|g
a giant vacuum cleaner|SLURP!|r
nobody falls in|YES!|g
as cold as me|BRRR!|b
Please come back|BRRR!|o
So we are safe|AAAH!|p
Question four: done|TICK!|g
Clue one|AHA!|y
NOW it has a real ring|OOOH!|y
What shoots out there|ZOOOM!|b|mid
I want a race|ZIP!|o
Clue two|HMM?|y
who is invisible|BOO!|p
It holds them all|TA-DA!|y
That star turns so fast|ZOOM!|b
Clue three|AHA!|y
like a doughnut|YUM!|o
Five questions. Five answers|HOORAY!|p|mid
zero snacks left|BURP!|o
not scared any more|AAAH!|b
Wait! What is that|LOOK!|o
A pink cloud|WOW!|p|mid`
};

// Only for the comics: lines that are written differently on Abe's slides. The comics look here first, then in the list above.
window.POPS_SLIDES = {
1: `
Didn’t You Know|OH NO!|p
forgot to Bring the Cooling|OOPS!|p
We should stay cool|COOL!|b
Thanks Your majesty|TA-DA!|y
You are you alright|WHOOSH!|y
Why are you spinning|WHOOSH!|y
Still cold & Shivering|BRRR!|b
Pluto Calls Jupiter as Fat|GASP!|r
Did you just call me BIG|STOMP!|r
Can You come down from your stone house|KNOCK!|y
We are going to Pluto|WHOOSH!|b`,
2: `
No Point in Explaining|STOMP!|r
Woah.. What are those|WOW!|p
Wow.. Mars.. You have|WOW!|y
Jupiter in the Race track|GO!|g
Show us what you got|WHOOSH!|o
Let’s go meet Earth|YAY!|g
Is Mars going to be hit|OH NO!|r`,
3: `
That won’t hit us|PHEW!|g
They look like Peanut|GOTCHA!|g
what if they hit|OH NO!|p
many cool things about Deimos|TA-DA!|y
I want you to open it|TA-DA!|y
Wow.. Mars|WOW!|b`,
4: `
Wow.. Thanks Mars|WOW!|y
Vroom.. Vroom|VROOM!|r
playing with his robot toys|OH NO!|r`,
5: `
where the Toy has gone|ZOOM!|r
Looks Cool|COOL!|b
I get huge dust storms|WHOOSH!|o
Wow.. So big|WOW!|y
How big is this|GULP!|p
I know this place|AHA!|g`,
6: `
This will land in a few seconds|WHIRR!|b
They need to push enough air|WHOOSH!|b
many times faster than an Earth|WHIRR!|y
That’s taller than a house|WOW!|y
So cool at night|BRRR!|b
It’s too big in front|UH-OH!|r
Woah.. So many|WOW!|p
I have got a surprise friend|TA-DA!|g`,
7: `
Someone we found recently|TA-DA!|p
sitting there in Titan|BRRR!|o
Bye Guys|BYE!|y
looks like a shooting star|WHOOSH!|b
looks like a Rubber Duck|QUACK!|y
But it bounced, and landed|BOING!|r`,
8: `
we are going to see a big hole|BOOM!|r
What just happened|FLASH!|y
hit it with a 100 kg|CRASH!|r
Everyone is here|YAY!|p`,
9: `
And how big is this|WOW!|b
You want the full direction|OKAY!|g
But We don’t know much about you|HMMM!|p
Staying cool|COOL!|b
Happy young days|HOORAY!|y`,
10: `
Okay.. Let’s go|WHOOSH!|b
Wait.. Wait|WAIT!|r
That’s nice to know|AHA!|y
You still haven’t told us|HEY!|p`,
11: `
That’s cool.. But|HMMM!|p
Oh.. That’s cool|COOL!|b`,
12: `
The shooting star missed us|PHEW!|g
There is no such thing as|HUH?|p
smart Mars|HA HA!|r`,
13: `
in 1531, 1607 and 1682|AHA!|y
wait until you see the tai|WOW!|b
brought it back to Earth|FLOP!|p
hit a comet on purpose|BOOM!|r
It was very stinky|POOH!|g`,
14: `
No.. It is not a solid road|OOPS!|p
who landed on my moon Titan|BUMP!|o
Like a tiny|WHEEE!|b
The pieces come together|TWIRL!|b
just a floating ring of ice|WOW!|y
Wow.. Really|WOW!|p`,
15: `
A big rock hit him|BONK!|r
like a cookie half in|YUM!|y
People sent two explorers|WHOOSH!|o
Each one gave them a push|WHEEE!|y
under his parachutes|POOF!|p
I am a bird|FLAP!|y
she dived into my clouds|WHOOSH!|b`,
16: `
But the cracks are warm|HMMM!|r
Fountains! He is spraying|WHOOSH!|b
It is just like home|BRRR!|b
They shoot water vapour|WHOOSH!|b
A snowman with a ring|TA-DA!|g
there is a whole ocean|WOW!|b`
};
