/*
  ✉  EDIT THIS FILE — it's the only one you need to touch.

  - herName / fromName: shown on the intro screen and signatures.
  - letters: one object per envelope, shown in this order.
      when     → finishes the sentence "open when…"
      color    → her colors: burgundy | navy | wine | plum | sapphire | emerald
                            | rose | mauve | champagne | ivory
                (old pastels still work: blush | sage | lavender | butter | sky | peach)
      sign     → the signature at the bottom (default: "love, <fromName>").
      message  → the letter. Blank lines start a new paragraph.
      photo    → optional path to a picture in /photos, or "".
*/

window.LOVE = {
  herName: "My Love",
  fromName: "Your baby",
  intro: "my heart poured out for you, my love. open these letters when you need me the most.",

  letters: [
    {
      when: "you miss me",
      color: "purple",
      sign: "your favourite distraction",
      photo: "photos/1.png",
      message: `Hi my love 👑

Hey there sweetheart, miss me? Can't blame you honestly :p.

I have to say, though, I am definitely missing you too. I'm thinking about you, fantasizing about us, and daydreaming about the day we are together. I'm praying it happens sooner rather than later. I don't know how or when it happened, but out of nowhere you started haunting my brain and filling my every thought. I'm not complaining, though—I quite enjoy having you constantly in my head. I love you, my sweet.

Your daily dose of bullshit from me. You're welcome, baby x.`,
    },
    {
      when: "you can't sleep",
      color: "burgundy",
      sign: "fighting off your demons cus i'm tough like that obviously ",
      photo: "",
      message: `How the turn tables—for once, I'm not the one who's awake last :p

I hope I am not asleep, but you know you can call me even if I am, right? I would be happy to come to you.

Here's the plan: phone down, glasses off, lights out, tuck yourself in, eyes closed. Rest your beautiful eyes. Still can't sleep? A little game may help: count the things you love about me (don't be a pervert… or do :p). I was going to say you can count a million versions of me, but you live day to day with all my personalities, so maybe count those instead. are you tired yet? Hehe.

Get comfy, my sweet boy. I'll be in your dreams even if you don't remember. (I bribed the sandman—he'll put an extra dose of sleeping dust in for you. You're welcome xx.)`,
    },
    {
      when: "Bad day?",
      color: "champagne",
      sign: "don't worry babygirl i am here 😤",
      photo: "photos/3.gif",
      message: `your knight in shining armor is here, or shining heels...

Baby having a bad day? tell me my love what's bothering you, who updet you?.

say the word and i'll nuke them for you x. seriously tho: it'll be okay, you can be grumpy for as long as you need. better yet grab a snack get some wine get comfy and let's talk shit about it. Complain to me as much as you want, I'll listen and i'll be here for you. i love you my sweet.

i'm here for you, no matter what, forever and always xx.

Ps: You are still hot even when grumpy :p`,
    },
    {
      when: "you need a laugh",
      color: "wine",
      sign: "royal jester incoming 🤡",
      photo: "photos/15.jpg",
      message: `why hello there sugar pie, ight erm, so i heard you need a laugh? well, lucky for you, i have a few jokes up my sleeve. (i'm so sorry baby)

A dragon would never explode.
but a dino might.

why are skeletons so calm?
Because nothing gets under their skin.

What do you call a bee that can't make up its mind?
Amaybe.

…okay I'll stop. Bee-cause I lovee you. (Sorry not sorry ba-bee)`,
    },
    {
      when: "hungry? hungy? hungies?",
      color: "sapphire",
      sign: "i am the cooker, i do the cooking, i cook, i am the cooker",
      photo: "",
      message: `🚨 CODE RED, I REPEAT CODE RED🚨

whatchu want? Dino nuggies? pizza? sushi? ice cream? a sandwich? a salad? a smoothie? a snack? a snack with a snack on the side? a snack with a snack on the side and a snack on top of that?

Step 1: Go eat something my love, something warm and filling.
Step 2: Send me a picture of  your food, i chef and food critic.
Step 3: eat slow, enjoy it and give yourself the time to taste it. that way your belly won't hurt as much.

ps: i got your desert :p.

Bonne Appetit mon cher.`,
    },
    {
      when: "self-doubt? not in this house",
      color: "rose",
      sign: "your #1 fan & biggest believer",
      photo: "photos/16.jpg",
      message: `as your number one fan, your future wife and the love of your life,

I declare you the most bitable. kissable, smartest, funniest, hottest, strongest most capable man in the world. you got this my love.

to anyone who disagrees, i shoot them. if YOU disagree, i bite you chin for a whole day. (jk, but not really) 

i've got you, you've got this (you can handle me, anything else is practically kids play)
ps:always a phone call away mi amor.`,
    },
    {
      when: "bored?",
      color: "plum",
      sign: "i gotchu baby, let's have fun 😏",
      photo: "photos/17.jpg",
      message: `mind out of the gutter... hehehe.

Pick an activity (or all of them):
☐ 1 day pass to ragebait me
☐ pick a game, any game, let's play (i'll beat your ass eaaaasy)
☐ wanna shop online and shit to our basket that we won't buy? trust it's fun, i promise.
☐ pick an anime let's judge it together (i'll be the judge, you be the jury)
☐ Call me bebes, screenshare your feed, orrrr i can always send you mine hihi (miliilii prillillii... NYAKA)

or you know, erm, we can beat a certain record, in a certain activity, in a certain position, in a certain place, at a certain time. iykyk😏`,
    },
    {
      when: "need a hug?",
      color: "navy",
      sign: "as many as you like, no expiration date 🤗",
      photo: "photos/6.png",
      message: `🤗 OFFICIAL HUG COUPON 🤗

Valid for: one (or multiple) giant squishy hug
Hug length: as long as you want, complete with forehead kisses and cheek nuzzles
Expiration date: never
Exchange at: wherever i am the moment i get you in my arms

Fine print: may come with forehead kisses, cheek kisses, makeout sessions, back and head scratches and you don't object to me locking you up forever.

now smile you adorable goof.`,
    },
    {
      when: "you just woke up",
      color: "ivory",
      sign: "cuddle attack incoming. ",
      photo: "photos/9.jpg",
      message: `beautiful green eyes, cute nostrils, sleepy groggy voice ughhh C'MERE

adorable, beautiful, handsome, deviiine, perfect, amazing, gorgeous, cute, sexy, hot, sweet, soft, cuddly, precious, lovely, wonderful, charming, delightful, enchanting, fabulous, fantastic, glorious, magnificent, I LOVE YOU.
Today's forecast: 100% chance of you being adorable, with light showers of me loving you unconditionally.

Drink some water, Have a good breakfast, do what you gotta do and Call me like now... like right now, like immediately.

(giving m cuteness aggression 😤)`,
    },
    {
      when: "you're sad",
      color: "burgundy",
      sign: "lemme take care of you 🥺",
      photo: "",
      message: `my man, my love, my sun and my moond

I wish I could be there right now, to love you the way you deserve, to kiss it all away and to hug you better.

You don't have to explain anything. You don't have to pretend you're fine. Cry if you need to i am here, i am always here.

Just remember: this feeling is temporary, but me being obsessed with you? Permanent. No cure for that.

Call me. i am yours and you're mine we don't have to talk, just know iam there with you.`,
    },
    {
      when: "you're stressed",
      color: "emerald",
      sign: "i got you kisses hugs and cuddles 🥰",
      photo: "",
      message: `whatever is stressing you out, i'll kick its ass, unless it's me...erm.

you got this baby. i know you do. i believe in you. i love you. and i am here for you.

you don't have to do everything today. take a break take a nap. Then send me a selfie (that part is mandatory).

You've handled every hard thing that came your way so far. and i couldn't be more proud if i tried. you're amazing and you deserve a break.

I'm so proud of you for being so strong. you don't have to do it alone, do your best, and then come let me spoil you.`,
    },
    {
      when: "you're mad at me",
      color: "mauve",
      sign: "i sorry, i apologize,🥺",
      photo: "photos/18.jpg",
      message: `📜 i am but your huble servant and i am on my knees begging for forgiveness📜

you: My Love (very adorable, currently angry)
me: Your baby (very sorry, currently panicking)

Terms:
1. I admit I was wrong (if i did something wrong that is (which isn't often)).
2. I will provide snacks as compensation.
3. Unlimited hugs and kisses will be delivered upon request.
4. You get to win at anything. For a whole day.

Okay but for real baby, if I upset you I'm sorry. Talk to me, I'll listen. You matter more to me than being right.

Sign here: ____________  (please 🥺)`,
    },
    {
      when: "you're sick",
      color: "forest green",
      sign: "your nurse for the duration of you feeling unwell",
      photo: "",
      message: `patient chart: still hot, still adorable, still funny.

Your prescription:
- Rest (actually rest, no phone till 3am)
- Soup(or any HEALTHY warm food)
- Tea with lemon and honey (some honey for my honey <3)
- Medicine, doctor visit ( you're a big boy and you know what to do)
- 47 virtual kisses from me 😘

I'd shrink microscopically and fight the illeness myself if I could, but since I can't, I'll just send you all my love and support.

Get better soon baby, I need my man back at full power.`,
    },
    {
      when: "self concious? insecure? doubt yourself?",
      color: "wine",
      sign: "you are my gorgeous love, always and forever 🤍",
      photo: "photos/16.jpg",
      message: `my baby is the most gorgeous, beautiful, amazing, perfect, cute, sexy, hot, sweet, soft, cuddly, precious, lovely, wonderful, charming, delightful, enchanting, fantastic, magnificent person in the world. and i love you.

Let me state some facts, my love:

✨ Your smile makes lights up my day, every day
✨ Your eyes should honestly be illegal(no genuinely cus what do you need eyes that gorgeous for)
✨ You look cute when you're tired, cute when you're mad, and cute when you're doing absolutely nothing
✨ I literally get butterflies and my heart skips a beat everytime i see you.

I don't think you understand how gorgeous you are to me. Every single day.

you are my gorgeous boy no matter what, and i love you. always and forever 🤍`,
    },
    {
      when: "you're jealous",
      color: "sapphire",
      sign: "yours. only yours. 🔒",
      photo: "photos/4.png",
      message: `you're jealous? over meee?? reaaallly?

someone's jelllyyy

that's adorable baby, but here's the thing:

I don't want anyone else.
I don't look at anyone else.
I don't think about anyone else.

You're my one and only, my man, my baby, my love. you are mine and i am yours.

I'm yours, and only yours.

You're stuck with me. no refunds 🤷‍♂️`,
    },
    {
      when: "you're cold",
      color: "rose",
      sign: "your heater",
      photo: "photos/13.jpg",
      message: `fiiiine i guess we can cuddle

Emergency warming procedure:

1. get the fluffiest blankets around
2. Socks. Big ones. fuzzy ones
3. a tea for my baby (or hot chocolate)
4. Imagine I'm hugging you (and yest you can put your hands on my stomach)

when I see you, i'll get you the fuzziest blanket and socks. i'll get us matching onesies too 😉

i love you my baby, and i want you to be warm and cozy. so cuddle up, and think of me. i'll be there soon enough.`,
    },
    {
      when: "you're getting ready to go out",
      color: "plum",
      sign: "jealous? who's jealous? not me 😤",
      photo: "photos/10.jpg",
      message: `you probably look amazing, like you always do, do you feel bonita bebe💅

some rules before you leave:

1. You look amazing (I didn't even see you yet, I just know)
2. Picture tax: send me at least one pic of the outfit. This is non-negotiable.
3. Have fun, but not TOO much fun without me (i trust you, but i will shoot anyone and everyone who looks at you x)
4. Keep me updated so I know everything is good
4. Text me when you get home so I know you're safe

have fun my love. And let everyone know you're taken :) (I trust you will and I love that cuz you are all mine!)`,
    },
    {
      when: "something great happened",
      color: "ivory",
      sign: "looking for your cheerleader? i'm here 📣",
      photo: "",
      message: `🎉🎉🎉 LET'S GOOOOO 🎉🎉🎉

I don't even know what happened yet but I'm already proud of you!!

CALL ME RIGHT NOW. I want every detail. not one missing.

you deserve all the happiness love and joy.you deserve the world and more.

Celebration date on me 🥂`,
    },
    {
      when: "you're overthinking",
      color: "burgundy",
      sign: "talk to mama, i gotchu 🫂",
      photo: "",
      message: `tell me what's bothering you sweetheart🌀

Let me answer some standard questions first:

Does she still like me? Yes. incredibely so.
Did I do something wrong? Probably not. And if you did, I'm probably not mad anymore.
Am I too much? Never. You're perfect.
Is everything going to be okay? Yes, baby. It will be okay. I promise.

If something's bothering you, just tell me. I'd rather know than have you worrying alone. let me carry some of your burden for you. I love you x.

Now talk to me.`,
    },
    {
      when: "it's raining",
      color: "emerald",
      sign: "perfect weather to bedrot together no ? 🌧",
      photo: "photos/2.png",
      message: `🌧 Rainy day protocol activated 🌧

Today's perfect plan:
☐ Blanket
☐ Hot chocolate or tea
☐ Your comfiest pajamas ( preferrably matching onesies)
☐ Snacks
☐ A cozy show (yes we can scrol forever too it's okay)


Fun fact: i love winter way more now because of you.`,
    },
    {
      when: "you feel lonely",
      color: "mauve",
      sign: "we can be lonely together 🤍",
      photo: "",
      message: `You're never going to be alone as long as i live. I will always be here for you, my love. Always.

Even when I'm not next to you, I'm still thinking about you, rooting for you, and probably staring at your pictures and looking at your location ( just a healthy amount).

You have me. Always. Day and night.

So pick up your phone and call me. If I don't answer, I'll call you back the second I can. Promise.

forever and always 🤍`,
    },
    {
      when: "you want to know why I like you",
      color: "burgundy",
      sign: "your obsessed wife (no cure found) 💘",
      photo: "",
      message: `Oh, you want a list? you'll get a list.

1. Your laugh is music to my heart, your eyes are my eternal weakness, your smile melts my heart, your cute adorable nostrils (call me weird all you want), you beautiful curls, your gorgeous lashes, your warm hands, your soothing voice, your existence is the biggest blessing and i am so gratefull for you.
2. the way you look at me when i am getting ready and screenshot my make up after
3. the way you share the things you love with me and try to involve me in them
4. You give me constant cuteness aggression and i love it
5. You make me laugh and gigggle like an idiot, even when i don't want to, and even when i try not to
6. You put up with my jokes (they're great, you just don't know it yet)
7. You're kind and caring and loving and i love that about you
8. The way you say my name
9. The way you love me and cherich me
10. …I ran out of space, but there's like 400 more

Ask me again tomorrow. The list keeps getting longer(I'll most likely struggle to answer it verbally, sorry).`,
    },
    {
      when: "we hit 3 months",
      color: "champagne",
      sign: "your girl, 3 months strong 🥂",
      photo: "photos/8.jpg",
      message: `HAPPY 3 MONTHS BABY!! 🥳💕

Three months of you. Three months of laughing, teasing, and me falling harder every single second.

It doesn't feel like three months. It feels like i have known you forever. Weird how that works.

Thank you for loving me, mi amor. I'm beyond proud it's you that I call mine.

Here's to month three and four, and to forever more.

Anniversary kisses incoming 😘`,
    },
    {
      when: "you need to know I love you",
      color: "wine",
      sign: "yours, always and forever 🤍",
      photo: "photos/7.webp",
      message: `i love you baby.

I love you. i love the way you love me, i love the way you care for me,I love you on your best days and your worst days. I love your silly side, your soft side, your nerd side, your serious moments and i love your goofball side. I love your laugh, your smile, your eyes, your voice, your hands, your hair, your face, your body, and everything about you..

I love how you make me feel, and I love who I am when I'm with you.

never doubt the love i have for you,. It will always stand strong. forever and always 🤍

Yours, always 🤍`,
    },
  ],
};
