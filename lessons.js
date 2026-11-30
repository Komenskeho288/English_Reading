/* =====================================================================
   ✏️  TEACHER: EDIT YOUR TEXTS IN THIS FILE (lessons.js)
   ---------------------------------------------------------------------
   Each lesson is one block between { and }, separated by commas.
   To add a lesson: copy a whole block, paste it below the last one,
   and change the words. Keep the quotes and commas.

   SAME TEXT, DIFFERENT LEVELS: give the versions exactly the same
   title. The website puts them together on one card (A1, A2, B1, B2).

   id         a short name with no spaces, different for every lesson
   title      the text's name students see
   level      "A1", "A2", "B1" or "B2"
   topic      a few words, e.g. "Science"
   grammar    the main grammar of the text, e.g. ["Past Simple", "Comparatives & Superlatives"]
   intro      one sentence shown on the card
   text       the reading text, between ` backticks. Empty line = new paragraph.
   questions  reading questions. Put a * in front of the correct option.
   vocab      word matching: ["word from the text", "its meaning"]
   gaps       gap fill. Put the answer in [square brackets] and the hint in
              (round brackets) straight after it, e.g.
              "She [was reading](read) when I came in."
              Several right answers: [was reading/'s reading]
              No word needed (no article): [–]
   gapBank    true = show all answers in a box above the gap fill (easier)
   writing    optional writing task shown at the end
   audio / audioUS   the read-along recordings (British / American)
   ===================================================================== */

var SITE = {
  name: "Read · Understand · Write",
  tagline: "Choose a text and your level. Read (or read along), answer the questions, learn the new words and fill the gaps."
};

var LESSONS = [

  /* ================== THE SLEEPY TEENAGE BRAIN ================== */
  {
    id: "sleep-a1",
    audio: "audio/uk/sleep-a1.mp3",
    audioUS: "audio/us/sleep-a1.mp3",
    title: "The Sleepy Teenage Brain",
    level: "A1",
    topic: "Health & Science",
    grammar: ["Present Simple", "Present Continuous", "Imperatives", "Comparatives & Superlatives"],
    intro: "Why are so many teenagers tired in the morning?",
    text: `Do you feel tired in the morning? Do you hit the snooze button again and again? Don't worry, you are not alone. Many teenagers feel as tired as a sleepy cat at school.

Sleep is very important for your body and your brain. When you sleep, your brain stores new words and facts. Your body grows and gets stronger, too. Sleep is the best free medicine in the world!

How much sleep do you need? A teenager needs eight to ten hours every night. But a lot of teenagers sleep only six or seven hours.

Why? In the evening, the brain makes a hormone called melatonin. It makes you sleepy. A teenager's brain makes it about two hours later than an adult's brain. So a lot of teenagers are night owls. They feel wide awake at eleven o'clock at night!

Phones are a big problem, too. Be honest. Is your phone next to your bed? Are you watching videos at midnight? Here are some easy tips. Put your phone in another room. Go to bed at the same time every day. Open the curtains in the morning, because sunlight helps you wake up quickly. Sweet dreams!`,
    questions: [
      { q: "How do many teenagers feel at school?", options: ["*Tired", "Hungry", "Angry"] },
      { q: "What does your brain do when you sleep?", options: ["*It stores new words and facts.", "It stops working.", "It makes melatonin for the morning."] },
      { q: "How many hours of sleep does a teenager need?", options: ["*Eight to ten", "Six or seven", "Eleven or twelve"] },
      { q: "How many hours do a lot of teenagers sleep?", options: ["*Six or seven", "Eight to ten", "Two"] },
      { q: "What does melatonin do?", options: ["*It makes you sleepy.", "It makes you hungry.", "It wakes you up."] },
      { q: "What is a 'night owl'?", options: ["*A person who feels awake late at night", "A person who gets up very early", "A bird that lives in a bedroom"] },
      { q: "When does a teenager's brain make melatonin?", options: ["*About two hours later than an adult's brain", "About two hours earlier than an adult's brain", "In the morning"] },
      { q: "What helps you wake up in the morning?", options: ["*Sunlight", "Videos", "Melatonin"] }
    ],
    vocab: [
      ["tired", "needing rest or sleep"],
      ["brain", "the part of your head that thinks"],
      ["store", "keep something to use later"],
      ["night owl", "a person who likes to stay awake late at night"],
      ["tip", "a short, useful piece of advice"],
      ["curtains", "pieces of cloth in front of a window"]
    ],
    gapBank: true,
    gaps: [
      "A lot of teenagers [feel](feel) tired in the morning.",
      "A teenager [needs](need) eight to ten hours of sleep.",
      "Look! My brother [is watching](watch) videos in bed.",
      "A teenager's brain makes melatonin [later](late) than an adult's brain.",
      "Sleep is [the best](good) free medicine in the world.",
      "How [much](much / many) sleep do you need?",
      "[Go](go) to bed at the same time every day."
    ],
    writing: "Write 4 to 6 sentences about your evening. What time do you go to bed? Where is your phone at night? Is it easy to wake up in the morning?"
  },
  {
    id: "sleep-a2",
    audio: "audio/uk/sleep-a2.mp3",
    audioUS: "audio/us/sleep-a2.mp3",
    title: "The Sleepy Teenage Brain",
    level: "A2",
    topic: "Health & Science",
    grammar: ["Past Simple", "Past Continuous", "Present Perfect", "Conditionals", "Comparatives & Superlatives"],
    intro: "Teenagers aren't lazy. Their body clock is different.",
    text: `Last Monday, my alarm rang at half past six. I was dreaming about a football match, so I hit the snooze button three times. In my first lesson, I was yawning non-stop. Sound familiar?

Scientists have studied teenage sleep for many years, and they have found something interesting. Teenagers are not lazy at all. Their body clock is simply different.

Everyone has a body clock inside the brain. In the evening, it tells the brain to make melatonin, a hormone that makes you sleepy. When you become a teenager, your body clock moves. Your brain starts making melatonin about two hours later than before. That's why so many teenagers turn into night owls. They don't feel sleepy until eleven o'clock, but they still have to get up as early as the early birds in their family.

Teenagers need eight to ten hours of sleep a night, but many get much less. And that's bad news. When you don't get enough sleep, it is harder to remember things, and you get angry more easily. You also get ill more often.

Some places have already changed things. In 2022, California became the first US state with a law about school start times. Most high schools there can't start before half past eight now.

So what can you do? Let's be honest: the phone is usually the biggest problem. If you put it away an hour before bed, you will probably fall asleep faster. Try to go to bed at the same time every night, even at the weekend. And tomorrow morning, open the curtains. A little sunlight will tell your body clock that the day has started.`,
    questions: [
      { q: "What was the writer doing when the alarm rang?", options: ["*Dreaming about a football match", "Playing football", "Getting dressed for school"] },
      { q: "What time did the alarm ring?", options: ["*At half past six", "At half past eight", "At eleven o'clock"] },
      { q: "What have scientists found out about teenagers?", options: ["*Their body clock is different.", "They are lazy.", "They don't need much sleep."] },
      { q: "What does melatonin do?", options: ["*It makes you sleepy.", "It makes you angry.", "It moves your body clock."] },
      { q: "What happens to your body clock when you become a teenager?", options: ["*It moves about two hours later.", "It stops working.", "It moves about two hours earlier."] },
      { q: "How much sleep do teenagers need?", options: ["*Eight to ten hours a night", "Six hours a night", "Eleven hours a night"] },
      { q: "Which of these is NOT a result of too little sleep?", options: ["*You grow faster.", "It is harder to remember things.", "You get ill more often."] },
      { q: "What happened in California in 2022?", options: ["*A new law changed school start times.", "Schools closed for a year.", "Phones were banned at school."] },
      { q: "What, according to the writer, is usually the biggest problem?", options: ["*The phone", "The alarm clock", "Football"] },
      { q: "What can a little sunlight in the morning do?", options: ["*Tell your body clock that the day has started", "Make you sleepy again", "Make your brain produce melatonin"] }
    ],
    vocab: [
      ["alarm", "a clock that makes a noise to wake you up"],
      ["yawn", "open your mouth wide because you are tired"],
      ["familiar", "known to you because you have seen or heard it before"],
      ["lazy", "not wanting to work or do anything"],
      ["hormone", "a chemical that your body makes to control how it works"],
      ["night owl", "a person who likes to stay awake late at night"],
      ["law", "a rule that everyone in a country or state must follow"],
      ["fall asleep", "start sleeping"]
    ],
    gaps: [
      "When my alarm rang, I [was dreaming](dream) about football.",
      "Scientists [have studied/'ve studied](study) teenage sleep for many years.",
      "In 2022, California [became](become) the first state with this law.",
      "If you put your phone away, you [will fall/'ll fall](fall) asleep faster.",
      "Many teenagers don't get [much](much / many) sleep on school nights.",
      "Most high schools in [the](a / the / –) USA start lessons before nine.",
      "[Don't take/Do not take](not take) your phone to bed.",
      "I think a little sunlight [will help/'ll help](help) you wake up.",
      "My sister gets up [as early as](early) my parents. She's a real early bird.",
      "For many teenagers, Monday morning is [the worst](bad) time of the week."
    ],
    writing: "Your friend is always tired at school. Write a short message to them (50 to 80 words). Give them three tips. Use 'If you …, you will …' once."
  },
  {
    id: "sleep-b1",
    audio: "audio/uk/sleep-b1.mp3",
    audioUS: "audio/us/sleep-b1.mp3",
    title: "The Sleepy Teenage Brain",
    level: "B1",
    topic: "Health & Science",
    grammar: ["Present Perfect", "Past Perfect", "Conditionals", "Comparatives & Superlatives"],
    intro: "What scientists have learned about teenagers and sleep, and what schools are doing about it.",
    text: `"I've been trying to sleep for an hour, and I'm still wide awake!" If you've ever said this at midnight, you're not alone. Surveys in many countries show that most teenagers don't get the eight to ten hours of sleep a night that doctors recommend. For a long time, adults simply blamed teenagers themselves. They're lazy, people said, or they just love burning the midnight oil. However, sleep scientists have been studying the teenage brain for more than thirty years, and the real story is far more interesting.

Inside your brain there's a body clock that controls when you feel sleepy. In the evening, it releases melatonin, the "sleep hormone". During puberty, this clock shifts, and melatonin arrives up to two hours later than it did when you were a child. So when your parents tell you to go to bed at nine, your brain simply isn't ready. No wonder you end up staring at the ceiling!

Then comes the alarm. If you go to sleep at eleven and get up at half past six, you lose hours of sleep every school night, and by Friday you're running on empty. Scientists say this matters, because sleep isn't wasted time. While you're sleeping, your brain sorts the day's information and stores what you've learned. If you don't sleep enough, you remember less, you get ill more easily and your mood gets worse.

What about phones? Let's face it, they don't help. For years, experts blamed the blue light from screens. Today, many researchers think the light is only a small part of the problem. The bigger problem is that phones keep us busy and excited, with one more video and one more message.

Some schools have started to listen to the science. In 2016, high schools in Seattle, in the USA, moved their start time from 7:50 to 8:45. Before the change, some people had worried that students would simply go to bed later. That didn't happen. Researchers found that students slept about half an hour longer, were late less often and got better grades. And in 2022, California became the first US state where high schools can't start before 8:30.

So here's the million-dollar question. Would you sleep better if your school started at nine? Probably. But until that happens, keep your phone out of the bedroom, get some sunlight in the morning and try to keep the same bedtime, even at the weekend. Your brain will thank you.`,
    questions: [
      { q: "Why did many adults think teenagers didn't sleep enough?", options: ["*They thought teenagers chose to stay up late.", "They thought schools started too early.", "They thought teenagers needed less sleep than children."] },
      { q: "How long have scientists been researching the teenage brain?", options: ["*For over three decades", "For about ten years", "Since 2016"] },
      { q: "What changes during puberty, according to the text?", options: ["*The body clock starts producing the sleep hormone later.", "The brain stops producing the sleep hormone.", "Teenagers start to need less sleep than adults."] },
      { q: "Why might a teenager not feel sleepy at nine o'clock?", options: ["*Their brain isn't producing much melatonin yet.", "They have just eaten dinner.", "Their parents are too noisy."] },
      { q: "What does the brain do while we sleep?", options: ["*It organises information and keeps what we have learned.", "It rests completely and does nothing.", "It produces blue light."] },
      { q: "Which effect of too little sleep is NOT mentioned?", options: ["*Feeling hungrier", "Remembering less", "Getting sick more easily"] },
      { q: "What do many researchers now think about blue light from screens?", options: ["*It matters less than the fact that phones keep us busy.", "It is the main reason teenagers can't sleep.", "It helps teenagers fall asleep."] },
      { q: "What were some people worried about before Seattle changed its school times?", options: ["*That students would just go to bed later", "That teachers would arrive late", "That students would get worse grades"] },
      { q: "What happened after the change in Seattle?", options: ["*Students got more sleep and better grades.", "Students went to bed an hour later.", "Nothing changed."] },
      { q: "What is special about California?", options: ["*It was the first US state with a law on school start times.", "It was the first state to ban phones in bedrooms.", "Its schools start at nine o'clock."] }
    ],
    vocab: [
      ["burn the midnight oil", "stay up very late, working or doing something"],
      ["recommend", "say that something is a good idea"],
      ["blame", "say that someone is responsible for something bad"],
      ["release", "let something out"],
      ["puberty", "the time when a child's body changes into an adult's"],
      ["shift", "move or change position"],
      ["mood", "the way you feel at a particular time"],
      ["be running on empty", "have almost no energy left"]
    ],
    gaps: [
      "I [have been trying/'ve been trying](try) to fall asleep since eleven o'clock.",
      "Sleep scientists [have been studying/'ve been studying](study) the teenage brain for over thirty years.",
      "If you [don't sleep/do not sleep](not sleep) enough, you remember less.",
      "Before the change, some people [had worried/'d worried](worry) that students would go to bed later.",
      "If my school [started](start) at nine, I [would sleep/'d sleep](sleep) longer.",
      "Seattle and California are on [the](a / the / –) west coast of [the](a / the / –) USA.",
      "How [many](much / many) hours of sleep did you get last night?",
      "After the change, students slept [longer](long) and got [better](good) grades.",
      "[Keep](keep) your phone out of the bedroom and [try](try) to go to bed at the same time."
    ],
    writing: "Your school is thinking about starting lessons at 9:00 instead of 8:00. Write an email to the head teacher (100 to 130 words). Say what you think and give two reasons. Use one sentence with 'If school started …, we would …'."
  },
  {
    id: "sleep-b2",
    audio: "audio/uk/sleep-b2.mp3",
    audioUS: "audio/us/sleep-b2.mp3",
    title: "The Sleepy Teenage Brain",
    level: "B2",
    topic: "Health & Science",
    grammar: ["Past Perfect", "Conditionals", "Comparatives & Superlatives", "Countability"],
    intro: "Body clocks, sleep pressure, social jet lag and the schools that changed their timetables.",
    text: `By the time the bus arrived, Lena had been standing at the stop for ten minutes with her eyes half closed. She had gone to bed at eleven, lain awake until after midnight and then dragged herself out of bed at half past six. In her first lesson, a maths test, she read the first question three times before it made any sense. Lena isn't lazy, and she isn't unusual. According to sleep scientists, she is a perfectly normal teenager living in a world that runs on an adult timetable. Sound familiar?

The key to the puzzle is the circadian rhythm, the roughly twenty-four-hour clock that tells our bodies when to be alert and when to rest. In the evening, this clock signals the brain to release melatonin, which prepares us for sleep. At the same time, a chemical called adenosine builds up in the brain the longer we stay awake, creating what researchers call "sleep pressure". During puberty, both systems change. Melatonin is released up to two hours later, and sleep pressure builds more slowly, so teenagers can stay as alert as owls late into the evening without much effort.

None of this would be a problem if teenagers could simply sleep in. But most school days begin early, so many teens collect a "sleep debt" from Monday to Friday and then sleep until noon at the weekend. Scientists call the difference "social jet lag". It's as if you flew across several time zones every Saturday and back again every Monday. Since teenagers need eight to ten hours of sleep, it's no surprise that the debt shows. Tired students find it harder to concentrate, remember less of what they've studied, and are more likely to feel anxious or low.

Then there's the elephant in the room: phones. They are often blamed, and they do play a part, though perhaps not the one people expect. For years, the blue light from screens was seen as the main villain. More recent research suggests that the light itself has a fairly small effect. The real issue is what's on the screen: messages, games and endless videos that keep the brain engaged and push bedtime later.

The strongest evidence for change has come from real schools. In 2016, high schools in Seattle moved their start time from 7:50 to 8:45. Researchers asked students to wear activity monitors on their wrists before and after the change. The results were a wake-up call for schools everywhere. Students slept over half an hour longer, were late less often and got better grades. If the researchers hadn't measured sleep so carefully, critics would have claimed that students were simply going to bed later. Partly as a result of studies like this, California passed a law, which came into force in 2022, that stops high schools from starting before 8:30.

Your school timetable may not change any time soon, but your evening can. A screen-free last hour, a regular bedtime and bright light in the morning won't turn you into a morning person, but they will help your body clock work with you instead of against you.`,
    questions: [
      { q: "Why does the writer mention that the Seattle researchers used wrist monitors?", options: ["*Because it made their results hard to argue with", "Because the monitors helped students sleep longer", "Because teachers criticised the monitors"] },
      { q: "What does the writer say about Lena?", options: ["*Her tiredness is typical for someone her age.", "She is lazier than most students.", "She failed her maths test."] },
      { q: "According to the text, what is 'sleep pressure'?", options: ["*A growing need for sleep caused by a chemical that builds up while we are awake", "The stress of having to wake up early for school", "The feeling of being anxious about tests"] },
      { q: "Which change during puberty is NOT mentioned?", options: ["*Teenagers start needing less sleep than adults.", "Melatonin is released later in the evening.", "Sleep pressure builds up more slowly."] },
      { q: "How much later did Seattle high schools start after the change?", options: ["*55 minutes later", "30 minutes later", "Two hours later"] },
      { q: "What does 'sleep debt' refer to?", options: ["*The sleep teenagers lose during the school week", "Sleeping too long at the weekend", "Money that families spend on beds"] },
      { q: "Why does the writer compare weekends to flying?", options: ["*Shifting your sleep by several hours is like crossing time zones.", "Teenagers travel more at weekends.", "Flying makes people as tired as school does."] },
      { q: "Which effect of a sleep debt IS mentioned?", options: ["*Feeling anxious or low", "Gaining weight", "Having poor eyesight"] },
      { q: "What is the writer's view of blue light?", options: ["*It matters less than the content that keeps people awake.", "It is the main cause of teenage sleep problems.", "It has no effect on sleep at all."] },
      { q: "What does California's law do?", options: ["*It stops high schools from starting earlier than 8:30.", "It makes teenagers sleep at least eight hours.", "It bans phones in school."] },
      { q: "When did California's law start to apply?", options: ["*In 2022", "In 2016", "In 2018"] },
      { q: "What does the writer say about the advice in the last paragraph?", options: ["*It helps, but it won't change your natural rhythm completely.", "It will turn you into a morning person.", "It only works if your school starts later."] }
    ],
    vocab: [
            ["alert", "fully awake and able to think quickly"],
      ["circadian rhythm", "a natural cycle of about 24 hours in the body"],
      ["build up", "gradually increase"],
      ["sleep in", "sleep later than usual in the morning"],
      ["elephant in the room", "an obvious problem that people don't like to talk about"],
      ["villain", "the bad character in a story; here, the thing that is blamed"],
      ["engaged", "busy and interested in something"],
      ["evidence", "facts that show that something is true"],
      ["wake-up call", "something that suddenly makes people see a problem"],
      ["come into force", "start to apply (used about a law)"]
    ],
    gaps: [
      "By the time the bus came, Lena [had been standing/'d been standing](stand) at the stop for ten minutes.",
      "She [had gone/'d gone](go) to bed at eleven but couldn't fall asleep.",
      "The longer we stay awake, the more adenosine [builds](build) up in the brain.",
      "If teenagers [could](can) sleep later, there [would be/'d be](be) no problem.",
      "If the researchers [hadn't measured/had not measured](not measure) sleep, critics [would have claimed/'d have claimed](claim) that students were going to bed later.",
      "Seattle is a city in [the](a / the / –) north-west of [the](a / the / –) USA.",
      "There is [little](little / few) evidence that blue light alone keeps teenagers awake.",
      "Students who sleep less make [more](more / much) mistakes and remember [less](less / fewer).",
      "Next year our school [is starting/is going to start](start) lessons at 8:30. It's already been decided.",
      "The longer we stay awake, the [sleepier](sleepy) we feel."
    ],
    writing: "Write an opinion essay (150 to 200 words): 'Schools should start at 9:00.' Do you agree? Use evidence from the text and at least one conditional sentence."
  },

  /* ================== CLEANING THE OCEAN ================== */
  {
    id: "ocean-a1",
    audio: "audio/uk/ocean-a1.mp3",
    audioUS: "audio/us/ocean-a1.mp3",
    title: "Cleaning the Ocean",
    level: "A1",
    topic: "Environment",
    grammar: ["Present Simple", "Past Simple", "Imperatives", "Comparatives & Superlatives"],
    intro: "A Dutch teenager saw plastic in the sea and decided to do something.",
    text: `Boyan Slat is from the Netherlands. When he was sixteen, he went on holiday to Greece. He went diving in the sea. He wanted to see beautiful fish, but he saw more plastic bags than fish! He was really sad.

Boyan had a big idea. He wanted to clean the ocean. Some people said, "No way! That's impossible!" But Boyan didn't give up. In 2013, when he was eighteen, he started a group called The Ocean Cleanup.

There is a lot of plastic in the Pacific Ocean, between Hawaii and California. This place is called the Great Pacific Garbage Patch. It is three times bigger than France!

Today, Boyan's team uses a very long net. Two ships pull it slowly through the water, and the plastic goes into the net. Then the team takes the plastic back to land. They also put special machines in rivers, because a lot of plastic goes from rivers into the sea.

You can help, too. Take a bag to the shop. Use a bottle again and again. Don't throw rubbish on the ground. Every little helps!`,
    questions: [
      { q: "Where is Boyan Slat from?", options: ["*The Netherlands", "Greece", "France"] },
      { q: "How old was he on holiday in Greece?", options: ["*Sixteen", "Thirteen", "Eighteen"] },
      { q: "What did he see in the sea?", options: ["*More plastic bags than fish", "More fish than plastic bags", "A big ship"] },
      { q: "What did he start in 2013?", options: ["*A group called The Ocean Cleanup", "A diving school", "A shop for bags"] },
      { q: "Where is the Great Pacific Garbage Patch?", options: ["*Between Hawaii and California", "Near Greece", "In the Netherlands"] },
      { q: "How big is it?", options: ["*Three times bigger than France", "As big as France", "Smaller than Greece"] },
      { q: "What do the two ships do?", options: ["*They pull a long net.", "They catch fish.", "They take people to Hawaii."] },
      { q: "Why does the team put machines in rivers?", options: ["*A lot of plastic goes from rivers into the sea.", "Rivers are bigger than the sea.", "There are no fish in rivers."] }
    ],
    vocab: [
      ["diving", "swimming under the water"],
      ["ocean", "a very big sea"],
      ["give up", "stop trying"],
      ["net", "material with holes, for catching things"],
      ["river", "water that moves across the land to the sea"],
      ["rubbish", "things that you throw away"]
    ],
    gapBank: true,
    gaps: [
      "Boyan [is](be) from the Netherlands.",
      "When he was sixteen, he [went](go) to Greece.",
      "He [saw](see) a lot of plastic bags in the sea.",
      "The Great Pacific Garbage Patch is three times [bigger](big) than France.",
      "Today, his team [uses](use) a very long net.",
      "Look! The ships [are moving](move) slowly.",
      "There is [a lot of](a lot of / many) plastic in [the](a / the) Pacific Ocean.",
      "[Take](take) a bag to the shop."
    ],
    writing: "Write 4 to 6 sentences. What do you do with plastic at home? Give one tip for your class, for example: 'Take a bottle to school.'"
  },
  {
    id: "ocean-a2",
    audio: "audio/uk/ocean-a2.mp3",
    audioUS: "audio/us/ocean-a2.mp3",
    title: "Cleaning the Ocean",
    level: "A2",
    topic: "Environment",
    grammar: ["Past Simple", "Past Continuous", "Present Perfect", "Comparatives & Superlatives"],
    intro: "How a school project became one of the biggest clean-up projects in the world.",
    text: `In 2011, a sixteen-year-old Dutch boy called Boyan Slat was diving in the sea near Greece when he noticed something strange. There were more plastic bags in the water than fish! He couldn't believe his eyes, and he couldn't forget it.

Back at school in the Netherlands, Boyan chose plastic in the ocean for a science project. Ocean currents carry plastic around the world, and a lot of it collects in five big areas. The biggest is the Great Pacific Garbage Patch, between Hawaii and California. It isn't a floating island. It is more like a soup of small pieces of plastic, old fishing nets and bottles, and it covers an area three times the size of France.

Boyan had an idea. Why not use the ocean currents to bring the plastic to a long barrier? People said it was crazy. Still, in 2012 he gave a TEDx talk about it, and millions of people have watched it since then. A year later, when he was only eighteen, he started The Ocean Cleanup.

The first system, in 2018, didn't work well. It broke, and the plastic escaped. It was back to the drawing board. But the team didn't give up. Their newer system is a U-shaped barrier, about two kilometres long, and two ships pull it slowly through the water. It is much bigger than the first one, and it works much better. Since 2021, they have taken huge amounts of plastic out of the Pacific.

The team is also stopping plastic before it reaches the sea. Their machines, called Interceptors, are working in rivers in countries such as Indonesia, Guatemala and Jamaica.

Boyan's goal is ambitious. He wants to remove ninety per cent of the plastic floating in the oceans by 2040. Will his team do it? Nobody knows yet. Some people say that cleaning the sea is just a drop in the ocean. But if we all use less plastic, it will be much easier.`,
    questions: [
      { q: "What was Boyan doing when he noticed the plastic?", options: ["*Diving near Greece", "Swimming in the Netherlands", "Sailing to Hawaii"] },
      { q: "What did he notice in the water?", options: ["*There were more plastic bags than fish.", "There were no fish at all.", "The water was very cold."] },
      { q: "What did he do back at school?", options: ["*A science project about plastic in the ocean", "A diving course", "A TV programme about fish"] },
      { q: "What carries plastic around the world?", options: ["*Ocean currents", "Ships", "Fish"] },
      { q: "Which sentence about the Great Pacific Garbage Patch is true?", options: ["*It is mostly small pieces of plastic, nets and bottles.", "It is a floating island you can walk on.", "It is near Greece."] },
      { q: "What happened in 2012?", options: ["*Boyan gave a TEDx talk.", "Boyan started The Ocean Cleanup.", "The first system broke."] },
      { q: "How old was Boyan when he started The Ocean Cleanup?", options: ["*Eighteen", "Sixteen", "Twenty-one"] },
      { q: "What happened to the first system?", options: ["*It broke, and the plastic escaped.", "It worked perfectly.", "It was never used."] },
      { q: "Where do the Interceptors work?", options: ["*In rivers", "In the middle of the Pacific", "On beaches"] },
      { q: "What is Boyan's goal for 2040?", options: ["*To remove ninety per cent of the plastic floating in the oceans", "To build ninety new ships", "To clean every river in the world"] }
    ],
    vocab: [
      ["notice", "see something for the first time"],
      ["current", "water in the sea that moves in one direction"],
      ["back to the drawing board", "start again because the first plan didn't work"],
      ["barrier", "a long object that stops things from moving"],
      ["escape", "get away from a place"],
      ["give up", "stop trying"],
      ["reach", "arrive at a place"],
      ["ambitious", "wanting to do something very big and difficult"]
    ],
    gaps: [
      "Boyan [was diving](dive) near Greece when he [noticed](notice) the plastic.",
      "Millions of people [have watched/'ve watched](watch) his TEDx talk.",
      "The first system [didn't work/did not work](not work) well.",
      "Right now, Interceptors [are working/'re working](work) in rivers in Jamaica.",
      "The Ocean Cleanup started in [the](a / the / –) Netherlands.",
      "How [much](much / many) plastic is there in the ocean?",
      "The new system works [better](well) than the first one.",
      "If we use less plastic, it [will be/'ll be](be) easier to clean the ocean.",
      "Next Saturday, our class [is cleaning/is going to clean](clean) the river bank. We planned it last week."
    ],
    writing: "Write a short post (60 to 80 words) for your school website about Boyan Slat. What did he do? What do you think about his idea?"
  },
  {
    id: "ocean-b1",
    audio: "audio/uk/ocean-b1.mp3",
    audioUS: "audio/us/ocean-b1.mp3",
    title: "Cleaning the Ocean",
    level: "B1",
    topic: "Environment",
    grammar: ["Past Continuous", "Past Perfect", "Present Perfect", "Conditionals"],
    intro: "From a diving holiday to a global project: Boyan Slat and The Ocean Cleanup.",
    text: `Boyan Slat was sixteen and diving off the coast of Greece when he realised that he had been swimming past more plastic bags than fish. Most people would have forgotten about it by the end of the holiday. Boyan didn't. Back in the Netherlands, he turned the experience into a school science project, and that project changed his life.

The problem he was studying is enormous. Every year, millions of tonnes of plastic end up in the ocean, and much of it is carried by currents into huge circular areas called gyres. The largest collection of floating rubbish, the Great Pacific Garbage Patch, lies between Hawaii and California. It isn't a solid island of rubbish, as many people imagine. Believe it or not, it's more like a thin soup of plastic pieces, mixed with old fishing nets, which make up almost half of its weight.

Boyan's idea was simple. Instead of chasing the plastic, why not let the currents bring it to you? In 2012 he explained the plan in a TEDx talk that went viral. He had been studying aerospace engineering for only six months when he decided to leave university and start The Ocean Cleanup.

The early years were tough. The first system, launched from San Francisco in 2018, broke apart, and plastic kept escaping. Critics said the project would never work. But instead of throwing in the towel, the team went back to the drawing board, testing and improving again and again. Their current system, a U-shaped barrier over two kilometres long pulled by two ships, has removed huge amounts of rubbish from the Pacific since 2021.

Boyan has also realised that prevention is better than cure: it's easier to stop plastic before it reaches the sea. Research suggests that around a thousand rivers carry most of the plastic that flows into the ocean, so the team now builds solar-powered machines called Interceptors to catch rubbish in rivers.

The Ocean Cleanup wants to remove ninety per cent of the plastic floating in the oceans by 2040. If every country recycled more and used less plastic, that goal would be much easier to reach. And it all started because one stubborn teenager kept asking, "Why can't we just clean it up?"`,
    questions: [
      { q: "What made Boyan start thinking about ocean plastic?", options: ["*Seeing more rubbish than sea life while diving", "A documentary he watched at school", "A lesson with his science teacher"] },
      { q: "What did he do with this experience?", options: ["*He made it the topic of a school project.", "He wrote a book about it.", "He forgot about it until university."] },
      { q: "How does the text describe the Great Pacific Garbage Patch?", options: ["*As a thin mixture of plastic pieces and nets", "As a solid island of rubbish", "As a gyre near Greece"] },
      { q: "What makes up nearly half of the patch's weight?", options: ["*Old fishing nets", "Plastic bags", "Bottles"] },
      { q: "What was the main idea behind Boyan's plan?", options: ["*Letting the movement of the water bring the plastic to a barrier", "Sending fast boats to chase the plastic", "Collecting plastic from beaches"] },
      { q: "What did Boyan do after six months at university?", options: ["*He left to set up The Ocean Cleanup.", "He finished his degree.", "He gave his first talk."] },
      { q: "Which sentence about the first system is NOT true?", options: ["*It worked well from the start.", "It was launched from San Francisco.", "It broke apart."] },
      { q: "How does the current system move?", options: ["*Two ships pull it.", "It floats freely with the currents.", "It uses solar power."] },
      { q: "Why does the team work in rivers too?", options: ["*Around a thousand rivers carry most of the plastic that reaches the ocean.", "Rivers have more fish than the ocean.", "The ocean system has stopped working."] },
      { q: "What would make the 2040 goal easier, according to the writer?", options: ["*Countries recycling more and using less plastic", "More TEDx talks about plastic", "Bigger ships in the Pacific"] }
    ],
    vocab: [
      ["realise", "suddenly understand something"],
      ["enormous", "very, very big"],
      ["throw in the towel", "stop trying because something is too difficult"],
      ["gyre", "a huge circle of moving water in the ocean"],
      ["chase", "follow something quickly to catch it"],
      ["go viral", "spread very quickly on the internet"],
      ["critic", "a person who says that something is bad or won't work"],
      ["prevention is better than cure", "it is better to stop a problem than to fix it later"]
    ],
    gaps: [
      "Boyan [was diving](dive) near Greece when he [realised/realized](realise) how much plastic there was.",
      "He [had been studying/'d been studying](study) engineering for six months when he left university.",
      "By the age of nineteen, he [had given/'d given](give) a famous TEDx talk.",
      "Since 2021, the new system [has removed/'s removed](remove) huge amounts of plastic.",
      "If every country [recycled](recycle) more, the goal [would be/'d be](be) easier to reach.",
      "[The](a / the / –) Great Pacific Garbage Patch lies between [–](a / the / –) Hawaii and [–](a / the / –) California.",
      "[Much](Much / Many) of the plastic in the sea comes from rivers.",
      "Their current system is much [bigger](big) than the first one.",
      "Next Saturday, our class [is cleaning/is going to clean](clean) the river bank. Everything is planned."
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    writing: "Write a short article (100 to 140 words) for a school magazine: 'One person can change the world.' Use Boyan's story and one more example or idea of your own."
  },
  {
    id: "ocean-b2",
    audio: "audio/uk/ocean-b2.mp3",
    audioUS: "audio/us/ocean-b2.mp3",
    title: "Cleaning the Ocean",
    level: "B2",
    topic: "Environment",
    grammar: ["Past Perfect", "Present Perfect", "Conditionals", "Countability"],
    intro: "A bold idea, a difficult start, its critics and its results: the story of The Ocean Cleanup.",
    text: `In the summer of 2011, a sixteen-year-old from Delft was diving off the Greek coast when he noticed that he was seeing more plastic bags than fish. Holidays usually end with photos and a suntan. This one ended with an obsession. If Boyan Slat hadn't gone diving that summer, the world's best-known ocean clean-up project might never have existed.

Back in the Netherlands, Boyan made ocean plastic the subject of a school project and soon came up with a bold idea. Instead of sending boats to chase rubbish across millions of square kilometres, why not let the ocean currents bring the plastic to a fixed barrier? He presented the concept at a TEDx event in 2012. The video went viral, and within months he had left his aerospace engineering degree to found The Ocean Cleanup.

The target was the Great Pacific Garbage Patch, the largest of the five areas where currents concentrate floating plastic. Located between Hawaii and California, it covers about 1.6 million square kilometres, roughly three times the area of France. Contrary to popular belief, it isn't an island you could walk on. Much of it consists of tiny fragments, and abandoned fishing nets account for almost half of its mass.

Progress was anything but smooth. The first full-scale system, towed out from San Francisco in 2018, failed to hold on to the plastic, and part of it broke off a few months later. Critics, including some marine scientists, had been warning for years that the design would struggle in the open ocean, and they argued that the money would be better spent on stopping plastic at its source. Rather than abandon the project and go back to square one, the team redesigned it. Since 2021, a U-shaped barrier more than two kilometres long, pulled slowly by two vessels, has been collecting plastic that is then brought back to land and recycled.

The organisation has also taken some of the criticism on board. A 2021 study estimated that about a thousand rivers are responsible for around eighty per cent of the plastic entering the oceans, so The Ocean Cleanup now deploys river systems called Interceptors in places such as Jakarta in Indonesia and Kingston in Jamaica.

Its stated aim is to remove ninety per cent of the plastic floating in the oceans by 2040. Whether that's realistic is still debated, and the jury is still out. What is clear is that clean-ups alone can't solve the problem. Floating plastic is only the tip of the iceberg, because much more lies on beaches, on the seabed and in tiny pieces in the water. As long as plastic keeps flowing into the sea, someone will have to keep fishing it out. Still, the story shows what can happen when a teenager refuses to accept that a problem is too big to tackle.`,
    questions: [
      { q: "According to the text, how did critics think the money should be used?", options: ["*To prevent plastic from reaching the sea", "To build bigger ships", "To study fish in the Pacific"] },
      { q: "What does 'progress was anything but smooth' suggest?", options: ["*The project had many problems.", "The project moved very quickly.", "The project was easy from the start."] },
      { q: "Which popular idea about the garbage patch does the writer correct?", options: ["*That it is a solid island you could walk on", "That it lies between Hawaii and California", "That it contains plastic"] },
      { q: "What proportion of the patch's mass is made up of abandoned fishing nets?", options: ["*Nearly half", "About eighty per cent", "Ninety per cent"] },
      { q: "Why did the organisation start working in rivers?", options: ["*Research showed that a relatively small number of rivers carry most ocean plastic.", "The ocean system had to be stopped.", "Rivers are cheaper to clean than beaches."] },
      { q: "What happened to the first full-scale system?", options: ["*It couldn't keep the plastic, and part of it later broke off.", "It sank near San Francisco.", "It was never tested in the ocean."] },
      { q: "What was original about Boyan's idea?", options: ["*It used the movement of the water instead of chasing the plastic.", "It used divers to collect plastic by hand.", "It used satellites to find the plastic."] },
      { q: "What does the writer suggest with the conditional sentence in the first paragraph?", options: ["*The project started because of a chance experience.", "Boyan regrets going on holiday.", "Diving in Greece is dangerous."] },
      { q: "What happens to the plastic after it is collected?", options: ["*It is taken to land and recycled.", "It is burnt at sea.", "It is left in the barrier."] },
      { q: "What is the writer's view of the 2040 goal?", options: ["*Its success is uncertain, and clean-ups alone are not enough.", "It will certainly be reached.", "It is pointless and should be stopped."] },
      { q: "How large is the Great Pacific Garbage Patch?", options: ["*About 1.6 million square kilometres", "About two kilometres long", "About the size of France"] },
      { q: "What did Boyan give up to found The Ocean Cleanup?", options: ["*His university studies", "A job at TEDx", "His diving hobby"] }
    ],
    vocab: [
      ["obsession", "something that you can't stop thinking about"],
      ["bold", "brave and confident, not afraid of risk"],
      ["the jury is still out", "people have not decided yet"],
      ["contrary to popular belief", "although many people think the opposite"],
      ["fragment", "a small piece that has broken off something"],
      ["account for", "form a particular part of a total"],
      ["tow", "pull a boat or vehicle behind another one"],
      ["take on board", "accept an idea or criticism and think about it"],
      ["the tip of the iceberg", "a small, visible part of a much bigger problem"],
      ["tackle", "make a real effort to deal with a difficult problem"]
    ],
    gaps: [
      "Boyan [was diving](dive) off the Greek coast when he [noticed](notice) the plastic.",
      "If he [hadn't gone/had not gone](not go) diving that summer, the project might never have existed.",
      "Within months, he [had left/'d left](leave) his engineering degree.",
      "Critics [had been warning/'d been warning](warn) for years that the design would struggle.",
      "Since 2021, the barrier [has been collecting/has collected/'s been collecting](collect) plastic in the Pacific.",
      "[The](a / the / –) Great Pacific Garbage Patch lies between [–](a / the / –) Hawaii and [–](a / the / –) California, in [the](a / the / –) Pacific Ocean.",
      "[Much](Much / Many) of the patch consists of tiny fragments, and there are [fewer](less / fewer) large objects than people imagine.",
      "As long as plastic [keeps](keep) flowing into the sea, someone will have to fish it out.",
      "If countries [had acted/'d acted](act) earlier, the patch [wouldn't be/would not be](not be) so big today.",
      "Next month our school [is holding/is going to hold](hold) a beach clean-up. The date is already fixed."
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    writing: "Write an opinion paragraph (150 to 200 words): 'Is cleaning the ocean a waste of money if we keep producing plastic?' Use facts from the text and at least one conditional sentence."
  },

  /* ================== THE SECRETS OF STONEHENGE ================== */
  {
    id: "stonehenge-a1",
    audio: "audio/uk/stonehenge-a1.mp3",
    audioUS: "audio/us/stonehenge-a1.mp3",
    title: "The Secrets of Stonehenge",
    level: "A1",
    topic: "History & Science",
    grammar: ["Present Simple", "Past Simple", "There is / There are", "Comparatives & Superlatives"],
    intro: "A circle of huge stones, five thousand years old. Where do the stones come from?",
    text: `Stonehenge is a very old place in the south of England. It is a circle of big stones. People built it about five thousand years ago. There were no cars, trucks or machines then. Wow!

Some stones are really big and heavy. They weigh about twenty-five tonnes. Each stone is as heavy as four elephants! These big stones come from a place about twenty-five kilometres away.

The smaller stones are called bluestones. They come from the Preseli Hills in Wales. That is more than two hundred kilometres away. How did people move them? Good question! We don't know. Maybe they used wood, ropes and a lot of people.

In the middle, there is a big flat stone. It is called the Altar Stone. In 2024, scientists found something amazing. This stone comes from Scotland, more than seven hundred kilometres away! It travelled the furthest of all the stones.

Every year in June, on the longest day of the year, thousands of people go to Stonehenge. They watch the sun come up slowly over the stones. Are you going to visit Stonehenge one day?`,
    questions: [
      { q: "Where is Stonehenge?", options: ["*In the south of England", "In Wales", "In Scotland"] },
      { q: "How old is Stonehenge?", options: ["*About five thousand years old", "About five hundred years old", "About fifty years old"] },
      { q: "How heavy are the big stones?", options: ["*About twenty-five tonnes", "About four tonnes", "About seven hundred tonnes"] },
      { q: "What are the smaller stones called?", options: ["*Bluestones", "Altar Stones", "Elephant stones"] },
      { q: "Where do the bluestones come from?", options: ["*The Preseli Hills in Wales", "The south of England", "Scotland"] },
      { q: "What did people maybe use to move the stones?", options: ["*Wood, ropes and a lot of people", "Trucks and machines", "Elephants"] },
      { q: "Where does the Altar Stone come from?", options: ["*Scotland", "Wales", "England"] },
      { q: "What do people watch at Stonehenge in June?", options: ["*The sun coming up", "A football match", "The moon"] }
    ],
    vocab: [
      ["circle", "a round shape"],
      ["stone", "a hard piece of rock"],
      ["heavy", "difficult to lift"],
      ["rope", "a thick, strong string"],
      ["flat", "with no high or low parts"],
      ["scientist", "a person who studies the world and finds new facts"]
    ],
    gapBank: true,
    gaps: [
      "Stonehenge [is](be) in the south of England.",
      "People [built](build) it about five thousand years ago.",
      "The bluestones [come](come) from Wales.",
      "There [are](be) a lot of big stones in the circle.",
      "Look! The sun [is coming](come) up over the stones.",
      "Stonehenge is [an](a / an) old place.",
      "Each big stone is [as heavy as](heavy) four elephants.",
      "I [am going to/'m going to](be going to) visit Stonehenge next summer."
    ],
    writing: "Write 4 to 6 sentences about an old or famous place in your town or country. Where is it? What can you see there? Do you like it?"
  },
  {
    id: "stonehenge-a2",
    audio: "audio/uk/stonehenge-a2.mp3",
    audioUS: "audio/us/stonehenge-a2.mp3",
    title: "The Secrets of Stonehenge",
    level: "A2",
    topic: "History & Science",
    grammar: ["Past Simple", "Past Continuous", "Present Perfect", "Comparatives & Superlatives"],
    intro: "How did people move huge stones without machines? New science gives some answers.",
    text: `Imagine you are standing on Salisbury Plain in the south of England. In front of you is a huge circle of stones. Some of them are more than twice as tall as a person. This is Stonehenge, one of the most famous places in the world. The oldest part of it is even older than the Great Pyramid in Egypt.

People started building Stonehenge about five thousand years ago, and they were still changing it more than a thousand years later. First they dug a big round ditch. Later, they brought the stones. The biggest ones, called sarsens, weigh about twenty-five tonnes each. That's as heavy as four elephants! In 2020, scientists discovered that most of them came from West Woods, about twenty-five kilometres away.

The smaller bluestones travelled much further. They came from the Preseli Hills in Wales, more than two hundred kilometres away. Nobody knows exactly how people moved them. They had no machines, so it wasn't a piece of cake. They probably used wooden sledges, ropes and a lot of hard work.

The biggest surprise came in 2024. Scientists studied the Altar Stone, a six-tonne stone in the middle, and found that it came from the north-east of Scotland, more than seven hundred kilometres away. Archaeologists have called it one of the most exciting discoveries in years, because it shows that people in Britain were working together over very long distances.

Why did they build Stonehenge? That's the million-dollar question. Nothing is set in stone, but the sun gives us a clue. On the longest day of the year, the sun rises in line with the stones. Today, thousands of people visit Stonehenge on that day. If you go, you will see the same sunrise as people five thousand years ago.`,
    questions: [
      { q: "Where is Stonehenge?", options: ["*On Salisbury Plain in the south of England", "In the Preseli Hills in Wales", "In the north-east of Scotland"] },
      { q: "What did the builders do first?", options: ["*They dug a round ditch.", "They brought the bluestones.", "They put the Altar Stone in the middle."] },
      { q: "How long did people keep changing Stonehenge?", options: ["*More than a thousand years", "About five years", "About a hundred years"] },
      { q: "What are the biggest stones called?", options: ["*Sarsens", "Bluestones", "Altar Stones"] },
      { q: "What did scientists discover in 2020?", options: ["*Where most of the sarsens came from", "How old Stonehenge is", "How heavy the Altar Stone is"] },
      { q: "How far did the bluestones travel?", options: ["*More than two hundred kilometres", "About twenty-five kilometres", "More than seven hundred kilometres"] },
      { q: "What did the builders probably use?", options: ["*Sledges, ropes and hard work", "Machines", "Trucks and wheels"] },
      { q: "Why was the 2024 discovery a surprise?", options: ["*The Altar Stone came from more than seven hundred kilometres away.", "The Altar Stone was missing.", "The Altar Stone was made of metal."] },
      { q: "What gives us a clue about why Stonehenge was built?", options: ["*The sun", "The ditch", "The sledges"] },
      { q: "What can you see at Stonehenge on the longest day of the year?", options: ["*The sun rising in line with the stones", "The stones moving", "Scientists studying the Altar Stone"] }
    ],
    vocab: [
      ["a piece of cake", "something very easy"],
      ["ditch", "a long, narrow hole in the ground"],
      ["discover", "find something for the first time"],
      ["the million-dollar question", "the most important question, which is hard to answer"],
      ["sledge", "a thing without wheels for pulling heavy things over the ground or snow"],
      ["archaeologist", "a person who studies very old things that people left behind"],
      ["clue", "something that helps you to find an answer"],
      ["sunrise", "the time when the sun comes up"]
    ],
    gaps: [
      "People [started](start) building Stonehenge about five thousand years ago.",
      "Scientists [have studied/'ve studied](study) the stones for many years.",
      "I [was walking](walk) around the stones when the sun [came](come) up.",
      "Stonehenge is in [the](a / the / –) south of [–](a / the / –) England.",
      "The bluestones came from [the](a / the / –) Preseli Hills in Wales.",
      "There aren't [many](much / many) places as old as Stonehenge.",
      "The bluestones travelled [further/farther](far) than the sarsens.",
      "If you visit in June, you [will see/'ll see](see) the sunrise.",
      "Next summer, we [are visiting/'re visiting/are going to visit](visit) Stonehenge. We have already bought the tickets."
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    writing: "Write a postcard (60 to 80 words) from a trip to Stonehenge. What did you see? What did you learn? What are you going to do tomorrow?"
  },
  {
    id: "stonehenge-b1",
    audio: "audio/uk/stonehenge-b1.mp3",
    audioUS: "audio/us/stonehenge-b1.mp3",
    title: "The Secrets of Stonehenge",
    level: "B1",
    topic: "History & Science",
    grammar: ["Present Perfect", "Past Perfect", "Conditionals", "Comparatives & Superlatives"],
    intro: "Who built Stonehenge, how did they move the stones, and what was it for?",
    text: `For more than five thousand years, Stonehenge has stood on Salisbury Plain in the south of England, and for centuries people have been arguing about it. Who built it? How did they move such enormous stones? And why did they go to so much trouble?

We now know that Stonehenge wasn't built all at once. Around 3000 BC, people dug a circular ditch and bank. About five hundred years later, they raised the huge sarsen stones, some of which weigh around twenty-five tonnes. For centuries, nobody had been sure where these giants came from. Finding the answer was like looking for a needle in a haystack. Then, in 2020, a team compared a sample of one stone with rocks from all over southern England and found a match in West Woods, around twenty-five kilometres to the north.

The smaller bluestones are even more mysterious. Geologists have traced them to the Preseli Hills in west Wales, over two hundred kilometres away. Moving them without machines must have taken months of planning and the effort of hundreds of people, probably using wooden sledges and ropes.

But the most remarkable discovery came in 2024. For a long time, experts had assumed that the six-tonne Altar Stone, lying flat in the centre of the monument, came from Wales like the bluestones. When scientists carefully examined tiny crystals inside it, they realised they had been wrong. Believe it or not, the stone actually came from north-east Scotland, more than seven hundred kilometres away. Nobody knows yet whether it was dragged over land or carried by boat around the coast of Britain.

What was Stonehenge for? That's still the million-dollar question, and none of the answers are set in stone. Most archaeologists believe it had something to do with the sun. The stones are lined up with the sunrise on the longest day of the year and the sunset on the shortest, so it may have been a place for ceremonies or a kind of calendar. Human remains found there show that it was also used as a burial site.

If you visited Stonehenge today, you wouldn't be able to walk among the stones on a normal day. But each June, at the summer solstice, the site opens and thousands of people gather to watch the sun rise, just as people did thousands of years ago.`,
    questions: [
      { q: "What does the text say about how Stonehenge was built?", options: ["*It was built in stages over a long period.", "It was built in a single year.", "It was built by people from Scotland."] },
      { q: "What was the first thing people made at the site?", options: ["*A circular ditch and bank", "A circle of sarsen stones", "The Altar Stone"] },
      { q: "How did scientists find out where the sarsens came from?", options: ["*They compared a sample with rocks from other places.", "They found old drawings of the builders.", "They followed marks on the ground."] },
      { q: "Which sentence about the bluestones is true?", options: ["*They come from a hilly area in Wales.", "They are the heaviest stones.", "They come from Scotland."] },
      { q: "What, according to the writer, did moving the bluestones require?", options: ["*Careful planning and many workers", "Machines and metal tools", "Only a few strong people"] },
      { q: "What had experts believed about the Altar Stone before 2024?", options: ["*That it came from Wales", "That it came from Scotland", "That it came from West Woods"] },
      { q: "How did scientists discover where the Altar Stone really came from?", options: ["*By examining tiny crystals inside it", "By measuring its weight", "By reading old documents"] },
      { q: "What is still unknown about the Altar Stone?", options: ["*How it was transported", "How heavy it is", "Where it lies today"] },
      { q: "Which possible use of Stonehenge is NOT mentioned?", options: ["*A market", "A calendar", "A burial site"] },
      { q: "What happens at Stonehenge at the summer solstice?", options: ["*Visitors can go in among the stones to watch the sunrise.", "The site is closed to all visitors.", "Scientists move the Altar Stone."] }
    ],
    vocab: [
      ["set in stone", "fixed and impossible to change"],
      ["raise", "lift something or make it stand up"],
      ["sample", "a small amount of something that is taken to test it"],
      ["trace", "find where something came from"],
      ["remarkable", "unusual and surprising"],
      ["assume", "think that something is true without checking it"],
      ["ceremony", "a formal event, often a religious one"],
      ["a needle in a haystack", "something that is very hard to find"]
    ],
    gaps: [
      "People [have been arguing/'ve been arguing](argue) about Stonehenge for centuries.",
      "Before 2024, experts [had assumed/'d assumed](assume) that the Altar Stone came from Wales.",
      "When scientists [examined](examine) the crystals, they realised they [had been/'d been](be) wrong.",
      "Geologists [have traced/'ve traced](trace) the bluestones to Wales.",
      "The Altar Stone travelled [the furthest/the farthest](far) of all the stones.",
      "If you [visited](visit) Stonehenge today, you [wouldn't be/would not be](not be) able to walk among the stones.",
      "[The](a / the / –) Preseli Hills are in [–](a / the / –) Wales, and [the](a / the / –) Altar Stone came from [–](a / the / –) Scotland.",
      "The builders didn't have [much](much / many) equipment, but they had [many](much / many) helpers.",
      "This June, my family [is travelling/is traveling/is going to travel](travel) to Stonehenge for the solstice. We've booked a hotel."
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    writing: "Write a short blog post (100 to 140 words). You visited Stonehenge at the summer solstice. Describe the morning and say what you found most surprising about the stones."
  },
  {
    id: "stonehenge-b2",
    audio: "audio/uk/stonehenge-b2.mp3",
    audioUS: "audio/us/stonehenge-b2.mp3",
    title: "The Secrets of Stonehenge",
    level: "B2",
    topic: "History & Science",
    grammar: ["Present Perfect", "Past Perfect", "Conditionals", "Countability"],
    intro: "Old theories, new science and a stone that travelled more than seven hundred kilometres.",
    text: `Few monuments have inspired as many theories as Stonehenge. Over the centuries it has been described as a Druid temple, an astronomical computer, a healing centre and even a landing site for aliens. The truth, as archaeologists have been piecing it together over the past few decades, is a far cry from these ideas: less fanciful, but in many ways more astonishing.

Construction began around 3000 BC with a circular ditch and bank on Salisbury Plain in Wiltshire. Roughly five centuries later, the builders raised the giant sarsen stones, arranging them in an outer circle topped with horizontal stones and an inner horseshoe of five massive "trilithons", pairs of upright stones with a third laid across the top. The largest sarsens weigh around thirty tonnes. In 2020, scientists analysed a core of rock that had been drilled out of one stone during repairs in 1958 and kept by one of the workers for over sixty years. It finally revealed that most of the sarsens came from West Woods, about twenty-five kilometres to the north.

The bluestones present an even greater logistical puzzle. They were brought from the Preseli Hills in west Wales, a journey of well over two hundred kilometres. Exactly how this was done remains controversial. Some researchers favour a land route using sledges on wooden rails, while others argue for rafts along the coast.

Then, in 2024, a study published in the journal Nature overturned one of the few things experts had thought they knew. The six-tonne Altar Stone, which had long been assumed to come from Wales, was shown to have originated in north-east Scotland, more than seven hundred kilometres away. The team had been analysing the age and chemistry of microscopic mineral grains inside the stone, and the results matched rocks in the Orcadian Basin, not Wales. If the researchers hadn't used these new techniques, the old assumption might never have been challenged. The finding implies a level of communication and cooperation across Stone Age Britain that few had imagined.

As for its purpose, that remains the million-dollar question, although most experts agree that the sun is central. The monument's main axis is aligned with the midsummer sunrise and the midwinter sunset, which suggests that seasonal gatherings, perhaps feasts or ceremonies, took place there. Cremated human remains show that Stonehenge also served as a cemetery for several centuries.

Today, Stonehenge is a UNESCO World Heritage Site managed by English Heritage, and visitors normally view the stones from a path around them. The exception is the summer solstice, when the site opens at dawn and thousands of people gather among the stones. If the builders could see the crowds, they might be pleased that, five thousand years on, their monument still brings people together on the longest day of the year.`,
    questions: [
      { q: "What does the writer suggest about older theories, such as the one about aliens?", options: ["*They are more imaginative than the evidence supports.", "They have been confirmed by recent studies.", "They come from the 2024 study."] },
      { q: "What was unusual about the rock used in the 2020 study?", options: ["*Someone had kept it for decades after repairs to the monument.", "It had been found in a river in Wales.", "It came from the Altar Stone."] },
      { q: "Why does the writer say the 2024 study 'overturned' something?", options: ["*It showed that a long-held belief about the Altar Stone was wrong.", "It proved that Stonehenge is younger than people thought.", "It showed that the Altar Stone had fallen over."] },
      { q: "What does the discovery suggest about people in Stone Age Britain?", options: ["*They communicated and cooperated across great distances.", "They had machines for moving stones.", "They lived mainly in Scotland."] },
      { q: "Which way of moving the bluestones is NOT mentioned?", options: ["*Wheeled carts", "Sledges on wooden rails", "Rafts along the coast"] },
      { q: "What is a trilithon?", options: ["*Two upright stones with a third stone across the top", "A circle of bluestones", "A ditch around the monument"] },
      { q: "What shows that Stonehenge was used as a cemetery?", options: ["*Cremated human remains", "Written records", "Paintings on the stones"] },
      { q: "How did the scientists identify where the Altar Stone came from?", options: ["*By analysing tiny mineral grains inside it", "By studying old maps", "By measuring the stone's weight"] },
      { q: "What happens on a normal visit to Stonehenge today?", options: ["*Visitors walk on a path around the stones.", "Visitors can touch the Altar Stone.", "Visitors can stand among the stones at sunrise."] },
      { q: "Roughly when were the sarsens raised?", options: ["*Around 2500 BC", "Around 3000 BC", "Around 1958"] },
      { q: "What does 'logistical puzzle' refer to here?", options: ["*The question of how the stones were transported", "The question of why Stonehenge was built", "The question of who owns Stonehenge today"] },
      { q: "What is the tone of the final sentence?", options: ["*Hopeful and thoughtful", "Angry and critical", "Doubtful and worried"] }
    ],
    vocab: [
      ["a far cry from", "very different from"],
      ["fanciful", "imaginative but not realistic"],
      ["astonishing", "extremely surprising"],
      ["reveal", "show something that was hidden or unknown"],
      ["logistical", "connected with planning how to move people and things"],
      ["controversial", "causing a lot of disagreement"],
      ["overturn", "show that an earlier belief or decision was wrong"],
      ["originate", "come from a particular place"],
      ["imply", "suggest something without saying it directly"],
      ["aligned with", "in a straight line with something"]
    ],
    gaps: [
      "Archaeologists [have been piecing/'ve been piecing](piece) the story together for decades.",
      "The worker [had kept/'d kept](keep) the core for over sixty years before scientists analysed it.",
      "The team [had been analysing/had been analyzing/'d been analysing](analyse) tiny grains when they found the match.",
      "If the researchers [hadn't used/had not used](not use) new techniques, they [wouldn't have found/would not have found](not find) the answer.",
      "If the builders [could](can) see the crowds today, they [would be/'d be](be) pleased.",
      "[The](a / the / –) Altar Stone came from [the](a / the / –) Orcadian Basin in [–](a / the / –) Scotland, not from [–](a / the / –) Wales.",
      "Stonehenge is managed by [–](a / the / –) English Heritage and is on [the](a / the / –) UNESCO World Heritage list.",
      "There is [little](little / few) written evidence, so we have [few](little / few) certain answers.",
      "[Stay](stay) on the path and [don't climb/do not climb](not climb) on the stones.",
      "I think there [will be/'ll be](be) even more visitors at next year's solstice."
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    writing: "Write a short article (150 to 200 words) for a teen magazine: 'Stonehenge: what we know and what we still don't'. Use at least one past perfect and one conditional sentence."
  }

  /* ← To add a lesson, paste a new block above this line (and put a comma after the } before it). */
];
