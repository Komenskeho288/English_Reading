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
    grammar: ["Present Simple", "Imperatives", "Comparatives & Superlatives"],
    intro: "Why are so many teenagers tired in the morning?",
    text: `Are you tired in the morning? Many teenagers are. They feel sleepy at school.

Teenagers need eight to ten hours of sleep every night. But a lot of them sleep only six or seven hours.

Why? In the evening, your body says: "Go to sleep now." But a teenager's body says it later. So at ten o'clock, teenagers are not sleepy. They are wide awake!

Phones are a problem too. A lot of teenagers watch videos in bed.

Sleep is very important. When you sleep, your brain remembers new words. Your body grows, too.

Here are some tips. Put your phone in another room. Go to bed at the same time every day. Open the curtains in the morning. Sleep well!`,
    questions: [
      { q: "How do many teenagers feel at school?", options: ["*Sleepy", "Hungry", "Angry"] },
      { q: "How many hours of sleep does a teenager need?", options: ["*Eight to ten", "Six or seven", "Two or three"] },
      { q: "How many hours do a lot of teenagers sleep?", options: ["*Six or seven", "Eight to ten", "Twelve"] },
      { q: "When does a teenager's body say 'Go to sleep'?", options: ["*Later than an adult's body", "Earlier than an adult's body", "In the morning"] },
      { q: "How do many teenagers feel at ten o'clock in the evening?", options: ["*Wide awake", "Very sleepy", "Hungry"] },
      { q: "What do a lot of teenagers do in bed?", options: ["*They watch videos.", "They read books.", "They do homework."] },
      { q: "What does your brain do when you sleep?", options: ["*It remembers new words.", "It stops.", "It watches videos."] },
      { q: "Where can you put your phone at night?", options: ["*In another room", "Under your pillow", "Next to your bed"] }
    ],
    vocab: [
      ["tired", "needing rest or sleep"],
      ["sleepy", "wanting to sleep"],
      ["wide awake", "not sleepy at all"],
      ["brain", "the part of your head that thinks"],
      ["tip", "a short, useful idea"],
      ["curtains", "pieces of cloth in front of a window"]
    ],
    gapBank: true,
    gaps: [
      "Many teenagers [feel](feel) tired in the morning.",
      "A teenager [needs](need) eight to ten hours of sleep.",
      "At ten o'clock, teenagers [are not/aren't](not be) sleepy.",
      "[Put](put) your phone in another room.",
      "[Go](go) to bed at the same time every day.",
      "Teenagers go to sleep [later](late) than their parents.",
      "Sleep is [the best](good) medicine!"
    ],
    writing: "Write 4 to 6 sentences about your evening. What time do you go to bed? Where is your phone at night? Are you tired in the morning?"
  },
  {
    id: "sleep-a2",
    audio: "audio/uk/sleep-a2.mp3",
    audioUS: "audio/us/sleep-a2.mp3",
    title: "The Sleepy Teenage Brain",
    level: "A2",
    topic: "Health & Science",
    grammar: ["Present Simple", "Present Continuous", "Past Simple", "Comparatives & Superlatives"],
    intro: "Teenagers aren't lazy. Their body clock is different.",
    text: `Last Monday, my alarm rang at half past six. I had a great dream about a football match, so I stayed in bed for ten more minutes. In my first lesson, I couldn't stop yawning. Is this you too?

Scientists study teenage sleep, and they say that teenagers are not lazy. Their body clock is different.

Everyone has a body clock. In the evening, it tells you to go to sleep. But when you become a teenager, your body clock changes. You feel sleepy about two hours later than before. So many teenagers aren't tired at ten o'clock. But they still have to get up early for school.

Teenagers need eight to ten hours of sleep. Many get much less. Without enough sleep, it's harder to remember things at school. You also get angry more easily, and you get ill more often.

Some schools are changing their times. In 2022, California, in the USA, made a new law. Now most high schools there can't start before half past eight.

So what can you do? Put your phone away an hour before bed. Then you fall asleep faster. Go to bed at the same time every night, even at the weekend. And in the morning, open the curtains. The light wakes up your body clock.`,
    questions: [
      { q: "Why did the writer stay in bed for ten more minutes?", options: ["*He had a great dream.", "He was ill.", "It was Sunday."] },
      { q: "What time did the alarm ring?", options: ["*At half past six", "At half past eight", "At ten o'clock"] },
      { q: "What happened in the writer's first lesson?", options: ["*He couldn't stop yawning.", "He fell asleep.", "He was late."] },
      { q: "What do scientists say about teenagers?", options: ["*Their body clock is different.", "They are lazy.", "They need less sleep."] },
      { q: "What happens to the body clock when you become a teenager?", options: ["*You feel sleepy about two hours later.", "It stops working.", "You feel sleepy earlier."] },
      { q: "How much sleep do teenagers need?", options: ["*Eight to ten hours", "Six hours", "Twelve hours"] },
      { q: "Which is NOT a problem when you don't sleep enough?", options: ["*You grow faster.", "It's harder to remember things.", "You get ill more often."] },
      { q: "What happened in California in 2022?", options: ["*A new law changed school start times.", "Schools closed.", "Phones were banned."] },
      { q: "What helps you fall asleep faster?", options: ["*Putting your phone away an hour before bed", "Watching videos in bed", "Going to bed later at the weekend"] },
      { q: "What does morning light do?", options: ["*It wakes up your body clock.", "It makes you sleepy.", "It helps you remember words."] }
    ],
    vocab: [
      ["alarm", "a clock that makes a noise to wake you up"],
      ["yawn", "open your mouth wide because you are tired"],
      ["lazy", "not wanting to work"],
      ["body clock", "the part of you that knows when to sleep and wake up"],
      ["remember", "keep something in your head"],
      ["law", "a rule that everyone must follow"],
      ["fall asleep", "start sleeping"],
      ["curtains", "pieces of cloth in front of a window"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Last Monday, my alarm [rang](ring) at half past six.",
      "I [stayed](stay) in bed for ten more minutes.",
      "Teenagers [need](need) eight to ten hours of sleep.",
      "Look! My brother [is sleeping/'s sleeping](sleep) on the sofa.",
      "In 2022, California [made](make) a new law.",
      "Many teenagers don't get [much](much / many) sleep.",
      "California is in [the](a / the / –) USA.",
      "[Don't take/Do not take](not take) your phone to bed.",
      "Without sleep, it's [harder](hard) to remember things.",
      "Monday morning is [the worst](bad) time of the week."
    ],
    writing: "Your friend is always tired at school. Write a short message to them (50 to 80 words). Give them three tips. Use 'Don't …' once."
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
    text: `By the time the bus arrived, Lena had been standing at the stop for ten minutes with her eyes half closed. She had gone to bed at eleven, lain awake until after midnight and then dragged herself out of bed at half past six. Lena isn't lazy, and she isn't unusual. According to sleep scientists, she is a perfectly normal teenager living in a world that runs on an adult timetable. Sound familiar?

The key to the puzzle is the circadian rhythm, the roughly twenty-four-hour clock that tells our bodies when to be alert and when to rest. In the evening, this clock signals the brain to release melatonin, which prepares us for sleep. Meanwhile, a chemical called adenosine builds up in the brain the longer we stay awake, creating what researchers call "sleep pressure". During puberty, both systems change. Melatonin is released up to two hours later, and sleep pressure builds more slowly, so teenagers can stay as alert as owls late into the evening without much effort.

None of this would be a problem if teenagers could simply sleep in. But most school days begin early, so many teens collect a "sleep debt" from Monday to Friday and then sleep until noon at the weekend. Scientists call the difference "social jet lag". It's as if you flew across several time zones every Saturday and back again every Monday. Tired students find it harder to concentrate, remember less of what they've studied, and are more likely to feel anxious or low.

Then there's the elephant in the room: phones. They are often blamed, and they do play a part, though perhaps not the one people expect. For years, the blue light from screens was seen as the main villain. More recent research suggests that the light itself has a fairly small effect. The real issue is what's on the screen: messages, games and endless videos that keep the brain engaged and push bedtime later.

The strongest evidence for change has come from real schools. In 2016, high schools in Seattle moved their start time from 7:50 to 8:45. Researchers asked students to wear activity monitors on their wrists before and after the change. The results were a wake-up call for schools everywhere. Students slept over half an hour longer, were late less often and got better grades. If the researchers hadn't measured sleep so carefully, critics would have claimed that students were simply going to bed later. Soon afterwards, California passed a law, which came into force in 2022, that stops high schools from starting before 8:30.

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
    grammar: ["Past Simple", "Present Simple", "Imperatives", "Comparatives & Superlatives"],
    intro: "A Dutch teenager saw plastic in the sea and decided to do something.",
    text: `Boyan Slat is from the Netherlands. When he was sixteen, he went on holiday to Greece. He swam in the sea. He wanted to see fish, but he saw a lot of plastic bags. He was very sad.

Boyan had a big idea. He wanted to clean the ocean. Some people said, "That's impossible!" But Boyan didn't stop. When he was eighteen, he started a team called The Ocean Cleanup.

There is a lot of plastic in the Pacific Ocean. One place is three times bigger than France!

Boyan's team uses a very long net. Two ships pull the net through the water. The plastic goes into the net.

You can help, too. Take a bag to the shop. Use a bottle again and again. Don't throw rubbish on the ground!`,
    questions: [
      { q: "Where is Boyan Slat from?", options: ["*The Netherlands", "Greece", "France"] },
      { q: "How old was Boyan on holiday in Greece?", options: ["*Sixteen", "Eighteen", "Ten"] },
      { q: "What did Boyan see in the sea?", options: ["*A lot of plastic bags", "A lot of fish", "Ships"] },
      { q: "How did Boyan feel?", options: ["*Sad", "Happy", "Hungry"] },
      { q: "What did some people say about his idea?", options: ["*It's impossible.", "It's easy.", "It's cheap."] },
      { q: "What is the name of Boyan's team?", options: ["*The Ocean Cleanup", "The Plastic Team", "The Sea Friends"] },
      { q: "How big is one plastic place in the Pacific Ocean?", options: ["*Three times bigger than France", "As big as a ship", "Smaller than Greece"] },
      { q: "What pulls the net through the water?", options: ["*Two ships", "Fish", "Boyan"] }
    ],
    vocab: [
      ["holiday", "a time when you don't go to school or work and often travel"],
      ["plastic", "a light material for bags and bottles"],
      ["impossible", "that nobody can do"],
      ["team", "a group of people who work together"],
      ["net", "a bag made of string with holes, for catching things"],
      ["rubbish", "things that you throw away"]
    ],
    gapBank: true,
    gaps: [
      "When he was sixteen, Boyan [went](go) to Greece.",
      "He [saw](see) a lot of plastic in the sea.",
      "[There is](there is / there are) a lot of plastic in the Pacific Ocean.",
      "The plastic place is [bigger](big) than France.",
      "Two ships [pull](pull) the net.",
      "[Take](take) a bag to the shop.",
      "[Don't throw/Do not throw](not throw) rubbish on the ground."
    ],
    writing: "Write 4 to 6 sentences. What can you do for the ocean? Do you take a bag to the shop? Do you use a bottle again?"
  },
  {
    id: "ocean-a2",
    audio: "audio/uk/ocean-a2.mp3",
    audioUS: "audio/us/ocean-a2.mp3",
    title: "Cleaning the Ocean",
    level: "A2",
    topic: "Environment",
    grammar: ["Past Simple", "Present Simple", "Present Continuous", "Comparatives & Superlatives"],
    intro: "How a school project became one of the biggest clean-up projects in the world.",
    text: `In 2011, a sixteen-year-old Dutch boy called Boyan Slat went swimming in the sea near Greece. Suddenly he noticed something strange. There were more plastic bags in the water than fish! He couldn't forget it.

Back at school, Boyan chose ocean plastic for a science project. The sea moves plastic around the world. A lot of it collects in one big area between Hawaii and California. People call it the Great Pacific Garbage Patch. It isn't an island. It's more like a soup of small pieces of plastic, and it's three times bigger than France.

Boyan had an idea for cleaning it. Many people said it was crazy. But in 2013, when he was eighteen, he started The Ocean Cleanup.

The first machine didn't work. It broke, and the plastic escaped. But the team didn't give up. Their new system is a very long net. Two ships pull it slowly through the water. Every year, they take tons of plastic out of the Pacific.

The team also stops plastic in rivers, before it reaches the sea. Their machines are working in countries like Indonesia and Jamaica.

Boyan wants to clean ninety per cent of the plastic in the oceans by 2040. Can he do it? Nobody knows. But we can all help. Use less plastic, and take your rubbish home from the beach.`,
    questions: [
      { q: "Where was Boyan when he noticed the plastic?", options: ["*In the sea near Greece", "At school", "On a ship near Hawaii"] },
      { q: "What did he see in the water?", options: ["*More plastic bags than fish", "More fish than plastic", "A big ship"] },
      { q: "What did Boyan choose for his science project?", options: ["*Ocean plastic", "Fish", "Greece"] },
      { q: "What is the Great Pacific Garbage Patch like?", options: ["*A soup of small pieces of plastic", "A plastic island", "A big ship"] },
      { q: "How big is it?", options: ["*Three times bigger than France", "As big as Hawaii", "Smaller than Greece"] },
      { q: "When did Boyan start The Ocean Cleanup?", options: ["*In 2013", "In 2011", "In 2021"] },
      { q: "What happened to the first machine?", options: ["*It broke.", "It worked very well.", "It went to Hawaii."] },
      { q: "What does the team do every year?", options: ["*Takes tons of plastic out of the Pacific", "Stops working", "Builds a plastic island"] },
      { q: "Why does the team put machines in rivers?", options: ["*To stop plastic before it reaches the sea", "To catch fish", "To make electricity"] },
      { q: "What does Boyan want to do by 2040?", options: ["*Clean ninety per cent of ocean plastic", "Build more ships", "Visit Indonesia"] }
    ],
    vocab: [
      ["notice", "see something for the first time"],
      ["strange", "unusual, surprising"],
      ["collect", "come together in one place"],
      ["soup", "(here) water with lots of small things in it"],
      ["crazy", "very silly; not possible"],
      ["escape", "get out"],
      ["give up", "stop trying"],
      ["reach", "get to a place"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "In 2011, Boyan [went](go) swimming near Greece.",
      "In 2013, he [started](start) The Ocean Cleanup.",
      "The first machine [didn't work/did not work](not work).",
      "Two ships [pull](pull) the net through the water.",
      "Right now, their machines [are working/'re working](work) in Indonesia.",
      "The garbage patch is between Hawaii and California, in [the](a / the / –) Pacific Ocean.",
      "There were [more](many) plastic bags than fish!",
      "There isn't [much](much / many) time to clean the oceans.",
      "[Take](take) your rubbish home from the beach."
    ],
    writing: "Write about plastic in your life (50 to 80 words). What plastic things did you use yesterday? What are you going to change?"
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
    topic: "History",
    grammar: ["Present Simple", "Past Simple", "There is / There are", "Comparatives & Superlatives"],
    intro: "A circle of huge stones, five thousand years old. Where do the stones come from?",
    text: `Stonehenge is a very old place in the south of England. It is a circle of big stones. People built it about five thousand years ago. There were no cars or machines then!

Some stones are very big. Each stone is as heavy as four elephants! They come from a place near Stonehenge.

The small stones are called bluestones. They come from Wales. That is more than two hundred kilometres away. How did people move them? We don't know. Maybe they used wood, ropes and a lot of people.

There is a big flat stone in the middle. In 2024, scientists found something amazing. This stone comes from Scotland! It is the stone from the furthest place.

June 21 is the longest day of the year. On this day, a lot of people visit Stonehenge. They watch the sun come up over the stones.`,
    questions: [
      { q: "Where is Stonehenge?", options: ["*In the south of England", "In Scotland", "In Wales"] },
      { q: "What is Stonehenge?", options: ["*A circle of big stones", "A big house", "A mountain"] },
      { q: "When did people build it?", options: ["*About five thousand years ago", "About five hundred years ago", "In 2024"] },
      { q: "How heavy is each big stone?", options: ["*As heavy as four elephants", "As heavy as a car", "As heavy as a person"] },
      { q: "Where do the bluestones come from?", options: ["*Wales", "Scotland", "Near Stonehenge"] },
      { q: "How did people move the stones?", options: ["*We don't know.", "With cars", "With machines"] },
      { q: "What did scientists find in 2024?", options: ["*The flat stone in the middle comes from Scotland.", "The bluestones come from England.", "Stonehenge is new."] },
      { q: "When do a lot of people visit Stonehenge?", options: ["*On the longest day of the year, in June", "At Christmas", "Every Monday"] }
    ],
    vocab: [
      ["circle", "a round shape"],
      ["build", "make a house or other big thing"],
      ["heavy", "difficult to lift"],
      ["rope", "a very thick string"],
      ["scientist", "a person who studies the world"],
      ["flat", "with no high or low parts"]
    ],
    gapBank: true,
    gaps: [
      "Stonehenge [is](be) a circle of big stones.",
      "People [built](build) it five thousand years ago.",
      "[There were](there was / there were) no machines then.",
      "Each big stone is [as heavy as](heavy) four elephants.",
      "The bluestones are [smaller](small) than the other stones.",
      "June 21 is the [longest](long) day of the year.",
      "We [don't know/do not know](not know) how people moved the stones."
    ],
    writing: "Write 4 to 6 sentences about an old place in your country. Where is it? How old is it? Do you want to visit it?"
  },
  {
    id: "stonehenge-a2",
    audio: "audio/uk/stonehenge-a2.mp3",
    audioUS: "audio/us/stonehenge-a2.mp3",
    title: "The Secrets of Stonehenge",
    level: "A2",
    topic: "History",
    grammar: ["Past Simple", "Present Simple", "Present Continuous", "Comparatives & Superlatives"],
    intro: "How did people move huge stones without machines? New science gives some answers.",
    text: `Imagine you are standing in a field in the south of England. In front of you is a huge circle of stones. Some of them are twice as tall as a person. This is Stonehenge. Parts of it are older than the Great Pyramid in Egypt.

People started building Stonehenge about five thousand years ago. They changed it many times in the next thousand years. The biggest stones weigh about twenty-five tonnes each. That's as heavy as four elephants! In 2020, scientists found out that most of them came from a place about twenty-five kilometres away.

The smaller stones travelled much further. They came from Wales, more than two hundred kilometres away. Nobody knows how people moved them. They had no machines, so it wasn't easy. They probably used wood, ropes and a lot of hard work.

The biggest surprise came in 2024. Scientists studied the big stone in the middle. They found that it came from the north of Scotland, more than seven hundred kilometres away! This shows that people in different parts of Britain worked together.

Why did people build Stonehenge? We still don't know. But the sun gives us an idea. On the longest day of the year, the sun comes up in line with the stones. Today, thousands of people visit Stonehenge on that day. They see the same sunrise as people five thousand years ago.`,
    questions: [
      { q: "How tall are some of the stones?", options: ["*Twice as tall as a person", "As tall as a house", "As tall as a pyramid"] },
      { q: "What is older than the Great Pyramid?", options: ["*Parts of Stonehenge", "All of Wales", "The sunrise"] },
      { q: "When did people start building Stonehenge?", options: ["*About five thousand years ago", "In 2020", "A thousand years ago"] },
      { q: "How heavy are the biggest stones?", options: ["*About twenty-five tonnes each", "About two tonnes", "As heavy as one elephant"] },
      { q: "What did scientists find out in 2020?", options: ["*Most big stones came from about twenty-five kilometres away.", "The stones came from Egypt.", "Stonehenge is new."] },
      { q: "Where did the smaller stones come from?", options: ["*Wales", "Scotland", "Egypt"] },
      { q: "What did people probably use to move the stones?", options: ["*Wood, ropes and hard work", "Machines", "Elephants"] },
      { q: "Where did the big stone in the middle come from?", options: ["*The north of Scotland", "Wales", "A field near Stonehenge"] },
      { q: "What does the 2024 discovery show?", options: ["*People in different parts of Britain worked together.", "Nobody lived in Scotland.", "The stones are new."] },
      { q: "What happens on the longest day of the year?", options: ["*The sun comes up in line with the stones.", "Stonehenge is closed.", "Scientists move the stones."] }
    ],
    vocab: [
      ["imagine", "make a picture in your head"],
      ["huge", "very big"],
      ["weigh", "be heavy; have a weight of"],
      ["find out", "learn a new fact"],
      ["travel", "go from one place to another"],
      ["rope", "a very thick string"],
      ["surprise", "something you didn't expect"],
      ["sunrise", "the time when the sun comes up"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "People [started](start) building Stonehenge five thousand years ago.",
      "They [changed](change) it many times.",
      "The small stones travelled [further/farther](far) than the big stones.",
      "In 2024, scientists [studied](study) the big stone in the middle.",
      "Look! The sun [is coming/'s coming](come) up over the stones.",
      "The Great Pyramid is in [–](a / the / –) Egypt.",
      "The stones are [as heavy as](heavy) four elephants.",
      "[Did you visit](you / visit) an old place last summer?",
      "There weren't [any](some / any) machines five thousand years ago."
    ],
    writing: "Write about a famous old place you know (50 to 80 words). Where is it? How old is it? When did you visit it? What did you see?"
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
  },

  /* ================== CHRISTMAS AROUND THE WORLD ================== */
  {
    id: "xmasworld-a1",
    audio: "audio/uk/xmasworld-a1.mp3",
    audioUS: "audio/us/xmasworld-a1.mp3",
    title: "Christmas Around the World",
    level: "A1",
    topic: "Celebrations & Culture",
    grammar: ["Present Simple", "There is / There are", "Comparatives & Superlatives"],
    intro: "Fish, funny little men, fried chicken and a Christmas on the beach.",
    text: `Christmas is a big holiday in many countries. But people celebrate it in different ways.

In the Czech Republic, families eat fish and potato salad on 24 December. After dinner, they open their presents.

In Iceland, there are thirteen funny little men. They come before Christmas. Children put a shoe in the window. Good children get a small present in the shoe. Naughty children get a potato!

In Japan, Christmas isn't a holiday. People go to work. But many families eat chicken from KFC at Christmas.

In Australia, Christmas is in summer. It's hot! Families often go to the beach.

In the Philippines, Christmas is very long. It starts in September!

Which Christmas do you like best?`,
    questions: [
      { q: "What do Czech families eat on 24 December?", options: ["*Fish and potato salad", "Chicken", "A potato"] },
      { q: "When do Czech children open their presents?", options: ["*After dinner on 24 December", "In September", "In the summer"] },
      { q: "How many funny little men are there in Iceland?", options: ["*Thirteen", "Three", "Twenty"] },
      { q: "Where do children in Iceland put a shoe?", options: ["*In the window", "Under the tree", "On the beach"] },
      { q: "What do naughty children in Iceland get?", options: ["*A potato", "A present", "A fish"] },
      { q: "What do many Japanese families eat at Christmas?", options: ["*Chicken from KFC", "Fish", "Potato salad"] },
      { q: "What is Christmas like in Australia?", options: ["*It's hot.", "It's very cold.", "It's in September."] },
      { q: "When does Christmas start in the Philippines?", options: ["*In September", "In December", "In January"] }
    ],
    vocab: [
      ["holiday", "a day when people don't go to work or school"],
      ["celebrate", "do something special on an important day"],
      ["present", "a thing that you give to someone"],
      ["naughty", "bad (about children)"],
      ["summer", "the hottest time of the year"],
      ["beach", "the land next to the sea"]
    ],
    gapBank: true,
    gaps: [
      "Czech families [eat](eat) fish on 24 December.",
      "[There are](there is / there are) thirteen funny little men in Iceland.",
      "Christmas in Japan [isn't/is not](not be) a holiday.",
      "Children [put](put) a shoe in the window.",
      "Australia is [hotter](hot) than the Czech Republic in December.",
      "The Philippines has [the longest](long) Christmas.",
      "My family [goes](go) to the beach at Christmas."
    ],
    writing: "Write 4 to 6 sentences about Christmas in your family. What do you eat? When do you open your presents? What do you like best?"
  },
  {
    id: "xmasworld-a2",
    audio: "audio/uk/xmasworld-a2.mp3",
    audioUS: "audio/us/xmasworld-a2.mp3",
    title: "Christmas Around the World",
    level: "A2",
    topic: "Celebrations & Culture",
    grammar: ["Present Simple", "Past Simple", "Future", "Articles"],
    intro: "Our class project: candles in Mexico, books in Iceland, chicken in Japan and spider webs in Ukraine.",
    text: `Do you know how people celebrate Christmas in other countries? Our class did a project about it. Here are our favourite traditions.

In Mexico, the fun starts on 16 December. For nine nights, people walk through the streets with candles and sing songs. Every evening ends with a party. Children break a piñata full of sweets.

In Iceland, many families give each other books on Christmas Eve. Then everyone reads in bed with hot chocolate. Icelanders call it the Christmas book flood.

In 1974, KFC started some adverts in Japan: "Kentucky for Christmas!" Today, millions of Japanese families eat fried chicken at Christmas. Some people order it weeks before.

In Ukraine, people put spider webs on their Christmas trees! An old story says that a poor family had no decorations. In the night, a spider covered their tree with webs. In the morning sun, the webs looked like silver. Today, most people in Ukraine celebrate Christmas on 25 December, not on 7 January.

Which tradition are you going to try this year? I'm going to try the book flood. It sounds lovely!`,
    questions: [
      { q: "What did the writer's class do?", options: ["*A project about Christmas", "A trip to Mexico", "A book"] },
      { q: "How long does the Mexican tradition last?", options: ["*Nine nights", "Sixteen nights", "One night"] },
      { q: "What do Mexican people carry through the streets?", options: ["*Candles", "Books", "Spider webs"] },
      { q: "What do children break at the party?", options: ["*A piñata full of sweets", "A plate", "A Christmas tree"] },
      { q: "What do Icelandic families give each other on Christmas Eve?", options: ["*Books", "Chicken", "Candles"] },
      { q: "What is the 'Christmas book flood'?", options: ["*Giving books and reading in bed", "A storm at Christmas", "A cheap book shop"] },
      { q: "When did KFC start its Christmas adverts in Japan?", options: ["*In 1974", "In 2023", "In 1947"] },
      { q: "What did the spider do in the Ukrainian story?", options: ["*It covered the tree with webs.", "It ate the decorations.", "It woke the family up."] },
      { q: "What did the webs look like in the morning?", options: ["*Silver", "Gold", "Snow"] },
      { q: "When do most people in Ukraine celebrate Christmas today?", options: ["*On 25 December", "On 7 January", "On 16 December"] }
    ],
    vocab: [
      ["tradition", "something people do in the same way for many years"],
      ["candle", "a stick of wax that gives light when it burns"],
      ["flood", "a lot of water (or things) that comes suddenly"],
      ["advert", "a short film or picture that tells you to buy something"],
      ["order", "ask a shop or restaurant for something"],
      ["decoration", "a pretty thing that you put on a tree or in a room"],
      ["cover", "put something over something else"],
      ["lovely", "very nice"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Our class [did](do) a project about Christmas.",
      "[Do you eat](you / eat) fried chicken at Christmas?",
      "In 1974, KFC [started](start) some adverts in Japan.",
      "In the night, a spider [covered](cover) the tree with webs.",
      "Every evening, children [break](break) a piñata.",
      "I [am going to try/'m going to try](try) the book flood.",
      "We are in [–](a / the / –) Mexico, near [the](a / the / –) sea.",
      "Reading in bed is [nicer](nice) than watching TV.",
      "There aren't [many](much / many) decorations on our tree."
    ],
    writing: "Write a short post for your class blog (50 to 80 words). Which Christmas tradition from the text do you like best? Why? Use 'I'm going to …' once."
  },
  {
    id: "xmasworld-b1",
    audio: "audio/uk/xmasworld-b1.mp3",
    audioUS: "audio/us/xmasworld-b1.mp3",
    title: "Christmas Around the World",
    level: "B1",
    topic: "Celebrations & Culture",
    grammar: ["Present Perfect", "Past Perfect", "Conditionals", "Articles"],
    intro: "A Christmas that starts in September, a giant cat, hidden brooms and a fish in the bath.",
    text: `If you could spend Christmas in any country in the world, where would you go? Before you answer, take a quick tour. You might be surprised.

Let's start in the Philippines, where people have been counting down to Christmas since September. As soon as the 'ber' months begin, shopping centres play carols and families hang up parols, colourful star-shaped lanterns. From 16 December, many Filipinos get up before sunrise for nine early-morning church services. Talk about dedication!

In Japan, only about one percent of people are Christians, so 25 December is a normal working day. Yet Christmas has become hugely popular there, mainly as a time for lights, presents and romantic dinners. And then there's the chicken. Before 1974, very few Japanese families had eaten fried chicken at Christmas. That year, KFC launched its 'Kentucky for Christmas!' campaign, and it was a huge hit. Today, the queues outside some restaurants on Christmas Eve go round the block.

Iceland, on the other hand, keeps things wonderfully strange. Instead of one Santa, there are thirteen Yule Lads, mischievous characters with names like Spoon-Licker and Door-Slammer. And don't forget the Yule Cat, a giant cat that, according to legend, eats anyone who hasn't got new clothes for Christmas! On a calmer note, Icelanders love giving books on Christmas Eve. They even have a word for it, Jólabókaflóð, which means 'the Christmas book flood'.

In Norway, some families still hide their brooms on Christmas Eve. An old belief says that witches and evil spirits come out that night, looking for something to fly on.

Closer to home, Czech families spend Christmas Eve eating carp and potato salad. Some people keep a fish scale in their wallet all year, hoping it will bring them money. Some families used to keep a live carp in the bath for a few days before Christmas, although this tradition is slowly disappearing.

So, which country would you choose? Personally, if I had to pick, I'd go for Iceland: thirteen visitors, a pile of books and, hopefully, no giant cat.`,
    questions: [
      { q: "When does the Christmas season begin in the Philippines?", options: ["*In September", "On 16 December", "On Christmas Eve"] },
      { q: "What is a parol?", options: ["*A star-shaped lantern", "An early church service", "A Christmas song"] },
      { q: "Why is 25 December a normal working day in Japan?", options: ["*Only a small number of people there are Christians.", "People celebrate on 7 January instead.", "KFC restaurants need workers."] },
      { q: "What was the result of KFC's campaign in 1974?", options: ["*Fried chicken became a popular Christmas meal.", "Nobody noticed it.", "More people went to church."] },
      { q: "How do people in Japan mainly celebrate Christmas?", options: ["*With lights, presents and romantic dinners", "With thirteen visitors", "With a big family dinner of carp"] },
      { q: "What is special about the Yule Lads?", options: ["*There are thirteen of them and they like playing tricks.", "They give everybody new clothes.", "They live in Norway."] },
      { q: "According to legend, who is in danger from the Yule Cat?", options: ["*People without new clothes for Christmas", "Children who read books", "People who hide their brooms"] },
      { q: "Why do some Norwegians hide their brooms?", options: ["*To stop witches from taking them", "To clean the house after Christmas", "To give them as presents"] },
      { q: "Why do some Czech people keep a fish scale in their wallet?", options: ["*They hope it will bring money.", "It is a present for the Yule Lads.", "It keeps the fish fresh."] },
      { q: "Which country would the writer choose?", options: ["*Iceland", "Japan", "Norway"] }
    ],
    vocab: [
      ["count down", "count the days until an exciting event"],
      ["lantern", "a lamp with a cover, often carried or hung up"],
      ["dedication", "working hard at something because it is important to you"],
      ["launch", "start something new, such as a product or a campaign"],
      ["queue", "a line of people waiting for something"],
      ["mischievous", "liking to play tricks and cause small problems"],
      ["broom", "a brush with a long handle for cleaning the floor"],
      ["scale", "one of the small, flat pieces on the skin of a fish"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Filipinos [have been counting/'ve been counting](count) down to Christmas since September.",
      "Before 1974, very few Japanese families [had eaten/'d eaten](eat) fried chicken at Christmas.",
      "If I [could](can) spend Christmas anywhere, I [would go/'d go](go) to Iceland.",
      "By the time we got to the restaurant, all the chicken [had gone/'d gone](go).",
      "The Yule Cat eats anyone who [hasn't got/has not got](not have got) new clothes.",
      "[The](a / the / –) Philippines is a country in [–](a / the / –) Asia.",
      "Some families used to keep [a](a / the / –) live carp in the bath.",
      "If you [lived](live) in Norway, would you hide your broom?",
      "Christmas Eve is one of [the busiest](busy) days of the year for KFC in Japan."
    ],
    writing: "Write an email to a friend from another country (100 to 130 words). Describe how your family spends Christmas Eve and explain one tradition they might find strange. Use one sentence with 'If you came to …, you would …'."
  },
  {
    id: "xmasworld-b2",
    audio: "audio/uk/xmasworld-b2.mp3",
    audioUS: "audio/us/xmasworld-b2.mp3",
    title: "Christmas Around the World",
    level: "B2",
    topic: "Celebrations & Culture",
    grammar: ["Past Perfect", "Conditionals", "Countability", "Articles"],
    intro: "Why many 'ancient' Christmas traditions are younger, stranger and more changeable than we think.",
    text: `We tend to think of Christmas traditions as ancient and unchanging, handed down untouched from generation to generation. Look a little closer, though, and you'll find that many of them are surprisingly young, and that some were invented, borrowed or rewritten only recently.

Take Japan, where fewer than one in a hundred people are Christian. In the early 1970s, Takeshi Okawara, the manager of Japan's first KFC restaurant, reportedly overheard foreign customers saying that they missed eating turkey at Christmas. Fried chicken, he thought, was the next best thing. In 1974, the company launched its 'Kentucky for Christmas!' campaign nationwide, and the rest is history. Had that manager not overheard the conversation, millions of Japanese families might be eating something completely different on Christmas Eve today. Ordering a 'party barrel' weeks in advance is now as much a part of the season as the strawberry sponge cake that follows it.

Iceland's traditions, by contrast, are genuinely old, but they have been softened. The thirteen Yule Lads were originally frightening figures, the sons of a troll called Grýla who, legend had it, cooked naughty children. Icelandic parents had been scaring their children with these tales for so long that in 1746 the authorities banned the practice. Over the following centuries, the lads were remodelled into the harmless pranksters, with names like Sausage-Swiper, who leave small gifts in children's shoes today.

Some changes are deeply political. For most of their history, Ukrainians had celebrated Christmas on 7 January, following the old Julian calendar used by the Orthodox Church. In 2023, however, a new law moved the official holiday to 25 December, a decision widely seen as a step away from Russian influence and towards Europe.

Climate can reshape traditions too. In Australia, where December brings blazing heat, families have kept the images of snow and roaring fires on their cards while spending the actual day at the beach. Many Australians even hold a second, 'Christmas in July' dinner in midwinter, complete with roast meat and warm puddings.

None of this makes the celebrations less meaningful. If anything, it shows that traditions survive precisely because people keep adapting them. The Philippines, where carols fill shopping centres from September, would hardly have developed what is arguably the longest festive season on the planet if people had stuck rigidly to the rules. So the next time someone insists that Christmas 'has always been done this way', you might gently point out that 'always' is often more recent than it sounds.`,
    questions: [
      { q: "According to the text, why did Okawara think of fried chicken?", options: ["*He heard foreigners say they missed turkey at Christmas.", "Japanese customers asked for a Christmas menu.", "Turkey was not allowed in Japan."] },
      { q: "What does the writer suggest about Iceland in 1746?", options: ["*Scaring children with the Yule Lads had become a real problem.", "The Yule Lads were invented that year.", "Icelanders started giving books at Christmas."] },
      { q: "What does 'the rest is history' mean in the text?", options: ["*What happened next is well known.", "The story is very old.", "Nobody knows what happened next."] },
      { q: "What does the writer imply with 'Had that manager not overheard the conversation …'?", options: ["*Japanese Christmas food might be quite different today.", "The manager lost his job.", "Japanese families would eat turkey."] },
      { q: "Who was Grýla?", options: ["*A troll who, in the legend, was the Yule Lads' mother", "The first Icelandic woman to eat at KFC", "An Icelandic writer"] },
      { q: "How have the Yule Lads changed over time?", options: ["*From frightening figures into harmless jokers", "From thirteen figures into one", "From kind figures into frightening ones"] },
      { q: "Why, according to many people, did Ukraine move Christmas to 25 December?", options: ["*To move away from Russian influence", "To have a longer holiday", "Because the Orthodox Church closed"] },
      { q: "Which calendar had Ukrainians used to set the date of Christmas?", options: ["*The Julian calendar", "The Chinese calendar", "A calendar from the Philippines"] },
      { q: "What is 'Christmas in July' in Australia?", options: ["*A second, winter-style Christmas dinner", "The day Australians go to the beach", "A holiday in the Philippines"] },
      { q: "What is the writer's attitude to changing traditions?", options: ["*Adapting them helps them survive.", "Changing them makes them less meaningful.", "People should return to the old ways."] },
      { q: "What does the writer say about Christmas in the Philippines?", options: ["*It may be the longest festive season in the world.", "It starts in July.", "It follows very strict rules."] },
      { q: "What is the main idea of the text?", options: ["*Many Christmas traditions are newer or more changeable than people think.", "Christmas traditions should never change.", "Most Christmas traditions come from Japan."] }
    ],
    vocab: [
      ["hand down", "pass something to younger people"],
      ["overhear", "hear, by chance, a conversation you are not part of"],
      ["the next best thing", "the best choice when you can't have what you really want"],
      ["in advance", "before the time something happens"],
      ["soften", "make something less hard or less frightening"],
      ["prankster", "a person who plays tricks on people"],
      ["remodel", "change the shape or character of something"],
      ["influence", "the power to change what people do or think"],
      ["blazing", "extremely hot"],
      ["stick rigidly to", "follow exactly, without any change"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Icelandic parents [had been scaring/'d been scaring](scare) children with the tales for centuries before 1746.",
      "If that manager [hadn't overheard/had not overheard](not overhear) the conversation, Japanese families [might be eating/would be eating/'d be eating](might / eat) something else today.",
      "Until 2023, most Ukrainians [had celebrated/'d celebrated](celebrate) Christmas on 7 January.",
      "If people had stuck to the rules, the Philippines [wouldn't have developed/would not have developed](not develop) such a long festive season.",
      "Had I known about the Yule Cat, I [would have bought/'d have bought](buy) some new clothes.",
      "By the time Okawara retired, KFC [had become/'d become](become) part of Christmas in Japan.",
      "Fewer than one in [a](a / the / –) hundred people in Japan are Christians.",
      "Many Australians spend [–](a / the / –) Christmas Day at [the](a / the / –) beach.",
      "This year we had [fewer](less / fewer) guests, so we cooked [less](less / fewer) food."
    ],
    writing: "Write an article for a school magazine (150 to 200 words): 'A Christmas tradition I would change'. Describe a tradition from your country, explain how and why you would change it, and use at least one third or mixed conditional."
  },
  /* ================== NEW YEAR AROUND THE WORLD ================== */
  {
    id: "newyear-a1",
    audio: "audio/uk/newyear-a1.mp3",
    audioUS: "audio/us/newyear-a1.mp3",
    title: "New Year Around the World",
    level: "A1",
    topic: "Celebrations & Culture",
    grammar: ["Present Simple", "Present Continuous", "Future"],
    intro: "Grapes, jumping, waves, noodles and lentils: how the world says hello to the new year.",
    text: `Happy New Year! On 31 December, people say goodbye to the old year. Every country has its own traditions.

In Spain, people eat twelve grapes at midnight. They eat one grape for every sound of the clock. It isn't easy!

In Denmark, people stand on chairs. At midnight, they jump off. They are jumping into the new year!

In Brazil, a lot of people wear white clothes. They go to the beach and jump over seven waves.

In Japan, families eat long noodles. Long noodles mean a long life.

In the Czech Republic, people eat lentils on 1 January. Lentils look like little coins, so maybe they bring money!

What are you going to do on New Year's Eve?`,
    questions: [
      { q: "How many grapes do people in Spain eat at midnight?", options: ["*Twelve", "Seven", "One"] },
      { q: "Why is it not easy?", options: ["*You must eat them very fast.", "The grapes are big.", "It's very cold."] },
      { q: "What do people in Denmark do at midnight?", options: ["*They jump off chairs.", "They eat grapes.", "They go to the beach."] },
      { q: "What colour clothes do many people in Brazil wear?", options: ["*White", "Red", "Black"] },
      { q: "How many waves do people in Brazil jump over?", options: ["*Seven", "Twelve", "Two"] },
      { q: "What do long noodles mean in Japan?", options: ["*A long life", "A lot of money", "A happy family"] },
      { q: "When do Czech people eat lentils?", options: ["*On 1 January", "On 31 December", "In the summer"] },
      { q: "Why do people eat lentils?", options: ["*They look like coins.", "They are long.", "They are white."] }
    ],
    vocab: [
      ["grape", "a small round green or purple fruit"],
      ["midnight", "twelve o'clock at night"],
      ["jump", "move up into the air with your legs"],
      ["wave", "a line of water that moves on the sea"],
      ["noodles", "long, thin food made from flour and water"],
      ["coin", "a round piece of metal money"]
    ],
    gapBank: true,
    gaps: [
      "In Spain, people [eat](eat) twelve grapes at midnight.",
      "Look! Everybody [is jumping](jump) off a chair.",
      "Many people in Brazil [wear](wear) white clothes.",
      "Japanese families [don't eat/do not eat](not eat) short noodles at New Year.",
      "Lentils [look](look) like little coins.",
      "We [are going to watch/'re going to watch](watch) the fireworks tonight.",
      "How [many](much / many) grapes do you eat?"
    ],
    writing: "Write 4 to 6 sentences about New Year's Eve. Where are you going to be? What are you going to eat? What is your wish for the new year?"
  },
  {
    id: "newyear-a2",
    audio: "audio/uk/newyear-a2.mp3",
    audioUS: "audio/us/newyear-a2.mp3",
    title: "New Year Around the World",
    level: "A2",
    topic: "Celebrations & Culture",
    grammar: ["Past Simple", "Present Simple", "Comparatives & Superlatives", "Articles"],
    intro: "Broken plates in Denmark, grapes in Madrid and a song in Edinburgh: one family's New Year adventures.",
    text: `My family loves travelling, and we often celebrate New Year in a different country. Here are my memories.

Two years ago, we stayed with friends in Denmark. At eleven o'clock, somebody knocked on the door. When we opened it, we found a pile of broken plates! In Denmark, people throw old plates at their friends' doors. Lots of plates means lots of friends. At midnight, everyone jumped off their chairs into the new year.

The next year, we went to Madrid, in Spain. Thousands of people stood in the main square with bags of grapes. At midnight, the clock rang twelve times. We ate one grape every time. I laughed so much that I nearly choked!

Last year, we were in Edinburgh, in Scotland. People there call New Year Hogmanay. After midnight, everybody held hands and sang an old song. The next morning, our neighbour visited us with biscuits. In Scotland, the first visitor of the year brings good luck.

But the best New Year was at home. We made lentil soup and watched the fireworks. Then I fell asleep on the sofa at half past twelve. What did you do last New Year's Eve?`,
    questions: [
      { q: "What does the writer's family love?", options: ["*Travelling", "Fireworks", "Cooking"] },
      { q: "Where did they stay two years ago?", options: ["*With friends in Denmark", "In a hotel in Spain", "At home"] },
      { q: "What did they find outside the door in Denmark?", options: ["*Broken plates", "Grapes", "Biscuits"] },
      { q: "What do lots of plates mean in Denmark?", options: ["*You have lots of friends.", "Your neighbours are angry.", "You need new plates."] },
      { q: "What did people have in the main square in Madrid?", options: ["*Bags of grapes", "Old plates", "Biscuits"] },
      { q: "Why did the writer nearly choke?", options: ["*He laughed while he ate the grapes.", "The grapes were big.", "He ate too much soup."] },
      { q: "What is Hogmanay?", options: ["*New Year in Scotland", "An old song", "A Scottish biscuit"] },
      { q: "What did people do after midnight in Edinburgh?", options: ["*They held hands and sang a song.", "They jumped off chairs.", "They ate grapes."] },
      { q: "What does the first visitor of the year bring in Scotland?", options: ["*Good luck", "Broken plates", "Lentil soup"] },
      { q: "Where was the writer's best New Year?", options: ["*At home", "In Madrid", "In Edinburgh"] }
    ],
    vocab: [
      ["memory", "something you remember"],
      ["knock", "hit a door to tell people you are there"],
      ["pile", "a lot of things on top of each other"],
      ["square", "an open place in the middle of a town"],
      ["choke", "not be able to breathe because of food in your throat"],
      ["neighbour", "a person who lives next to you"],
      ["luck", "good things that happen by chance"],
      ["fireworks", "things that explode in the sky with colours and noise"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Two years ago, we [stayed](stay) with friends in Denmark.",
      "When we [opened](open) the door, we found broken plates.",
      "I [laughed](laugh) so much that I nearly choked.",
      "Every year, my family [travels](travel) to a new place.",
      "[Did you eat](you / eat) twelve grapes at midnight?",
      "Edinburgh is in [–](a / the / –) Scotland.",
      "We watched [the](a / the / –) fireworks from our garden.",
      "That was [the best](good) New Year's Eve of my life.",
      "We didn't have [many](much / many) plates after the party."
    ],
    writing: "Write about your last New Year's Eve (50 to 80 words). Where were you? Who was with you? What did you do at midnight?"
  },
  {
    id: "newyear-b1",
    audio: "audio/uk/newyear-b1.mp3",
    audioUS: "audio/us/newyear-b1.mp3",
    title: "New Year Around the World",
    level: "B1",
    topic: "Celebrations & Culture",
    grammar: ["Present Perfect", "Past Perfect", "Conditionals", "Articles"],
    intro: "Follow midnight around the planet, from Kiribati to American Samoa.",
    text: `Here's a strange fact: New Year doesn't arrive everywhere at once. It takes about twenty-six hours to travel around the planet, and if you had a fast enough plane, you could celebrate it more than once.

The first people to welcome the new year live on the islands of Kiribati, in the middle of the Pacific Ocean. By the way, it's pronounced 'Kiri-bass'. In 1995, the country moved the International Date Line so that all of its islands would be on the same day. As a result, its easternmost islands are among the first places on Earth to see midnight. Soon afterwards, it's New Zealand's turn, and then Sydney's, where around a million people crowd round the harbour to watch one of the world's most spectacular firework displays.

Meanwhile, Japan is getting ready in a quieter way. Buddhist temples ring their bells 108 times to clear away the troubles of the old year, while families eat long buckwheat noodles for a long life.

As midnight moves west, the traditions get stranger. In the Philippines, many families put twelve round fruits on the table, because round things look like coins, and people wear polka dots for the same reason. In Colombia, some people grab an empty suitcase and run round the block, hoping that the new year will be full of travel. In Spain, people swallow twelve grapes as the clock strikes twelve, and in Denmark, they leap off chairs at midnight.

Finally, many hours later, New York celebrates with its famous ball drop in Times Square, a tradition that has been going on since 1907. Even then, the party isn't quite over. The last inhabited place to say goodbye to the old year is American Samoa. Strangely, it's less than two hundred kilometres from Samoa, which welcomed the new year a whole day earlier.

So, if you could choose, where would you spend New Year's Eve? I'd probably go to Colombia. I've always wanted to travel more, and running round the block with a suitcase seems a lot easier than eating twelve grapes in twelve seconds!`,
    questions: [
      { q: "What does the writer mean by 'New Year doesn't arrive everywhere at once'?", options: ["*Different places reach midnight at different times.", "Some countries don't celebrate New Year.", "Every country celebrates on a different date."] },
      { q: "Why did Kiribati move the International Date Line in 1995?", options: ["*So that all its islands would have the same date", "To attract more tourists", "To celebrate New Year later"] },
      { q: "About how many people watch the fireworks in Sydney?", options: ["*A million", "108", "Twenty-six thousand"] },
      { q: "Why do Japanese temples ring their bells 108 times?", options: ["*To clear away the troubles of the old year", "To wake people up", "To start the fireworks"] },
      { q: "Why do people in the Philippines wear polka dots?", options: ["*Round shapes look like coins.", "They are fashionable.", "They are a national symbol."] },
      { q: "What do some Colombians hope for when they run with an empty suitcase?", options: ["*A year with a lot of travel", "A new suitcase", "A lot of money"] },
      { q: "Which tradition is NOT mentioned?", options: ["*Throwing plates at friends' doors", "Jumping off chairs", "Eating grapes"] },
      { q: "How long has the Times Square ball drop been a tradition?", options: ["*Since 1907", "Since 1995", "For 108 years"] },
      { q: "What is surprising about American Samoa?", options: ["*It is close to a place that celebrates a day earlier.", "It celebrates New Year first.", "It has no New Year celebrations."] },
      { q: "Why would the writer choose Colombia?", options: ["*He'd like to travel more, and the tradition looks easy.", "He loves grapes.", "He has family there."] }
    ],
    vocab: [
      ["spectacular", "very exciting to look at"],
      ["crowd round", "stand close together around something"],
      ["buckwheat", "a kind of grain used to make flour"],
      ["polka dots", "a pattern of round spots"],
      ["grab", "take something quickly"],
      ["swallow", "make food go down your throat"],
      ["leap", "jump high or far"],
      ["inhabited", "with people living there"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "If you [had](have) a fast enough plane, you [could](can) celebrate New Year twice.",
      "The ball drop in Times Square [has been going on/'s been going on](go on) since 1907.",
      "By the time New York celebrated, most people in Sydney [had already gone/'d already gone](already go) to bed.",
      "Kiribati moved [the](a / the / –) International Date Line in 1995.",
      "A million people watched the fireworks over [–](a / the / –) Sydney Harbour.",
      "I [have always wanted/'ve always wanted](always want) to visit Colombia.",
      "If I [lived](live) in Spain, I [would practise/'d practise](practise) eating grapes quickly.",
      "We've been waiting for midnight for hours. I [have been yawning/'ve been yawning](yawn) since ten!",
      "Running with a suitcase seems a lot [easier](easy) than eating twelve grapes."
    ],
    writing: "Write a message to a friend (100 to 130 words) inviting them to your New Year's Eve party. Describe two traditions from the text that you're going to try and explain why. Use one 'If … would' sentence."
  },
  {
    id: "newyear-b2",
    audio: "audio/uk/newyear-b2.mp3",
    audioUS: "audio/us/newyear-b2.mp3",
    title: "New Year Around the World",
    level: "B2",
    topic: "Celebrations & Culture",
    grammar: ["Past Perfect", "Conditionals", "Articles", "Countability"],
    intro: "Why does the year start on 1 January? Romans, lost days, riots that never happened and Hogmanay.",
    text: `Ask most people why the year starts on 1 January and they'll shrug. It just does, doesn't it? In fact, the date is the result of centuries of politics, religion and the occasional calendar crisis.

For the ancient Romans, the year originally began in March, which is why September, October, November and December take their names from the Latin words for seven, eight, nine and ten. In 153 BC, the Romans moved the start of their official year to 1 January, the day new consuls took office, and Julius Caesar's calendar reform of 46 BC confirmed it. The month itself was linked to Janus, the two-faced god of doorways, who looked back at the past and forward to the future.

You'd think that would have settled the matter. It didn't. In medieval Europe, many Christian countries considered 1 January too pagan and started the year on other dates, such as 25 March. England kept 25 March as its official New Year's Day until 1752, when it finally switched to the Gregorian calendar. Because the old calendar had been drifting out of step with the seasons for centuries, eleven days simply had to vanish: in Britain, 2 September 1752 was followed by 14 September. Legend has it that angry crowds demanded 'Give us our eleven days!', although historians have found little evidence that these riots ever took place.

Scotland, meanwhile, had switched to 1 January much earlier, in 1600, and New Year became the country's biggest winter festival, partly because the Protestant Church of Scotland had discouraged Christmas for centuries. Christmas Day didn't even become a public holiday in Scotland until 1958. Hogmanay, by contrast, was celebrated with gusto. Its best-known customs survive today: 'first-footing', in which the first visitor after midnight brings gifts such as coal, salt or shortbread, and the singing of 'Auld Lang Syne', the old song that the poet Robert Burns wrote down in 1788 and that is now sung at midnight all over the world.

And 1 January is far from the only New Year. The Lunar New Year, the Jewish New Year and the Islamic New Year all fall on different dates, and the Islamic one moves through the seasons, because it follows a calendar about eleven days shorter than the solar year.

So when you count down to midnight this year, remember: if a few emperors, popes and politicians had made different decisions, you might be celebrating in March instead, probably with considerably less snow.`,
    questions: [
      { q: "Why does the writer mention that the 'Give us our eleven days!' riots may never have happened?", options: ["*To show that a popular story may be a myth", "To prove that people were very angry", "To explain how the Gregorian calendar works"] },
      { q: "Why are September to December named after the numbers seven to ten?", options: ["*Because the Roman year originally began in March", "Because Julius Caesar liked those numbers", "Because they had seven to ten holidays"] },
      { q: "What happened in 153 BC?", options: ["*The Romans' official year started to begin on 1 January.", "Julius Caesar introduced his calendar.", "Christmas became a public holiday."] },
      { q: "Why is Janus a fitting god for January?", options: ["*He looked both back and forward.", "He was the god of winter.", "He was Julius Caesar's father."] },
      { q: "Why did many medieval Christian countries avoid 1 January?", options: ["*They thought it was too connected with pagan religion.", "It was too cold to celebrate.", "The Romans had banned it."] },
      { q: "Why did eleven days disappear in 1752?", options: ["*The old calendar no longer matched the seasons.", "The king wanted a longer holiday.", "The days were lost during the riots."] },
      { q: "What does the writer say about the Christmas Day holiday in Scotland?", options: ["*It only became official in 1958.", "It has always been more important than New Year.", "It was introduced in 1600."] },
      { q: "Why did New Year become so important in Scotland?", options: ["*Partly because Christmas had been discouraged by the Church", "Because it is warmer than Christmas", "Because the Romans started it there"] },
      { q: "What does a first-footer traditionally bring?", options: ["*Gifts such as coal, salt or shortbread", "Eleven days", "A song by Robert Burns"] },
      { q: "What did Robert Burns do in 1788?", options: ["*He wrote down 'Auld Lang Syne'.", "He started first-footing.", "He changed Scotland's calendar."] },
      { q: "Why does the Islamic New Year move through the seasons?", options: ["*Its calendar is about eleven days shorter than the solar year.", "It is always in September.", "It is decided by politicians every year."] },
      { q: "What is the main point of the text?", options: ["*The date of New Year is the result of many human decisions.", "New Year has always been on 1 January.", "Scotland invented New Year."] }
    ],
    vocab: [
      ["shrug", "move your shoulders up to show you don't know or care"],
      ["take office", "start an official job, e.g. in government"],
      ["settle the matter", "finally decide something"],
      ["pagan", "connected with old religions from before Christianity"],
      ["drift", "move slowly away from the right position"],
      ["vanish", "disappear suddenly"],
      ["riot", "a violent protest by a crowd"],
      ["discourage", "try to stop people from doing something"],
      ["with gusto", "with a lot of energy and enjoyment"],
      ["considerably", "much; a lot"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "The old calendar [had been drifting/'d been drifting](drift) out of step with the seasons for centuries.",
      "By 1752, Scotland [had already been celebrating/'d already been celebrating/had already celebrated/'d already celebrated](already celebrate) New Year on 1 January for over 150 years.",
      "If Julius Caesar [hadn't reformed/had not reformed](not reform) the calendar, our months [might have/would have/'d have](might / have) different names today.",
      "If the riots [had taken/'d taken](take) place, historians [would have found/'d have found](find) more evidence.",
      "In 1752, England finally [switched](switch) to the Gregorian calendar.",
      "September comes from [the](a / the / –) Latin word for seven.",
      "Hogmanay is celebrated in [–](a / the / –) Scotland, which is part of [the](a / the / –) United Kingdom.",
      "[The](a / the / –) Romans named January after Janus.",
      "There is [little](little / few) evidence that the riots ever took place.",
      "Historians have found very [few](little / few) documents about the riots."
    ],
    writing: "Write a for-and-against essay (150 to 200 words): 'Every country should celebrate New Year on the same day.' Give arguments on both sides and your own opinion. Use at least one third or mixed conditional."
  },
  /* ================== NEW YEAR'S RESOLUTIONS ================== */
  {
    id: "resolutions-a1",
    audio: "audio/uk/resolutions-a1.mp3",
    audioUS: "audio/us/resolutions-a1.mp3",
    title: "New Year's Resolutions",
    level: "A1",
    topic: "Life & Goals",
    grammar: ["Future", "Present Continuous", "Imperatives", "Comparatives & Superlatives"],
    intro: "Maya has a long list. Her brother has only one resolution.",
    text: `It's 1 January. Maya is sitting on her bed. She's writing her New Year's resolutions. A resolution is a promise to yourself.

Maya has got four resolutions. She's going to read one book every month. She's going to walk the dog every morning. She isn't going to eat sweets every day. And she's going to learn ten new English words every week.

"That's a long list!" says her brother Tom. "You aren't going to do all that!"

"Yes, I am," says Maya.

Tom has got only one resolution. "I'm going to sleep more," he says.

Here are some tips. Make small resolutions. Write them on paper. Tell a friend. And when you make a mistake, start again the next day!

What are you going to do this year?`,
    questions: [
      { q: "What is Maya doing?", options: ["*Writing her resolutions", "Reading a book", "Walking the dog"] },
      { q: "What is a resolution?", options: ["*A promise to yourself", "A present", "A book"] },
      { q: "How many books is Maya going to read every month?", options: ["*One", "Four", "Ten"] },
      { q: "When is Maya going to walk the dog?", options: ["*Every morning", "Every evening", "At the weekend"] },
      { q: "What is Maya NOT going to do every day?", options: ["*Eat sweets", "Read", "Learn words"] },
      { q: "What does Tom think about Maya's list?", options: ["*It's too long.", "It's too short.", "It's very good."] },
      { q: "What is Tom's resolution?", options: ["*To sleep more", "To read more", "To eat more sweets"] },
      { q: "What can you do when you make a mistake?", options: ["*Start again the next day", "Stop", "Write a new list"] }
    ],
    vocab: [
      ["promise", "when you say you are sure to do something"],
      ["list", "words written one under another"],
      ["sweets", "small sugary things, like chocolate"],
      ["learn", "get new knowledge"],
      ["tip", "a short, useful idea"],
      ["mistake", "something that is wrong"]
    ],
    gapBank: true,
    gaps: [
      "Maya [is writing](write) her resolutions.",
      "She [is going to read/'s going to read](read) one book every month.",
      "She [isn't going to eat/is not going to eat](not eat) sweets every day.",
      "\"[Are you going to walk](you / walk) the dog?\" \"Yes, I am.\"",
      "Tom [has got](have got) one resolution.",
      "[Write](write) your resolutions on paper.",
      "Maya's list is [longer](long) than Tom's list."
    ],
    writing: "Write 4 to 6 sentences about your resolutions. Use 'I'm going to …' and 'I'm not going to …'."
  },
  {
    id: "resolutions-a2",
    audio: "audio/uk/resolutions-a2.mp3",
    audioUS: "audio/us/resolutions-a2.mp3",
    title: "New Year's Resolutions",
    level: "A2",
    topic: "Life & Goals",
    grammar: ["Future", "Present Simple", "Present Continuous", "Past Simple"],
    intro: "Leo is going to get fit. Jess is going to spend less time on her phone. Will they do it?",
    text: `Did you know that New Year's resolutions are about 4,000 years old? People in ancient Babylon made promises to their gods every new year.

It's 31 December. Leo and his friend Jess are talking about next year.

"So, what are your resolutions?" asks Jess.

"I'm going to get fit," says Leo. "I've got a new running app. I'm going to run three times a week."

"In January? It's freezing!" laughs Jess. "You're going to stop after a week."

"No, I'm not! What about you?"

"I'm going to spend less time on my phone. I use it five hours a day!"

"I can help you," says Leo. "When we're together, give me your phone. I can put it in my bag."

"Deal!" says Jess.

Many people stop their resolutions in January. A sports app found that a lot of people stop in the second week of the month.

So how can you keep going? Make small, clear resolutions. "I'm going to be healthy" isn't clear. "I'm going to eat fruit for breakfast" is much better. And tell a friend, like Leo and Jess.

Look at the clock! The fireworks are going to start. Happy New Year!`,
    questions: [
      { q: "How old are New Year's resolutions?", options: ["*About 4,000 years old", "About 400 years old", "About 40 years old"] },
      { q: "Who did people in Babylon make promises to?", options: ["*Their gods", "Their friends", "Their teachers"] },
      { q: "What has Leo got?", options: ["*A new running app", "New running shoes", "A new phone"] },
      { q: "How often is Leo going to run?", options: ["*Three times a week", "Every day", "Once a week"] },
      { q: "What does Jess think?", options: ["*Leo is going to stop after a week.", "Leo is going to run a marathon.", "It's going to snow."] },
      { q: "What is Jess's resolution?", options: ["*To spend less time on her phone", "To run more", "To eat fruit"] },
      { q: "How long does Jess use her phone every day?", options: ["*Five hours", "Three hours", "One hour"] },
      { q: "How is Leo going to help Jess?", options: ["*He can keep her phone in his bag.", "He can call her every day.", "He can take photos of her."] },
      { q: "When do a lot of people stop their resolutions?", options: ["*In the second week of January", "In December", "In the summer"] },
      { q: "Which resolution is clearer?", options: ["*I'm going to eat fruit for breakfast.", "I'm going to be healthy.", "I'm going to be happy."] }
    ],
    vocab: [
      ["ancient", "very, very old"],
      ["get fit", "become strong and healthy by doing sport"],
      ["download", "put an app or file onto your phone or computer"],
      ["freezing", "very cold"],
      ["promise", "say that you are sure to do something"],
      ["Deal!", "(spoken) OK, I agree!"],
      ["clear", "easy to understand"],
      ["keep going", "not stop"]
    ],
    gapNote: "Plan = going to. Quick decision or promise = will.",
    gaps: [
      "I've got an app. I [am going to run/'m going to run](run) three times a week.",
      "Look at those clouds! It [is going to snow/'s going to snow](snow).",
      "Jess [uses](use) her phone five hours a day.",
      "Leo and Jess [are talking/'re talking](talk) about next year.",
      "We [aren't going to stop/are not going to stop](not stop).",
      "People in Babylon [made](make) promises to their gods.",
      "Small resolutions are [better](good) than big ones.",
      "Many people [stop](stop) their resolutions in January.",
      "[Are you going to make](you / make) a resolution this year?"
    ],
    writing: "Write a message to a friend about your resolutions for next year (50 to 80 words). Use 'I'm going to …' for your plans."
  },
  {
    id: "resolutions-b1",
    audio: "audio/uk/resolutions-b1.mp3",
    audioUS: "audio/us/resolutions-b1.mp3",
    title: "New Year's Resolutions",
    level: "B1",
    topic: "Life & Goals",
    grammar: ["Future", "Present Perfect", "Past Perfect", "Conditionals"],
    intro: "From Babylon to the science of habits: why some resolutions work and most don't.",
    text: `Every January, gyms fill up, salads become fashionable and phones get set to 'do not disturb'. Then, a few weeks later, most of it quietly disappears. If you've ever broken a resolution before the end of January, you're in good company. But science suggests that some resolutions are far more likely to succeed than others.

People have been making New Year promises for about 4,000 years. The ancient Babylonians promised their gods that they would pay their debts and return anything they had borrowed. Later, the Romans made promises to Janus, the two-faced god who gave January its name, because he could look back at the old year and forward to the new one.

Modern resolutions are usually about ourselves: getting fit, saving money or spending less time online. In 2020, researchers at Stockholm University followed more than a thousand people for a whole year. They found that people whose resolutions were about starting something, such as 'I'm going to eat more vegetables', were more successful than people who were trying to stop something, like 'I'm not going to eat sweets'. Almost six out of ten people in the 'start' group were still keeping their resolutions a year later, compared with fewer than half of the 'stop' group.

Timing matters too. A study at University College London found that it took people about 66 days, on average, to turn a new action into a habit, although the time varied hugely from person to person. So if you give up after two weeks, you'll never reach the point where things get easier.

So, what are you going to do this year? Here are three tips. First, make it specific: 'I'll read for twenty minutes before bed' is much better than 'I'll read more'. Second, tell someone, because it's harder to quit when a friend is going to ask you about it. Third, don't panic if you slip up. Missing one day won't ruin anything; giving up completely will.

If everyone followed these tips, the gyms would probably still be busy in March. Will you be one of the people who keep going? I think you will.`,
    questions: [
      { q: "What happens to many resolutions a few weeks after New Year?", options: ["*People quietly stop keeping them.", "They become fashionable.", "People make new ones."] },
      { q: "What did the Babylonians promise their gods?", options: ["*To pay their debts and return borrowed things", "To go to the gym", "To look back at the old year"] },
      { q: "Why did the Romans connect promises with Janus?", options: ["*He could look at both the past and the future.", "He invented the calendar.", "He was the god of money."] },
      { q: "How are modern resolutions different from the Babylonians' promises?", options: ["*They are usually about improving ourselves.", "They are made to gods.", "They last for a whole year."] },
      { q: "What did the Stockholm study compare?", options: ["*Resolutions about starting things and resolutions about stopping things", "Young people and old people", "People who go to the gym and people who don't"] },
      { q: "Which group was more successful?", options: ["*People who wanted to start doing something", "People who wanted to stop doing something", "Both groups were the same."] },
      { q: "What does the UCL study say about habits?", options: ["*On average, they take about 66 days to form.", "They always take exactly two weeks.", "They are impossible to change."] },
      { q: "Why does the writer suggest telling someone about your resolution?", options: ["*It's harder to quit when someone will check on you.", "Friends can do it for you.", "It is a Roman tradition."] },
      { q: "What does the writer say about missing one day?", options: ["*It doesn't matter as long as you don't give up.", "It ruins the whole resolution.", "You should make a new resolution."] },
      { q: "Which resolution follows the writer's first tip?", options: ["*I'll read for twenty minutes before bed.", "I'll read more.", "I won't be lazy."] }
    ],
    vocab: [
      ["be in good company", "be in the same situation as many other people"],
      ["debt", "money that you owe someone"],
      ["on average", "usually, when you look at many cases"],
      ["habit", "something you do regularly, often without thinking"],
      ["vary", "be different in different situations"],
      ["specific", "clear and exact"],
      ["quit", "stop doing something"],
      ["slip up", "make a small mistake"]
    ],
    gaps: [
      "People [have been making/'ve been making](make) resolutions for about 4,000 years.",
      "The Babylonians promised to return everything they [had borrowed/'d borrowed](borrow).",
      "If everyone [followed](follow) these tips, gyms [would be/'d be](be) busy in March.",
      "I've decided. I [am going to read/'m going to read](read) for twenty minutes every night.",
      "'This bag is really heavy.' 'Don't worry, I [will carry/'ll carry](carry) it for you.'",
      "If you give up after two weeks, you [will never reach/'ll never reach](never reach) the point where things get easier.",
      "Missing one day [won't ruin/will not ruin](not ruin) anything.",
      "There were [fewer](less / fewer) successful people in the 'stop' group.",
      "Making a resolution is [easier](easy) than keeping it."
    ],
    writing: "Write a short article for a school website (100 to 130 words): 'How to keep your New Year's resolution'. Give three tips and use 'will', 'going to' and one 'If … would' sentence."
  },
  {
    id: "resolutions-b2",
    audio: "audio/uk/resolutions-b2.mp3",
    audioUS: "audio/us/resolutions-b2.mp3",
    title: "New Year's Resolutions",
    level: "B2",
    topic: "Life & Goals",
    grammar: ["Future", "Past Perfect", "Conditionals", "Present Perfect"],
    intro: "Three failed Januaries, one guitar and a resolution treated like a science experiment.",
    text: `This time last year, I had been promising myself for three Januaries in a row that I would finally learn to play the guitar. Each time, the pattern had been the same: a burst of enthusiasm, a week of sore fingers, then a guitar quietly gathering dust in the corner. So last January, I decided to treat my resolution like a science experiment.

First, I read up on the research. A study from University College London had found that forming a habit takes about 66 days on average, though some people managed it in under three weeks and others needed over eight months. Another study, from Stockholm University, had shown that 'approach' goals, where you start doing something, tend to beat 'avoidance' goals, where you try to stop. 'I'm going to practise' sounded far more promising than 'I'm not going to waste time on my phone'.

Then I rewrote my resolution. Instead of 'I'll learn the guitar', which is about as specific as 'I'll be a better person', I wrote: 'I'm going to practise for fifteen minutes straight after dinner, five days a week.' I linked it to something I already did every day, a trick often called habit stacking, and I told my best friend, who agreed to text me every Sunday to ask how it was going.

In the middle of January, I hit what the fitness app Strava has nicknamed 'Quitter's Day', the second Friday of the month, when its data shows huge numbers of people giving up. I'd had a rotten day, my fingers hurt and I'd have happily skipped practice. If I hadn't told my friend, I would probably have given up there and then. Instead, I played for five minutes, which still counted.

By March, something had shifted. Picking up the guitar after dinner no longer felt like a decision; it was just what happened. I'm not going to pretend I'm a rock star. I still can't play anything faster than a lazy ballad. But I've kept going for almost a year now, and by next summer I'll have learned enough songs to play at my cousin's birthday party.

So this January, I'm running a new experiment. My resolution is to swim once a week, and I already know what's going to happen. There will be a terrible Tuesday in January when I'd rather stay in bed. When it comes, I'll remember that the goal isn't to be perfect. It's simply to turn up, even for five minutes, until turning up is the easy part.`,
    questions: [
      { q: "What does the writer mean by 'which still counted'?", options: ["*Even a short practice kept the habit going.", "The writer counted the minutes carefully.", "The friend was counting the days."] },
      { q: "What had happened to the writer's guitar resolutions before last year?", options: ["*They had all failed after a short time.", "They had been successful for three years.", "The writer had never made one."] },
      { q: "Why did the writer treat the resolution like a science experiment?", options: ["*To try methods that research supports", "Because of a school project", "To win a competition"] },
      { q: "What does the UCL research suggest?", options: ["*The time needed to form a habit varies a lot.", "Everybody needs exactly 66 days.", "All habits form in three weeks."] },
      { q: "Which of these is an 'approach' goal?", options: ["*I'm going to practise.", "I'm not going to waste time on my phone.", "I won't be lazy."] },
      { q: "Why does the writer compare 'I'll learn the guitar' to 'I'll be a better person'?", options: ["*Both are too vague.", "Both are impossible.", "Both are good examples."] },
      { q: "What is 'habit stacking'?", options: ["*Linking a new habit to something you already do every day", "Doing many new habits at the same time", "Stopping one habit before starting another"] },
      { q: "What was the friend's role?", options: ["*To check on the writer's progress every week", "To teach the writer to play", "To play the guitar with the writer"] },
      { q: "What had changed by March?", options: ["*Practising had become automatic.", "The writer had given up.", "The writer had become a rock star."] },
      { q: "How does the writer describe their guitar playing now?", options: ["*Still quite basic", "Professional", "Worse than before"] },
      { q: "What does the writer expect to happen with the new resolution?", options: ["*There will be a difficult day when they won't feel like going.", "It will be easy from the start.", "They will give up in January."] },
      { q: "What is the writer's main message?", options: ["*Keep turning up, even imperfectly, until it becomes easy.", "Resolutions never work.", "Only scientists can keep resolutions."] }
    ],
    vocab: [
      ["in a row", "one after another, without a break"],
      ["a burst of enthusiasm", "a short, sudden period of excitement"],
      ["gather dust", "not be used for a long time"],
      ["read up on", "read a lot about a subject"],
      ["promising", "likely to be successful"],
      ["rotten", "(informal) very bad"],
      ["skip", "not do something you usually do"],
      ["there and then", "immediately, at that moment"],
      ["shift", "change"],
      ["turn up", "arrive or appear, especially for something planned"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "By last January, I [had been promising/'d been promising](promise) myself for three years that I would learn the guitar.",
      "If I [hadn't told/had not told](not tell) my friend, I [would probably have given up/'d probably have given up/would have given up/'d have given up](probably give up).",
      "By next summer, I [will have learned/'ll have learned/will have learnt/'ll have learnt](learn) enough songs to play at a party.",
      "This time next week, I [will be swimming/'ll be swimming](swim) at the local pool.",
      "I [am meeting/'m meeting](meet) my friend at the pool on Saturday. We arranged it yesterday.",
      "Look at the time! We [are going to be/'re going to be](be) late.",
      "'I can't do this exercise.' 'Don't worry, I [will help/'ll help](help) you.'",
      "I'd had [a](a / the / –) rotten day, and my fingers hurt.",
      "I didn't have [much](much / many) time, but I still played for five minutes."
    ],
    writing: "Write a blog post (150 to 200 words) about a resolution you once made. What happened? What would you do differently? Use at least three future forms (will, going to, will have done, will be doing) and one third conditional."
  },
  /* ================== THE BEST CHRISTMAS PRESENT I EVER GOT ================== */
  {
    id: "bestgift-a1",
    audio: "audio/uk/bestgift-a1.mp3",
    audioUS: "audio/us/bestgift-a1.mp3",
    title: "The Best Christmas Present I Ever Got",
    level: "A1",
    topic: "Stories",
    grammar: ["Past Simple", "There is / There are", "Comparatives & Superlatives"],
    intro: "I wanted a new phone. I got Grandad's old camera.",
    text: `Last Christmas, I wanted a new phone. Under the tree, there was a small box with my name on it. "A phone!" I thought.

But it wasn't a phone. It was an old camera. "It's my old camera," said Grandad. "Now it's yours."

I said thank you, but I wasn't happy. The camera was old and heavy. It didn't have a screen.

The next day, Grandad and I went to the park. He showed me how to use the camera. You can take only thirty-six photos with one film. So you think about every photo.

Two weeks later, I got my photos from the shop. Some were bad. But some were beautiful. There was snow on the trees. There was my sister, and Grandad in his old hat.

Now I take the camera everywhere. It's the best present ever!`,
    questions: [
      { q: "What did the writer want for Christmas?", options: ["*A new phone", "A camera", "A hat"] },
      { q: "What was in the box?", options: ["*An old camera", "A phone", "Some photos"] },
      { q: "Who gave the present?", options: ["*Grandad", "His sister", "His mum"] },
      { q: "How did the writer feel?", options: ["*Not happy", "Very happy", "Angry"] },
      { q: "What didn't the camera have?", options: ["*A screen", "A film", "A name"] },
      { q: "Where did they go the next day?", options: ["*To the park", "To the shop", "To school"] },
      { q: "How many photos can you take with one film?", options: ["*Thirty-six", "Twelve", "A hundred"] },
      { q: "Which photo was beautiful?", options: ["*Grandad in his old hat", "A new phone", "The park at night"] }
    ],
    vocab: [
      ["box", "a container with flat sides"],
      ["heavy", "difficult to lift"],
      ["screen", "the flat glass part of a phone or TV"],
      ["show", "help someone see how to do something"],
      ["film", "a thin roll that an old camera uses"],
      ["everywhere", "in all places"]
    ],
    gapBank: true,
    gaps: [
      "Last Christmas, I [wanted](want) a new phone.",
      "[There was](there was / there were) a small box under the tree.",
      "It [wasn't/was not](not be) a phone.",
      "Grandad [showed](show) me how to use the camera.",
      "A film camera is [slower](slow) than a phone.",
      "It's [the best](good) present ever!",
      "Now I [take](take) the camera everywhere."
    ],
    writing: "Write 4 to 6 sentences about a present you got. What was it? Who gave it to you? Did you like it?"
  },
  {
    id: "bestgift-a2",
    audio: "audio/uk/bestgift-a2.mp3",
    audioUS: "audio/us/bestgift-a2.mp3",
    title: "The Best Christmas Present I Ever Got",
    level: "A2",
    topic: "Stories",
    grammar: ["Past Simple", "Present Simple", "Present Continuous", "Comparatives & Superlatives"],
    intro: "A heavy little box, a disappointed face and a snowy walk with Grandad.",
    text: `Last December, I wanted a new phone for Christmas. I talked about it all the time.

On Christmas Eve, my family sang songs. I looked at the presents under the tree. There was a small, heavy box with my name on it. Perfect!

But inside, there was an old camera. It was Grandad's. He bought it in 1978, and he took it on every holiday.

"Thanks," I said, but my face wasn't happy. Grandad just smiled. "Try it," he said.

The next morning, there was snow everywhere. Grandad and I went for a walk by the river. He showed me how the camera works. There's no screen, so you can't check your photos. And you can only take thirty-six pictures with one film. So you stop, look carefully and wait for the right moment.

Two weeks later, the photos came back from the shop. Half of them were not clear, but a few were amazing. My favourite one shows Grandad. He is laughing, and there is snow on his hat.

Now I take the camera everywhere, and I'm in the photo club at school. Grandad's camera is the best present of my life.`,
    questions: [
      { q: "What did the writer want for Christmas?", options: ["*A new phone", "A camera", "A book"] },
      { q: "What did the family do on Christmas Eve?", options: ["*They sang songs.", "They watched TV.", "They went for a walk."] },
      { q: "When did Grandad buy the camera?", options: ["*In 1978", "Last December", "Two weeks ago"] },
      { q: "How did the writer feel at first?", options: ["*Not happy", "Excited", "Scared"] },
      { q: "What was the weather like the next morning?", options: ["*There was snow everywhere.", "It was sunny.", "It was rainy."] },
      { q: "Why can't you check your photos?", options: ["*There's no screen.", "The camera is broken.", "It's too dark."] },
      { q: "What were half of the photos like?", options: ["*Not clear", "Amazing", "Black"] },
      { q: "What does the writer's favourite photo show?", options: ["*Grandad laughing in the snow", "The river", "The tree"] },
      { q: "Where does the writer take the camera now?", options: ["*Everywhere", "Only on holiday", "Nowhere"] },
      { q: "Which club is the writer in?", options: ["*The photo club at school", "A football team", "A music club"] }
    ],
    vocab: [
      ["sure", "certain; with no doubt"],
      ["inside", "in a box, room or building"],
      ["smile", "make a happy face"],
      ["check", "look to see if something is right"],
      ["carefully", "slowly and with attention"],
      ["moment", "a very short time"],
      ["amazing", "very, very good"],
      ["join", "become a member of a club"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "My family [sang](sing) songs on Christmas Eve.",
      "Grandad [bought](buy) the camera in 1978.",
      "He [took](take) it on every holiday.",
      "In my favourite photo, Grandad [is laughing/'s laughing](laugh).",
      "Now I [take](take) the camera everywhere.",
      "[Do you take](you / take) a lot of photos?",
      "We went for a walk by [the](a / the / –) river.",
      "A film camera is [slower](slow) than a phone.",
      "Only [a few](a few / a little) photos were amazing."
    ],
    writing: "Write about a present that surprised you (50 to 80 words). Who gave it to you? How did you feel? Do you still use it?"
  },
  {
    id: "bestgift-b1",
    audio: "audio/uk/bestgift-b1.mp3",
    audioUS: "audio/us/bestgift-b1.mp3",
    title: "The Best Christmas Present I Ever Got",
    level: "B1",
    topic: "Stories",
    grammar: ["Past Perfect", "Past Continuous", "Present Perfect", "Conditionals"],
    intro: "Months of hints about a phone, a battered camera, a frozen lake and a dusty shoebox.",
    text: `For months, I'd been dropping hints about a new phone. I'd left adverts on the fridge, sighed loudly whenever my old phone froze, and mentioned it at every family dinner. So when I spotted a small, heavy box under the tree on Christmas Eve, I was over the moon.

It wasn't a phone. It was a battered film camera, the kind with a leather strap and a little lever that you wind after every shot. I recognised it at once. Grandad had carried it everywhere for as long as I could remember.

I'm ashamed to say that my face fell. I said thank you, but Grandad isn't easily fooled. 'You're disappointed,' he said, smiling. 'Fair enough. But give me one morning, and if you still don't like it, I'll swap it for a phone myself.'

The next morning, we walked to the frozen lake behind our village. Grandad showed me how to focus by hand and, most importantly, how to wait. With only thirty-six pictures on a roll of film, every photo counts. 'With a phone,' he said, 'you take a hundred photos and look at none of them. With this, you take one and remember it forever.'

When the prints came back from the lab two weeks later, I discovered that I'd cut off half of my sister's head in several pictures. But one photo was special: Grandad, standing by the lake, laughing at a dog that had just stolen someone's glove.

That evening, Grandad brought down a dusty shoebox. Inside were hundreds of photos he'd taken over fifty years: my mum as a baby, my grandma in a yellow dress, our village before the new road. I spent the whole evening asking questions, and I realised I'd never really talked to him like that before.

That was three Christmases ago. I've been shooting film ever since, and last spring my photo of the lake won a regional competition. As for Grandad's offer, he never had to swap anything. If someone offered me the newest phone in the shop for that camera today, I'd say no without thinking twice.`,
    questions: [
      { q: "How had the writer let his family know what he wanted?", options: ["*By dropping hints for months", "By writing a letter to Santa", "By asking Grandad directly"] },
      { q: "Why was the writer happy when he saw the box?", options: ["*He thought there was a phone inside.", "He knew it was a camera.", "It was the biggest present."] },
      { q: "How did the writer recognise the camera?", options: ["*Grandad had always carried it.", "He had seen it in a shop.", "It had his name on it."] },
      { q: "How did Grandad react to the writer's disappointment?", options: ["*He calmly offered a deal.", "He got angry.", "He took the camera back."] },
      { q: "What does Grandad think about phone photos?", options: ["*People take too many and don't look at them.", "They are better than film photos.", "They are too expensive."] },
      { q: "What was wrong with some of the prints?", options: ["*Part of his sister's head was missing.", "They were all black.", "They were lost."] },
      { q: "What does the special photo show?", options: ["*Grandad laughing at a dog", "A dog in the snow", "His grandma in a yellow dress"] },
      { q: "What was in the shoebox?", options: ["*Fifty years of Grandad's photos", "A new phone", "Old films"] },
      { q: "What did the writer realise that evening?", options: ["*He had never had a conversation like that with Grandad before.", "He wanted a phone after all.", "Grandad was a famous photographer."] },
      { q: "What has the writer achieved?", options: ["*He has won a regional competition.", "He has bought a new camera.", "He has sold some photos."] }
    ],
    vocab: [
      ["drop hints", "say things that help someone guess what you want"],
      ["over the moon", "extremely happy"],
      ["battered", "old and damaged from a lot of use"],
      ["my face fell", "I suddenly looked disappointed"],
      ["fair enough", "(spoken) OK, that's reasonable"],
      ["swap", "exchange one thing for another"],
      ["print", "a photo on paper"],
      ["dusty", "covered with dust"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "For months, I [had been dropping/'d been dropping](drop) hints about a new phone.",
      "Grandad [had carried/'d carried](carry) the camera everywhere for years.",
      "If you still [don't like/do not like](not like) it, I'll swap it for a phone.",
      "If someone [offered](offer) me a phone for it, I [would say/'d say](say) no.",
      "I [have been shooting/'ve been shooting](shoot) film ever since.",
      "We [were walking](walk) to [the](a / the / –) lake when it started to snow.",
      "I realised I [had never talked/'d never talked](never talk) to him like that.",
      "The dog [had just stolen/'d just stolen](just steal) someone's glove.",
      "Grandad's camera is much [heavier](heavy) than my phone."
    ],
    writing: "Write a story (100 to 130 words) that begins: 'It wasn't the present I had expected …' Use the past perfect at least twice."
  },
  {
    id: "bestgift-b2",
    audio: "audio/uk/bestgift-b2.mp3",
    audioUS: "audio/us/bestgift-b2.mp3",
    title: "The Best Christmas Present I Ever Got",
    level: "B2",
    topic: "Stories",
    grammar: ["Past Perfect", "Conditionals", "Past Continuous", "Countability"],
    intro: "A crooked, out-of-focus photo, and why it matters more than any phone.",
    text: `There is a photo on my bedroom wall that nobody else would look at twice. It's slightly out of focus, the horizon is crooked, and my grandad's left ear is missing. It's also the most important photo I've ever taken, and to explain why, I need to go back to the Christmas when I was twelve.

By that December, I had been campaigning for a new phone for the best part of a year. My strategy had been relentless: screenshots of adverts sent to the family chat, heavy sighs whenever my ancient phone froze, and casual remarks about how 'everyone else' had one. So when I unwrapped a battered film camera instead, my reaction wasn't my finest moment. I mumbled a thank you that fooled nobody.

Grandad, to his credit, didn't seem offended. He'd bought the camera in 1978, he told me, after saving up for months from a summer job, and he'd been taking it everywhere ever since. 'Give it until New Year,' he said. 'If you still think it's rubbish, I'll buy you the phone myself.'

What followed was a crash course in patience. A roll of film holds thirty-six pictures, and each one costs money to develop, so you can't just fire away and delete the failures. You have to look, really look, before you press the shutter. Grandad taught me to judge the light, to focus by hand and to wait for the moment when something was about to happen. Without a screen to check, I had no idea whether I'd captured anything at all until the prints came back from the lab, which, for someone used to instant results, felt like an eternity.

Most of that first roll was a disaster. But somewhere among the blurry snow and accidental close-ups of my own thumb was Grandad, mid-laugh, by the frozen pond. I'd been trying to photograph a heron when he started telling me about the day he first met my grandma, and I'd turned the camera on him almost by accident.

Looking back, I realise the camera wasn't really the present. The present was the hours Grandad spent with me that winter, and the stories that came out while we were waiting for the light to change. If he had given me the phone I'd asked for, I would probably have spent those afternoons scrolling, and I wouldn't know half of what I now know about my own family.

New Year came and went, and Grandad never had to buy that phone. I'm fifteen now, and I still shoot film. My photos have improved a lot, but none of them comes close to that crooked, out-of-focus one on my wall.`,
    questions: [
      { q: "What did the writer imply by calling his reaction 'not my finest moment'?", options: ["*He is a little embarrassed by how he behaved.", "He is proud of how honest he was.", "He thinks Grandad behaved badly."] },
      { q: "Why does the writer value the photo on the wall so much?", options: ["*Because of the memories and time it represents", "Because it won a prize", "Because it is technically perfect"] },
      { q: "What does 'campaigning for a new phone' mean here?", options: ["*Trying hard to persuade the family to buy one", "Saving money for a phone", "Designing adverts for phones"] },
      { q: "How did Grandad get the camera?", options: ["*He saved up money from a summer job.", "It was a Christmas present.", "He found it in a lab."] },
      { q: "What offer did Grandad make?", options: ["*To buy the phone if the writer still didn't like the camera by New Year", "To pay for the films", "To swap the camera for his own phone"] },
      { q: "Why can't you 'fire away' with a film camera?", options: ["*Each picture costs money and can't be deleted.", "The camera is too heavy.", "The shutter breaks easily."] },
      { q: "Why did waiting for the prints feel so long?", options: ["*The writer was used to seeing photos immediately.", "The lab was far away.", "The lab lost the film."] },
      { q: "What was the writer trying to photograph when he took the picture of Grandad?", options: ["*A heron", "His grandma", "The snow"] },
      { q: "What was Grandad doing at that moment?", options: ["*Telling a story about meeting Grandma", "Taking a photo", "Feeding the birds"] },
      { q: "What, according to the writer, was the real present?", options: ["*The time and stories he shared with Grandad", "The camera itself", "The photo on the wall"] },
      { q: "What does the writer think would be different if he had got the phone?", options: ["*He would know less about his family.", "He would be a better photographer.", "He would be happier now."] },
      { q: "How does the writer describe his photos now?", options: ["*Better, but not as meaningful as the first one", "Worse than before", "Perfect"] }
    ],
    vocab: [
      ["crooked", "not straight"],
      ["relentless", "not stopping or getting weaker"],
      ["mumble", "speak quietly so that it's hard to understand"],
      ["to his credit", "used to say that someone did something good"],
      ["crash course", "a short course in which you learn a lot quickly"],
      ["fire away", "(informal) start doing something quickly, again and again"],
      ["shutter", "the part of a camera that opens to let light in"],
      ["capture", "record a moment in a photo"],
      ["eternity", "a time that seems to last forever"],
      ["come close to", "be almost as good as"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "By that December, I [had been campaigning/'d been campaigning](campaign) for a new phone for almost a year.",
      "Grandad [had bought/'d bought](buy) the camera in 1978 after saving up for months.",
      "If he [had given/'d given](give) me the phone, I [wouldn't know/would not know](not know) so much about my family now.",
      "I [was trying](try) to photograph a heron when he started telling a story.",
      "If I [hadn't turned/had not turned](not turn) the camera on him, I [would have missed/'d have missed](miss) the best photo of all.",
      "Grandad still uses the camera. He [has been taking/'s been taking](take) it everywhere since 1978.",
      "Each roll of film costs [–](a / the / –) money to develop.",
      "I didn't have [much](much / many) patience at first.",
      "Only [a few](a few / a little) of the pictures were any good.",
      "None of my photos comes close to [the](a / the / –) one on my wall."
    ],
    writing: "Write a story (150 to 200 words) about a present that meant more than you first thought. Use the past perfect continuous once and a third or mixed conditional once."
  },
  /* ================== CHRISTMAS DINNER IN FIVE COUNTRIES ================== */
  {
    id: "xmasdinner-a1",
    audio: "audio/uk/xmasdinner-a1.mp3",
    audioUS: "audio/us/xmasdinner-a1.mp3",
    title: "Christmas Dinner in Five Countries",
    level: "A1",
    topic: "Food & Culture",
    grammar: ["Present Simple", "There is / There are", "Countability"],
    intro: "What's for Christmas dinner in five countries where people speak English?",
    text: `What do people eat at Christmas? Let's visit five countries.

In Great Britain, families eat turkey with potatoes and vegetables. After dinner, there is Christmas pudding. It's a dark cake with fruit.

In the USA, many people eat turkey in November. So at Christmas, a lot of families eat ham. Children leave cookies and milk for Santa.

In Australia, Christmas is in summer. It's very hot! People eat cold food, like fish and salad. Then they go to the beach.

In Canada, it's very cold at Christmas. Many families eat turkey, too.

In India, only a few people are Christian. But Christmas is a holiday for everyone. In the south, families eat a special fruit cake.

What do you eat at Christmas?`,
    questions: [
      { q: "What do British families eat at Christmas?", options: ["*Turkey with potatoes and vegetables", "Cold fish", "Ham"] },
      { q: "What is Christmas pudding?", options: ["*A dark cake with fruit", "A salad", "A drink"] },
      { q: "When do many Americans eat turkey?", options: ["*In November", "In summer", "Every day"] },
      { q: "What do many American families eat at Christmas?", options: ["*Ham", "Fish", "Fruit cake"] },
      { q: "What do American children leave for Santa?", options: ["*Cookies and milk", "Turkey", "Salad"] },
      { q: "Why do Australians eat cold food?", options: ["*It's very hot.", "They don't like hot food.", "They are on holiday."] },
      { q: "What is the weather like in Canada at Christmas?", options: ["*Very cold", "Very hot", "Rainy"] },
      { q: "What do families in the south of India eat?", options: ["*A special fruit cake", "Ham", "Turkey"] }
    ],
    vocab: [
      ["turkey", "a big bird that people eat"],
      ["vegetables", "plants we eat, like carrots"],
      ["pudding", "a sweet food after a meal"],
      ["ham", "meat from a pig"],
      ["leave", "put something somewhere for someone"],
      ["special", "different and better than usual"]
    ],
    gapBank: true,
    gaps: [
      "British families [eat](eat) turkey at Christmas.",
      "[There is](there is / there are) a pudding after dinner.",
      "My brother [doesn't like/does not like](not like) vegetables.",
      "Children leave [some](some / any) cookies for Santa.",
      "Is there [any](some / any) milk in the fridge?",
      "Australia is [hotter](hot) than Canada at Christmas.",
      "Do you eat [a lot of](a lot of / many) cake at Christmas?"
    ],
    writing: "Write 4 to 6 sentences about your Christmas dinner. What do you eat? Who cooks? What is your favourite food?"
  },
  {
    id: "xmasdinner-a2",
    audio: "audio/uk/xmasdinner-a2.mp3",
    audioUS: "audio/us/xmasdinner-a2.mp3",
    title: "Christmas Dinner in Five Countries",
    level: "A2",
    topic: "Food & Culture",
    grammar: ["Present Simple", "Countability", "Articles", "Comparatives & Superlatives"],
    intro: "Five teenagers from five countries tell us what's on their table at Christmas.",
    text: `We asked five teenagers from English-speaking countries: "What do you eat at Christmas?"

Oliver, 14, from the UK: "We always have turkey with potatoes and small sausages. Before we eat, we pull Christmas crackers. There's a paper hat and a joke inside. At three o'clock, my grandma watches the King on TV."

Ava, 13, from the USA: "We eat turkey in November, at Thanksgiving. So lots of families have ham at Christmas. We also make a lot of cookies. I love them!"

Jack, 15, from Australia: "It's often about thirty degrees here at Christmas! We have fish, cold meat and salads, and then we go to the beach. For dessert, there's a white cake with cream and strawberries."

Chloe, 12, from Canada: "I live in Quebec. On Christmas Eve, we have a big family dinner with a meat pie. We don't go to bed until two in the morning!"

Priya, 14, from India: "My family is Christian, and we live in the south of India. We have chicken curry and a special fruit cake. My Hindu and Muslim friends often come and share our cake."

Which dinner would you like to try?`,
    questions: [
      { q: "What does Oliver eat with his turkey?", options: ["*Potatoes and small sausages", "Fish and salad", "Meat pie"] },
      { q: "What is inside a Christmas cracker?", options: ["*A paper hat and a joke", "Cookies", "Sausages"] },
      { q: "What does Oliver's grandma do at three o'clock?", options: ["*She watches the King on TV.", "She cooks.", "She goes to bed."] },
      { q: "Why do many American families have ham at Christmas?", options: ["*They eat turkey in November, at Thanksgiving.", "Ham is cheaper.", "They don't like turkey."] },
      { q: "What does Ava love?", options: ["*Cookies", "Ham", "Turkey"] },
      { q: "How hot is it in Australia at Christmas?", options: ["*Often about thirty degrees", "About ten degrees", "Below zero"] },
      { q: "What does Jack do after dinner?", options: ["*He goes to the beach.", "He goes to bed.", "He watches TV."] },
      { q: "What does Chloe's family eat on Christmas Eve?", options: ["*A meat pie", "Fish", "Curry"] },
      { q: "Where does Priya live?", options: ["*In the south of India", "In Canada", "In the UK"] },
      { q: "Who comes to share Priya's cake?", options: ["*Her Hindu and Muslim friends", "Her teachers", "Tourists"] }
    ],
    vocab: [
      ["sausage", "meat in a long, thin shape"],
      ["joke", "a short funny story"],
      ["already", "before now"],
      ["degree", "a unit for measuring how hot something is"],
      ["dessert", "sweet food at the end of a meal"],
      ["cream", "the thick white part of milk"],
      ["pie", "food in pastry, cooked in an oven"],
      ["share", "give part of something to other people"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "We [always have](always / have) turkey at Christmas.",
      "We [don't eat/do not eat](not eat) turkey at Christmas.",
      "[Do you like](you / like) meat pie?",
      "There are [a lot of/lots of](a lot of / much) cookies on the table.",
      "How [much](much / many) cake would you like?",
      "Jack's family goes to [the](a / the / –) beach after lunch.",
      "Priya lives in [the](a / the / –) south of [–](a / the / –) India.",
      "At three o'clock, Grandma [watches](watch) TV.",
      "Australia is much [hotter](hot) than Canada in December."
    ],
    writing: "Write your own answer for this article (50 to 80 words): your name, age, country and what your family eats at Christmas. Use 'always', 'usually' and 'never'."
  },
  {
    id: "xmasdinner-b1",
    audio: "audio/uk/xmasdinner-b1.mp3",
    audioUS: "audio/us/xmasdinner-b1.mp3",
    title: "Christmas Dinner in Five Countries",
    level: "B1",
    topic: "Food & Culture",
    grammar: ["Present Perfect", "Past Perfect", "Conditionals", "Countability"],
    intro: "Swans, puddings with coins, cookies by the dozen, beach seafood and sweets for the neighbours.",
    text: `Ask a British family what Christmas dinner is, and you'll get a remarkably similar answer: roast turkey, roast potatoes, Brussels sprouts, pigs in blankets, stuffing and gravy, followed by Christmas pudding. Ask an Australian the same question, and you might hear about prawns on the beach. It's the same holiday, but the plates look very different.

Britain's turkey is younger than you might think. For centuries, wealthy families had eaten goose, beef or even swan at Christmas. Turkeys, which had arrived in Europe from the Americas in the 1500s, only became the usual Christmas bird in the twentieth century, when they became cheaper. The pudding is older: a heavy, dark mixture of dried fruit and spices that families traditionally stirred together weeks before Christmas, each person making a wish. Some families still hide a coin inside it, so watch your teeth!

In the USA, there's no single menu. Many families have already had a big turkey dinner at Thanksgiving in November, so ham, roast beef or another family favourite often takes centre stage. Then come the cookies, dozens of them, including a plateful left out for Santa on Christmas Eve.

Australians, meanwhile, celebrate in the middle of summer. If you visited Sydney on 25 December, you'd probably find families eating cold seafood and salads in the garden, followed by pavlova, a meringue cake topped with cream and fruit. Australians and New Zealanders have been arguing about who invented it for decades.

Canada shares much of the British and American menu, but in French-speaking Quebec, many families sit down to a late-night feast after church on Christmas Eve, often with tourtière, a spiced meat pie.

And India? Christians make up only around two percent of the population, but that's still more than twenty-five million people, and Christmas is a national holiday. In Kerala, rich plum cake is a must. In Goa, families prepare kuswar, a collection of homemade sweets, which they share with neighbours of every religion.

So if you could choose one Christmas dinner, which would it be? I'd choose Goa. Anywhere that makes a whole tray of sweets to give away has got its priorities right!`,
    questions: [
      { q: "What does the writer say about British Christmas dinner?", options: ["*Most families eat very similar food.", "Every family eats something different.", "It is usually eaten on the beach."] },
      { q: "What did rich British families eat at Christmas before turkey became common?", options: ["*Goose, beef or swan", "Prawns", "Ham"] },
      { q: "When did turkey become the usual Christmas meal in Britain?", options: ["*In the twentieth century", "In the 1500s", "Only a few years ago"] },
      { q: "What did families traditionally do while making the pudding?", options: ["*Each person made a wish.", "They hid a turkey inside.", "They sang carols."] },
      { q: "Why do many Americans not eat turkey at Christmas?", options: ["*They have just had it at Thanksgiving.", "Turkey isn't sold in December.", "It's too hot."] },
      { q: "What would you probably see in Sydney on 25 December?", options: ["*Families eating cold seafood outside", "Families eating goose", "Snow"] },
      { q: "What do Australians and New Zealanders disagree about?", options: ["*Who invented pavlova", "Who has the best beaches", "When Christmas is"] },
      { q: "When do many families in Quebec have their Christmas feast?", options: ["*Late on Christmas Eve, after church", "At Thanksgiving", "On 26 December"] },
      { q: "Which statement about India is true?", options: ["*Christmas is a national holiday although few people are Christians.", "Most Indians are Christians.", "Christmas is not celebrated in India."] },
      { q: "Why does the writer choose Goa?", options: ["*Families make sweets to share with others.", "It has the biggest turkeys.", "It's near the beach."] }
    ],
    vocab: [
      ["remarkably", "surprisingly; very"],
      ["wealthy", "rich"],
      ["stir", "mix something with a spoon"],
      ["take centre stage", "become the most important thing"],
      ["meringue", "a light, crunchy sweet made from egg whites and sugar"],
      ["feast", "a large special meal"],
      ["a must", "something you have to have or do"],
      ["have your priorities right", "know what is really important"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "For centuries, wealthy families [had eaten/'d eaten](eat) goose at Christmas before turkey became popular.",
      "If you [visited](visit) Sydney on Christmas Day, you [would see/'d see](see) people on the beach.",
      "Australians and New Zealanders [have been arguing/'ve been arguing](argue) about pavlova for decades.",
      "Many families [have already had/'ve already had](already have) turkey at Thanksgiving.",
      "Turkeys came to Europe from [the](a / the / –) Americas.",
      "Kerala is a state in [the](a / the / –) south of [–](a / the / –) India.",
      "Don't eat too [much](much / many) pudding, or you'll feel ill.",
      "There were [so many](so much / so many) cookies that we couldn't eat them all.",
      "If I [could](can) choose any dinner, I [would choose/'d choose](choose) Goa."
    ],
    writing: "A friend from Australia is spending Christmas with your family. Write an email (100 to 130 words) telling them what you'll eat and what to expect. Use one 'If you …, you'll …' and one 'If … would' sentence."
  },
  {
    id: "xmasdinner-b2",
    audio: "audio/uk/xmasdinner-b2.mp3",
    audioUS: "audio/us/xmasdinner-b2.mp3",
    title: "Christmas Dinner in Five Countries",
    level: "B2",
    topic: "Food & Culture",
    grammar: ["Past Perfect", "Conditionals", "Present Perfect", "Countability"],
    intro: "Victorian novels, a sweet-maker's invention, a tourism advert and a baker in Kerala: where Christmas menus come from.",
    text: `Few meals carry as much weight, literally and emotionally, as Christmas dinner. Families who disagree about almost everything will defend their version of it with remarkable passion. Yet in the five English-speaking countries we're visiting, the 'traditional' menus turn out to be a surprising mix of history, advertising and sheer practicality.

In Britain, the modern feast owes a great deal to the Victorians. Before the nineteenth century, a Christmas centrepiece might have been goose, beef or even a boar's head, and turkey remained a luxury for most families until well into the twentieth century. It was Charles Dickens's 'A Christmas Carol', published in 1843, that helped fix the image of a cosy family gathered round a roast, and it was a London sweet-maker, Tom Smith, who in the 1840s began developing the paper-wrapped novelty that eventually became the Christmas cracker. Even the afternoon broadcast is relatively recent: the monarch's Christmas message has been part of the day since King George the Fifth first spoke on the radio in 1932.

Across the Atlantic, Americans had already claimed the turkey for Thanksgiving, which left Christmas comparatively open. Ham, roast beef and regional dishes all compete for the table, and the most consistent tradition may be the plate of cookies left out for Santa.

Australia presents the most obvious challenge to the snowy fantasy. British settlers had been cooking hot roasts in the blazing December heat for generations before many families gave in to common sense and switched to chilled seafood, salads and pavlova. Ironically, the famous phrase 'throw another shrimp on the barbie' comes from a 1980s tourism advert aimed at Americans; Australians themselves call them prawns.

Canada blends British, American and French influences. In Quebec, families have long gathered for a late-night réveillon with tourtière, while elsewhere the dessert table may well feature Nanaimo bars, a layered, no-bake treat named after a city in British Columbia.

Perhaps the most striking story comes from India, where English is an official language and Christmas is a national holiday, even though Christians make up only around two percent of the population. In 1883, a baker called Mambally Bapu, in the town of Thalassery in Kerala, reportedly baked a Christmas cake for a British planter who had brought a sample back from England. Bapu replaced some of the ingredients with local spices, and Kerala's famous plum cake was born.

Had the planter never asked for that cake, Kerala's Christmas might taste completely different today. That, perhaps, is the real lesson: traditions are rarely as ancient as they feel. They're simply recipes that someone, somewhere, decided were worth repeating.`,
    questions: [
      { q: "What does the writer suggest about 'traditional' Christmas menus?", options: ["*They developed from a mix of history, advertising and practical reasons.", "They have stayed the same for centuries.", "They were invented by one person."] },
      { q: "What does 'carry as much weight, literally and emotionally' mean here?", options: ["*The meal is both heavy and very important to people.", "The meal is very expensive.", "People always put on weight at Christmas."] },
      { q: "What role did 'A Christmas Carol' play?", options: ["*It helped create the image of a family Christmas around a roast.", "It introduced the Christmas cracker.", "It made goose popular."] },
      { q: "When did the monarch's Christmas message begin?", options: ["*In 1932", "In 1843", "In the 1840s"] },
      { q: "Why is Christmas dinner more varied in the USA?", options: ["*Turkey is already connected with Thanksgiving.", "Americans don't like roasts.", "There are no Christmas traditions in the USA."] },
      { q: "Why does the writer call the 'shrimp on the barbie' phrase ironic?", options: ["*Australians actually say 'prawns'.", "Australians don't eat seafood.", "Dickens wrote it."] },
      { q: "What did many families in Australia eventually do?", options: ["*Switch to cold food that suits the summer heat", "Stop celebrating Christmas", "Start eating Nanaimo bars"] },
      { q: "What are Nanaimo bars?", options: ["*A layered dessert that doesn't need baking", "A kind of meat pie", "A Christmas drink"] },
      { q: "Which fact about India is mentioned?", options: ["*English is an official language there.", "Most people there are Christians.", "Christmas is not a holiday there."] },
      { q: "What did Mambally Bapu do?", options: ["*He created a local version of an English Christmas cake.", "He brought plum cake to England.", "He worked for Charles Dickens."] },
      { q: "What, according to the writer, might be different if the planter had never asked for a cake?", options: ["*Christmas in Kerala might taste different today.", "India wouldn't celebrate Christmas.", "Bapu would be famous in England."] },
      { q: "What is the writer's final point about traditions?", options: ["*They are often not very old; people simply chose to repeat them.", "They should never be changed.", "They are always ancient."] }
    ],
    vocab: [
      ["sheer", "complete; nothing but"],
      ["centrepiece", "the most important item in a meal or display"],
      ["luxury", "something expensive that you don't really need"],
      ["novelty", "a small, cheap, unusual object"],
      ["consistent", "always the same"],
      ["give in to common sense", "finally accept the sensible solution"],
      ["chilled", "made cold"],
      ["ironically", "in a way that is the opposite of what you'd expect"],
      ["blend", "mix together"],
      ["striking", "very interesting or unusual"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "British settlers [had been cooking/'d been cooking](cook) hot roasts in the heat for generations before they switched to seafood.",
      "The monarch's Christmas message [has been/'s been](be) part of the day since 1932.",
      "If the planter [had never asked/'d never asked](never ask) for a cake, Kerala's Christmas [might taste/would taste/'d taste](might / taste) different today.",
      "If Dickens [hadn't written/had not written](not write) 'A Christmas Carol', turkey [might have taken/would have taken/'d have taken](might / take) longer to become popular.",
      "By the time dinner was ready, we [had been waiting/'d been waiting](wait) for three hours.",
      "Turkey remained [a](a / the / –) luxury for most families.",
      "Nanaimo is [a](a / the / –) city in [–](a / the / –) British Columbia.",
      "[The](a / the / –) Victorians helped to create the modern Christmas.",
      "We bought [too much](too much / too many) food again this year.",
      "Very [few](little / few) Australians want a hot roast on a 35-degree day."
    ],
    writing: "Write a review (150 to 200 words) of a festive meal you remember. Describe the food, the atmosphere and one thing you would change. Use at least one third or mixed conditional."
  },
  /* ================== A CHRISTMAS DISASTER ================== */
  {
    id: "xmasdisaster-a1",
    audio: "audio/uk/xmasdisaster-a1.mp3",
    audioUS: "audio/us/xmasdisaster-a1.mp3",
    title: "A Christmas Disaster",
    level: "A1",
    topic: "Stories",
    grammar: ["Past Simple", "There is / There are", "Comparatives & Superlatives"],
    intro: "Dad wants to cook Christmas dinner. What can go wrong?",
    text: `Last Christmas, Dad wanted to cook the dinner. "This year, I'm the cook!" he said.

On Christmas morning, there was a big problem. The turkey was in the freezer. It was as hard as a rock!

At twelve o'clock, the turkey was in the oven. Then our dog, Biscuit, ran into the kitchen. He took the sausages and ran into the garden. He was faster than us!

At two o'clock, the lights went off. The oven went off too. The turkey was still cold.

Dad sat on the floor. "Christmas is a disaster," he said.

But it wasn't. We found some candles, and Grandma made pancakes on a small camping cooker. We played games and laughed all evening.

It was the funniest Christmas ever. Now we eat pancakes every Christmas!`,
    questions: [
      { q: "Who wanted to cook Christmas dinner?", options: ["*Dad", "Mum", "Grandma"] },
      { q: "What was the problem in the morning?", options: ["*The turkey was very hard and cold.", "The oven was broken.", "The dog was ill."] },
      { q: "Where was the turkey?", options: ["*In the freezer", "In the garden", "On the table"] },
      { q: "What did Biscuit take?", options: ["*The sausages", "The turkey", "The candles"] },
      { q: "What happened at two o'clock?", options: ["*The lights and the oven went off.", "The turkey was ready.", "Grandma went home."] },
      { q: "What did Grandma make?", options: ["*Pancakes", "A turkey", "Sausages"] },
      { q: "What did the family do in the evening?", options: ["*They played games and laughed.", "They went to bed.", "They watched TV."] },
      { q: "What does the family eat every Christmas now?", options: ["*Pancakes", "Turkey", "Sausages"] }
    ],
    vocab: [
      ["cook", "a person who makes food; to make food"],
      ["freezer", "a very cold box for frozen food"],
      ["rock", "a big, hard stone"],
      ["oven", "a hot box for cooking food"],
      ["disaster", "something that goes very wrong"],
      ["candle", "a stick of wax that gives light"]
    ],
    gapBank: true,
    gaps: [
      "Dad [wanted](want) to cook the dinner.",
      "The turkey [was](be) as hard as a rock.",
      "Biscuit [took](take) the sausages.",
      "The dog was [faster](fast) than us.",
      "[There were](there was / there were) some candles in the kitchen.",
      "It was [the funniest](funny) Christmas ever.",
      "We [didn't have/did not have](not have) any lights."
    ],
    writing: "Write 4 to 6 sentences about a funny day with your family. What happened? What did you do?"
  },
  {
    id: "xmasdisaster-a2",
    audio: "audio/uk/xmasdisaster-a2.mp3",
    audioUS: "audio/us/xmasdisaster-a2.mp3",
    title: "A Christmas Disaster",
    level: "A2",
    topic: "Stories",
    grammar: ["Past Simple", "Present Simple", "Future", "Comparatives & Superlatives"],
    intro: "A frozen turkey, a hungry dog, a smoke alarm and no electricity. Our favourite Christmas story.",
    text: `Every family has a Christmas story that they tell again and again. This is ours.

Two years ago, Dad wanted to cook Christmas dinner for the first time. "This is going to be the best turkey ever," he said.

On Christmas morning, we opened our presents. But Dad looked at the turkey with a worried face. It was still frozen! He forgot to take it out of the freezer. He tried to warm it with Mum's hairdryer, but that didn't work very well.

At one o'clock, the turkey finally went into the oven. Dad cut the potatoes, and our dog Biscuit jumped up and took the sausages. My sister ran after him in her pyjamas, but he was much faster.

Then Grandma and Grandpa arrived, and the smoke alarm went off. Dad burned the vegetables! Everyone opened the windows, and Grandpa laughed and laughed.

At four o'clock, all the lights in our street went off. The oven stopped, and the turkey wasn't ready.

Dad was very sad. But Grandma had an idea. She had a small camping cooker in her car, and she made lots of pancakes. We ate them by candlelight and played games until midnight.

It was the best Christmas of my life. Now we eat pancakes every Christmas!`,
    questions: [
      { q: "What did Dad want to do?", options: ["*Cook Christmas dinner for the first time", "Buy a dog", "Visit Grandma"] },
      { q: "Why did Dad have a worried face?", options: ["*The turkey was still frozen.", "He had no presents.", "The dog was ill."] },
      { q: "What did Dad forget?", options: ["*To take the turkey out of the freezer", "To buy sausages", "To call Grandma"] },
      { q: "What did Dad use to warm the turkey?", options: ["*A hairdryer", "A candle", "The camping cooker"] },
      { q: "What did Biscuit take?", options: ["*The sausages", "The turkey", "The potatoes"] },
      { q: "Who ran after the dog?", options: ["*The writer's sister", "Grandpa", "Dad"] },
      { q: "What happened when the grandparents arrived?", options: ["*The smoke alarm went off.", "The lights went off.", "The dog ran away."] },
      { q: "Why did the oven stop?", options: ["*All the lights in the street went off.", "Dad switched it off.", "It was old."] },
      { q: "How did Grandma help?", options: ["*She made pancakes on a camping cooker.", "She cooked the turkey.", "She bought pizza."] },
      { q: "What does the family eat every Christmas now?", options: ["*Pancakes", "Turkey", "Sausages"] }
    ],
    vocab: [
      ["worried", "feeling that something bad can happen"],
      ["frozen", "very cold and hard, like ice"],
      ["hairdryer", "a machine that dries your hair with hot air"],
      ["run after", "try to catch someone"],
      ["pyjamas", "clothes you wear in bed"],
      ["smoke alarm", "a machine that makes a loud noise when there's smoke"],
      ["burn", "cook too much, so food goes black"],
      ["candlelight", "the light from candles"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "On Christmas morning, we [opened](open) our presents.",
      "Dad [cut](cut) the potatoes.",
      "Grandpa [laughed](laugh) at the smoke alarm.",
      "Dad [forgot](forget) to take the turkey out of the freezer.",
      "\"This [is going to be/'s going to be](be) the best turkey ever,\" said Dad.",
      "Now we [eat](eat) pancakes every Christmas.",
      "The dog was much [faster](fast) than my sister.",
      "All the lights in [the](a / the / –) street went off.",
      "There wasn't [much](much / many) light, so we used candles."
    ],
    writing: "Write about a day when everything went wrong (50 to 80 words). What happened first? What happened next? How did it end?"
  },
  {
    id: "xmasdisaster-b1",
    audio: "audio/uk/xmasdisaster-b1.mp3",
    audioUS: "audio/us/xmasdisaster-b1.mp3",
    title: "A Christmas Disaster",
    level: "B1",
    topic: "Stories",
    grammar: ["Past Perfect", "Past Continuous", "Present Perfect", "Conditionals"],
    intro: "The story of 'The Year of the Turkey', which nobody in our family is allowed to forget.",
    text: `Every family has one Christmas that nobody is allowed to forget. In ours, it's known simply as 'The Year of the Turkey'.

It started in November, when Dad announced that he would be cooking Christmas dinner. This was surprising, because Dad's cooking had previously been limited to toast and the occasional burnt pizza. But he'd been watching chef videos for weeks, and he was full of confidence. 'Leave it to me,' he said. 'This is going to be legendary.' He wasn't wrong, though not in the way he meant.

On Christmas morning, Mum went to the freezer for some ice and discovered the turkey, as solid as a bowling ball. Dad had forgotten to take it out the night before. What followed was an hour of panic, with Dad pointing Mum's hairdryer at a seven-kilo bird while my sister filmed everything 'for history'.

By the time the turkey went into the oven, it was nearly one o'clock, and the disasters were only warming up. While Dad was busy peeling potatoes, Biscuit, our extremely greedy dog, stole a whole plate of sausages and disappeared into the garden. Then the smoke alarm went off, because Dad had left the stuffing in the oven for an hour too long. When Grandma and Grandpa walked in, they found the whole family waving tea towels at the ceiling.

And then, at four o'clock, the lights went out. A power cut had hit the entire street. The oven died, and the turkey, which still hadn't finished cooking, sat there going cold.

Dad slid down the kitchen wall and put his head in his hands. Honestly, I think he was about to cry. But Grandma marched out to her car and came back with an old camping stove. Twenty minutes later, we were sitting round the table with candles and a mountain of pancakes, playing board games and laughing until our stomachs hurt.

It's been four years since then, and pancakes have become our official Christmas Day dinner. Dad hasn't touched a turkey since. If you asked him about that day now, he'd tell you it was his greatest success.`,
    questions: [
      { q: "Why was it surprising that Dad wanted to cook?", options: ["*He had never cooked anything difficult before.", "He didn't like turkey.", "He was a professional chef."] },
      { q: "What does 'He wasn't wrong, though not in the way he meant' suggest?", options: ["*The dinner became famous because it went badly.", "The turkey was delicious.", "Nobody remembered the dinner."] },
      { q: "How did the family discover the problem?", options: ["*Mum found the frozen turkey when she went to get ice.", "The turkey smelled bad.", "Dad told everyone."] },
      { q: "Why was the writer's sister filming?", options: ["*She wanted to record the funny moment.", "She was making a cooking video.", "She wanted to help Dad."] },
      { q: "What was Dad doing when Biscuit stole the sausages?", options: ["*Peeling potatoes", "Using the hairdryer", "Waving a tea towel"] },
      { q: "Why did the smoke alarm go off?", options: ["*The stuffing had been in the oven for too long.", "Grandpa was cooking.", "The candles were burning."] },
      { q: "What were the family doing when the grandparents arrived?", options: ["*Waving tea towels at the ceiling", "Eating pancakes", "Playing board games"] },
      { q: "What happened at four o'clock?", options: ["*There was a power cut.", "The turkey was ready.", "The dog came back."] },
      { q: "What did Grandma bring from her car?", options: ["*A camping stove", "A turkey", "Some board games"] },
      { q: "How does Dad feel about that Christmas today?", options: ["*He sees it as a success.", "He is still embarrassed.", "He never talks about it."] }
    ],
    vocab: [
      ["legendary", "very famous and talked about a lot"],
      ["solid", "hard; not soft or liquid"],
      ["greedy", "wanting more food than you need"],
      ["tea towel", "a cloth for drying plates and cups"],
      ["hit", "(here) affect something suddenly"],
      ["slide down", "move smoothly down"],
      ["march", "walk quickly and with purpose"],
      ["until our stomachs hurt", "(about laughing) a lot, for a long time"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Dad [had been watching/'d been watching](watch) chef videos for weeks.",
      "He [had forgotten/'d forgotten](forget) to take the turkey out of the freezer.",
      "While Dad [was peeling](peel) potatoes, Biscuit stole the sausages.",
      "The stuffing [had been/'d been](be) in the oven for an hour too long.",
      "It [has been/'s been](be) four years since that Christmas.",
      "Pancakes [have become/'ve become](become) our official Christmas Day dinner.",
      "If you [asked](ask) Dad about it today, he [would say/'d say](say) it was a success.",
      "Grandma came back with [an](a / an / the) old camping stove.",
      "There weren't [any](some / any) sausages left."
    ],
    writing: "Write a funny story (100 to 130 words) called 'The day everything went wrong'. Use the past continuous, the past perfect and give it a happy ending."
  },
  {
    id: "xmasdisaster-b2",
    audio: "audio/uk/xmasdisaster-b2.mp3",
    audioUS: "audio/us/xmasdisaster-b2.mp3",
    title: "A Christmas Disaster",
    level: "B2",
    topic: "Stories",
    grammar: ["Past Perfect", "Conditionals", "Past Continuous", "Present Perfect"],
    intro: "Dad wants to cook the turkey again. Here's why the whole family went quiet.",
    text: `Last week, my dad cleared his throat at dinner and announced, with the confidence of a man who has learned nothing, that he would like to cook a turkey this Christmas. The silence that followed could have frozen a turkey on its own. To understand why, you need to know about the Christmas our family still calls 'The Year of the Turkey'.

Five years ago, Dad had been watching celebrity chefs for weeks and had convinced himself that cooking for nine people was simply a question of attitude. He'd made a timetable, laminated it and stuck it on the fridge. What the timetable didn't mention was that the seven-kilo turkey had to come out of the freezer two days earlier. By the time Mum discovered it on Christmas morning, rock-solid and glittering with frost, it was far too late. Dad spent the next hour blasting it with a hairdryer while my sister narrated the scene like a nature documentary.

The day went downhill from there. Biscuit, our spaniel, who had been eyeing the sausages since breakfast, seized his moment while Dad's back was turned. The stuffing, which had been forgotten on the bottom shelf of the oven, set off the smoke alarm just as my grandparents arrived, so their first view of us was of five people flapping tea towels at the ceiling. Then, at four o'clock, a power cut plunged the whole street into darkness, leaving the half-cooked turkey to cool in a dead oven.

If Grandma hadn't kept an ancient camping stove in the boot of her car, we would have eaten crisps for Christmas dinner. Instead, she produced a mountain of pancakes by candlelight, and we spent the evening playing board games while Biscuit snored contentedly under the table.

Here's the strange thing: of all our family Christmases, that's the one we talk about most. Psychologists probably wouldn't be surprised. Research on memory suggests that unusual, emotional experiences tend to stick far better than pleasant routine ones. Had everything gone according to plan, that Christmas would have blurred into all the others. Instead, it has become a family legend, complete with a video that my sister plays every year.

So when Dad made his announcement last week, we reached a compromise. He can cook the turkey, under strict supervision, but the pancakes are staying. And Grandma, I've noticed, has already checked that her camping stove still works.`,
    questions: [
      { q: "What does Grandma's checking the camping stove suggest?", options: ["*She thinks something might go wrong again.", "She wants to go camping.", "She doesn't trust her own oven."] },
      { q: "Why was the family silent after Dad's announcement?", options: ["*They remembered the disaster from five years earlier.", "They didn't like turkey.", "They were surprised that he could cook."] },
      { q: "What does 'the confidence of a man who has learned nothing' suggest?", options: ["*The writer is gently making fun of Dad.", "Dad is a very good cook.", "Dad is a teacher."] },
      { q: "What had Dad believed about cooking for nine people?", options: ["*That the right attitude was enough", "That it was impossible", "That Grandma should do it"] },
      { q: "What important step was missing from Dad's timetable?", options: ["*Taking the turkey out of the freezer early", "Buying sausages", "Switching on the oven"] },
      { q: "How did the writer's sister react to the hairdryer scene?", options: ["*She described it like a nature programme.", "She helped Dad.", "She went to her room."] },
      { q: "When did Biscuit take the sausages?", options: ["*When Dad wasn't looking", "While the family was eating", "After the power cut"] },
      { q: "What did the grandparents see when they arrived?", options: ["*The family waving tea towels at the ceiling", "A finished dinner", "The dog asleep"] },
      { q: "What would have happened without Grandma's camping stove?", options: ["*They would have eaten crisps.", "They would have gone to a restaurant.", "They would have cooked the turkey on a fire."] },
      { q: "According to the text, why is this Christmas remembered so well?", options: ["*Unusual, emotional events tend to stay in our memory.", "There is a video of it.", "It was the last Christmas with the dog."] },
      { q: "What does 'blurred into all the others' mean?", options: ["*It would have been hard to tell apart from other Christmases.", "The photos would have been unclear.", "It would have been forgotten the next day."] },
      { q: "What compromise did the family reach?", options: ["*Dad can cook the turkey if someone watches him, and the pancakes stay.", "Grandma will cook everything.", "They will only eat pancakes."] }
    ],
    vocab: [
      ["clear your throat", "cough slightly before speaking"],
      ["laminate", "cover paper with thin plastic to protect it"],
      ["narrate", "describe what is happening, like a storyteller"],
      ["go downhill", "get worse"],
      ["seize your moment", "quickly use a good opportunity"],
      ["flap", "move something up and down quickly"],
      ["plunge into darkness", "suddenly make completely dark"],
      ["boot", "the back part of a car where you put bags"],
      ["contentedly", "in a happy, satisfied way"],
      ["supervision", "watching someone to make sure they do things correctly"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Dad [had been watching/'d been watching](watch) celebrity chefs for weeks before Christmas.",
      "By the time Mum [discovered](discover) the turkey, it was far too late.",
      "Biscuit [had been eyeing/'d been eyeing](eye) the sausages since breakfast.",
      "If Grandma [hadn't kept/had not kept](not keep) a camping stove in her car, we [would have eaten/'d have eaten](eat) crisps.",
      "If everything [had gone/'d gone](go) according to plan, we [wouldn't be/would not be](not be) still talking about it today.",
      "That Christmas [has become/'s become](become) a family legend.",
      "The power cut plunged [the](a / the / –) whole street into darkness.",
      "We had [too little](too little / too few) light to read the recipe.",
      "There were [too many](too much / too many) people in the kitchen.",
      "Dad [has asked/'s asked](ask) to cook the turkey again this year."
    ],
    writing: "Write a short story (150 to 200 words) about a celebration that went wrong but ended well. Use the past perfect continuous, a third conditional and at least two idioms."
  },
  /* ================== CHINESE NEW YEAR ================== */
  {
    id: "cny-a1",
    audio: "audio/uk/cny-a1.mp3",
    audioUS: "audio/us/cny-a1.mp3",
    title: "Chinese New Year",
    level: "A1",
    topic: "Celebrations & Culture",
    grammar: ["Present Simple", "There is / There are", "Articles"],
    intro: "Red decorations, dumplings, money in envelopes and fifteen days of fun.",
    text: `Chinese New Year is the biggest holiday in China. It isn't on 1 January. The date is different every year. It's always in January or February.

Before the new year, families clean their homes. Then they put red pictures and paper on their doors. Red is a lucky colour in China.

On New Year's Eve, families eat a big dinner together. Many people make dumplings. They also eat fish. In Chinese, the word for fish sounds like the word for "more".

Children get red envelopes with money inside. Today, a lot of people send them on their phones!

The holiday is fifteen days long. There are fireworks, and there are paper lanterns in the streets.

Every year has an animal. 2026 is the Year of the Horse. What is your animal?`,
    questions: [
      { q: "When is Chinese New Year?", options: ["*In January or February", "On 1 January", "In March"] },
      { q: "What do families do before the new year?", options: ["*They clean their homes.", "They go to school.", "They buy fish."] },
      { q: "Why do people use red?", options: ["*It's a lucky colour.", "It's cheap.", "It's the colour of fish."] },
      { q: "What do many people make for dinner?", options: ["*Dumplings", "Pizza", "Cake"] },
      { q: "What does the Chinese word for fish sound like?", options: ["*The word for 'more'", "The word for 'red'", "The word for 'horse'"] },
      { q: "What do children get?", options: ["*Red envelopes with money", "Dumplings", "Lanterns"] },
      { q: "How long is the holiday?", options: ["*Fifteen days", "One day", "Twelve days"] },
      { q: "Which animal is 2026?", options: ["*The horse", "The dragon", "The fish"] }
    ],
    vocab: [
      ["clean", "make something not dirty"],
      ["lucky", "bringing good things"],
      ["dumpling", "a small ball of dough with meat or vegetables inside"],
      ["envelope", "a paper cover for a letter or money"],
      ["fireworks", "things that explode in the sky with colours and noise"],
      ["lantern", "a lamp with a cover, often made of paper"]
    ],
    gapBank: true,
    gaps: [
      "Chinese New Year [is](be) the biggest holiday in China.",
      "Families [clean](clean) their homes before the new year.",
      "Look! My grandma [is making](make) dumplings.",
      "[There are](there is / there are) lanterns in the streets.",
      "It's [the biggest](big) holiday in China.",
      "Grandma gives me [an](a / an) envelope with money.",
      "Children [don't get/do not get](not get) white envelopes."
    ],
    writing: "Write 4 to 6 sentences about a holiday in your country. When is it? What do people eat? What colour are the decorations?"
  },
  {
    id: "cny-a2",
    audio: "audio/uk/cny-a2.mp3",
    audioUS: "audio/us/cny-a2.mp3",
    title: "Chinese New Year",
    level: "A2",
    topic: "Celebrations & Culture",
    grammar: ["Present Simple", "Past Simple", "Comparatives & Superlatives", "Articles"],
    intro: "Mei, 14, from Shanghai, tells us about her favourite time of the year.",
    text: `Hi! I'm Mei, I'm fourteen, and I live in Shanghai. My favourite time of the year is Chinese New Year. We also call it the Spring Festival.

This year, it was on 17 February. A week before, my mum and I cleaned the whole flat. We said goodbye to the bad luck of the old year. But on New Year's Day, you mustn't clean. When you clean, your good luck goes away too!

My grandparents live in a small town six hundred kilometres away. We visit them every year, and so do millions of other people. It's the biggest travel time of the year in China, and the trains are always full!

On New Year's Eve, we made dumplings together. Grandpa put a coin in one of them. The person who finds it has good luck all year. This time I found it, and I nearly broke a tooth!

There's an old story about a monster called Nian. It was afraid of the colour red and loud noises. That's why people use red decorations and fireworks.

My favourite part is the red envelopes with money inside. Many people send them on their phones now, but Grandma still gives me paper ones.

I was born in the Year of the Dragon. What's your animal?`,
    questions: [
      { q: "Where does Mei live?", options: ["*In Shanghai", "In a small town", "In London"] },
      { q: "What is another name for Chinese New Year?", options: ["*The Spring Festival", "The Dragon Festival", "The Winter Festival"] },
      { q: "What did Mei and her mum do a week before?", options: ["*They cleaned the flat.", "They made dumplings.", "They visited Grandma."] },
      { q: "Why mustn't you clean on New Year's Day?", options: ["*Your good luck goes away.", "It's too cold.", "Everyone is asleep."] },
      { q: "Why are the trains always full?", options: ["*Millions of people visit their families.", "There are only a few trains.", "Trains are free."] },
      { q: "What did Grandpa put in a dumpling?", options: ["*A coin", "A red envelope", "A fish"] },
      { q: "What happened to Mei?", options: ["*She found the coin and nearly broke a tooth.", "She lost the coin.", "She didn't eat any dumplings."] },
      { q: "What was the monster Nian afraid of?", options: ["*The colour red and loud noises", "Dumplings", "Children"] },
      { q: "How does Grandma give red envelopes?", options: ["*On paper", "On her phone", "In dumplings"] },
      { q: "Which animal is Mei?", options: ["*The dragon", "The horse", "The rat"] }
    ],
    vocab: [
      ["festival", "a special time when people celebrate"],
      ["whole", "all of something"],
      ["luck", "good or bad things that happen by chance"],
      ["mustn't", "it's not allowed; don't do it"],
      ["full", "with no space for more"],
      ["coin", "a round piece of metal money"],
      ["monster", "a big, frightening animal in stories"],
      ["noise", "a loud sound"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "This year, Chinese New Year [was](be) on 17 February.",
      "We [cleaned](clean) the whole flat a week before.",
      "Every year, we [visit](visit) my grandparents.",
      "[Do you like](you / like) dumplings?",
      "Grandma always [gives](give) me a red envelope.",
      "Grandpa put a coin in one of [the](a / the / –) dumplings.",
      "Shanghai is a big city in [–](a / the / –) China.",
      "There are always [a lot of/lots of](a lot of / much) people on the trains.",
      "The dragon is [the luckiest](lucky) animal, I think."
    ],
    writing: "Write an email to Mei (50 to 80 words). Tell her about your favourite holiday. What do you do? What do you eat? Ask her two questions."
  },
  {
    id: "cny-b1",
    audio: "audio/uk/cny-b1.mp3",
    audioUS: "audio/us/cny-b1.mp3",
    title: "Chinese New Year",
    level: "B1",
    topic: "Celebrations & Culture",
    grammar: ["Present Perfect", "Past Perfect", "Conditionals", "Countability"],
    intro: "A moving date, clever wordplay, a great race of animals and a place on UNESCO's list.",
    text: `If you've ever wondered why Chinese New Year jumps around the calendar, the answer is the moon. The festival follows the traditional Chinese calendar, which is based on both the moon and the sun, so the new year always begins with a new moon somewhere between 21 January and 20 February. In 2026, it fell on 17 February; in 2027, it'll be on 6 February.

The celebrations, also called the Spring Festival, last about fifteen days and end with the Lantern Festival. If you visited a Chinese city that night, you'd see streets glowing with thousands of paper lanterns. For many families, though, the most important moment is the reunion dinner on New Year's Eve. To be there, hundreds of millions of people travel home during chunyun, the busy travel season around the festival, which is often described as the largest yearly migration of people on Earth.

A lot of the traditions are based on wordplay. Fish is served because the Chinese word for fish sounds like the word for 'surplus', so a fish dinner means you'll have more than enough in the coming year. Some families even leave part of the fish uneaten on purpose. You'll also see the character for luck hung upside down on doors. Why? Because the word for 'upside down' sounds like the word for 'arrived', so an upside-down luck sign means that luck has arrived.

Then there are the twelve animals of the zodiac. According to legend, the Jade Emperor organised a great race to decide the order of the years. The clever rat rode across the river on the ox's back and jumped off just before the finish line, so it came first. The cat, the story goes, had asked the rat to wake it up on the morning of the race, but the rat hadn't bothered, which is why cats and rats have been enemies ever since.

In December 2024, UNESCO added the Spring Festival to its list of the world's Intangible Cultural Heritage. That wasn't a surprise: the festival is celebrated far beyond China, from the Lunar New Year festivals in Vietnam and Korea to the parades in London's Chinatown.

If you were born in 2014, by the way, you're a horse, just like the year 2026. Gallop on!`,
    questions: [
      { q: "Why does the date of Chinese New Year change every year?", options: ["*It follows a calendar based on the moon and the sun.", "The government chooses a new date.", "It depends on the weather."] },
      { q: "When will Chinese New Year be in 2027?", options: ["*On 6 February", "On 17 February", "On 21 January"] },
      { q: "What is the most important moment for many families?", options: ["*The reunion dinner on New Year's Eve", "The Lantern Festival", "The parade"] },
      { q: "What is chunyun?", options: ["*The busy travel season around the festival", "The reunion dinner", "A kind of lantern"] },
      { q: "Why do people eat fish at New Year?", options: ["*Its name sounds like the word for 'surplus'.", "It's the cheapest food.", "Rats like fish."] },
      { q: "Why is the luck sign hung upside down?", options: ["*The word for 'upside down' sounds like 'arrived'.", "It's a mistake.", "It scares the monsters away."] },
      { q: "How did the rat win the race?", options: ["*It rode on the ox and jumped off at the end.", "It was the fastest swimmer.", "It woke up earliest."] },
      { q: "Why, according to the legend, are cats and rats enemies?", options: ["*The rat didn't wake the cat for the race.", "The cat ate the rat's dinner.", "The cat won the race."] },
      { q: "What happened in December 2024?", options: ["*UNESCO recognised the Spring Festival.", "China changed the date of the festival.", "London had its first parade."] },
      { q: "Which animal is someone who was born in 2014?", options: ["*A horse", "A rat", "An ox"] }
    ],
    vocab: [
      ["glow", "shine with a soft, warm light"],
      ["reunion", "a meeting of people who haven't seen each other for a while"],
      ["migration", "the movement of a lot of people or animals to another place"],
      ["wordplay", "a clever or funny use of words that sound alike"],
      ["surplus", "more than you need"],
      ["on purpose", "not by accident"],
      ["legend", "an old, well-known story"],
      ["bother", "make the effort to do something"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "The cat [had asked/'d asked](ask) the rat to wake it up.",
      "Cats and rats [have been/'ve been](be) enemies ever since.",
      "If you [visited](visit) China during the festival, you [would see/'d see](see) red decorations everywhere.",
      "My family [has been celebrating/'s been celebrating](celebrate) the Spring Festival in London for years.",
      "By the time we reached Grandma's house, she [had already made/'d already made](already make) the dumplings.",
      "The festival ends with [the](a / the / –) Lantern Festival.",
      "Some families leave [some](some / any) fish on the plate on purpose.",
      "There's [so much](so much / so many) food at the reunion dinner!",
      "UNESCO [added](add) the Spring Festival to its list in 2024."
    ],
    writing: "Imagine you spent the Spring Festival with a Chinese family. Write a message (100 to 130 words) describing what you did and what surprised you. Use the past simple, the past perfect and one 'If … would' sentence."
  },
  {
    id: "cny-b2",
    audio: "audio/uk/cny-b2.mp3",
    audioUS: "audio/us/cny-b2.mp3",
    title: "Chinese New Year",
    level: "B2",
    topic: "Celebrations & Culture",
    grammar: ["Past Perfect", "Conditionals", "Present Perfect", "Countability"],
    intro: "Digital red envelopes, firecracker bans and high-speed trains: an ancient festival in a fast-changing country.",
    text: `For a festival that is thousands of years old, Chinese New Year has changed remarkably quickly in the last few decades. Ask anyone over fifty how they celebrated as a child and you'll hear about firecrackers exploding in every street, red paper envelopes stuffed with crisp banknotes, and long journeys home on packed, slow trains. Ask a teenager today and the answers might be rather different.

Take the red envelope. For centuries, older relatives had been handing them to children to pass on good wishes and, supposedly, to protect them from evil spirits. In 2014, the messaging app WeChat introduced a digital version, which allowed users to send small sums to family and friends, or to drop them into group chats where whoever tapped fastest grabbed the most. Within a few years, digital envelopes were being sent in their billions, and grandparents who had never touched a smartphone suddenly had a powerful reason to learn.

Firecrackers have gone in the opposite direction. According to legend, they were first used to frighten away Nian, a beast that came out every new year to attack villages. Real-life dangers, however, have proved harder to scare off. After years of injuries, fires and choking winter smog, many large cities, including Beijing and Shanghai, introduced strict restrictions. In recent years, some places have relaxed the rules again, and the debate between tradition and clean air continues.

The journey home has been transformed too. Chunyun, the travel season around the festival, is often called the largest annual human migration on the planet; in 2024, officials estimated around nine billion trips, most of them by road. High-speed trains now cover in a few hours journeys that once took days. My own grandparents still talk about standing for twenty hours in a crowded carriage. If they had had today's trains, they would have saved whole days of travelling every year, although tickets still sell out in minutes.

Some things, though, have barely changed. Families still clean their homes before the new year and avoid sweeping on New Year's Day, in case they sweep the good luck away. They still gather for the reunion dinner, often in front of the Spring Festival Gala, a television show that has been broadcast every year since 1983 and is regularly watched by hundreds of millions of people. And they still eat fish, because its name sounds like the word for 'surplus'.

In December 2024, UNESCO recognised the festival as part of the world's Intangible Cultural Heritage. Perhaps that recognition says something important: a tradition doesn't survive by staying frozen in time. It survives because each generation finds its own way to keep celebrating.`,
    questions: [
      { q: "What does the writer suggest by comparing people over fifty with teenagers?", options: ["*The celebrations have changed within one lifetime.", "Teenagers don't celebrate any more.", "Older people prefer phones."] },
      { q: "What were red envelopes traditionally believed to do, apart from passing on good wishes?", options: ["*Protect children from evil spirits", "Bring rain in spring", "Help children travel safely"] },
      { q: "What was new about WeChat's digital envelopes?", options: ["*People could compete to grab money in group chats.", "They contained more money.", "Only children could send them."] },
      { q: "What effect did digital envelopes have on some grandparents?", options: ["*They gave them a reason to learn to use smartphones.", "They stopped giving envelopes.", "They complained about the app."] },
      { q: "Why did many cities restrict firecrackers?", options: ["*Because of injuries, fires and air pollution", "Because nobody liked them any more", "Because of the Nian legend"] },
      { q: "What is the situation with firecracker rules now?", options: ["*Some places have relaxed them, and the debate continues.", "They are banned everywhere.", "They have never changed."] },
      { q: "How many trips were estimated during chunyun in 2024?", options: ["*Around nine billion", "Around nine million", "Around one billion"] },
      { q: "How have high-speed trains changed the journey home?", options: ["*Trips that once took days now take hours.", "Tickets are now easy to get.", "Fewer people travel home."] },
      { q: "Which custom has NOT changed, according to the text?", options: ["*Not sweeping on New Year's Day", "Paper envelopes with banknotes", "Firecrackers in every street"] },
      { q: "What is the Spring Festival Gala?", options: ["*A TV show broadcast every year since 1983", "A parade in Beijing", "A high-speed train"] },
      { q: "What does 'harder to scare off' suggest about real-life dangers?", options: ["*Real problems can't be solved as easily as in the legend.", "Firecrackers are not loud enough.", "The Nian monster still exists."] },
      { q: "What is the writer's main point?", options: ["*Traditions survive when each generation adapts them.", "UNESCO should stop traditions from changing.", "Technology has destroyed the festival."] }
    ],
    vocab: [
      ["crisp", "(about banknotes) new and stiff"],
      ["supposedly", "according to what people say or believe"],
      ["evil spirit", "a bad ghost or supernatural creature"],
      ["sum", "an amount of money"],
      ["beast", "a large, dangerous animal"],
      ["smog", "dirty air; a mix of smoke and fog"],
      ["restriction", "a rule that limits what you can do"],
      ["relax", "(about rules) make less strict"],
      ["transform", "change completely"],
      ["barely", "almost not"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "For centuries, older relatives [had been handing/'d been handing](hand) red envelopes to children.",
      "Grandparents who [had never touched/'d never touched](never touch) a smartphone suddenly learned to use one.",
      "If my grandparents [had had/'d had](have) high-speed trains, they [would have saved/'d have saved](save) days of travelling.",
      "If the festival [hadn't changed/had not changed](not change) over time, it [might not be/would not be/wouldn't be](might / not be) so popular today.",
      "The Spring Festival Gala [has been broadcast/'s been broadcast](broadcast) every year since 1983.",
      "Fewer firecrackers usually mean [less](less / fewer) smog.",
      "Stricter rules usually mean [fewer](less / fewer) injuries.",
      "The festival is celebrated far beyond [–](a / the / –) China.",
      "Families gather in front of [the](a / the / –) TV for the Gala.",
      "We didn't have [much](much / many) time to buy tickets."
    ],
    writing: "Write an essay (150 to 200 words): 'Should old traditions change with modern technology?' Use examples from the text and from your own country, and include at least one third or mixed conditional."
  },
  /* ================== THE STORY BEHIND CHRISTMAS ================== */
  {
    id: "xmasstory-a1",
    audio: "audio/uk/xmasstory-a1.mp3",
    audioUS: "audio/us/xmasstory-a1.mp3",
    title: "The Story Behind Christmas",
    level: "A1",
    topic: "History & Culture",
    grammar: ["Present Simple", "Past Simple", "There is / There are"],
    intro: "A baby, a stable, a bright star, a kind man and a witch who brings presents.",
    text: `Christmas is a Christian holiday. Christians celebrate the birth of Jesus.

The Bible tells the story. Mary and Joseph go to a small town called Bethlehem. There is no room in the hotel. So they sleep with the animals. There, Mary has a baby, Jesus.

Shepherds come to see the baby. Later, three wise men follow a bright star. They bring presents.

Many Christmas traditions are newer. The Christmas tree comes from Germany. Santa Claus comes from a real man, Saint Nicholas. He lived a long time ago, and he gave presents to poor children.

Who brings presents in your country? In the Czech Republic, Baby Jesus brings them. In Britain and the USA, Santa Claus brings them. And in Italy, a kind old witch brings presents in January!`,
    questions: [
      { q: "What do Christians celebrate at Christmas?", options: ["*The birth of Jesus", "The new year", "Santa's birthday"] },
      { q: "Where do Mary and Joseph go?", options: ["*To Bethlehem", "To Germany", "To Italy"] },
      { q: "Where do they sleep?", options: ["*With the animals", "In a hotel", "In a castle"] },
      { q: "Who comes to see the baby first?", options: ["*Shepherds", "Santa Claus", "A witch"] },
      { q: "What do the wise men follow?", options: ["*A bright star", "The shepherds", "A river"] },
      { q: "Where does the Christmas tree come from?", options: ["*Germany", "Bethlehem", "Italy"] },
      { q: "Who was Saint Nicholas?", options: ["*A real man who gave presents to poor children", "A king", "A shepherd"] },
      { q: "Who brings presents in Italy?", options: ["*A kind old witch", "Baby Jesus", "Santa Claus"] }
    ],
    vocab: [
      ["birth", "when a baby is born"],
      ["room", "space; a place to stay"],
      ["shepherd", "a person who looks after sheep"],
      ["wise", "clever, knowing a lot"],
      ["follow", "go after someone or something"],
      ["poor", "with very little money"]
    ],
    gapBank: true,
    gaps: [
      "Christians [celebrate](celebrate) the birth of Jesus.",
      "[There is](there is / there are) no room in the hotel.",
      "The wise men [follow](follow) a bright star.",
      "Saint Nicholas [lived](live) a long time ago.",
      "He [gave](give) presents to poor children.",
      "The Christmas tree [comes](come) from Germany.",
      "The star is [brighter](bright) than the other stars."
    ],
    writing: "Write 4 to 6 sentences. Who brings presents in your country? When do you open them? What is your favourite Christmas tradition?"
  },
  {
    id: "xmasstory-a2",
    audio: "audio/uk/xmasstory-a2.mp3",
    audioUS: "audio/us/xmasstory-a2.mp3",
    title: "The Story Behind Christmas",
    level: "A2",
    topic: "History & Culture",
    grammar: ["Past Simple", "Present Simple", "Comparatives & Superlatives", "Articles"],
    intro: "Where do the Christmas story, the tree, cards, Santa and 'Silent Night' come from?",
    text: `Where do our Christmas traditions come from? Some are very old, and some are quite new.

The story of Christmas is in the Bible. Mary and Joseph travelled to Bethlehem. There was no room at the hotel, so Jesus was born with the animals. Some shepherds were in the fields with their sheep. Angels came and told them the news. Later, wise men followed a star and brought presents.

For Christians, Christmas celebrates the birth of Jesus. But the Bible doesn't say the date. The first Christmas on 25 December that we know about was in Rome, in the year 336.

Germans started putting trees in their homes about five hundred years ago. In 1848, a British newspaper showed a picture of Queen Victoria's family with a Christmas tree. After that, everyone in Britain wanted one!

A man called Henry Cole sent the first Christmas card in London in 1843. He was too busy to write letters. So he asked an artist to make a card for him.

Santa Claus comes from Saint Nicholas. He lived in what is now Turkey and gave secret presents. In Dutch, his name was Sinterklaas. In America, it became Santa Claus.

Do you know the song "Silent Night"? People first sang it in Austria in 1818. Today, people sing it in hundreds of languages.`,
    questions: [
      { q: "Where did Mary and Joseph travel?", options: ["*To Bethlehem", "To Rome", "To London"] },
      { q: "Where were the shepherds when the angels came?", options: ["*In the fields with their sheep", "At the hotel", "In Rome"] },
      { q: "What doesn't the Bible tell us?", options: ["*The date when Jesus was born", "Where Jesus was born", "Who visited him"] },
      { q: "Where was the first Christmas on 25 December that we know about?", options: ["*In Rome", "In Bethlehem", "In London"] },
      { q: "When did Germans start putting trees in their homes?", options: ["*About five hundred years ago", "In 1848", "In 336"] },
      { q: "Why did British people want Christmas trees after 1848?", options: ["*They saw a picture of the Queen's family with one.", "Trees were cheaper.", "The Queen gave them trees."] },
      { q: "Why did Henry Cole make the first Christmas card?", options: ["*He was too busy to write letters.", "He was an artist.", "The Queen asked him."] },
      { q: "Where did Saint Nicholas live?", options: ["*In what is now Turkey", "In the Netherlands", "In America"] },
      { q: "Where does the name 'Santa Claus' come from?", options: ["*From the Dutch name Sinterklaas", "From Henry Cole", "From a song"] },
      { q: "Where did people first sing 'Silent Night'?", options: ["*In Austria", "In Germany", "In Britain"] }
    ],
    vocab: [
      ["quite", "a little; not very"],
      ["angel", "a spirit that brings messages from God"],
      ["date", "the day and month when something happens"],
      ["newspaper", "printed pages with news, sold every day"],
      ["busy", "having a lot of things to do"],
      ["artist", "a person who paints or draws"],
      ["secret", "that other people don't know about"],
      ["language", "the words people of a country use, like English or Czech"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Mary and Joseph [travelled/traveled](travel) to Bethlehem.",
      "The wise men [followed](follow) a star.",
      "Henry Cole [asked](ask) an artist to make a card.",
      "[Do you sing](you / sing) \"Silent Night\" at Christmas?",
      "Today, people [send](send) millions of Christmas cards.",
      "Saint Nicholas lived in what is now [–](a / the / –) Turkey.",
      "Santa Claus became famous in [the](a / the / –) USA.",
      "Some traditions are much [older](old) than others.",
      "Henry Cole didn't have [much](much / many) time."
    ],
    writing: "Write a short text (50 to 80 words) about a Christmas tradition in your family. What do you do? When did it start?"
  },
  {
    id: "xmasstory-b1",
    audio: "audio/uk/xmasstory-b1.mp3",
    audioUS: "audio/us/xmasstory-b1.mp3",
    title: "The Story Behind Christmas",
    level: "B1",
    topic: "History & Culture",
    grammar: ["Past Perfect", "Present Perfect", "Conditionals", "Past Simple"],
    intro: "No tree, no Santa, no date: what you would and wouldn't find at the first Christmas.",
    text: `Imagine you could travel back in time to the first Christmas. You'd probably be surprised by what you didn't find there: no trees, no Santa, no cards and not even a date in December.

According to the Gospels of Matthew and Luke in the Bible, Jesus was born in Bethlehem, laid in a manger and visited by shepherds and wise men. But the Bible never says what day it was. Early Christians didn't pay much attention to birthdays, and it took about three hundred years before 25 December appeared in the records. The earliest known mention of a Christmas celebration on that date comes from Rome, in the year 336. Why that day? Historians still disagree. Some think the Church chose it because the Romans already held popular winter festivals around that time. Others believe early Christians calculated the date in a completely different way. Many Orthodox Christians, by the way, celebrate on 7 January, because they follow an older calendar.

Santa Claus took even longer to arrive. His story begins with Saint Nicholas, a fourth-century bishop in Myra, in what is now Turkey. According to legend, he secretly dropped bags of gold through a poor man's window so that his three daughters could marry, and one bag landed in a stocking that the girls had hung up to dry. Sound familiar?

Over the centuries, Saint Nicholas became Sinterklaas in the Netherlands, and according to a popular story, Dutch settlers carried him to New York. In 1823, a poem called 'A Visit from St. Nicholas' gave him a sleigh and eight reindeer, and in the 1860s the cartoonist Thomas Nast gave him a home at the North Pole. You've probably heard that Coca-Cola invented his red suit. In fact, Santa had been wearing red long before the company's famous adverts began in 1931, although the adverts certainly made the cheerful, red-coated Santa famous around the world.

And Rudolph? He only joined the team in 1939, as the hero of a booklet written for an American department store.

So if you went back to that first Christmas, you'd find the beginning of a story that has been growing for two thousand years, and it's still growing today.`,
    questions: [
      { q: "What, according to the writer, wouldn't you find at the first Christmas?", options: ["*Trees, Santa, cards or a December date", "Shepherds", "A manger"] },
      { q: "What does the Bible NOT say about the birth of Jesus?", options: ["*The date", "The town", "Who visited the baby"] },
      { q: "When does 25 December first appear in the records as Christmas?", options: ["*In 336, in Rome", "In the year 1", "In 1823"] },
      { q: "Why might the Church have chosen 25 December?", options: ["*The Romans already had popular winter festivals then.", "It was Jesus's real birthday.", "It was the shortest day in Bethlehem."] },
      { q: "Why do many Orthodox Christians celebrate on 7 January?", options: ["*They follow an older calendar.", "They forgot the date.", "They celebrate Saint Nicholas instead."] },
      { q: "What did Saint Nicholas do, according to legend?", options: ["*He secretly gave gold to a poor family.", "He built a home at the North Pole.", "He wrote a poem."] },
      { q: "How does the legend explain Christmas stockings?", options: ["*A bag of gold landed in a stocking.", "Saint Nicholas wore red stockings.", "Children hung them up for the reindeer."] },
      { q: "What did the 1823 poem add to Santa's story?", options: ["*A sleigh and eight reindeer", "A red suit", "Rudolph"] },
      { q: "What is true about Coca-Cola and Santa?", options: ["*The adverts made the red-suited Santa famous, but didn't invent him.", "Coca-Cola invented Santa.", "Santa wore green before 1931."] },
      { q: "Where does Rudolph come from?", options: ["*A booklet for a department store, written in 1939", "The Bible", "The poem from 1823"] }
    ],
    vocab: [
      ["Gospel", "one of the four books about the life of Jesus in the Bible"],
      ["mention", "a short reference to something"],
      ["calculate", "find out a number by using maths"],
      ["bishop", "an important priest in the Christian church"],
      ["settler", "a person who moves to live in a new country"],
      ["sleigh", "a vehicle that slides over snow"],
      ["cartoonist", "a person who draws funny pictures"],
      ["booklet", "a small, thin book"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "The man's daughters [had hung/'d hung](hang) their stockings up to dry.",
      "Santa [had been wearing/'d been wearing](wear) red long before 1931.",
      "If you [travelled/traveled](travel) back to the first Christmas, you [would be/'d be](be) surprised.",
      "Historians [have been arguing/'ve been arguing](argue) about the date for a long time.",
      "Saint Nicholas lived in [the](a / the / –) fourth century.",
      "Dutch settlers carried the story to [–](a / the / –) New York.",
      "Rudolph [has been/'s been](be) part of the story since 1939.",
      "There [isn't much/is not much](isn't much / aren't many) information about Jesus's birthday in the Bible.",
      "Christmas is one of [the most important](important) festivals for Christians."
    ],
    writing: "Write a short article for a school website (100 to 130 words): 'Where does our Christmas come from?' Explain the history of one tradition in your country. Use the past perfect once and one 'If … would' sentence."
  },
  {
    id: "xmasstory-b2",
    audio: "audio/uk/xmasstory-b2.mp3",
    audioUS: "audio/us/xmasstory-b2.mp3",
    title: "The Story Behind Christmas",
    level: "B2",
    topic: "History & Culture",
    grammar: ["Past Perfect", "Conditionals", "Present Perfect", "Countability"],
    intro: "Banned, reinvented and reshaped: the surprisingly dramatic history of Christmas.",
    text: `It's easy to assume that Christmas, with its carols, cards and candlelit trees, has looked more or less the same for centuries. In reality, the festival has been banned, reinvented and reshaped so many times that its history reads more like a political thriller than a greetings card.

The religious heart of the holiday is the Nativity, the story told in the Gospels of Matthew and Luke, in which Jesus is born in Bethlehem and visited by shepherds and wise men. Yet the Gospels give no date, and by the time the first known Christmas celebration on 25 December was recorded in Rome in 336, Christians had been worshipping for around three centuries without one. Whether the date was chosen to rival popular Roman winter festivals or calculated from other events in the life of Jesus is still debated.

Over the following thousand years, Christmas grew into a twelve-day season of feasting, games and, frequently, drunken chaos. That chaos proved too much for the Puritans, strict Protestants who believed the celebrations had nothing to do with the Bible. In 1647, the English Parliament abolished Christmas altogether, provoking riots in several towns. Across the Atlantic, the colony of Massachusetts went further, fining anyone caught celebrating. Had the monarchy not been restored in 1660, Christmas in England might have stayed illegal for far longer.

Even after it returned, the festival had lost much of its energy, and by the early nineteenth century many people treated it as an ordinary working day. Then came a remarkable revival. In 1843 alone, Charles Dickens published 'A Christmas Carol', and Henry Cole, too busy to write personal letters, commissioned the first commercial Christmas card. Five years later, a newspaper illustration of Queen Victoria, Prince Albert and their children around a decorated tree was copied by families all over Britain. Meanwhile, 'Silent Night', first performed in an Austrian village church in 1818, was spreading across the world. Nearly a century later, in December 1914, soldiers on both sides of the Western Front reportedly sang it during the unofficial Christmas truce.

Even some features that people complain about are older than they think. 'Xmas', often criticised as a modern shortcut that removes Christ from Christmas, actually comes from the Greek letter chi, which is written X and is the first letter of 'Christ' in Greek. Christian writers had been using it as an abbreviation for centuries.

If the Victorians hadn't fallen in love with Christmas, would we still celebrate it the way we do? Possibly not. What we think of as a timeless tradition is really the work of many generations, each of which kept what it loved and quietly changed the rest.`,
    questions: [
      { q: "What is the writer's view of complaints about 'Xmas'?", options: ["*They are based on a misunderstanding of its history.", "They are completely right.", "'Xmas' is a new word, so they are fair."] },
      { q: "What comparison does the writer make about the history of Christmas?", options: ["*It reads more like a political thriller than a greetings card.", "It's as boring as a history lesson.", "It's like a fairy tale."] },
      { q: "What does the writer say about the choice of 25 December?", options: ["*Its origin is still debated.", "It comes from the Gospels.", "It was chosen by Dickens."] },
      { q: "How long had Christians been worshipping before the first known 25 December celebration?", options: ["*About three hundred years", "About thirty years", "About a thousand years"] },
      { q: "Why did the Puritans oppose Christmas?", options: ["*They believed the celebrations weren't based on the Bible.", "They didn't like carols.", "Christmas was too expensive."] },
      { q: "What happened in England in 1647?", options: ["*Parliament abolished Christmas.", "The first Christmas card appeared.", "Christmas became a twelve-day season."] },
      { q: "What did Massachusetts do?", options: ["*It fined people who celebrated Christmas.", "It invented Santa Claus.", "It brought Christmas back."] },
      { q: "What does the writer suggest about 1660?", options: ["*Restoring the monarchy helped bring Christmas back.", "Christmas was banned again.", "The first Christmas tree appeared."] },
      { q: "What was Christmas like in the early nineteenth century?", options: ["*Many people treated it as a normal working day.", "It was the biggest festival in Europe.", "It was still illegal."] },
      { q: "Why was 1843 an important year?", options: ["*'A Christmas Carol' and the first commercial card both appeared.", "Queen Victoria put up her first tree.", "'Silent Night' was written."] },
      { q: "What happened in December 1914, according to reports?", options: ["*Soldiers on both sides sang 'Silent Night'.", "The war ended.", "Christmas was banned in Austria."] },
      { q: "What is the writer's main point?", options: ["*Christmas as we know it was shaped by many generations.", "Christmas has never changed.", "The Victorians invented the religious story."] }
    ],
    vocab: [
      ["reinvent", "change something so much that it seems new"],
      ["rival", "compete with"],
      ["worship", "show love and respect for God, e.g. by praying"],
      ["chaos", "complete disorder and confusion"],
      ["abolish", "officially end a law or a custom"],
      ["provoke", "cause a strong reaction"],
      ["restore", "bring back"],
      ["revival", "becoming popular again"],
      ["commission", "officially ask someone to make something"],
      ["truce", "an agreement to stop fighting for a time"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "By 336, Christians [had been worshipping/'d been worshipping](worship) for around three centuries.",
      "If the monarchy [hadn't been restored/had not been restored](not restore) in 1660, Christmas [might have stayed/would have stayed/'d have stayed](might / stay) illegal for longer.",
      "If the Victorians [hadn't fallen/had not fallen](not fall) in love with Christmas, we [might not celebrate/would not celebrate/wouldn't celebrate](might / not celebrate) it this way today.",
      "Christian writers [had been using/'d been using](use) 'Xmas' for centuries before people started complaining.",
      "'Silent Night' [has been translated/'s been translated](translate) into hundreds of languages.",
      "Dickens [published](publish) 'A Christmas Carol' in 1843.",
      "[The](a / the / –) English Parliament abolished Christmas in 1647.",
      "[–](a / the / –) Queen Victoria and Prince Albert had a tree at Windsor Castle.",
      "There is surprisingly [little](little / few) information about the date in the Gospels.",
      "Very [few](little / few) people dared to celebrate openly in Massachusetts."
    ],
    writing: "Write an essay (150 to 200 words): 'Christmas today has lost its original meaning.' Do you agree? Use ideas from the text and at least one third or mixed conditional."
  },
  /* ================== THE BEST PRESENT I EVER GAVE ================== */
  {
    id: "bestgave-a1",
    audio: "audio/uk/bestgave-a1.mp3",
    audioUS: "audio/us/bestgave-a1.mp3",
    title: "The Best Present I Ever Gave",
    level: "A1",
    topic: "Stories",
    grammar: ["Past Simple", "Present Simple", "Imperatives", "Countability"],
    intro: "An old tablet, a green button and two brothers far away from each other.",
    text: `Last Christmas, I didn't have much money. What can I give Grandad? I thought about it for a long time.

Grandad lives alone. His brother, Frank, lives in Australia. That is very far away. They don't see each other. They only talk on the phone on their birthdays.

Then I had an idea. I had an old tablet. I cleaned it and put a video call app on it. I made a big card: "Press the green button. Smile!"

On Christmas Day, I gave Grandad the tablet. "What's this?" he said. I pressed the green button, and we called Frank.

Then Frank's face was on the screen! Grandad was so happy. The two brothers talked for an hour.

Now they talk every Sunday. The present was free, but it's the best present I ever gave.`,
    questions: [
      { q: "Why didn't the writer buy an expensive present?", options: ["*She didn't have much money.", "Grandad didn't want a present.", "The shops were closed."] },
      { q: "Where does Frank live?", options: ["*In Australia", "With Grandad", "Next door"] },
      { q: "When did the brothers talk before?", options: ["*Only on their birthdays", "Every Sunday", "Every day"] },
      { q: "What did the writer give Grandad?", options: ["*Her old tablet", "A new phone", "A book"] },
      { q: "What was on the card?", options: ["*Press the green button. Smile!", "Happy birthday!", "Call me!"] },
      { q: "Who did they call?", options: ["*Frank", "Grandma", "A friend"] },
      { q: "How long did the brothers talk?", options: ["*For an hour", "For five minutes", "All day"] },
      { q: "How often do they talk now?", options: ["*Every Sunday", "Every day", "Only on birthdays"] }
    ],
    vocab: [
      ["alone", "without other people"],
      ["far away", "a long way from here"],
      ["idea", "a new thought or plan"],
      ["press", "push with your finger"],
      ["screen", "the flat glass part of a phone or tablet"],
      ["free", "not costing any money"]
    ],
    gapBank: true,
    gaps: [
      "Grandad [lives](live) alone.",
      "I [didn't have/did not have](not have) much money.",
      "I [made](make) a big card.",
      "[Press](press) the green button.",
      "The two brothers [talked](talk) for an hour.",
      "Australia is [further/farther](far) away than Spain.",
      "Grandad hasn't got [any](some / any) brothers here."
    ],
    writing: "Write 4 to 6 sentences about a present you gave someone. Who was it for? What was it? Did they like it?"
  },
  {
    id: "bestgave-a2",
    audio: "audio/uk/bestgave-a2.mp3",
    audioUS: "audio/us/bestgave-a2.mp3",
    title: "The Best Present I Ever Gave",
    level: "A2",
    topic: "Stories",
    grammar: ["Past Simple", "Present Simple", "Future", "Comparatives & Superlatives"],
    intro: "Grandad says he needs nothing. An old photo gives me an idea.",
    text: `Two years ago, I wanted a special Christmas present for Grandad. He isn't easy to buy for. He always says, "I don't need anything. I've got everything!"

One evening, we looked at old photos together. He stopped at a picture of two boys on bikes. "That's me and my brother Frank," he said quietly. Frank moved to Australia in 1990. The brothers last met in 2005. Flights are expensive, and they're both over seventy now. They only phone each other on their birthdays.

That night, I had an idea. I had an old tablet that I didn't use. I cleaned it and put a video call app on it. Then I sent a secret message to Frank's daughter, and she helped him in Australia.

Grandad doesn't use a smartphone. So I wrote easy instructions in big letters on a card.

On Christmas morning, Grandad opened his present and looked confused. "What am I going to do with this?" he asked. I pressed the green button. A few seconds later, Frank was on the screen! He was in his garden in a Santa hat.

I never saw Grandad so happy. The two brothers talked and laughed for two hours.

Now they call each other every Sunday. The present didn't cost any money, but it's the best present of my life. Next year, I'm going to teach Grandma!`,
    questions: [
      { q: "Why is Grandad difficult to buy presents for?", options: ["*He says he doesn't need anything.", "He doesn't like presents.", "He lives far away."] },
      { q: "What did the writer and Grandad look at together?", options: ["*Old photos", "A film", "A map of Australia"] },
      { q: "When did Frank move to Australia?", options: ["*In 1990", "In 2005", "Two years ago"] },
      { q: "Why don't the brothers meet?", options: ["*Flights are expensive and they're both over seventy.", "They don't like each other.", "Frank is always busy."] },
      { q: "What did the writer use for the present?", options: ["*An old tablet", "A new phone", "A camera"] },
      { q: "Who helped in Australia?", options: ["*Frank's daughter", "Grandma", "The writer's mum"] },
      { q: "Why did the writer write instructions in big letters?", options: ["*Grandad doesn't use a smartphone.", "Grandad can't read.", "It was a game."] },
      { q: "What was Frank wearing?", options: ["*A Santa hat", "A winter coat", "A suit"] },
      { q: "How long did the brothers talk?", options: ["*Two hours", "Ten minutes", "All day"] },
      { q: "What is the writer going to do next year?", options: ["*Teach Grandma", "Buy Grandad a phone", "Visit Frank"] }
    ],
    vocab: [
      ["quietly", "in a soft voice"],
      ["move", "go to live in another place"],
      ["flight", "a journey by plane"],
      ["expensive", "costing a lot of money"],
      ["secret", "that other people don't know about"],
      ["instructions", "words that tell you how to do something"],
      ["confused", "not understanding something"],
      ["cost", "have a price"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Two years ago, I [wanted](want) a special present for Grandad.",
      "We [looked](look) at old photos together.",
      "The brothers last [met](meet) in 2005.",
      "Grandad [doesn't use/does not use](not use) a smartphone.",
      "\"What [am I going to do](I / do) with this?\" he asked.",
      "Next year, I [am going to teach/'m going to teach](teach) Grandma.",
      "Frank lives in [–](a / the / –) Australia.",
      "It's the [best](good) present of my life.",
      "Flights to Australia are [more expensive](expensive) than flights to Spain."
    ],
    writing: "Write about the best present you gave to someone (50 to 80 words). Who was it for? Why was it special? How did they feel?"
  },
  {
    id: "bestgave-b1",
    audio: "audio/uk/bestgave-b1.mp3",
    audioUS: "audio/us/bestgave-b1.mp3",
    title: "The Best Present I Ever Gave",
    level: "B1",
    topic: "Stories",
    grammar: ["Past Perfect", "Past Continuous", "Present Perfect", "Conditionals"],
    intro: "A faded photo in the loft, a secret mission and the best present that cost nothing.",
    text: `Until two years ago, my Christmas presents followed a simple pattern: I'd panic on 20 December, rush to the shops and come home with chocolates or socks. So I can't quite believe that the best present I've ever given cost me absolutely nothing.

It started in November, while I was helping Grandad sort out his loft. We were digging through a box of old photos when he held up a faded picture of two teenage boys on bikes. 'Me and our Frank,' he said. 'Summer 1968.' I knew that Grandad had a brother in Australia, but I hadn't realised how close they'd been. Frank had emigrated to Brisbane in 1990, and they hadn't seen each other for twenty years. These days, they only spoke on birthdays, on crackly phone calls that never lasted more than five minutes.

On the way home, an idea hit me. I had an old tablet that I'd hardly touched since I got my phone. What if I turned it into a window to Australia?

The next few weeks were like a secret mission. I reset the tablet, installed a video-calling app and made Grandad an account. Then I tracked down Frank's granddaughter online, and together we planned everything. The trickiest part was making it simple enough for Grandad, who had never owned a smartphone. In the end, I hid every app except one and wrote him a card in huge letters: 'Press the green button and smile.'

On Christmas morning, he unwrapped it, frowned and asked whether it was a very thin television. I pressed the button. When Frank's face appeared, wearing a paper crown, Grandad went completely silent. Then they both started talking at once, and they didn't stop for nearly two hours.

They've been calling each other every Sunday since then. Grandad has even learned to send photos, mostly of his tomatoes.

Psychologists have found that spending money on other people often makes us happier than spending it on ourselves. I'd go further: if I had to choose between receiving any present in the world and seeing Grandad's face that morning again, I'd choose his face every time.`,
    questions: [
      { q: "What were the writer's Christmas presents usually like before?", options: ["*Last-minute and not very personal", "Expensive and well planned", "Home-made"] },
      { q: "What were the writer and Grandad doing when they found the photo?", options: ["*Sorting out the loft", "Looking for the tablet", "Phoning Frank"] },
      { q: "What hadn't the writer realised?", options: ["*How close Grandad and Frank had been", "That Grandad had a brother", "That Frank lived in Australia"] },
      { q: "How did the brothers keep in touch before?", options: ["*Short phone calls on their birthdays", "Weekly video calls", "Letters every month"] },
      { q: "Why did the writer have a tablet she wasn't using?", options: ["*She'd hardly used it since getting her phone.", "It was broken.", "It was a present for Grandad."] },
      { q: "Why did the writer contact Frank's granddaughter?", options: ["*To plan the call together", "To ask for money", "To get Frank's address"] },
      { q: "How did the writer make the tablet simple for Grandad?", options: ["*She hid all the apps except one.", "She bought a new, simpler one.", "She wrote a long manual."] },
      { q: "What did Grandad first think the tablet was?", options: ["*A very thin television", "A phone", "A photo frame"] },
      { q: "How often do the brothers talk now?", options: ["*Every Sunday", "Every day", "Only on birthdays"] },
      { q: "What does the writer say about research on giving?", options: ["*Spending money on others can make us happier.", "Expensive presents make people happiest.", "People prefer receiving to giving."] }
    ],
    vocab: [
      ["loft", "the room under the roof of a house"],
      ["faded", "less bright because it's old"],
      ["emigrate", "leave your country to live in another one"],
      ["crackly", "with a lot of noise (about a phone line or sound)"],
      ["hardly", "almost not"],
      ["track down", "find someone or something after searching"],
      ["tricky", "difficult"],
      ["frown", "move your eyebrows together because you're confused or unhappy"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "I [was helping](help) Grandad sort out his loft when we found the photo.",
      "I [hadn't realised/had not realised](not realise) how close they had been.",
      "Frank [had emigrated/'d emigrated](emigrate) to Australia in 1990.",
      "They [have been calling/'ve been calling](call) each other every Sunday since then.",
      "Grandad, who [had never owned/'d never owned](never own) a smartphone, looked confused.",
      "If I [had](have) to choose, I [would choose/'d choose](choose) his face every time.",
      "If you [give](give) someone your time, they [will remember/'ll remember](remember) it.",
      "Brisbane is on [the](a / the / –) east coast of [–](a / the / –) Australia.",
      "There weren't [many](much / many) photos of the two brothers together."
    ],
    writing: "Write a story (100 to 130 words) about a present that made someone very happy. It can be true or invented. Use the past continuous, the past perfect and one 'If … would' sentence."
  },
  {
    id: "bestgave-b2",
    audio: "audio/uk/bestgave-b2.mp3",
    audioUS: "audio/us/bestgave-b2.mp3",
    title: "The Best Present I Ever Gave",
    level: "B2",
    topic: "Stories",
    grammar: ["Past Perfect", "Conditionals", "Present Perfect", "Countability"],
    intro: "What a forgotten tablet, a green button and some research taught me about giving.",
    text: `For most of my life, I'd treated Christmas shopping as a problem to be solved as quickly and cheaply as possible. So it's slightly embarrassing to admit that the gift I'm proudest of didn't come from a shop at all, and that I only stumbled across the idea by accident.

Two Novembers ago, I was helping my grandad clear out his loft when he pulled a curling photograph from a shoebox: two skinny boys grinning on battered bikes. One was Grandad; the other was his younger brother, Frank, who had emigrated to Brisbane in 1990. They hadn't been in the same room for twenty years. Flights had always been too expensive, and now, both in their seventies, neither of them felt up to a twenty-four-hour journey. Their relationship had shrunk to two crackly birthday calls a year.

I'd been wondering what to do with my old tablet, which had been gathering dust since I got a phone, and suddenly the answer was obvious. Over the following weeks, I wiped it, installed a video-calling app, removed every distraction and wrote a single instruction in letters big enough to read without glasses: 'Press the green button and smile.' Through a cousin, I got hold of Frank's granddaughter, and we organised the first call for Christmas morning, which, conveniently, was Christmas evening in Brisbane.

Grandad's reaction when his brother's face filled the screen is something I'll be able to picture for the rest of my life. For a moment, he said nothing at all. Then the two of them were off, finishing each other's sentences and arguing about who had crashed whose bike in 1968.

What surprised me later was discovering that researchers have studied exactly this kind of thing. Psychologists have found that people who spend money on others tend to feel happier than those who spend it on themselves. Other studies suggest that givers often overestimate how much the price of a gift matters, and that gifts which create shared experiences tend to bring people closer than material ones. If I'd read those studies earlier, I might have saved myself years of last-minute sock shopping.

Had I simply bought Grandad another jumper that year, he'd probably still be waiting for those birthday calls. Instead, the brothers have spoken every Sunday for almost two years. Grandad sends Frank photos of his tomatoes, and Frank replies with pictures of the kangaroos in his garden, which, he insists, are completely normal there.

The tablet cost me nothing, and the time it took cost me a few evenings. It's easily the best present I've ever given, and I'm already plotting what to do for Grandma.`,
    questions: [
      { q: "What tone does the writer use when mentioning the kangaroos?", options: ["*Light-hearted", "Angry", "Worried"] },
      { q: "How did the writer use to approach Christmas shopping?", options: ["*As something to get done fast and cheaply", "As her favourite hobby", "As a chance to make things by hand"] },
      { q: "How did the writer get the idea for the gift?", options: ["*By chance, while clearing the loft", "From a website", "Grandad asked for it"] },
      { q: "Why hadn't the brothers met for twenty years?", options: ["*The journey was too expensive and too long for them.", "They had argued about a bike.", "Frank didn't want to travel."] },
      { q: "What does 'their relationship had shrunk' mean?", options: ["*They had much less contact than before.", "They had become shorter.", "They had stopped speaking completely."] },
      { q: "What did the writer do to the tablet?", options: ["*She simplified it so that only one app was used.", "She sold it.", "She sent it to Frank."] },
      { q: "Why was Christmas morning a convenient time for the call?", options: ["*It was evening in Brisbane, so both brothers were free.", "Grandad always woke up early.", "Frank was only free in the morning."] },
      { q: "What did the brothers argue about?", options: ["*Who had crashed whose bike in 1968", "Who was older", "Grandad's tomatoes"] },
      { q: "Which research finding is NOT mentioned?", options: ["*Expensive gifts make people happiest.", "Spending on others makes people happier.", "Shared experiences bring people closer."] },
      { q: "What does the writer say about givers and price?", options: ["*Givers tend to think the price matters more than it does.", "Givers usually spend too little.", "Price is the most important thing."] },
      { q: "What does the writer think would be true if she had bought a jumper?", options: ["*The brothers would probably still only talk on birthdays.", "Grandad would be happier.", "Frank would have visited."] },
      { q: "What does 'plotting' suggest at the end?", options: ["*She is secretly planning another gift.", "She is writing a story.", "She is upset with Grandma."] }
    ],
    vocab: [
      ["stumble across", "find something by chance"],
      ["curling", "bending up at the edges"],
      ["grin", "smile widely"],
      ["feel up to", "feel able to do something difficult"],
      ["shrink", "become smaller"],
      ["wipe", "(a device) delete everything on it"],
      ["get hold of", "manage to contact someone"],
      ["picture", "imagine or remember clearly"],
      ["overestimate", "think something is bigger or more important than it is"],
      ["plot", "secretly plan something"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "My old tablet [had been gathering/'d been gathering](gather) dust since I got a phone.",
      "Frank [had emigrated/'d emigrated](emigrate) to Brisbane in 1990.",
      "If I [had read/'d read](read) those studies earlier, I [might have saved/would have saved/'d have saved](might / save) myself years of sock shopping.",
      "If I [had bought/'d bought](buy) Grandad a jumper, he [would probably still be waiting/'d probably still be waiting/would still be waiting/'d still be waiting](probably still wait) for birthday calls.",
      "The brothers [have spoken/'ve spoken/have been speaking/'ve been speaking](speak) every Sunday for almost two years.",
      "I [will be able/'ll be able](be able) to picture his face for the rest of my life.",
      "Neither of [the](a / the / –) brothers felt up to such a long journey.",
      "It took me only [a few](a few / a little) evenings.",
      "The present didn't cost me [any](some / any) money.",
      "Frank sends pictures of [–](a / the / –) kangaroos in his garden."
    ],
    writing: "Write an article (150 to 200 words) for a teen magazine: 'The best presents don't come from shops.' Use your own experience or invent one, refer to the research in the text, and include a third or mixed conditional."
  },

  /* ================== STUDY SMARTER, NOT HARDER ================== */
  {
    id: "study-a1",
    audio: "audio/uk/study-a1.mp3",
    audioUS: "audio/us/study-a1.mp3",
    title: "Study Smarter, Not Harder",
    level: "A1",
    topic: "School & Learning",
    grammar: ["Present Simple", "Imperatives", "Comparatives & Superlatives"],
    intro: "Reading your notes again and again? Try these better ways to learn.",
    text: `Have you got a test tomorrow? What do you do? Many students read their notes again and again. It feels good, but it isn't the best way to learn.

What is better? Test yourself! Close your book. Write down everything you remember. Then open the book and check. It's harder than reading, but you remember more.

Here's another tip. Don't study for four hours the evening before the test. Study for twenty minutes every day. Short lessons are better than one long lesson.

Do you know the tomato trick? Study for twenty-five minutes. Then stop for five minutes. An Italian student made a timer in the shape of a tomato!

When you study, put your phone in another room. And go to bed early. Your brain needs sleep. Good luck!`,
    questions: [
      { q: "What do many students do before a test?", options: ["*Read their notes again and again", "Sleep all day", "Play games"] },
      { q: "Is reading notes again and again the best way to learn?", options: ["*No, it isn't.", "Yes, it is.", "Only in the morning."] },
      { q: "What do you do when you test yourself?", options: ["*Close the book and write down what you remember", "Read the book again", "Ask the teacher"] },
      { q: "Why is testing yourself good?", options: ["*You remember more.", "It's easier.", "It's faster."] },
      { q: "How long can you study every day?", options: ["*Twenty minutes", "Four hours", "Two minutes"] },
      { q: "How long is a 'tomato' study time?", options: ["*Twenty-five minutes", "Five minutes", "One hour"] },
      { q: "Where should your phone be when you study?", options: ["*In another room", "Next to your book", "In your hand"] },
      { q: "What does your brain need?", options: ["*Sleep", "Music", "Sweets"] }
    ],
    vocab: [
      ["test", "a short exam"],
      ["notes", "short pieces of writing to help you remember"],
      ["remember", "keep something in your head"],
      ["check", "look again to see if something is right"],
      ["tip", "a short, useful idea"],
      ["timer", "a small clock that rings after some minutes"]
    ],
    gapBank: true,
    gaps: [
      "Many students [read](read) their notes again and again.",
      "[Close](close) your book.",
      "[Don't study/Do not study](not study) for four hours the evening before.",
      "Testing yourself is [harder](hard) than reading.",
      "Short lessons are [better](good) than one long lesson.",
      "My brain [needs](need) a lot of sleep.",
      "Do you drink [any](some / any) water when you study?"
    ],
    writing: "Write 4 to 6 sentences about how you study. Where do you study? When? Where is your phone? What new tip are you going to try?"
  },
  {
    id: "study-a2",
    audio: "audio/uk/study-a2.mp3",
    audioUS: "audio/us/study-a2.mp3",
    title: "Study Smarter, Not Harder",
    level: "A2",
    topic: "School & Learning",
    grammar: ["Past Simple", "Present Simple", "Present Continuous", "Comparatives & Superlatives"],
    intro: "Ben studied for hours and got a bad mark. Then he tried a few simple tricks.",
    text: `Last term, Ben had a big history test. The evening before, he sat at his desk for four hours. He read his notes five times and coloured almost every line with a yellow pen. The next morning, he looked at the first question, and he couldn't remember anything. He got a four.

Ben wasn't lazy. He just used the wrong way to study. Reading your notes again and again feels easy. So you think you know everything, but often you don't.

Ben's older sister taught him three tricks.

First, test yourself. Close the book, write down everything you remember, and then check. It's harder than reading, but that's why it works.

Second, don't do everything in one evening. Study for twenty minutes every day. Your brain needs time between lessons.

Third, sleep. When you sleep, your brain saves the things you learned in the day.

This term, Ben is trying all three tricks. He also leaves his phone in the kitchen when he studies. That was the hardest part! Last week, he had another history test, and he got a two.

"I study less, but I learn more," he says.`,
    questions: [
      { q: "How long did Ben study the evening before the test?", options: ["*Four hours", "Twenty minutes", "One hour"] },
      { q: "What happened when he saw the first question?", options: ["*He couldn't remember anything.", "He knew all the answers.", "He fell asleep."] },
      { q: "Why did Ben get a bad mark?", options: ["*He used the wrong way to study.", "He was lazy.", "He didn't study."] },
      { q: "Why is reading notes again and again a problem?", options: ["*It feels easy, so you think you know everything.", "It's too hard.", "It's too short."] },
      { q: "Who taught Ben the tricks?", options: ["*His older sister", "His teacher", "His friend"] },
      { q: "What is the first trick?", options: ["*Test yourself", "Colour your notes", "Study at night"] },
      { q: "Why is it good to study a little every day?", options: ["*Your brain needs time between lessons.", "Teachers like it.", "It's faster."] },
      { q: "What does your brain do when you sleep?", options: ["*It saves what you learned.", "It forgets everything.", "It stops."] },
      { q: "What was the hardest part for Ben?", options: ["*Leaving his phone in the kitchen", "Testing himself", "Sleeping more"] },
      { q: "What mark did Ben get in his last test?", options: ["*A two", "A four", "A five"] }
    ],
    vocab: [
      ["term", "one part of the school year"],
      ["colour", "put colour on something"],
      ["lazy", "not wanting to work"],
      ["trick", "a clever way to do something"],
      ["work", "(here) be successful; help"],
      ["save", "keep something to use later"],
      ["kitchen", "the room where you cook"],
      ["mark", "a number that shows how good your work is"]
    ],
    gaps: [
      "The evening before, Ben [sat](sit) at his desk for four hours.",
      "He [couldn't remember/could not remember](not can remember) anything.",
      "His sister [taught](teach) him three tricks.",
      "[Study](study) for twenty minutes every day.",
      "This term, Ben [is trying/'s trying](try) all three tricks.",
      "Ben [leaves](leave) his phone in the kitchen.",
      "Testing yourself is [harder](hard) than reading.",
      "That was [the hardest](hard) part!",
      "I didn't have [much](much / many) time, so I studied for twenty minutes."
    ],
    writing: "Write a message to a friend who has a big test next week (50 to 80 words). Give them three tips. Use 'Don't …' once."
  },
  {
    id: "study-b1",
    audio: "audio/uk/study-b1.mp3",
    audioUS: "audio/us/study-b1.mp3",
    title: "Study Smarter, Not Harder",
    level: "B1",
    topic: "School & Learning",
    grammar: ["Present Perfect", "Past Perfect", "Conditionals", "Comparatives & Superlatives"],
    intro: "What science says about highlighting, rereading, self-testing and spreading out your learning.",
    text: `Picture the scene: it's the night before a big exam, and you've been staring at the same page for an hour. Your notes are a rainbow of highlighter pens, you've read them four times, and everything seems familiar. You feel ready. Then, in the exam, half of it has vanished. What went wrong?

According to learning scientists, the problem isn't how much you studied, but how. In 2013, a team of psychologists looked at hundreds of studies on ten popular learning techniques. Two of the most common ones, highlighting and rereading, came near the bottom: they feel productive, but they don't help much. Rereading creates what researchers call an 'illusion of knowing'. Because the words look familiar, you think you've learned them, but recognising something isn't the same as remembering it.

So what came top? The first winner was practice testing. In a well-known experiment from 2006, students read a short text and then either read it again several times or tried to write down what they remembered. A week later, the students who had tested themselves remembered far more. Every time you pull information out of your memory, you make it stronger, a bit like a path through a forest that gets clearer the more often you walk it.

The second winner was spacing. As long ago as 1885, the German psychologist Hermann Ebbinghaus showed that we forget new information surprisingly quickly unless we review it. If you spread your learning over several days, with breaks in between, it sticks much better than if you cram everything into one night.

Putting this into practice is easy. Make flashcards or ask a friend to quiz you. Do a little every day instead of a lot at the last minute. And don't forget sleep: while you're sleeping, your brain sorts out what you learned during the day.

It sounds like more work, and in a way it is, because testing yourself is harder than reading. But that's the point. If learning felt completely easy, you probably wouldn't be learning very much.`,
    questions: [
      { q: "Why do students often feel ready after rereading their notes?", options: ["*Everything looks familiar.", "They have tested themselves.", "They have slept well."] },
      { q: "What did the psychologists do in 2013?", options: ["*They compared research on ten learning techniques.", "They invented highlighter pens.", "They tested students in exams."] },
      { q: "What did they find out about highlighting and rereading?", options: ["*They don't help much.", "They are the best methods.", "They are harmful."] },
      { q: "What is the 'illusion of knowing'?", options: ["*Thinking you've learned something because it looks familiar", "Forgetting everything in an exam", "Knowing more than the teacher"] },
      { q: "What happened in the 2006 experiment?", options: ["*Students who tested themselves remembered more a week later.", "Students who reread the text did better.", "Both groups forgot everything."] },
      { q: "What does the writer compare memory to?", options: ["*A path through a forest", "A rainbow", "A computer"] },
      { q: "What did Ebbinghaus show?", options: ["*We forget new information quickly unless we review it.", "We never forget what we read.", "Sleep is not important."] },
      { q: "What is 'spacing'?", options: ["*Spreading learning over several days", "Leaving space in your notes", "Studying in a big room"] },
      { q: "Which piece of advice is NOT in the text?", options: ["*Study with music.", "Make flashcards.", "Do a little every day."] },
      { q: "What does the writer say in the last paragraph?", options: ["*Learning that feels difficult is often more effective.", "Learning should always feel easy.", "Testing is a waste of time."] }
    ],
    vocab: [
      ["stare at", "look at something for a long time"],
      ["vanish", "disappear suddenly"],
      ["productive", "achieving a lot"],
      ["recognise", "know something because you have seen it before"],
      ["review", "look at something again to learn it better"],
      ["stick", "(about information) stay in your memory"],
      ["cram", "learn a lot very quickly just before an exam"],
      ["quiz", "ask someone questions to test them"]
    ],
    gaps: [
      "I [have been staring/'ve been staring](stare) at the same page for an hour.",
      "In the experiment, the students who [had tested/'d tested](test) themselves remembered more.",
      "If you [spread](spread) your learning over several days, it sticks better.",
      "If learning [felt](feel) completely easy, you [wouldn't learn/would not learn](not learn) much.",
      "By the time the exam started, half of what I [had read/'d read](read) had vanished.",
      "Testing yourself is [harder](hard) than reading, but it's [more effective](effective).",
      "Psychologists [have known/'ve known](know) about the spacing effect since 1885.",
      "While you [are sleeping/'re sleeping](sleep), your brain sorts out new information.",
      "There isn't [much](much / many) time left before the exam."
    ],
    writing: "Write a short article for your school website (100 to 130 words): 'Three ways to study smarter'. Use ideas from the text, your own experience and one 'If you …, you would …' sentence."
  },
  {
    id: "study-b2",
    audio: "audio/uk/study-b2.mp3",
    audioUS: "audio/us/study-b2.mp3",
    title: "Study Smarter, Not Harder",
    level: "B2",
    topic: "School & Learning",
    grammar: ["Past Perfect", "Conditionals", "Present Perfect", "Countability"],
    intro: "Why the study methods that feel best often work worst, and what to do instead.",
    text: `Here's an uncomfortable truth about studying: the methods that feel most effective are often the least effective, and the ones that feel frustrating are frequently the ones that work. Once you understand why, you'll never look at a highlighter pen in quite the same way again.

Take the classic exam-night routine. You reread your notes, colour the important bits and nod along because everything looks familiar. It feels like progress. But in 2013, when a team of psychologists led by John Dunlosky reviewed the research on ten popular study techniques, highlighting and rereading were rated as having 'low utility'. The trouble is that familiarity is a poor guide to memory. Recognising a page is far easier than recalling what was on it, and exams rarely ask you to recognise anything.

Two techniques, by contrast, earned the top rating. The first, practice testing, has been studied for over a century. In one famous experiment published in 2006, students read a short passage and then either restudied it repeatedly or tried to recall it from memory. Five minutes later, the rereaders did slightly better. A week later, the picture had reversed: the students who had been testing themselves remembered around sixty percent of the passage, compared with about forty percent for those who had simply reread it. Had the researchers only checked after five minutes, they would have drawn exactly the wrong conclusion.

The second technique is spacing, which builds on a discovery made in 1885. Hermann Ebbinghaus, a German psychologist who had spent months memorising lists of nonsense syllables, found that forgetting is steepest in the first hours and days after learning, but that each well-timed review slows it down. Cramming may get you through tomorrow's test, yet much of it will have evaporated by the end of the month.

What links the two methods is something the psychologist Robert Bjork calls 'desirable difficulty'. Struggling to retrieve an answer, especially after a gap of a few days, forces the brain to rebuild the memory, which makes it more durable. In other words, the effort isn't a sign that you're failing; it's the learning itself.

None of this requires expensive apps or extra hours. Swap some rereading for flashcards, practice questions or explaining a topic aloud to an imaginary audience. Spread your sessions out. Keep your phone in another room, and protect your sleep, because that is when the brain consolidates what it has practised. If more students knew this, a lot of late-night cramming would simply disappear, and so, perhaps, would a few highlighter pens.`,
    questions: [
      { q: "What is the 'uncomfortable truth' at the start of the text?", options: ["*Methods that feel effective often aren't.", "Studying is always boring.", "Highlighter pens are expensive."] },
      { q: "Why is familiarity 'a poor guide to memory'?", options: ["*Recognising something is easier than recalling it.", "Familiar things are always forgotten.", "Exams only ask about new things."] },
      { q: "What did Dunlosky's team do?", options: ["*They reviewed research on ten study techniques.", "They invented practice testing.", "They tested students for a year."] },
      { q: "What was surprising about the 2006 results after five minutes?", options: ["*The rereaders were slightly ahead.", "Both groups had forgotten everything.", "The testing group was far ahead."] },
      { q: "About how much did the testing group remember after a week?", options: ["*Around sixty percent", "Around forty percent", "Almost everything"] },
      { q: "What would have happened if the researchers had only checked after five minutes?", options: ["*They would have reached the wrong conclusion.", "They would have found the same results.", "They would have stopped the experiment."] },
      { q: "How did Ebbinghaus do his research?", options: ["*He memorised lists of nonsense syllables himself.", "He tested thousands of school students.", "He used computer programs."] },
      { q: "According to Ebbinghaus, when is forgetting fastest?", options: ["*In the first hours and days after learning", "After a month", "During sleep"] },
      { q: "What does the writer say about cramming?", options: ["*It may help in the short term but is quickly forgotten.", "It is the best way to prepare.", "It never helps at all."] },
      { q: "What does 'desirable difficulty' mean here?", options: ["*Useful effort that makes memories stronger", "Exams that are too hard", "Topics students enjoy"] },
      { q: "Which suggestion is NOT made in the last paragraph?", options: ["*Buy a learning app.", "Explain a topic aloud.", "Protect your sleep."] },
      { q: "What is the tone of the final sentence?", options: ["*Light-hearted", "Angry", "Sad"] }
    ],
    vocab: [
      ["frustrating", "making you feel annoyed because things are difficult"],
      ["utility", "usefulness"],
      ["recall", "bring something back into your memory"],
      ["reverse", "change to the opposite"],
      ["draw a conclusion", "decide what is true after looking at the facts"],
      ["nonsense syllable", "a short sound with no meaning, e.g. 'zof'"],
      ["steep", "rising or falling very quickly"],
      ["evaporate", "disappear gradually"],
      ["durable", "lasting a long time"],
      ["consolidate", "make something stronger and more permanent"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Ebbinghaus [had spent/'d spent](spend) months memorising nonsense syllables before he published his results.",
      "The students who [had been testing/'d been testing](test) themselves remembered much more.",
      "If the researchers [had only checked/'d only checked](only check) after five minutes, they [would have drawn/'d have drawn](draw) the wrong conclusion.",
      "If I [had known/'d known](know) this last year, I [would be/'d be](be) much better at chemistry now.",
      "Practice testing [has been studied/'s been studied](study) for over a century.",
      "By the end of the month, much of what you crammed [will have evaporated/'ll have evaporated](evaporate).",
      "Swap some rereading for [–](a / the / –) flashcards.",
      "[The](a / the / –) brain consolidates memories during sleep.",
      "You don't need [much](much / many) money or [many](much / many) extra hours.",
      "The [more](much) you practise recalling, the [stronger](strong) the memory becomes."
    ],
    writing: "Write an opinion essay (150 to 200 words): 'Schools should teach students how to learn.' Use evidence from the text and include at least one third or mixed conditional."
  },
  /* ================== BEATING PROCRASTINATION ================== */
  {
    id: "procrastination-a1",
    audio: "audio/uk/procrastination-a1.mp3",
    audioUS: "audio/us/procrastination-a1.mp3",
    title: "Beating Procrastination",
    level: "A1",
    topic: "Life & Goals",
    grammar: ["Present Simple", "Present Continuous", "Imperatives", "Future"],
    intro: "Sam has a project for Friday. So why is he watching cat videos?",
    text: `It's Wednesday evening. Sam has a science project for Friday, but he isn't working on it. He's watching cat videos on his phone. Now he's making a sandwich. He's busy, but not with his project!

Do you do this too? Lots of people do. The project looks big and difficult, so we don't want to start.

Here are some tips. First, make the job small. Don't think: "I'm going to do my project." Think: "I'm going to write the title." Small jobs are easier.

Second, work for five minutes. Often, when you start, you don't want to stop!

Third, put your phone in another room.

And when you finish, have a little prize: a snack or a song.

Tonight, Sam is going to try the five-minute trick. Good luck, Sam!`,
    questions: [
      { q: "When is Sam's project for?", options: ["*Friday", "Wednesday", "Monday"] },
      { q: "What is Sam doing first?", options: ["*Watching cat videos", "Writing the title", "Doing homework"] },
      { q: "Why don't people want to start?", options: ["*The project looks big and difficult.", "They are ill.", "They like science."] },
      { q: "What is the first tip?", options: ["*Make the job small.", "Watch videos.", "Work all night."] },
      { q: "How long do you work at first?", options: ["*Five minutes", "One hour", "All evening"] },
      { q: "What often happens when you start?", options: ["*You don't want to stop.", "You fall asleep.", "You feel sad."] },
      { q: "Where can you put your phone?", options: ["*In another room", "Next to your book", "In your bag"] },
      { q: "What is Sam going to do tonight?", options: ["*Try the five-minute trick", "Watch more videos", "Go to bed early"] }
    ],
    vocab: [
      ["project", "a big piece of school work"],
      ["busy", "having a lot to do"],
      ["difficult", "not easy"],
      ["title", "the name of a book or project"],
      ["prize", "something nice you get when you do well"],
      ["snack", "a small amount of food between meals"]
    ],
    gapBank: true,
    gaps: [
      "Look! Sam [is watching/'s watching](watch) cat videos.",
      "Lots of people [leave](leave) things for later.",
      "[Put](put) your phone in another room.",
      "Small jobs are [easier](easy) than big jobs.",
      "Sam [is going to try/'s going to try](try) the trick tonight.",
      "[Don't think/Do not think](not think) about the whole project.",
      "Sam [has](have) a project for Friday."
    ],
    writing: "Write 4 to 6 sentences. What do you often leave for later? What do you do instead? Which tip are you going to try?"
  },
  {
    id: "procrastination-a2",
    audio: "audio/uk/procrastination-a2.mp3",
    audioUS: "audio/us/procrastination-a2.mp3",
    title: "Beating Procrastination",
    level: "A2",
    topic: "Life & Goals",
    grammar: ["Past Simple", "Present Simple", "Imperatives", "Comparatives & Superlatives"],
    intro: "Three weeks for a project, one night to do it. Sam explains how he finally changed.",
    text: `My teacher gave us a history project three weeks before the end date. "That's lots of time," I thought. In the first week, I played football and watched a new series. In the second week, I said "I can start tomorrow" every day. On the last evening, my friends relaxed. I sat at my desk until midnight. I was very worried.

Doing things later is very common. It isn't really about being lazy. We don't start because the job makes us feel bad. It's boring, or we don't know where to begin. So we watch a video or eat a snack. We feel better for a few minutes. But the bad feeling comes back later, and it's usually bigger.

Now I use a few tricks.

The two-minute rule: if a job takes less than two minutes, do it now.

Small first steps: I don't write "do the project" on my list. I write "find three books about the topic". It's much easier.

The tomato timer: I work for twenty-five minutes, and then I stop for five minutes. In Italian, "pomodoro" means tomato.

Last month, I finished my geography project two days early. My mum was very surprised!

When you say "I can do it tomorrow", stop and ask: what small thing can I do now?`,
    questions: [
      { q: "How long did the class have for the project?", options: ["*Three weeks", "One night", "Two days"] },
      { q: "What did the writer do in the first week?", options: ["*He played football and watched a series.", "He worked on the project.", "He read books."] },
      { q: "Where was he at midnight on the last evening?", options: ["*At his desk", "With his friends", "In bed"] },
      { q: "Why don't people start a job, according to the text?", options: ["*The job makes them feel bad.", "They are lazy.", "They have too much free time."] },
      { q: "What happens to the bad feeling later?", options: ["*It comes back bigger.", "It goes away.", "It becomes a good feeling."] },
      { q: "What is the two-minute rule?", options: ["*If a job takes less than two minutes, do it now.", "Work for two minutes every hour.", "Stop for two minutes."] },
      { q: "What does the writer write on his list now?", options: ["*Small first steps", "'Do the project'", "Nothing"] },
      { q: "What does 'pomodoro' mean?", options: ["*Tomato", "Timer", "Teacher"] },
      { q: "What happened last month?", options: ["*He finished a project two days early.", "He forgot a project.", "His mum did his project."] },
      { q: "What question does the writer suggest?", options: ["*What small thing can I do now?", "Can I do it tomorrow?", "Who can help me?"] }
    ],
    vocab: [
      ["end date", "the last day when you can give your work"],
      ["series", "a TV programme with many parts"],
      ["relax", "rest and do nothing difficult"],
      ["worried", "feeling that something bad can happen"],
      ["common", "happening a lot"],
      ["rule", "something that tells you what to do"],
      ["step", "one part of a job"],
      ["surprised", "feeling that something is unexpected"]
    ],
    gaps: [
      "In the first week, I [played](play) football.",
      "My friends [relaxed](relax), but I worked.",
      "My teacher [gave](give) us the project three weeks before.",
      "Now I [use](use) a few tricks.",
      "Every day I [said](say) \"I can start tomorrow.\"",
      "If a job takes less than two minutes, [do](do) it now.",
      "A small step is [easier](easy) than a big one.",
      "[Do you leave](you / leave) your homework until the last minute?",
      "This month I was much [calmer](calm) than last month."
    ],
    writing: "Write about a time you left something until the last minute (50 to 80 words). What did you do instead? What happened? What are you going to do next time?"
  },
  {
    id: "procrastination-b1",
    audio: "audio/uk/procrastination-b1.mp3",
    audioUS: "audio/us/procrastination-b1.mp3",
    title: "Beating Procrastination",
    level: "B1",
    topic: "Life & Goals",
    grammar: ["Present Perfect", "Past Perfect", "Conditionals", "Future"],
    intro: "Why we put things off, what it has to do with feelings, and five tricks that help.",
    text: `If you've ever cleaned your entire room just to avoid writing an essay, congratulations: you're a completely normal human being. Studies suggest that most students procrastinate at least some of the time, and that around one adult in five does it so often that it causes real problems.

For a long time, people thought procrastination was a time-management problem. Just make a better timetable, they said, and you'll be fine. But psychologists who have been researching it for decades, such as Tim Pychyl in Canada, see it differently. They describe procrastination as a way of managing emotions. When a task makes us feel bored, anxious or unsure, our brain looks for a quick escape, and a video, a snack or a tidy sock drawer suddenly seems very attractive. We feel better for a moment, but the task is still there, and now there's less time to do it.

So how do you break the habit? Here are five tricks that many people find useful.

Make the first step ridiculously small. 'Write my essay' is frightening; 'open the document and write the title' isn't.

Try the two-minute rule, made popular by the productivity writer David Allen: if something takes less than two minutes, do it immediately.

Use a timer. With the Pomodoro Technique, invented by an Italian student in the late 1980s, you work for twenty-five minutes and then take a short break. Knowing that a break is coming makes starting much easier.

Watch out for Parkinson's Law. In 1955, the British historian Cyril Northcote Parkinson wrote that 'work expands so as to fill the time available'. If you give yourself all weekend, the essay will take all weekend. Set your own earlier deadline.

Finally, be kind to yourself. Research suggests that students who forgave themselves for putting off studying for one exam procrastinated less before the next one. Beating yourself up just adds another bad feeling to escape from.

If everybody understood this, there would probably be far fewer midnight panics before deadlines. So, what's the tiny first step you've been avoiding? Why not do it now, before you read anything else?`,
    questions: [
      { q: "Why does the writer congratulate people who clean their room to avoid an essay?", options: ["*To show that this behaviour is very normal", "Because cleaning is more important", "Because they have finished the essay"] },
      { q: "How common is serious procrastination among adults, according to the text?", options: ["*About one in five", "Almost everyone", "Very rare"] },
      { q: "How did people use to see procrastination?", options: ["*As a time-management problem", "As an illness", "As a good habit"] },
      { q: "How do psychologists like Tim Pychyl describe it?", options: ["*As a way of managing emotions", "As laziness", "As a lack of intelligence"] },
      { q: "Why do videos and snacks become attractive when we face a difficult task?", options: ["*They offer a quick escape from bad feelings.", "They help us concentrate.", "They are healthy."] },
      { q: "Who made the two-minute rule popular?", options: ["*David Allen", "Tim Pychyl", "Cyril Northcote Parkinson"] },
      { q: "Why does the Pomodoro Technique make starting easier?", options: ["*You know a break is coming soon.", "You work all night.", "You don't need a timer."] },
      { q: "What does Parkinson's Law say?", options: ["*Work takes as long as the time you give it.", "Work is always finished early.", "Work should be done at night."] },
      { q: "What did students who forgave themselves do?", options: ["*They procrastinated less before the next exam.", "They stopped studying.", "They got angry with themselves."] },
      { q: "What does the writer suggest at the end?", options: ["*Doing a tiny first step immediately", "Reading more articles first", "Waiting until tomorrow"] }
    ],
    vocab: [
      ["entire", "whole"],
      ["avoid", "keep away from something; not do something"],
      ["anxious", "worried and nervous"],
      ["escape", "a way to get away from something unpleasant"],
      ["ridiculously", "extremely, in a funny way"],
      ["expand", "become bigger"],
      ["forgive", "stop being angry with someone, or with yourself"],
      ["beat yourself up", "blame yourself too much"]
    ],
    gaps: [
      "Psychologists [have been researching/'ve been researching](research) procrastination for decades.",
      "By the time I started my essay, I [had cleaned/'d cleaned](clean) my whole room.",
      "If you give yourself all weekend, the essay [will take/'ll take](take) all weekend.",
      "If everybody [understood](understand) this, there [would be/'d be](be) fewer midnight panics.",
      "I [am going to set/'m going to set](set) my own deadline for Thursday.",
      "If something takes less than two minutes, [do](do) it immediately.",
      "What's the first step you [have been avoiding/'ve been avoiding](avoid)?",
      "There's [less](less / fewer) time to do the task now.",
      "A small step is [less frightening](frightening / less) than a big one."
    ],
    writing: "Write a reply to a friend who says: 'I always leave homework until the last minute.' (100 to 130 words). Explain why this happens and suggest three tricks. Use one 'If I were you, I would …' sentence."
  },
  {
    id: "procrastination-b2",
    audio: "audio/uk/procrastination-b2.mp3",
    audioUS: "audio/us/procrastination-b2.mp3",
    title: "Beating Procrastination",
    level: "B2",
    topic: "Life & Goals",
    grammar: ["Past Perfect", "Conditionals", "Present Perfect", "Future"],
    intro: "A confession, a pile of clean socks and what psychologists say is really going on.",
    text: `I'd like to start with a confession. I was supposed to write this article last Tuesday. Instead, I reorganised my bookshelf by colour, watched a documentary about octopuses and alphabetised my spice rack. By Thursday evening, I had been 'just about to start' for three days, and the deadline was looming like a thundercloud. If you recognise yourself in that description, read on. If you're reading this instead of doing something more urgent, then you definitely should.

Procrastination is remarkably widespread. A major review of the research, published by the psychologist Piers Steel in 2007, estimated that somewhere between eighty and ninety-five percent of college students procrastinate, and that around a fifth of adults do so chronically. Yet for decades it was misunderstood as a simple failure of discipline or organisation. Had it really been about timetables, colour-coded planners would have solved it long ago.

Researchers such as Tim Pychyl and Fuschia Sirois have argued instead that procrastination is primarily about emotions. When a task triggers boredom, anxiety or self-doubt, we seek short-term relief, and almost anything, from octopus documentaries to spice racks, will do. The cruel twist is that the relief is temporary, while the task, and the stress that comes with it, keeps growing.

Understanding this changes the strategy. Rather than forcing yourself to feel motivated, which rarely works, the aim is to make starting feel less threatening. Break the task down until the first step is almost embarrassingly small. Set a timer for twenty-five minutes, as the Pomodoro Technique suggests, so that the effort has a visible end. Remove the easiest escape routes, which, for most of us, means putting the phone in another room. And be wary of Parkinson's Law, the observation that work expands to fill the time available: an artificial deadline of your own can be surprisingly effective.

Perhaps the most counterintuitive advice concerns self-criticism. In one study, university students who forgave themselves for procrastinating before a first exam procrastinated less before the next one. Harsh self-blame, it seems, simply adds another unpleasant emotion to run away from.

As for this article, I finally sat down on Thursday night, promised myself I would write just one paragraph, and switched off my Wi-Fi. Two hours later, I had a first draft. If I hadn't wasted those three days, I would have had time to polish it properly, but at least I now have the most beautifully organised spice rack in the country. By the time you read this, I'll probably have found something else to tidy. Let's hope it's not instead of my next deadline.`,
    questions: [
      { q: "Why does the writer begin with a confession?", options: ["*To show that procrastination affects everyone, including the writer", "To apologise to the editor", "To explain how to organise a bookshelf"] },
      { q: "What does 'the deadline was looming like a thundercloud' suggest?", options: ["*It was getting closer and felt threatening.", "The weather was bad.", "The deadline had been cancelled."] },
      { q: "What did Piers Steel's review estimate?", options: ["*Most college students procrastinate, and about a fifth of adults do so chronically.", "Only a few students procrastinate.", "Procrastination has disappeared."] },
      { q: "Why does the writer mention colour-coded planners?", options: ["*To show that procrastination isn't just about organisation", "To recommend buying one", "To describe the spice rack"] },
      { q: "According to Pychyl and Sirois, what is procrastination mainly about?", options: ["*Emotions", "Laziness", "Intelligence"] },
      { q: "What is 'the cruel twist'?", options: ["*The relief is short, but the task and the stress grow.", "Documentaries are boring.", "Deadlines are always moved."] },
      { q: "What is the aim of the new strategy?", options: ["*To make starting feel less threatening", "To feel motivated all the time", "To work without breaks"] },
      { q: "Why does a timer help?", options: ["*It gives the effort a visible end.", "It wakes you up.", "It makes you work faster."] },
      { q: "Why is the advice about self-criticism 'counterintuitive'?", options: ["*You might expect blaming yourself to help, but forgiving yourself works better.", "It is too complicated.", "Nobody has studied it."] },
      { q: "What finally helped the writer to start?", options: ["*Promising to write just one paragraph and switching off the Wi-Fi", "A call from the editor", "Watching another documentary"] },
      { q: "What does the writer regret?", options: ["*Not having time to polish the article", "Buying spices", "Writing the article at all"] },
      { q: "What is the tone of the last paragraph?", options: ["*Self-mocking and humorous", "Angry", "Sad"] }
    ],
    vocab: [
      ["confession", "telling people something you are ashamed of"],
      ["loom", "appear in a threatening way, often getting closer"],
      ["widespread", "happening in many places or to many people"],
      ["chronically", "for a long time, again and again"],
      ["trigger", "cause something to start"],
      ["relief", "the good feeling when something unpleasant stops"],
      ["be wary of", "be careful about"],
      ["counterintuitive", "the opposite of what you would expect"],
      ["harsh", "unkind and too strict"],
      ["polish", "improve something to make it perfect"]
    ],
    gaps: [
      "By Thursday evening, I [had been planning/'d been planning](plan) to start for three days.",
      "If I [hadn't wasted/had not wasted](not waste) those three days, I [would have had/'d have had](have) time to polish the article.",
      "If procrastination [were/was](be) only about timetables, planners [would have solved/'d have solved](solve) it long ago.",
      "By the time you read this, I [will probably have found/'ll probably have found](probably find) something else to tidy.",
      "Researchers [have argued/'ve argued](argue) that procrastination is mainly about emotions.",
      "Two hours later, I [had written/'d written](write) a first draft.",
      "This time tomorrow, I [will be writing/'ll be writing](write) my next article.",
      "If you [are reading/'re reading](read) this instead of working, you should stop now!",
      "The [longer](long) you wait, the [bigger](big) the task seems."
    ],
    writing: "Write an article (150 to 200 words) for a school magazine: 'Why we put things off and how to stop'. Include a short personal example, ideas from the text and a third conditional."
  },
  /* ================== PEER PRESSURE ================== */
  {
    id: "peerpressure-a1",
    audio: "audio/uk/peerpressure-a1.mp3",
    audioUS: "audio/us/peerpressure-a1.mp3",
    title: "Peer Pressure",
    level: "A1",
    topic: "Friends & Feelings",
    grammar: ["Present Simple", "Past Simple", "Imperatives"],
    intro: "Your friends want you to do something. You don't want to. What can you say?",
    text: `Sometimes your friends want you to do something. But you don't want to do it. It's hard to say no. This is called peer pressure.

Last Saturday, Adam was at the skate park with some older boys. "Jump off that wall with your board!" they said. The wall was very high. Adam didn't want to jump. But he didn't want to look scared.

What did he do? He smiled and said, "No, thanks. I like my legs!" The boys laughed. Then one boy said, "Yes, it's too high. Let's do something else."

Here are some tips. Say no in a friendly voice. Don't say too much. Have a different idea. And stay with friends who say no too.

Friends can help us, too. Adam's friend Tom runs every morning. Now Adam runs with him. Good friends make us better!`,
    questions: [
      { q: "What is peer pressure?", options: ["*When it's hard to say no to your friends", "A sport", "A school test"] },
      { q: "Where was Adam last Saturday?", options: ["*At the skate park", "At school", "At home"] },
      { q: "What did the boys want Adam to do?", options: ["*Jump off a high wall", "Go home", "Run in the park"] },
      { q: "Why was it hard for Adam to say no?", options: ["*He didn't want to look scared.", "He wanted to jump.", "He liked the boys."] },
      { q: "What did Adam say?", options: ["*No, thanks. I like my legs!", "Yes, OK!", "I'm going home."] },
      { q: "What did one boy say after that?", options: ["*Let's do something else.", "Jump now!", "You're boring."] },
      { q: "Which is NOT a tip in the text?", options: ["*Say a lot.", "Say no in a friendly voice.", "Have a different idea."] },
      { q: "What does Adam do with Tom now?", options: ["*He runs every morning.", "He jumps off walls.", "He plays games."] }
    ],
    vocab: [
      ["pressure", "a strong feeling that you must do something"],
      ["skate park", "a place where people ride skateboards"],
      ["high", "a long way from the ground"],
      ["scared", "afraid"],
      ["friendly", "kind and nice"],
      ["voice", "the sound you make when you speak"]
    ],
    gapBank: true,
    gaps: [
      "Adam [was](be) at the skate park last Saturday.",
      "The wall [was](be) very high.",
      "Adam [didn't want/did not want](not want) to jump.",
      "[Say](say) no in a friendly voice.",
      "[Don't say/Do not say](not say) too much.",
      "Tom [runs](run) every morning.",
      "The wall was [higher](high) than Adam."
    ],
    writing: "Write 4 to 6 sentences about a good friend. What do you do together? How does this friend help you?"
  },
  {
    id: "peerpressure-a2",
    audio: "audio/uk/peerpressure-a2.mp3",
    audioUS: "audio/us/peerpressure-a2.mp3",
    title: "Peer Pressure",
    level: "A2",
    topic: "Friends & Feelings",
    grammar: ["Past Simple", "Present Simple", "Present Continuous", "Comparatives & Superlatives"],
    intro: "A class chat, an unkind video and one message that changed everything.",
    text: `Do you sometimes do something just because everyone else does it? Most of us do. When all the people around us do one thing, it's very hard to do something different. That's peer pressure.

Last spring, Ema and her class chatted online. Then someone posted a video of a new girl, Lucy. In the video, Lucy dances alone in the school corridor. She didn't know about the camera. Soon everyone sent laughing faces. Ema wanted to send one too.

But she stopped. She remembered her first week at a new school, when she didn't know anybody. So she wrote: "She dances better than all of us. Let's delete this." For a few seconds, nobody answered. Then her friend Jakub wrote: "True. I'm deleting it." Soon the video was gone. The next day, Ema sat with Lucy at lunch. Now they are good friends.

One person can make a big difference. When one person says no, it's much easier for other people to say no too.

What can you do when you feel pressure? Ask yourself: "Do I really want to do this?" Say no calmly. When you feel bad, leave the chat or the place. And find a friend like Jakub.

Peer pressure can be good, too. When your friends are kind, you are often kind too.`,
    questions: [
      { q: "What is peer pressure, according to the text?", options: ["*Doing what everyone around you does", "Being a good student", "Chatting online"] },
      { q: "What did Ema and her class do last spring?", options: ["*They chatted online.", "They danced.", "They had lunch."] },
      { q: "What did the video show?", options: ["*Lucy dancing alone in the corridor", "Ema at her new school", "A concert"] },
      { q: "What did other students send?", options: ["*Laughing faces", "Kind messages", "Photos"] },
      { q: "Why did Ema stop?", options: ["*She remembered being new at a school.", "Her phone broke.", "A teacher saw it."] },
      { q: "What did Ema write?", options: ["*That Lucy dances well and they should delete the video", "A laughing face", "Nothing"] },
      { q: "How did Jakub help?", options: ["*He agreed with Ema.", "He posted another video.", "He told a teacher."] },
      { q: "What happened the next day?", options: ["*Ema sat with Lucy at lunch.", "Lucy left the school.", "Ema left the chat."] },
      { q: "Why can one person make a big difference?", options: ["*It's easier for others to say no too.", "Groups are always right.", "Nobody listens to groups."] },
      { q: "What does the text say about good friends?", options: ["*When they are kind, you are often kind too.", "They are always dangerous.", "They don't exist."] }
    ],
    vocab: [
      ["post", "put something on the internet"],
      ["alone", "without other people"],
      ["corridor", "a long, narrow space inside a building"],
      ["film", "make a video"],
      ["delete", "take away from a phone or computer"],
      ["gone", "not there any more"],
      ["difference", "a change"],
      ["calmly", "in a quiet, relaxed way"]
    ],
    gaps: [
      "Last spring, Ema [chatted](chat) with her class online.",
      "In the video, Lucy [dances](dance) alone.",
      "Ema [wrote](write) a kind message.",
      "Now Ema and Lucy [are](be) good friends.",
      "Look! Jakub [is deleting/'s deleting](delete) the video.",
      "When you [feel](feel) bad, leave the chat.",
      "[Don't send/Do not send](not send) unkind messages.",
      "Lucy dances [better](good) than all of us.",
      "It's [easier](easy) to say no when a friend says no too."
    ],
    writing: "Write a message to a friend who feels pressure from a group (50 to 80 words). Give two pieces of advice. Use 'Don't …' once."
  },
  {
    id: "peerpressure-b1",
    audio: "audio/uk/peerpressure-b1.mp3",
    audioUS: "audio/us/peerpressure-b1.mp3",
    title: "Peer Pressure",
    level: "B1",
    topic: "Friends & Feelings",
    grammar: ["Present Perfect", "Past Perfect", "Conditionals", "Past Simple"],
    intro: "Lines on a card, risky drivers in a lab, and why friends change what we do.",
    text: `Imagine you're sitting in a room with seven other students. The researcher shows you a card with a line on it, then another card with three lines, and asks which of the three is the same length. The answer is obvious. But one by one, the others give the same wrong answer. When it's your turn, what do you say?

This was the famous experiment carried out by the psychologist Solomon Asch in the 1950s. What the real participants didn't know was that the other people in the room were actors who had been told to give wrong answers. Around three quarters of the participants went along with the group at least once, even though they could see the right answer with their own eyes. However, there was a fascinating twist. When just one actor disagreed with the group, the pressure dropped dramatically, and far fewer people followed the crowd.

Teenagers aren't more easily influenced in every situation, but research suggests that friends matter especially during the teenage years. In a well-known study from Temple University in the USA, teenagers played a driving game in which they could stop at yellow lights or take a risk. When their friends were watching, they took far more risks than when they were alone. Adults didn't change their behaviour much. Brain scans later suggested that being watched by friends made the reward areas of the teenage brain more active.

None of this means that peer pressure is always bad. Exactly the same mechanism can push us in a good direction. If your friends revise for tests, volunteer or stand up for people who are being picked on, you're more likely to do those things too.

So what can you do when you feel pushed towards something you don't want? Give yourself a moment to think before you answer. A short, friendly 'No, thanks' usually works better than a long excuse. Suggest an alternative. And remember Asch's twist: if you were the one person who said what everyone else was secretly thinking, you might find that others were relieved to follow you.`,
    questions: [
      { q: "What did participants in Asch's experiment have to do?", options: ["*Say which line was the same length", "Draw lines on a card", "Answer maths questions"] },
      { q: "What didn't the real participants know?", options: ["*The others were actors told to give wrong answers.", "The answer was obvious.", "The experiment was filmed."] },
      { q: "How many participants went along with the group at least once?", options: ["*About three quarters", "Nobody", "About a tenth"] },
      { q: "What happened when one actor disagreed with the group?", options: ["*Far fewer people followed the crowd.", "Everyone gave the wrong answer.", "The experiment stopped."] },
      { q: "What did the teenagers do in the driving game when friends were watching?", options: ["*They took more risks.", "They drove more carefully.", "They stopped playing."] },
      { q: "How did adults behave in the same game?", options: ["*They didn't change their behaviour much.", "They took even more risks.", "They refused to play."] },
      { q: "What did brain scans suggest?", options: ["*Being watched made reward areas more active.", "Teenage brains don't react to friends.", "Adults' brains are more active."] },
      { q: "What does the writer say about the 'same mechanism'?", options: ["*It can also push us to do good things.", "It only causes problems.", "It disappears after school."] },
      { q: "Which advice is given?", options: ["*A short, friendly 'No, thanks' works better than a long excuse.", "Always give a long explanation.", "Never disagree with friends."] },
      { q: "What is the main message of the last sentence?", options: ["*Being the first to disagree can help others too.", "Groups are always right.", "It's best to stay silent."] }
    ],
    vocab: [
      ["obvious", "easy to see or understand"],
      ["participant", "a person who takes part in something"],
      ["go along with", "agree with or do what others do"],
      ["twist", "an unexpected change"],
      ["dramatically", "suddenly and by a large amount"],
      ["revise", "study again before a test"],
      ["be picked on", "be treated unkindly again and again"],
      ["relieved", "happy because a worry has gone"]
    ],
    gaps: [
      "The other people in the room [had been told/'d been told](tell) to give wrong answers.",
      "Psychologists [have studied/'ve studied](study) peer pressure for more than seventy years.",
      "If you [were](be) the only person who disagreed, what [would you do](you / do)?",
      "When their friends [were watching](watch), the teenagers took more risks.",
      "If your friends revise for tests, you [will probably revise/'ll probably revise](probably revise) too.",
      "Before the experiment started, the actors [had practised/'d practised](practise) their answers.",
      "Far [fewer](less / fewer) people followed the crowd when one person disagreed.",
      "A short 'No, thanks' works [better](good) than a long excuse.",
      "I [have never felt/'ve never felt](never feel) so relieved!"
    ],
    writing: "Write an advice column answer (100 to 130 words) to a student who writes: 'My friends want me to skip a lesson with them. What should I do?' Use one 'If I were you, I would …' sentence."
  },
  {
    id: "peerpressure-b2",
    audio: "audio/uk/peerpressure-b2.mp3",
    audioUS: "audio/us/peerpressure-b2.mp3",
    title: "Peer Pressure",
    level: "B2",
    topic: "Friends & Feelings",
    grammar: ["Past Perfect", "Conditionals", "Present Perfect", "Countability"],
    intro: "Why the teenage brain cares so much about friends, and why that is not a design flaw.",
    text: `Ask adults what they think about teenagers and peer pressure, and many will paint a gloomy picture: young people blindly following the crowd into trouble. The science tells a more interesting and more hopeful story.

Start with the basics. Humans of every age are influenced by the people around them. In the 1950s, the psychologist Solomon Asch asked students to compare the lengths of lines on cards, after a room full of actors had confidently given the wrong answer. About three quarters of the participants conformed at least once, despite the evidence of their own eyes. Crucially, though, when a single ally broke ranks and gave the correct answer, conformity collapsed. Had Asch not included that variation, we might have concluded that people are simply sheep. Instead, his work showed how much difference one dissenting voice can make.

Teenagers, however, do seem to be especially sensitive to their peers, at least in certain situations. In a series of studies led by Laurence Steinberg at Temple University, adolescents playing a driving simulation took noticeably more risks when they knew friends were watching, while adults were largely unaffected. Brain imaging later suggested why: the presence of peers increased activity in the brain's reward system, making risky choices feel more exciting. Some scientists see this not as a flaw but as an adaptation. Adolescence is when we learn to build relationships beyond our families, and being highly tuned in to the opinions of our peers helps us do that.

This is where the hopeful part comes in. The same sensitivity that makes teenagers vulnerable to negative pressure makes them highly responsive to positive pressure. Students whose friends value schoolwork tend to work harder; those whose friends volunteer are more likely to volunteer themselves. Some anti-bullying programmes have been built on precisely this idea, training respected students to model kindness rather than relying solely on adults to lay down the rules.

So what does that mean in practice? Firstly, choose your company carefully, because you will gradually become more like the people you spend time with. Secondly, buy yourself time: a quick 'I'll think about it' is often enough to let the pressure fade. Thirdly, keep your refusal short and confident; lengthy justifications only invite argument. And finally, remember Asch's ally. If you had been in that room, the person who gave the right answer first would have changed everything. One day, that person might be you.`,
    questions: [
      { q: "What picture of teenagers do many adults have?", options: ["*They blindly follow the crowd into trouble.", "They never listen to friends.", "They are more independent than adults."] },
      { q: "What did Asch's participants do despite 'the evidence of their own eyes'?", options: ["*They sometimes gave answers they could see were wrong.", "They refused to answer.", "They always gave correct answers."] },
      { q: "What happened when one person in the room gave the correct answer?", options: ["*Conformity fell sharply.", "Conformity increased.", "The experiment had to stop."] },
      { q: "Why does the writer mention the variation in Asch's experiment?", options: ["*It shows the power of one person who disagrees.", "It proves people are like sheep.", "It shows the experiment failed."] },
      { q: "What did Steinberg's driving studies find?", options: ["*Teenagers took more risks when friends were watching.", "Adults took more risks than teenagers.", "Nobody changed their behaviour."] },
      { q: "What did brain imaging suggest?", options: ["*Peers increase activity in the brain's reward system.", "Teenagers' brains switch off with friends.", "Risk makes the brain sleepy."] },
      { q: "Why do some scientists see teenage sensitivity to peers as an adaptation?", options: ["*It helps teenagers build relationships outside the family.", "It protects them from all danger.", "It makes them better drivers."] },
      { q: "What is the 'hopeful part'?", options: ["*Teenagers also respond strongly to positive pressure.", "Peer pressure disappears at sixteen.", "Adults can control peer pressure."] },
      { q: "How do some anti-bullying programmes work?", options: ["*They train respected students to model kindness.", "They let adults make all the rules.", "They ban group chats."] },
      { q: "Why should your refusal be short?", options: ["*Long explanations invite argument.", "It's more polite.", "Friends don't listen anyway."] },
      { q: "What does 'buy yourself time' mean here?", options: ["*Delay your answer so the pressure can fade.", "Pay for extra time.", "Leave school early."] },
      { q: "What is the writer's overall attitude?", options: ["*Realistic but hopeful", "Very negative", "Not interested"] }
    ],
    vocab: [
      ["gloomy", "sad and without hope"],
      ["conform", "behave the way a group expects"],
      ["ally", "a person who supports you"],
      ["break ranks", "stop agreeing with the rest of a group"],
      ["dissenting", "disagreeing with an official or popular opinion"],
      ["flaw", "a mistake or weakness in something"],
      ["tuned in to", "very aware of"],
      ["vulnerable", "easily hurt or influenced"],
      ["model", "show good behaviour for others to copy"],
      ["justification", "a reason that explains why you did something"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "The actors [had confidently given/'d confidently given](confidently give) the wrong answer before the participant spoke.",
      "If Asch [hadn't included/had not included](not include) that variation, we [might have concluded/would have concluded/'d have concluded](might / conclude) that people are sheep.",
      "If you [had been/'d been](be) in that room, would you have given the right answer?",
      "If my friends [hadn't joined/had not joined](not join) the running club, I [wouldn't be/would not be](not be) so fit now.",
      "Scientists [have been studying/'ve been studying](study) the teenage brain for decades.",
      "The [more](much) time you spend with people, the [more](much) like them you become.",
      "Peer pressure is [–](a / the / –) part of growing up.",
      "Brain scans gave researchers [a lot of](a lot of / many) useful information.",
      "There is [little](little / few) evidence that teenagers are influenced in every situation.",
      "[The](a / the / –) teenagers in the study took more risks with friends watching."
    ],
    writing: "Write an essay (150 to 200 words): 'Peer pressure does more good than harm.' Do you agree? Use evidence from the text, a personal example and at least one third or mixed conditional."
  },
  /* ================== LIFE BEHIND THE FILTER ================== */
  {
    id: "socialmedia-a1",
    audio: "audio/uk/socialmedia-a1.mp3",
    audioUS: "audio/us/socialmedia-a1.mp3",
    title: "Life Behind the Filter",
    level: "A1",
    topic: "Technology & Life",
    grammar: ["Present Simple", "Present Continuous", "Comparatives & Superlatives", "Imperatives"],
    intro: "Perfect photos, perfect lives? Not really.",
    text: `Nela is fourteen. Every evening, she looks at photos on her phone. Her friends are on the beach and at concerts. They are always smiling. Nela is sitting on her bed in old clothes. "Their lives are better than my life," she thinks.

But is it true? No! People usually show only their best moments. Nobody shows a boring day. And a lot of photos have filters. A filter changes a photo. It makes faces prettier and the sky bluer. The photos are nicer than real life.

Phones aren't all bad. You can talk to friends and find new music. But use them in a smart way.

Here are some tips. Follow people who make you happy. Turn off your phone when you do homework. And meet your friends in real life!

Tonight, Nela is reading a book. She feels happier already.`,
    questions: [
      { q: "What does Nela do every evening?", options: ["*She looks at photos on her phone.", "She goes to concerts.", "She goes to the beach."] },
      { q: "What does Nela think?", options: ["*Her friends' lives are better than hers.", "Her life is the best.", "Her friends are sad."] },
      { q: "What do people usually show?", options: ["*Only their best moments", "Boring days", "Their homework"] },
      { q: "What does a filter do?", options: ["*It changes a photo.", "It takes a photo.", "It deletes a photo."] },
      { q: "What can you do with your phone?", options: ["*Talk to friends and find new music", "Make your face prettier in real life", "Go to the beach"] },
      { q: "Who should you follow?", options: ["*People who make you happy", "Everybody", "Only famous people"] },
      { q: "When should you turn off your phone?", options: ["*When you do homework", "At the beach", "In the morning"] },
      { q: "What is Nela doing tonight?", options: ["*Reading a book", "Looking at photos", "Watching videos"] }
    ],
    vocab: [
      ["concert", "a show where people play music"],
      ["moment", "a short time"],
      ["filter", "an effect that changes how a photo looks"],
      ["real life", "the world outside the phone"],
      ["follow", "choose to see someone's photos and posts"],
      ["turn off", "stop a machine working"]
    ],
    gapBank: true,
    gaps: [
      "Nela [looks](look) at photos every evening.",
      "Right now, Nela [is sitting/'s sitting](sit) on her bed.",
      "A filter makes the sky [bluer](blue).",
      "The photos are [nicer](nice) than real life.",
      "[Turn](turn) off your phone when you do homework.",
      "People [don't show/do not show](not show) boring days.",
      "Meeting friends in real life is [the best](good)!"
    ],
    writing: "Write 4 to 6 sentences about how you use your phone. Which apps do you use? How much time do you spend on them? How do you feel after?"
  },
  {
    id: "socialmedia-a2",
    audio: "audio/uk/socialmedia-a2.mp3",
    audioUS: "audio/us/socialmedia-a2.mp3",
    title: "Life Behind the Filter",
    level: "A2",
    topic: "Technology & Life",
    grammar: ["Past Simple", "Present Simple", "Present Continuous", "Comparatives & Superlatives"],
    intro: "Nela tried a week without social media. Here's what she learned.",
    text: `Last month, I tried something new. For one week, I deleted all my social media apps. I use them every day, so it was a big change.

Why did I do it? One evening, I looked at photos of my friends' great weekends. I sat on my bed in my pyjamas with some cold pizza. Everyone looked happier and more interesting than me. I felt terrible. Then I saw the time. I was on my phone for three hours, and I didn't do my homework!

The first two days were hard. I picked up my phone about fifty times. On the third day, I felt calmer. I finished a book. I went for a walk with my dog. And I called my best friend. We talked for an hour!

I also learned something important. I told my friend Klára about my bad evening, and she laughed. "My beach photo? It was cold and windy! I took twenty photos and showed the best one." So her perfect weekend wasn't so perfect.

After the week, I put some apps back on my phone. I missed funny videos and chatting with my cousins. But I changed a few things. I turned off my notifications. Now I only follow people who make me laugh or teach me something.

Social media isn't good or bad. It's a tool. Are you using it, or is it using you?`,
    questions: [
      { q: "What did the writer do for one week?", options: ["*She deleted her social media apps.", "She posted a photo every day.", "She stopped eating pizza."] },
      { q: "What did she look at that evening?", options: ["*Photos of her friends' weekends", "Her homework", "A film"] },
      { q: "How long was she on her phone that evening?", options: ["*Three hours", "One hour", "Fifty minutes"] },
      { q: "How were the first two days?", options: ["*Hard", "Easy", "Boring"] },
      { q: "How did she feel on the third day?", options: ["*Calmer", "Angrier", "Sadder"] },
      { q: "What did she do instead of using social media?", options: ["*She read, walked the dog and called a friend.", "She watched TV all day.", "She slept."] },
      { q: "What was true about Klára's beach photo?", options: ["*It was cold and windy.", "It was a perfect sunny day.", "It was her only photo."] },
      { q: "Why did the writer put some apps back?", options: ["*She missed funny videos and chatting with her cousins.", "Her friends were angry.", "She needed them for school."] },
      { q: "What did she change?", options: ["*She turned off notifications.", "She stopped using her phone.", "She deleted all her friends."] },
      { q: "What does the writer think about social media now?", options: ["*It's a tool, not good or bad.", "It's always bad.", "It's always good."] }
    ],
    vocab: [
      ["delete", "take away from a phone or computer"],
      ["change", "something that is different"],
      ["terrible", "very bad"],
      ["calm", "relaxed, not worried"],
      ["windy", "with a lot of wind"],
      ["miss", "feel sad because you don't have something"],
      ["notification", "a message on your phone that tells you something new"],
      ["tool", "something that helps you do a job"]
    ],
    gaps: [
      "I [use](use) social media every day.",
      "That evening, I [looked](look) at my friends' photos.",
      "On the third day, I [felt](feel) calmer.",
      "Everyone looked [happier](happy) than me.",
      "Klára [took](take) twenty photos.",
      "I [turned](turn) off my notifications.",
      "[Do you use](you / use) social media every day?",
      "That was [the best](good) week of the year.",
      "I didn't spend [much](much / many) time on my phone that week."
    ],
    writing: "Could you live without social media for a week? Write 50 to 80 words. What is easy for you? What is hard? What do you do instead?"
  },
  {
    id: "socialmedia-b1",
    audio: "audio/uk/socialmedia-b1.mp3",
    audioUS: "audio/us/socialmedia-b1.mp3",
    title: "Life Behind the Filter",
    level: "B1",
    topic: "Technology & Life",
    grammar: ["Present Perfect", "Past Perfect", "Conditionals", "Comparatives & Superlatives"],
    intro: "Highlight reels, hidden likes and a country that has banned social media for under-16s.",
    text: `Have you ever compared your ordinary Tuesday with someone else's holiday photos and felt a bit rubbish? You're not alone. Comparing ourselves with others is completely natural, but social media has turned it into a twenty-four-hour activity.

The problem is that we're comparing our whole lives with other people's highlight reels. People tend to post the best moments: the concert, the sunset, the good hair day. And many of those images have been edited. Since Snapchat introduced its playful lenses in 2015, filters that smooth skin, whiten teeth and reshape faces have become so common that some young people say they feel disappointed when they see their real face in the mirror. A few cosmetic surgeons have even reported patients bringing filtered selfies as examples of how they wanted to look.

Likes add extra pressure. In 2019, Instagram started hiding the number of likes in several countries as a test, and later it let all users choose whether to see them. The company said it wanted people to focus on sharing rather than on competing for likes.

Governments have started to act, too. In 2023, the top public health official in the USA warned that social media could pose risks to young people's mental health. And in December 2025, Australia became the first country to ban children under sixteen from having accounts on major platforms such as TikTok, Instagram and Snapchat. Supporters said it would protect young people; critics argued that teenagers would simply find ways around the rules and lose useful contacts.

It isn't all negative, though. Social media helps people stay in touch with friends and family, discover new interests and find communities when they feel alone. The key seems to be how we use it. Researchers have found that actively chatting with friends tends to feel better than passively scrolling through strangers' posts.

So if you deleted one app tomorrow, which would it be? You don't have to go that far. Turning off notifications, unfollowing accounts that make you feel bad and keeping your phone out of the bedroom could make a real difference. And next time you see a perfect photo, remember: you're only seeing the bit that somebody wanted you to see.`,
    questions: [
      { q: "What has social media done to comparing ourselves with others?", options: ["*It has made it possible all day, every day.", "It has stopped it.", "It has made it less natural."] },
      { q: "What is a 'highlight reel' in this text?", options: ["*A collection of someone's best moments", "A boring Tuesday", "A camera"] },
      { q: "What do some young people say about filters?", options: ["*Their real face in the mirror disappoints them.", "Filters make them laugh.", "They never use them."] },
      { q: "What did some cosmetic surgeons report?", options: ["*Patients bringing filtered selfies as examples", "Fewer patients than before", "Patients who had stopped using phones"] },
      { q: "Why did Instagram start hiding likes?", options: ["*To make people focus on sharing, not competing", "To make the app faster", "Because users complained about photos"] },
      { q: "What happened in the USA in 2023?", options: ["*A top health official warned about risks to young people.", "Social media was banned.", "TikTok was invented."] },
      { q: "What did Australia do in December 2025?", options: ["*It banned under-16s from major social media platforms.", "It banned filters.", "It banned phones in schools."] },
      { q: "What did critics of the Australian ban say?", options: ["*Teenagers would find ways around it.", "It wasn't strict enough for adults.", "It would make apps more expensive."] },
      { q: "What kind of use tends to feel better, according to researchers?", options: ["*Chatting actively with friends", "Scrolling through strangers' posts", "Using filters"] },
      { q: "Which tip is NOT in the text?", options: ["*Post more photos.", "Turn off notifications.", "Keep your phone out of the bedroom."] }
    ],
    vocab: [
      ["feel rubbish", "(informal, British) feel bad"],
      ["highlight", "the best or most exciting part"],
      ["edit", "change a photo, text or video"],
      ["reshape", "change the shape of something"],
      ["cosmetic surgeon", "a doctor who operates on people to change how they look"],
      ["platform", "a website or app where people share things"],
      ["stay in touch", "keep talking to someone"],
      ["passively", "without taking part actively"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Filters [have become/'ve become](become) very common since 2015.",
      "By the time I put my phone down, I [had scrolled/'d scrolled](scroll) for two hours.",
      "If you [deleted](delete) one app tomorrow, which [would it be](it / be)?",
      "If you turn off notifications, you [will probably feel/'ll probably feel](probably feel) calmer.",
      "[–](a / the / –) Australia was the first country to ban social media for under-16s.",
      "Chatting with friends feels [better](good) than scrolling through strangers' posts.",
      "Many photos are [less natural](natural / less) than they look.",
      "Some people spend [too much](too much / too many) time online.",
      "I [have been trying/'ve been trying](try) to use my phone less since January."
    ],
    writing: "Should children under sixteen be allowed to use social media? Write a short opinion text (100 to 130 words). Give two reasons and use one 'If … would' sentence."
  },
  {
    id: "socialmedia-b2",
    audio: "audio/uk/socialmedia-b2.mp3",
    audioUS: "audio/us/socialmedia-b2.mp3",
    title: "Life Behind the Filter",
    level: "B2",
    topic: "Technology & Life",
    grammar: ["Past Perfect", "Conditionals", "Present Perfect", "Countability"],
    intro: "Australia's under-16 ban, one year on: protection, overreaction, or something in between?",
    text: `On 10 December 2025, Australia did something no country had done before: it made it illegal for major social media platforms to let under-sixteens hold accounts. Companies that failed to take 'reasonable steps' to keep younger users off faced fines of almost fifty million Australian dollars. A year on, the policy remains one of the most hotly debated experiments in the digital world, and it raises a question every teenager has an opinion on: should social media come with an age limit, like driving?

Supporters of the ban point to a growing body of concern. In 2023, the US Surgeon General issued an advisory warning that there was not enough evidence to conclude that social media was sufficiently safe for young people, highlighting risks such as poor sleep, online harassment and unhealthy comparison. Many parents had been arguing for years that they were fighting a losing battle against apps deliberately designed to keep users scrolling. For them, a clear legal line took the pressure off individual families: if nobody's fourteen-year-old is allowed an account, nobody's fourteen-year-old feels left out.

Critics, however, raise several objections. The research linking social media to poor mental health is genuinely mixed, with many studies finding only small average effects and large differences between individuals. For some young people, particularly those who feel isolated at school or belong to minorities, online communities can be a lifeline. Others question whether the rules can be enforced at all, since determined teenagers have always been skilled at getting around restrictions, and age-checking technology raises its own privacy concerns. Had the government focused on making platforms safer by design, critics argue, it might have protected teenagers without shutting them out.

Interestingly, the platforms themselves had already begun to change before the ban. Instagram, for instance, started hiding like counts as a test in 2019 and later let all users choose whether to see them, after concerns that the competition for likes was harming wellbeing. Several platforms have since introduced teen accounts with stricter default settings.

Whatever governments decide, the most important choices are still made one screen at a time. Researchers consistently find that how we use social media matters more than how long: messaging friends and creating things tends to feel better than passively scrolling through the polished lives of strangers. Muting accounts that make you feel inadequate, switching off non-essential notifications and keeping phones out of bedrooms at night are small steps with surprisingly large effects.

If you had been an Australian fifteen-year-old in December 2025, would you have welcomed the ban or resented it? There's no single right answer, but it's worth thinking about, preferably with your phone in another room.`,
    questions: [
      { q: "What was new about Australia's law?", options: ["*No country had banned under-16s from major platforms before.", "It banned all phones.", "It applied only to adults."] },
      { q: "Who could be fined under the law?", options: ["*Social media companies", "Teenagers", "Parents"] },
      { q: "Why does the writer compare social media to driving?", options: ["*Both could have a minimum age.", "Both are dangerous at night.", "Both need a test."] },
      { q: "What did the US Surgeon General's advisory say?", options: ["*There wasn't enough evidence that social media was safe enough for young people.", "Social media is completely safe.", "Teenagers should be banned from phones."] },
      { q: "Why did some parents welcome a legal age limit?", options: ["*It meant their child wouldn't feel left out.", "It made phones cheaper.", "It helped them use social media more."] },
      { q: "What do critics say about the research?", options: ["*The evidence is mixed and effects vary between individuals.", "It proves social media is very harmful.", "There is no research at all."] },
      { q: "For whom can online communities be a 'lifeline'?", options: ["*Young people who feel isolated", "Social media companies", "Politicians"] },
      { q: "Which concern about enforcement is mentioned?", options: ["*Age checks raise privacy concerns.", "Fines are too low.", "Phones are too expensive."] },
      { q: "What do critics think the government should have done instead?", options: ["*Made platforms safer by design", "Banned the internet", "Done nothing"] },
      { q: "What does the writer say about Instagram?", options: ["*It had started making changes before the ban.", "It closed in Australia.", "It refused to hide likes."] },
      { q: "According to researchers, what matters most?", options: ["*How we use social media, not just how long", "Only the number of hours", "Which phone we have"] },
      { q: "What is the writer's position on the ban?", options: ["*The writer presents both sides and invites readers to decide.", "The writer strongly supports it.", "The writer strongly opposes it."] }
    ],
    vocab: [
      ["fine", "money you must pay as a punishment"],
      ["hotly debated", "argued about with strong feelings"],
      ["advisory", "an official warning or piece of advice"],
      ["harassment", "behaviour that repeatedly upsets or threatens someone"],
      ["fight a losing battle", "try hard to do something that is very unlikely to succeed"],
      ["lifeline", "something that helps you in a very difficult situation"],
      ["enforce", "make people obey a rule or law"],
      ["default settings", "the settings an app has before you change them"],
      ["inadequate", "not good enough"],
      ["resent", "feel angry about something unfair"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "No country [had done/'d done](do) anything like it before.",
      "Parents [had been arguing/'d been arguing](argue) for years that they were fighting a losing battle.",
      "If the government [had focused/'d focused](focus) on safer design, it [might have protected/would have protected/'d have protected](might / protect) teenagers without shutting them out.",
      "If you [had been/'d been](be) fifteen in Australia in 2025, would you [have welcomed](welcome) the ban?",
      "Several platforms [have introduced/'ve introduced](introduce) teen accounts since then.",
      "[The](a / the / –) research on social media is genuinely mixed.",
      "There is [little](little / few) agreement about how big the effects are.",
      "[Fewer](less / fewer) notifications usually mean [less](less / fewer) stress.",
      "If I [didn't have/did not have](not have) a phone, I [would read/'d read](read) more."
    ],
    writing: "Write a for-and-against essay (150 to 200 words): 'Social media should be banned for under-16s.' Present both sides, give your opinion, and use at least one third or mixed conditional."
  },

  {
    id: "aware-a1",
    audio: "audio/uk/aware-a1.mp3",
    audioUS: "audio/us/aware-a1.mp3",
    title: "Being Aware",
    level: "A1",
    topic: "Environment",
    grammar: ["Present Simple", "There is / There are", "Imperatives"],
    intro: "The highest mountain in the world has a big problem: rubbish.",
    text: `Mount Everest is the highest mountain in the world. It's in Nepal. Every year, hundreds of people climb it.

But there is a problem. Climbers often leave things on the mountain: old tents, bottles, cans and plastic bags. It's very cold there, so the rubbish stays for years and years.

Ken Noguchi is a climber from Japan. He climbs Everest, but not for fun. He collects rubbish! His team carries it down the mountain.

The Sherpa people live near Everest. Many Sherpas work on the mountain. Sherpa teams collect a lot of rubbish every year. Today, there is a rule. Every climber must bring down eight kilos of rubbish.

Be aware of the problem! Take your rubbish home: from the mountains, from the park and from the beach.`,
    questions: [
      { q: "Where is Mount Everest?", options: ["*In Nepal", "In Japan", "In England"] },
      { q: "How many people climb Everest every year?", options: ["*Hundreds", "Two", "Millions"] },
      { q: "Which is NOT rubbish on the mountain?", options: ["*Flowers", "Old tents", "Plastic bags"] },
      { q: "Why does the rubbish stay for years?", options: ["*It's very cold there.", "Nobody sees it.", "It's very heavy."] },
      { q: "Where is Ken Noguchi from?", options: ["*Japan", "Nepal", "China"] },
      { q: "Why does Ken climb Everest?", options: ["*To collect rubbish", "For fun", "To take photos"] },
      { q: "Who lives near Everest?", options: ["*The Sherpa people", "Ken Noguchi", "Japanese climbers"] },
      { q: "How much rubbish must every climber bring down?", options: ["*Eight kilos", "Eighty kilos", "One kilo"] }
    ],
    vocab: [
      ["climb", "go up a mountain"],
      ["tent", "a small house made of cloth that you sleep in"],
      ["rubbish", "things that people don't want and throw away"],
      ["collect", "take things and put them together"],
      ["rule", "something that tells you what you must do"],
      ["be aware", "know about something"]
    ],
    gapBank: true,
    gaps: [
      "Mount Everest [is](be) in Nepal.",
      "[There is/There's](there / be) a lot of rubbish on the mountain.",
      "The rubbish [stays](stay) for years.",
      "Ken [collects](collect) rubbish.",
      "Sherpas [work](work) on the mountain.",
      "Every climber [must bring](must / bring) down eight kilos of rubbish.",
      "[Take](take) your rubbish home!"
    ],
    writing: "Write 4 to 6 sentences. Where do you see rubbish in your town? What can you do about it?"
  },
  {
    id: "aware-a2",
    audio: "audio/uk/aware-a2.mp3",
    audioUS: "audio/us/aware-a2.mp3",
    title: "Being Aware",
    level: "A2",
    topic: "Environment",
    grammar: ["Past Simple", "Present Simple", "Comparatives & Superlatives", "Countability"],
    intro: "A Japanese climber, Sherpa rangers and drones: cleaning the top of the world.",
    text: `In May 1953, two men reached the top of Mount Everest for the first time. They were Edmund Hillary from New Zealand and Tenzing Norgay from Nepal. After that, thousands of climbers went up Everest. And many of them left their rubbish behind.

Climbers carry a lot of things: tents, sleeping bags, oxygen bottles, food and drinks. Near the top, the air is very thin, and climbers are very tired. So some people just leave their things there. Because it's so cold, the rubbish doesn't disappear. People started to call Everest "the highest rubbish dump in the world".

Ken Noguchi, a Japanese climber, wanted to change this. He went up Everest with a team of climbers from Japan and Nepal. They brought down more than five hundred kilos of rubbish. Then Ken showed it to people in Japan and Korea, so everyone could see the problem.

Today, the Sherpa people lead the cleaning. Their organisation collects tonnes of rubbish every spring. In 2026, Everest got its first mountain rangers. They check that climbers bring their rubbish down. Some teams also use drones. A drone flies down from the first camp in six minutes. For a person, it's a four-hour walk!

Being aware is the first step. What can you do in your town?`,
    questions: [
      { q: "Who first reached the top of Everest?", options: ["*Edmund Hillary and Tenzing Norgay", "Ken Noguchi and his team", "Two Japanese climbers"] },
      { q: "When did they reach the top?", options: ["*In May 1953", "In 2026", "In May 1935"] },
      { q: "Why do some climbers leave things near the top?", options: ["*The air is thin and they are very tired.", "They want to come back for them.", "Somebody asks them to."] },
      { q: "Why doesn't the rubbish disappear?", options: ["*It's very cold.", "It's made of metal.", "Nobody can see it."] },
      { q: "What did people start to call Everest?", options: ["*The highest rubbish dump in the world", "The coldest mountain", "The mountain of tents"] },
      { q: "How much rubbish did Ken's team bring down?", options: ["*More than five hundred kilos", "Five kilos", "Fifty tonnes"] },
      { q: "Why did Ken show the rubbish in Japan and Korea?", options: ["*So everyone could see the problem", "To sell it", "To win a prize"] },
      { q: "Who leads the cleaning today?", options: ["*The Sherpa people", "Ken Noguchi", "Tourists"] },
      { q: "What do the mountain rangers do?", options: ["*Check that climbers bring their rubbish down", "Carry climbers to the top", "Fly drones"] },
      { q: "How long does the walk from the first camp take?", options: ["*Four hours", "Six minutes", "Four days"] }
    ],
    vocab: [
      ["reach", "arrive at a place"],
      ["leave behind", "not take something with you"],
      ["oxygen", "the gas in the air that we need to live"],
      ["thin", "(about air) with not much oxygen"],
      ["rubbish dump", "a place where people leave rubbish"],
      ["lead", "be in charge of something"],
      ["ranger", "a person whose job is to look after a park or area"],
      ["camp", "a place where climbers put up their tents"]
    ],
    gaps: [
      "In 1953, two climbers [reached](reach) the top of Everest.",
      "Many climbers [left](leave) their rubbish behind.",
      "The rubbish [doesn't disappear/does not disappear](not disappear) because it's so cold.",
      "Ken's team [brought](bring) down five hundred kilos of rubbish.",
      "Ken [wanted](want) to change things.",
      "Today, the Sherpas [collect](collect) tonnes of rubbish every spring.",
      "Everest is [the highest](high) mountain in the world.",
      "A drone is much [faster](fast) than a person.",
      "Climbers carry [a lot of/lots of](many / a lot of) food."
    ],
    writing: "Write about a place in nature that you love (50 to 80 words). Where is it? Is there any rubbish there? What do you do to keep it clean?"
  },
  {
    id: "aware-b1",
    audio: "audio/uk/aware-b1.mp3",
    audioUS: "audio/us/aware-b1.mp3",
    title: "Being Aware",
    level: "B1",
    topic: "Environment",
    grammar: ["Present Perfect", "Past Simple", "Passive", "Conditionals"],
    intro: "How a Japanese climber and the Sherpa people have been cleaning up 'the highest rubbish dump in the world'.",
    text: `When Edmund Hillary and Tenzing Norgay stood on the summit of Mount Everest in May 1953, they were the first people ever to do so. Since then, the world's highest mountain has been climbed thousands of times, and modern equipment has made it much easier. Unfortunately, success has come at a price. For decades, climbers left behind everything they no longer needed: empty oxygen bottles, food packaging, drinks cans, broken tents and even sleeping bags. In the freezing air, almost nothing breaks down, so the rubbish simply stays where it was dropped. By the 1990s, the mountain had earned an embarrassing nickname: 'the highest rubbish dump in the world'.

One of the first people to take action was the Japanese climber Ken Noguchi. After climbing Everest himself, he decided to go back, not for adventure, but to collect rubbish. His team of Japanese and Nepalese climbers brought down hundreds of kilos of waste. Then Ken did something clever: he put some of it on display in Japan and Korea, where many climbers came from. He wanted to make people aware of the problem, because he knew that people only change their behaviour when they understand the damage they are causing.

Today, much of the work is done by the Sherpa people, who live in the valleys below Everest. Their own organisation, the Sagarmatha Pollution Control Committee, was founded in 1991. In 2026, it removed a record of more than ninety tonnes of waste and introduced the mountain's first rangers, who check that climbers bring their rubbish down. Every climber must now return with at least eight kilos of rubbish, and in 2025, drones began carrying waste down from the lower camps.

Things have improved, but the problem hasn't been solved. More people are climbing Everest than ever before, and the highest camps are still the most polluted.

Ken Noguchi's message applies to all of us. If everyone took their rubbish home, from mountains, parks or beaches, nobody would need to clean up after them. Being aware is where change begins.`,
    questions: [
      { q: "What was special about Hillary and Tenzing in 1953?", options: ["*They were the first people to reach the top of Everest.", "They were the first people to clean Everest.", "They were the first Japanese climbers."] },
      { q: "What has made climbing Everest easier?", options: ["*Modern equipment", "Better weather", "Shorter routes"] },
      { q: "Why does rubbish stay on Everest for so long?", options: ["*Almost nothing breaks down in the freezing air.", "Nobody is allowed to touch it.", "Animals hide it."] },
      { q: "What nickname did Everest get?", options: ["*The highest rubbish dump in the world", "The roof of the world", "The coldest place on earth"] },
      { q: "Why did Ken Noguchi go back to Everest?", options: ["*To collect rubbish", "To break a record", "To make a film"] },
      { q: "Why did Ken put rubbish on display in Japan and Korea?", options: ["*To make people aware of the problem", "To sell it to museums", "To show off his climbing"] },
      { q: "Who does much of the cleaning work today?", options: ["*The Sherpa people", "Japanese tourists", "The army of Japan"] },
      { q: "What happened in 2026?", options: ["*A record amount of waste was removed.", "Everest was closed to climbers.", "Ken Noguchi climbed Everest again."] },
      { q: "How much rubbish must every climber bring down?", options: ["*At least eight kilos", "At least ninety kilos", "Nothing"] },
      { q: "What is the writer's final message?", options: ["*Change starts when people are aware.", "Only Sherpas can solve the problem.", "People should stop climbing mountains."] }
    ],
    vocab: [
      ["summit", "the top of a mountain"],
      ["equipment", "the things you need for an activity"],
      ["come at a price", "have a bad result as well as a good one"],
      ["packaging", "the paper, plastic or boxes around food or products"],
      ["break down", "slowly turn into very small pieces naturally"],
      ["embarrassing", "making people feel ashamed"],
      ["valley", "low land between mountains"],
      ["polluted", "made dirty, especially by rubbish or chemicals"]
    ],
    gaps: [
      "Everest [has been climbed](climb) thousands of times.",
      "By the 1990s, the mountain [had earned/'d earned](earn) an embarrassing nickname.",
      "The committee [was founded](found) in 1991.",
      "Things [have improved/'ve improved](improve), but the problem isn't solved.",
      "If everyone [took](take) their rubbish home, nobody would need to clean up.",
      "If you [leave](leave) rubbish in the mountains, it will stay there for years.",
      "More people are climbing Everest [than](then / than) ever before.",
      "The highest camps are [the most polluted](polluted).",
      "There isn't [much](much / many) oxygen near the top."
    ],
    writing: "Write a short article for your school website (100 to 130 words): 'Leave no trace'. Explain why rubbish in nature is a problem and give three tips for students."
  },
  {
    id: "aware-b2",
    audio: "audio/uk/aware-b2.mp3",
    audioUS: "audio/us/aware-b2.mp3",
    title: "Being Aware",
    level: "B2",
    topic: "Environment",
    grammar: ["Present Perfect", "Passive", "Conditionals", "Articles"],
    intro: "Rangers, rules and drones: can the world's highest mountain ever be cleaned up?",
    text: `In 1953, when Edmund Hillary and Tenzing Norgay became the first people to stand on the summit of Mount Everest, reaching the top was an extraordinary achievement. Seventy years later, it has become, for some, a bucket-list holiday. In the 2026 season alone, a record seven hundred or so climbers were active on Everest and its neighbouring peaks. With every expedition comes waste: oxygen cylinders, tents, ropes, food packaging and, less glamorously, human waste, which in the extreme cold can remain frozen for decades.

The mountain's rubbish problem first attracted international attention in the 1990s and 2000s, thanks partly to climbers such as Ken Noguchi. Having reached the summit himself, the Japanese mountaineer led a series of clean-up expeditions, bringing down hundreds of kilograms of litter. Crucially, he didn't just dispose of it: he put it on public display in Japan and Korea, confronting the very countries many climbers came from. Noguchi understood that awareness, not just effort, was the key to lasting change.

Since then, responsibility has increasingly shifted to the people who know the mountain best. The Sagarmatha Pollution Control Committee, founded in 1991 by local Sherpa communities, manages waste and maintains the treacherous route through the Khumbu Icefall. In 2026 it removed over ninety tonnes of waste, a record, and introduced Everest's first mountain rangers. Stationed at Camp II, around 6,400 metres up, they weigh the rubbish that climbers bring down and provide emergency help when needed.

Regulation has had mixed results. For more than a decade, every climber paid a four-thousand-dollar deposit, refunded only if they returned with at least eight kilograms of waste. Critics argued that the scheme was easily gamed: climbers could simply pick up rubbish from the lower camps, which are easier to clean, while the highest camps remained littered. Nepal has since announced plans to replace the deposit with a non-refundable clean-up fee, partly to fund the rangers and support Sherpa workers. Technology is playing a part too. Drones now fly rubbish down from Camp I in minutes, a journey that takes a heavily loaded Sherpa about four hours, although the air higher up is still too thin for them to operate.

Will Everest ever be clean? Probably not completely. The South Col, the last camp before the summit, is still regarded as the most polluted spot on the mountain. Yet the story shows how much can change once people become aware of a problem. Had nobody drawn attention to the rubbish, the mountain might now be buried in it. The challenge is to apply the same lesson closer to home, where most of us leave our footprints.`,
    questions: [
      { q: "How has climbing Everest changed since 1953?", options: ["*For some people, it has become a kind of holiday.", "It has become more dangerous.", "It is now forbidden."] },
      { q: "Why is human waste a particular problem on Everest?", options: ["*It stays frozen for a very long time.", "Climbers are not allowed to carry it.", "It attracts animals."] },
      { q: "What was Ken Noguchi's most important idea?", options: ["*Showing the rubbish publicly to raise awareness", "Climbing without oxygen", "Charging climbers more money"] },
      { q: "Who founded the Sagarmatha Pollution Control Committee?", options: ["*Local Sherpa communities", "The Japanese government", "Ken Noguchi"] },
      { q: "What do the mountain rangers do?", options: ["*Weigh climbers' rubbish and give emergency help", "Guide tourists to the summit", "Fly drones"] },
      { q: "Why did critics say the deposit scheme was 'easily gamed'?", options: ["*Climbers collected easy rubbish from lower camps.", "Climbers never paid the deposit.", "The rules changed every year."] },
      { q: "What will the new clean-up fee pay for?", options: ["*Rangers and support for Sherpa workers", "New hotels at Base Camp", "Climbers' oxygen"] },
      { q: "What is the limit of using drones?", options: ["*The air higher up is too thin for them.", "They are too slow.", "They can only carry food."] },
      { q: "Where is the most polluted spot on Everest?", options: ["*The South Col", "Base Camp", "Camp I"] },
      { q: "What does 'regulation has had mixed results' mean?", options: ["*The rules have worked in some ways but not in others.", "The rules have been a complete success.", "Nobody follows the rules."] },
      { q: "How many climbers were active in the 2026 season?", options: ["*About seven hundred", "About seventy", "About seven thousand"] },
      { q: "What does the writer suggest in the last sentence?", options: ["*We should apply the same awareness in our own lives.", "Everyone should visit Everest.", "Mountains are more important than towns."] }
    ],
    vocab: [
      ["bucket list", "a list of things you want to do before you die"],
      ["expedition", "an organised journey, especially to a difficult place"],
      ["cylinder", "a metal container for gas"],
      ["dispose of", "get rid of; throw away"],
      ["confront", "make someone face a difficult situation"],
      ["treacherous", "very dangerous, especially because of hidden risks"],
      ["regulation", "an official rule; the control of something by rules"],
      ["deposit", "money you pay that you get back later if you follow the rules"],
      ["game (a system)", "use the rules unfairly to get an advantage"],
      ["regard as", "think of someone or something in a particular way"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Reaching the summit [has become/'s become](become) a bucket-list holiday for some.",
      "[Having reached](reach) the summit himself, Noguchi led clean-up expeditions.",
      "The committee [was founded](found) in 1991 by local Sherpa communities.",
      "Every climber's rubbish [is weighed](weigh) at Camp II.",
      "Had nobody drawn attention to the rubbish, the mountain [might now be](might / now / be) buried in it.",
      "If the deposit [had been/'d been](be) higher, more climbers might have cleaned the upper camps.",
      "The South Col [is still regarded](still / regard) as the most polluted spot.",
      "[The](a / the / –) Khumbu Icefall is one of [the](a / the / –) most dangerous parts of the route.",
      "Sherpa workers are used to [carrying](carry) heavy loads.",
      "The higher you climb, the [thinner](thin) the air becomes."
    ],
    writing: "Write an essay (150 to 200 words): 'Is raising awareness enough to change people's behaviour?' Use the Everest story and one example from your own country. Include at least one third or mixed conditional."
  },
  {
    id: "cyberbullying-a1",
    audio: "audio/uk/cyberbullying-a1.mp3",
    audioUS: "audio/us/cyberbullying-a1.mp3",
    title: "Stop Cyberbullying",
    level: "A1",
    topic: "Friends & Feelings",
    grammar: ["Present Simple", "Imperatives"],
    intro: "What can you do when someone is unkind online?",
    text: `Sometimes people write unkind things online. They send nasty messages or share bad photos of other people. We call this cyberbullying.

Zoe is in Year 7. Every evening, she gets unkind messages in her class chat. She feels sad, and she doesn't want to go to school.

What can Zoe do? Here are some good tips.

Don't answer the messages. Take a screenshot. Then block the person. And tell an adult: a parent, a teacher or another person you trust.

Zoe tells her mum. Her mum talks to the teacher, and the teacher helps. The messages stop.

What can you do when a friend is sad? Write a kind message. Sit with them at lunch. Small things help a lot!

Be kind online. Think before you post!`,
    questions: [
      { q: "What is cyberbullying?", options: ["*Being unkind to people online", "Playing games online", "Buying things online"] },
      { q: "Where does Zoe get unkind messages?", options: ["*In her class chat", "In her school bag", "At home from her mum"] },
      { q: "How does Zoe feel?", options: ["*Sad", "Happy", "Hungry"] },
      { q: "What is the first tip?", options: ["*Don't answer the messages.", "Send a nasty message back.", "Delete your phone."] },
      { q: "Why do you take a screenshot?", options: ["*To keep the messages as proof", "To share them with everybody", "To make a funny picture"] },
      { q: "Who does Zoe tell?", options: ["*Her mum", "Her cousin", "Nobody"] },
      { q: "What happens in the end?", options: ["*The messages stop.", "Zoe changes school.", "Zoe stops using her phone."] },
      { q: "How can you help a sad friend?", options: ["*Write a kind message and sit with them", "Laugh at them", "Ignore them"] }
    ],
    vocab: [
      ["unkind", "not nice; not friendly"],
      ["nasty", "very unkind"],
      ["screenshot", "a picture of what is on your screen"],
      ["block", "stop a person from sending you messages"],
      ["trust", "believe that someone is good and honest"],
      ["post", "put something on the internet"]
    ],
    gapBank: true,
    gaps: [
      "Zoe [gets](get) unkind messages every evening.",
      "She [doesn't want/does not want](not want) to go to school.",
      "[Don't answer/Do not answer](not answer) the messages.",
      "[Tell](tell) an adult.",
      "Zoe's teacher [helps](help) her.",
      "You [can write](can / write) a kind message.",
      "[Think](think) before you post!"
    ],
    writing: "Write a kind message to a friend who is sad (4 to 6 sentences). What do you say? How can you help?"
  },
  {
    id: "cyberbullying-a2",
    audio: "audio/uk/cyberbullying-a2.mp3",
    audioUS: "audio/us/cyberbullying-a2.mp3",
    title: "Stop Cyberbullying",
    level: "A2",
    topic: "Friends & Feelings",
    grammar: ["Past Simple", "Present Simple", "Imperatives"],
    intro: "One boy, one pink shirt and two students who decided to help.",
    text: `In September 2007, a new boy started at a secondary school in Nova Scotia, in Canada. On his first day, he wore a pink shirt. Some older students laughed at him and called him names. Later, they also wrote unkind things about him online.

Two older students, David and Travis, heard about it. They felt angry, and they wanted to help. That evening, they went to a shop and bought dozens of cheap pink shirts. Then they sent messages to their friends and asked them to wear pink the next day.

The next morning, hundreds of students came to school in pink! When the new boy saw them, he smiled. The bullies stopped.

Today, people call it Pink Shirt Day. Every year, people in many countries wear pink to say no to bullying.

The story shows something important. Bullies often stop when other people stand up for the victim. You don't have to be a hero. You can do small things.

If you see cyberbullying, don't share the messages or press "like". Send a kind message to the person. Take screenshots, and tell an adult you trust. And remember: if it happens to you, it isn't your fault.

Do you want to wear a pink shirt on Pink Shirt Day?`,
    questions: [
      { q: "Where is the school in the story?", options: ["*In Canada", "In the USA", "In England"] },
      { q: "What did the new boy wear on his first day?", options: ["*A pink shirt", "A school uniform", "A green hoodie"] },
      { q: "What did some older students do?", options: ["*They laughed at him and called him names.", "They gave him a present.", "They helped him."] },
      { q: "How did David and Travis feel?", options: ["*Angry", "Happy", "Bored"] },
      { q: "What did David and Travis buy?", options: ["*Pink shirts", "Pink cakes", "Phones"] },
      { q: "How many students came to school in pink?", options: ["*Hundreds", "Two", "Ten"] },
      { q: "What happened to the bullies?", options: ["*They stopped.", "They wore pink too.", "They left the school."] },
      { q: "What do people do on Pink Shirt Day?", options: ["*They wear pink to say no to bullying.", "They buy new shirts.", "They don't use phones."] },
      { q: "What should you NOT do if you see cyberbullying?", options: ["*Share the messages", "Tell an adult", "Send a kind message"] },
      { q: "What does the writer say to people who are bullied?", options: ["*It isn't your fault.", "Be quiet about it.", "Delete all your apps."] }
    ],
    vocab: [
      ["secondary school", "a school for students from about 11 to 18"],
      ["call someone names", "say unkind words about someone"],
      ["dozens", "a lot (a dozen is twelve)"],
      ["bully", "a person who hurts or frightens weaker people"],
      ["stand up for", "help and support someone"],
      ["victim", "a person who is hurt by someone"],
      ["hero", "a brave person who helps others"],
      ["fault", "when something bad is because of you"]
    ],
    gaps: [
      "In 2007, a new boy [started](start) at the school.",
      "Some students [laughed](laugh) at him.",
      "David and Travis [bought](buy) dozens of pink shirts.",
      "Hundreds of students [came](come) to school in pink.",
      "Every year, people [wear](wear) pink on Pink Shirt Day.",
      "[Don't share/Do not share](not share) unkind messages.",
      "[Send](send) a kind message to the person.",
      "Bullies often [stop](stop) when others stand up for the victim.",
      "It [isn't/is not](not be) your fault."
    ],
    writing: "Write a message for a poster for Pink Shirt Day at your school (50 to 80 words). Tell students what they can do to stop bullying online and at school."
  },
  {
    id: "cyberbullying-b1",
    audio: "audio/uk/cyberbullying-b1.mp3",
    audioUS: "audio/us/cyberbullying-b1.mp3",
    title: "Stop Cyberbullying",
    level: "B1",
    topic: "Friends & Feelings",
    grammar: ["Present Perfect", "Conditionals", "Past Simple", "Imperatives"],
    intro: "A 13-year-old girl had an idea: what if your phone asked you to think twice?",
    text: `In 2013, a thirteen-year-old girl from Chicago called Trisha Prabhu read a news story that shocked her. It was about a young girl who had been bullied online for a long time. Trisha couldn't stop thinking about it. 'Why do people post things they would never say to someone's face?' she wondered.

She had a theory. The part of the brain that helps us control our behaviour isn't fully developed until our mid-twenties. Teenagers often act quickly, without thinking about how their words might hurt. So what would happen if they were given a moment to stop and think?

For a school science project, Trisha designed an experiment. When students were about to post an unkind message, a simple question appeared on the screen: 'Are you sure you want to post this?' The results amazed her. Most of the time, the teenagers changed their minds and deleted the message.

Trisha turned her idea into an app called ReThink, which notices hurtful words as people type and gives them a chance to reconsider. Since then, it has been downloaded by people all over the world, and Trisha has become a well-known speaker on online kindness. Her story shows that young people aren't just part of the problem; they can also be part of the solution.

Of course, no app can solve everything. If you ever become a victim of cyberbullying, experts give clear advice. Don't reply, because bullies usually want a reaction. Save the evidence by taking screenshots. Block and report the person on the platform. Most importantly, tell an adult you trust. You haven't done anything wrong, and you don't have to deal with it alone.

And if you see someone else being targeted, remember that you have more power than you think. A private message of support or a decision not to share a cruel post can make a real difference.

Before you post your next comment, try Trisha's question: are you sure you want to post this?`,
    questions: [
      { q: "What made Trisha start thinking about cyberbullying?", options: ["*A news story about a girl who was bullied online", "Her own experience at school", "A film she watched"] },
      { q: "What was Trisha's theory?", options: ["*Teenagers often act without thinking because their brains are still developing.", "Teenagers are crueller than adults.", "Phones make people angry."] },
      { q: "What appeared on the screen in Trisha's experiment?", options: ["*A question asking if they were sure", "A warning from the police", "A photo of the victim"] },
      { q: "What did most teenagers do after seeing the question?", options: ["*They changed their minds.", "They posted the message anyway.", "They turned off their phones."] },
      { q: "What does the ReThink app do?", options: ["*It notices hurtful words and asks people to reconsider.", "It blocks all messages.", "It reports bullies to the police."] },
      { q: "What does Trisha's story show about young people?", options: ["*They can be part of the solution.", "They are always the problem.", "They don't care about others."] },
      { q: "Why shouldn't you reply to a bully?", options: ["*Bullies usually want a reaction.", "It's too expensive.", "You might lose your phone."] },
      { q: "Why should you take screenshots?", options: ["*To save the evidence", "To share them with friends", "To post them online"] },
      { q: "What is the most important piece of advice?", options: ["*Tell an adult you trust.", "Delete your account.", "Ignore it completely."] },
      { q: "How can you help someone who is being targeted?", options: ["*Send a private message of support and don't share cruel posts", "Post their name online", "Laugh with everyone else"] }
    ],
    vocab: [
      ["shock", "surprise and upset someone"],
      ["to someone's face", "directly, when you are with the person"],
      ["theory", "an idea that tries to explain something"],
      ["develop", "grow and change"],
      ["reconsider", "think again about a decision"],
      ["platform", "a website or app where people share things"],
      ["target", "choose someone to attack or criticise"],
      ["cruel", "deliberately causing pain or sadness"]
    ],
    gaps: [
      "In 2013, Trisha [read](read) a news story that shocked her.",
      "The girl [had been bullied](bully) online for a long time.",
      "What would happen if teenagers [were given](give) a moment to think?",
      "The app [has been downloaded](download) by people all over the world.",
      "Trisha [has become/'s become](become) a well-known speaker.",
      "If you [become](become) a victim, tell an adult you trust.",
      "If I [saw](see) a cruel post, I wouldn't share it.",
      "[Don't reply/Do not reply](not reply) to the bully.",
      "You [haven't done/have not done](not do) anything wrong."
    ],
    writing: "Write a short article for your school website (100 to 130 words): 'Think before you post'. Explain what cyberbullying is and give three pieces of advice for students."
  },
  {
    id: "cyberbullying-b2",
    audio: "audio/uk/cyberbullying-b2.mp3",
    audioUS: "audio/us/cyberbullying-b2.mp3",
    title: "Stop Cyberbullying",
    level: "B2",
    topic: "Friends & Feelings",
    grammar: ["Present Perfect", "Passive", "Conditionals", "Articles"],
    intro: "Why do so many people watch and do nothing, and what turns a bystander into an upstander?",
    text: `In 2007, on the first day of term at a secondary school in Nova Scotia, Canada, a younger student arrived wearing a pink shirt and was mocked for it. Two older pupils, David Shepherd and Travis Price, decided they had seen enough. That evening, they bought dozens of pink shirts from a discount store and spread the word online. The next morning, hundreds of students turned up in pink, and the harassment stopped. Their response grew into Pink Shirt Day, now marked in many countries every year.

What makes the story so powerful is not its scale but its rarity. Research on bullying, both offline and online, consistently shows that most incidents have witnesses, and that in the majority of cases those witnesses do nothing. Psychologists have long studied this 'bystander effect'. When many people see a problem, each individual feels less personally responsible, assuming that someone else will act. Online, the effect can be magnified: a cruel post may be seen by hundreds of classmates, each scrolling past in the belief that it isn't their business.

Yet research also suggests that bystanders hold remarkable power. Studies of school playgrounds have found that when a peer intervenes, bullying often stops within seconds. The key is that intervention doesn't have to be heroic. Refusing to share or 'like' a hurtful post, sending a private message of support, reporting content to the platform or telling a trusted adult are all forms of what campaigners call being an 'upstander'.

Technology companies have begun to take a similar approach, using design rather than punishment. Some platforms now display a prompt when users are about to post something that may be offensive, asking them to reconsider. The idea echoes an experiment by Trisha Prabhu, who, at the age of thirteen, found that most teenagers who were shown such a message chose not to post. Had she not tested her hunch in a school science project, one of the simplest tools against online cruelty might never have been developed.

None of this places the responsibility on victims, who should never be made to feel that what is happening is their fault. Nor does it replace the role of schools, parents and, where necessary, the law. But it does suggest that the culture of a class chat is shaped by everyone in it. If even a few people make it clear that cruelty isn't funny, the audience a bully depends on begins to disappear.

The question, then, is not only 'What would I do if it happened to me?' but 'What will I do when I see it happening to someone else?'`,
    questions: [
      { q: "How did David Shepherd and Travis Price respond to the bullying?", options: ["*They got hundreds of students to wear pink.", "They reported the bullies to the police.", "They changed schools."] },
      { q: "Why does the writer describe the story as powerful?", options: ["*Because such action by witnesses is rare", "Because it involved a famous school", "Because it was reported on TV"] },
      { q: "What does research show about most bullying incidents?", options: ["*There are witnesses who usually do nothing.", "Nobody sees them.", "Teachers always stop them."] },
      { q: "What is the 'bystander effect'?", options: ["*Feeling less responsible when many others are present", "Becoming a bully yourself", "Being afraid of large groups"] },
      { q: "Why can the bystander effect be stronger online?", options: ["*Many people see a post and assume it isn't their business.", "Online posts disappear quickly.", "Adults can't read online messages."] },
      { q: "What happens on playgrounds when a peer intervenes?", options: ["*Bullying often stops within seconds.", "The bullying gets worse.", "Teachers punish everyone."] },
      { q: "Which is NOT given as an example of being an upstander?", options: ["*Posting the bully's address", "Refusing to share a hurtful post", "Sending a private message of support"] },
      { q: "How are some technology companies tackling the problem?", options: ["*With prompts asking users to reconsider", "By banning all teenagers", "By deleting all comments"] },
      { q: "What did Trisha Prabhu's experiment show?", options: ["*Most teenagers chose not to post when prompted.", "Teenagers ignored the warnings.", "Apps cannot change behaviour."] },
      { q: "What does the writer say about victims?", options: ["*They should never be made to feel it's their fault.", "They should solve the problem themselves.", "They should leave social media."] },
      { q: "What happens when a few people show that cruelty isn't funny?", options: ["*The bully loses their audience.", "The bully becomes more popular.", "Nothing changes."] },
      { q: "What is the purpose of the final question?", options: ["*To make readers think about their role as witnesses", "To test readers' knowledge", "To introduce a new topic"] }
    ],
    vocab: [
      ["mock", "laugh at someone in an unkind way"],
      ["spread the word", "tell many people about something"],
      ["harassment", "behaviour that repeatedly upsets or threatens someone"],
      ["rarity", "something that doesn't happen often"],
      ["witness", "a person who sees something happen"],
      ["magnify", "make something bigger or stronger"],
      ["intervene", "become involved to stop something bad"],
      ["prompt", "a message on a screen that asks you to do something"],
      ["hunch", "an idea that you feel is true but can't yet prove"],
      ["upstander", "a person who acts to help when they see something wrong"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "A younger student [was mocked](mock) for wearing a pink shirt.",
      "Psychologists [have long studied/'ve long studied](long / study) the bystander effect.",
      "The harassment stopped after hundreds of students [had turned/'d turned](turn) up in pink.",
      "Had she not tested her hunch, the tool [might never have been developed](might / never / develop).",
      "If more people [intervened](intervene), bullying would stop sooner.",
      "Victims should never [be made](make) to feel it's their fault.",
      "The culture of a class chat [is shaped](shape) by everyone in it.",
      "[–](a / the / –) Cruelty isn't funny, and [the](a / the / –) audience a bully depends on can disappear.",
      "Most people are used to [scrolling](scroll) past unkind comments.",
      "The more people speak up, the [easier](easy) it becomes for others."
    ],
    writing: "Write an essay (150 to 200 words): 'Bystanders are as responsible as bullies.' Do you agree? Use ideas from the text and include at least one third or mixed conditional."
  },
  {
    id: "easter-a1",
    audio: "audio/uk/easter-a1.mp3",
    audioUS: "audio/us/easter-a1.mp3",
    title: "Easter",
    level: "A1",
    topic: "Celebrations & Culture",
    grammar: ["Present Simple", "Present Continuous", "There is / There are"],
    intro: "Painted eggs, chocolate eggs and a funny animal from Australia.",
    text: `Easter is in spring. It's on a Sunday in March or April. There are eggs everywhere!

Kája lives in a village in the Czech Republic. Today she is painting eggs with her grandma. Her eggs are red, yellow and green. They are beautiful. In Czech, people call these eggs kraslice.

Kája's English friend Tom lives in York. On Easter Sunday, he looks for chocolate eggs in the garden. His dad hides them under trees and flowers. Tom finds twelve eggs!

Why eggs? An egg is a sign of new life. In spring, there are baby animals and new flowers.

In many countries, a rabbit brings the eggs. But in Australia, it's a bilby. A bilby is a small animal with very big ears.

Do you like Easter?`,
    questions: [
      { q: "When is Easter?", options: ["*In spring", "In winter", "In summer"] },
      { q: "What day is Easter on?", options: ["*Sunday", "Monday", "Friday"] },
      { q: "What is Kája doing today?", options: ["*Painting eggs", "Eating eggs", "Looking for eggs"] },
      { q: "What colours are Kája's eggs?", options: ["*Red, yellow and green", "Blue and white", "Black and brown"] },
      { q: "Where does Tom live?", options: ["*In York", "In Prague", "In Australia"] },
      { q: "Where does Tom's dad hide the eggs?", options: ["*Under trees and flowers", "In the kitchen", "In a box"] },
      { q: "What is an egg a sign of?", options: ["*New life", "Money", "Winter"] },
      { q: "What is a bilby?", options: ["*A small animal with big ears", "A chocolate egg", "A bird"] }
    ],
    vocab: [
      ["spring", "the season after winter"],
      ["village", "a very small town"],
      ["paint", "put colour on something with a brush"],
      ["hide", "put something where people can't see it"],
      ["sign", "something that shows an idea"],
      ["ear", "you hear with it"]
    ],
    gapBank: true,
    gaps: [
      "Easter [is](be) in spring.",
      "Kája [is painting/'s painting](paint) eggs today.",
      "Kája's grandma [helps](help) her.",
      "Tom's dad [hides](hide) the eggs in the garden.",
      "Tom [finds](find) twelve eggs.",
      "[There are](there / be) baby animals in spring.",
      "A bilby [has](have) very big ears."
    ],
    writing: "Write 4 to 6 sentences about spring. What do you like about spring? What do you do at Easter?"
  },
  {
    id: "easter-a2",
    audio: "audio/uk/easter-a2.mp3",
    audioUS: "audio/us/easter-a2.mp3",
    title: "Easter",
    level: "A2",
    topic: "Celebrations & Culture",
    grammar: ["Present Simple", "Present Continuous", "Past Simple", "Comparatives & Superlatives"],
    intro: "Water fights, little witches and an egg race: Easter in different countries.",
    text: `Easter is a Christian festival, but it is also a spring festival full of fun traditions. Its date changes every year. It's always on a Sunday between 22 March and 25 April. It comes after the first full moon of spring.

In the Czech Republic, people paint eggs and bake a cake in the shape of a lamb. On Easter Monday, boys go from house to house with a pomlázka. It's a kind of whip from young willow sticks. The boys sing a song, and girls give them painted eggs or sweets.

In Poland, Easter Monday is wet! Children throw water at each other in the streets. It's a big water fight, and everybody laughs.

In Sweden, children dress up as little Easter witches. They wear old clothes and paint red cheeks on their faces. Then they visit their neighbours and give them pictures. They get sweets in return.

In the USA, there's a famous egg race at the White House. Children push eggs across the grass with big spoons. It started in 1878!

And in Australia, rabbits are a big problem for farmers. So many people buy chocolate bilbies, not chocolate bunnies.

Which tradition do you like best?`,
    questions: [
      { q: "Why is Easter on a different date every year?", options: ["*It comes after the first full moon of spring.", "Every country chooses a date.", "It's always on the last Sunday of March."] },
      { q: "What cake do Czech people bake?", options: ["*A cake in the shape of a lamb", "A chocolate egg cake", "A cake with candles"] },
      { q: "What is a pomlázka made from?", options: ["*Young willow sticks", "Paper", "Chocolate"] },
      { q: "What do girls give the boys?", options: ["*Painted eggs or sweets", "Money", "Flowers"] },
      { q: "What happens in Poland on Easter Monday?", options: ["*Children throw water at each other.", "Children paint eggs.", "Children go to school."] },
      { q: "What do Swedish children dress up as?", options: ["*Easter witches", "Rabbits", "Chicks"] },
      { q: "What do the Swedish children give their neighbours?", options: ["*Pictures", "Eggs", "Cakes"] },
      { q: "What do children do at the White House?", options: ["*They push eggs with spoons.", "They throw eggs.", "They paint eggs."] },
      { q: "When did the White House egg race start?", options: ["*In 1878", "In 1978", "In 1778"] },
      { q: "Why do many Australians buy chocolate bilbies?", options: ["*Rabbits are a problem for farmers.", "Bilbies are cheaper.", "Children don't like rabbits."] }
    ],
    vocab: [
      ["full moon", "the moon when it looks like a complete circle"],
      ["lamb", "a baby sheep"],
      ["whip", "a long, thin stick or rope"],
      ["willow", "a tree with long, thin branches"],
      ["cheek", "the side of your face under your eye"],
      ["neighbour", "someone who lives near you"],
      ["in return", "as a thank you for something"],
      ["farmer", "a person who has animals or grows food"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Easter [is](be) always on a Sunday.",
      "Czech people [bake](bake) a cake in the shape of a lamb.",
      "On Easter Monday, boys [go](go) from house to house.",
      "Look! The children [are throwing/'re throwing](throw) water at each other.",
      "The egg race at the White House [started](start) in 1878.",
      "Last year, I [painted](paint) ten eggs.",
      "Which tradition is [the funniest](funny)?",
      "There's a famous egg race at [the](a / the / –) White House.",
      "I [am going to visit/'m going to visit](visit) my grandma at Easter."
    ],
    writing: "Write an email to a friend in England about Easter in your family (50 to 80 words). What do you eat? What did you do last Easter Monday?"
  },
  {
    id: "easter-b1",
    audio: "audio/uk/easter-b1.mp3",
    audioUS: "audio/us/easter-b1.mp3",
    title: "Easter",
    level: "B1",
    topic: "Celebrations & Culture",
    grammar: ["Past Simple", "Present Perfect", "Past Perfect", "Conditionals"],
    intro: "What do rabbits and eggs have to do with Easter? The answer is two thousand years old.",
    text: `Every spring, shops across Europe fill up with chocolate eggs, fluffy rabbits and yellow chicks. But what do rabbits and eggs have to do with a Christian festival? The answer is a mix of religion, ancient spring celebrations and some clever business ideas.

For Christians, Easter is the most important festival of the year, as it celebrates the day when, according to the Bible, Jesus came back to life. Long before Christianity, however, people in many cultures had celebrated the arrival of spring, and the egg, which holds new life inside it, was already a powerful symbol.

There was also a practical reason why eggs became part of Easter. In the Middle Ages, Christians weren't allowed to eat eggs during Lent, the forty days before Easter. Hens didn't stop laying, of course, so by Easter Sunday families had baskets full of eggs. They boiled them, painted them and gave them as presents. In many countries, including Ukraine, Poland and the Czech Republic, decorating eggs has become a real art.

The rabbit, or more exactly the hare, came from Germany. German texts from the 1600s describe an 'Easter hare' that brought eggs to good children. When German families emigrated to America in the 18th century, they took the tradition with them, and the hare slowly turned into the Easter Bunny.

Chocolate eggs arrived much later. The first ones were made in France and Germany in the early 1800s, but they were small and solid. In 1873, the British company Fry's produced the first hollow chocolate egg in Britain, and Cadbury followed two years later. Today, people in the UK buy about 80 million chocolate eggs every Easter.

Have you ever wondered why Easter moves around the calendar? In the year 325, church leaders decided that it should fall on the first Sunday after the first full moon of spring. That's why it can be as early as 22 March or as late as 25 April.

So next time you unwrap a chocolate egg, remember: you're holding about two thousand years of history.`,
    questions: [
      { q: "Why was the egg a symbol even before Christianity?", options: ["*It holds new life inside it.", "It was very expensive.", "It was round like the sun."] },
      { q: "What do Christians celebrate at Easter?", options: ["*The day when Jesus came back to life", "The birth of Jesus", "The end of the harvest"] },
      { q: "Why did families have a lot of eggs at Easter in the Middle Ages?", options: ["*They weren't allowed to eat eggs during Lent.", "Hens laid more eggs in spring.", "They bought them at the market."] },
      { q: "What is Lent?", options: ["*The forty days before Easter", "A kind of Easter cake", "The day after Easter"] },
      { q: "Where does the Easter hare come from?", options: ["*Germany", "Britain", "America"] },
      { q: "How did the hare get to America?", options: ["*German families took the tradition there.", "A chocolate company sent it.", "It appeared in a film."] },
      { q: "What were the first chocolate eggs like?", options: ["*Small and solid", "Big and hollow", "Painted and boiled"] },
      { q: "What did Fry's do in 1873?", options: ["*It made the first hollow chocolate egg in Britain.", "It invented the Easter Bunny.", "It opened a shop in Germany."] },
      { q: "How many chocolate eggs do people in the UK buy every Easter?", options: ["*About 80 million", "About 8 million", "About 800,000"] },
      { q: "Why can Easter fall on different dates?", options: ["*It depends on the first full moon of spring.", "Each church chooses its own date.", "It changed in 1873."] }
    ],
    vocab: [
      ["chick", "a baby chicken"],
      ["ancient", "very, very old"],
      ["symbol", "a thing that represents an idea"],
      ["the Middle Ages", "the time in Europe from about 500 to 1500"],
      ["lay", "(about a bird) produce an egg"],
      ["emigrate", "leave your country to live in another one"],
      ["hollow", "empty inside"],
      ["unwrap", "take the paper off something"]
    ],
    gaps: [
      "People [had celebrated/'d celebrated](celebrate) spring long before Christianity.",
      "Christians [weren't allowed/were not allowed](not allow) to eat eggs during Lent.",
      "Decorating eggs [has become/'s become](become) a real art.",
      "The first chocolate eggs [were made](make) in France and Germany.",
      "[Have you ever wondered](you / ever / wonder) why Easter moves around?",
      "If Easter [falls](fall) in March, the weather is often cold.",
      "If I [had](have) a chocolate egg now, I would eat it immediately.",
      "While we [were painting](paint) eggs, the cat knocked over the water.",
      "Hollow eggs are much [lighter](light) than solid ones."
    ],
    writing: "Write a blog post (100 to 130 words) about how your family celebrates Easter. Describe one tradition and explain where you think it comes from."
  },
  {
    id: "easter-b2",
    audio: "audio/uk/easter-b2.mp3",
    audioUS: "audio/us/easter-b2.mp3",
    title: "Easter",
    level: "B2",
    topic: "Celebrations & Culture",
    grammar: ["Present Perfect", "Past Perfect", "Conditionals", "Articles"],
    intro: "Crime novels, flying pots and a giant omelette: Easter's most surprising traditions.",
    text: `Ask most people what they associate with Easter and they'll probably mention chocolate eggs, bunnies and perhaps a big family lunch. Look a little further, though, and you'll find that communities around the world have come up with some gloriously strange ways of marking the festival.

Take Norway, for instance. Every Easter, thousands of Norwegians head to mountain cabins, where they ski during the day and, curiously, read crime novels in the evenings. Bookshops set up special 'Easter crime' displays, and TV channels show detective series. The tradition is thought to date back to 1923, when a publisher advertised a new crime novel on the front page of a national newspaper. The advert looked so much like a real news story that many readers believed a robbery had actually taken place. The book sold out, and a habit was born.

On the Greek island of Corfu, the morning of Holy Saturday is surprisingly noisy. At eleven o'clock, people throw large clay pots full of water from their balconies, and they smash on the streets below. Some say the custom welcomes spring and the new crops; others believe it chases away bad luck. Either way, the crowds love it.

In Florence, Italy, a tall wooden cart packed with fireworks is pulled through the city by white oxen. During the Easter service, a rocket shaped like a dove shoots along a wire from inside the cathedral and sets the cart alight. If everything goes smoothly, the city can look forward to a good harvest, or so the legend says. The ritual has been performed for hundreds of years.

Meanwhile, in the small French town of Bessières, volunteers crack around fifteen thousand eggs every Easter Monday to cook a giant omelette in a pan four metres wide. It is then shared free with anyone who turns up.

And in Bermuda, Easter means kites. Families build colourful six-sided kites from wood and tissue paper and fly them on Good Friday, filling the sky with colour.

What all these customs have in common is that they bring people together at the end of winter. Had that Norwegian publisher not come up with such a clever advert a century ago, millions of people might now be spending their Easter evenings doing something entirely different. Traditions, it seems, often start by accident, but the ones that survive are those that give people a reason to celebrate side by side.`,
    questions: [
      { q: "What do many Norwegians do in the evenings at Easter?", options: ["*They read crime novels.", "They paint eggs.", "They fly kites."] },
      { q: "Why did readers in 1923 think a crime had happened?", options: ["*An advert looked like a real news story.", "The police announced it on the radio.", "A famous bank had been robbed."] },
      { q: "According to the legend, what does a successful cart explosion in Florence mean?", options: ["*A good harvest", "A cold summer", "A new cathedral"] },
      { q: "What do people in Corfu throw from their balconies?", options: ["*Clay pots full of water", "Chocolate eggs", "Flowers"] },
      { q: "Why do people in Corfu throw the pots?", options: ["*Opinions differ: to welcome spring or to chase away bad luck.", "To clean the streets.", "Because the pots are old and broken."] },
      { q: "What happened to the crime novel advertised in 1923?", options: ["*It sold out.", "It was banned.", "Nobody bought it."] },
      { q: "What pulls the cart through Florence?", options: ["*White oxen", "Horses", "A tractor"] },
      { q: "How is the cart set alight?", options: ["*A dove-shaped rocket flies to it from the cathedral.", "The mayor lights it with a candle.", "Children throw fireworks at it."] },
      { q: "Who can eat the omelette in Bessières?", options: ["*Anyone who comes", "Only the volunteers", "People who buy a ticket"] },
      { q: "How many eggs go into the omelette?", options: ["*About fifteen thousand", "About fifteen hundred", "About fifty thousand"] },
      { q: "What do families in Bermuda do on Good Friday?", options: ["*They fly home-made kites.", "They have a water fight.", "They read detective stories."] },
      { q: "What does the writer conclude?", options: ["*Many traditions begin by chance, but they last because they bring people together.", "Most traditions are invented by companies.", "Old traditions are disappearing quickly."] }
    ],
    vocab: [
      ["associate with", "connect one thing with another in your mind"],
      ["gloriously", "in a wonderful, enjoyable way"],
      ["cabin", "a small wooden house, often in the mountains"],
      ["sell out", "be completely sold, with none left"],
      ["smash", "break into many pieces with a loud noise"],
      ["crops", "plants that farmers grow for food"],
      ["alight", "burning; on fire"],
      ["legend", "an old story that may not be true"],
      ["ritual", "something done in the same way every time, often in a ceremony"],
      ["turn up", "arrive somewhere"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "The tradition [is thought](think) to date back to 1923.",
      "Many readers believed a robbery [had taken/'d taken](take) place.",
      "The ritual [has been performed](perform) for hundreds of years.",
      "[Had](have) the publisher not come up with the advert, Easter in Norway might be very different.",
      "If the cart [hadn't exploded/had not exploded](not explode), people [would have worried/'d have worried](worry) about the harvest.",
      "The omelette [is cooked](cook) in a pan four metres wide.",
      "By the time the fireworks started, we [had been waiting/'d been waiting](wait) for two hours.",
      "[The](a / the / –) Greek island of Corfu is famous for [–](a / the / –) flying pots.",
      "Norwegians are used to [reading](read) crime novels at Easter.",
      "The more people come, the [bigger](big) the omelette has to be."
    ],
    writing: "Write an article (150 to 200 words) for an international student magazine about an unusual tradition in your country. Explain how it started and why people still do it. Use at least one passive form and one third conditional."
  },
  {
    id: "esports-a1",
    audio: "audio/uk/esports-a1.mp3",
    audioUS: "audio/us/esports-a1.mp3",
    title: "E-sports as a Career",
    level: "A1",
    topic: "Technology & Life",
    grammar: ["Present Simple", "Present Continuous", "Imperatives"],
    intro: "Can you play video games as a job? Some people do!",
    text: `Jakub is thirteen, and he loves video games. He plays for one hour every day after school. His dream? He wants to be an e-sports player.

What is e-sports? It's video game competitions. Players play in teams, and they try to win big prizes. Some competitions are in big stadiums. Thousands of fans watch in the stadium, and millions watch online.

Top players practise for eight or ten hours every day. It's a real job! But it's not easy. Only a few players are good enough.

Good players also do sport, eat well and sleep a lot. Their eyes and hands need a rest.

Right now, Jakub isn't playing. He is doing his homework. Then he is going to play football with his friends. Smart player!`,
    questions: [
      { q: "How old is Jakub?", options: ["*Thirteen", "Ten", "Fifteen"] },
      { q: "How long does Jakub play every day?", options: ["*One hour", "Ten hours", "Five minutes"] },
      { q: "What is e-sports?", options: ["*Video game competitions", "Football on TV", "A sports shop"] },
      { q: "Where are some competitions?", options: ["*In big stadiums", "At school", "In parks"] },
      { q: "How many people watch online?", options: ["*Millions", "Ten", "A hundred"] },
      { q: "How long do top players practise every day?", options: ["*Eight or ten hours", "One hour", "Twenty hours"] },
      { q: "What do good players also do?", options: ["*Sport, eat well and sleep", "Play all night", "Eat sweets"] },
      { q: "What is Jakub doing right now?", options: ["*His homework", "Playing a game", "Watching a competition"] }
    ],
    vocab: [
      ["dream", "something you really want in the future"],
      ["competition", "an event where people try to win"],
      ["prize", "something you get when you win"],
      ["stadium", "a very big place for sport and concerts"],
      ["fan", "a person who loves a team, a sport or a star"],
      ["practise", "do something again and again to get better"]
    ],
    gapBank: true,
    gaps: [
      "Jakub [loves](love) video games.",
      "Players [play](play) in teams.",
      "Thousands of fans [watch](watch) in the stadium.",
      "Top players [practise](practise) every day.",
      "Right now, Jakub [isn't playing/is not playing](not play).",
      "He [is doing/'s doing](do) his homework.",
      "[Don't play/Do not play](not play) games all night!"
    ],
    writing: "Write 4 to 6 sentences about video games. Do you play? Which games do you like? How long do you play every day?"
  },
  {
    id: "esports-a2",
    audio: "audio/uk/esports-a2.mp3",
    audioUS: "audio/us/esports-a2.mp3",
    title: "E-sports as a Career",
    level: "A2",
    topic: "Technology & Life",
    grammar: ["Past Simple", "Present Simple", "Future", "Comparatives & Superlatives"],
    intro: "Filip went to his first big e-sports final. Now he has a plan.",
    text: `Last summer, my cousin Filip went to an e-sports final in Berlin. Two teams played a video game on a huge stage. Ten thousand fans watched them in the stadium. Millions more watched online. The winners got a big silver cup and a lot of prize money.

"It was louder than a football match!" Filip told me. "Everybody screamed when the players won."

E-sports is a real business today. The best players earn a lot of money, and big companies pay teams to wear their logos. At the Asian Games in 2022, e-sports players even won medals, like athletes.

But it isn't an easy career. Top players practise for eight hours or more every day. They need very fast reactions, and many of them stop playing at about twenty-five. Too much screen time can also hurt your eyes, your back and your wrists.

There are other jobs in e-sports too. Some people are coaches. Some are commentators, and they describe the games for fans. Others organise big events or make videos.

So what is Filip's plan? He is going to study computer science. He still plays games, but only after his homework. "And I go running every morning," he says. "Good players need a healthy body too!"`,
    questions: [
      { q: "Where did Filip go last summer?", options: ["*To an e-sports final in Berlin", "To a football match", "To a computer shop"] },
      { q: "How many fans watched in the stadium?", options: ["*Ten thousand", "One million", "A hundred"] },
      { q: "What did the winners get?", options: ["*A silver cup and prize money", "A new computer", "Free games"] },
      { q: "What did Filip say about the final?", options: ["*It was louder than a football match.", "It was boring.", "It was very quiet."] },
      { q: "Why do companies pay teams?", options: ["*To wear their logos", "To lose games", "To sell tickets"] },
      { q: "What happened at the Asian Games in 2022?", options: ["*E-sports players won medals.", "E-sports was banned.", "Filip played in a team."] },
      { q: "At what age do many top players stop?", options: ["*About twenty-five", "About forty", "About fifteen"] },
      { q: "Which is NOT a problem from too much screen time?", options: ["*Stronger legs", "Hurt eyes", "Back problems"] },
      { q: "What do commentators do?", options: ["*They describe the games for fans.", "They train the players.", "They build computers."] },
      { q: "What is Filip going to study?", options: ["*Computer science", "Sport", "Music"] }
    ],
    vocab: [
      ["final", "the last and most important game of a competition"],
      ["stage", "a high area where people perform"],
      ["logo", "a small picture that shows a company's name"],
      ["athlete", "a person who is very good at sport"],
      ["reaction", "how fast you do something when something happens"],
      ["wrist", "the part of your body between your hand and your arm"],
      ["coach", "a person who trains players"],
      ["commentator", "a person who describes a game as it happens"]
    ],
    gaps: [
      "Last summer, Filip [went](go) to an e-sports final.",
      "Ten thousand fans [watched](watch) the game in the stadium.",
      "The final was [louder](loud) than a football match.",
      "Top players [practise](practise) for eight hours every day.",
      "Many players [stop](stop) at about twenty-five.",
      "Filip [is going to study/'s going to study](study) computer science.",
      "He [doesn't play/does not play](not play) before his homework.",
      "It was [the most exciting](exciting) day of his life.",
      "Too [much](much / many) screen time can hurt your eyes."
    ],
    writing: "Do you want a job in e-sports? Write 50 to 80 words. Which job is the best for you: player, coach, commentator or organiser? Why?"
  },
  {
    id: "esports-b1",
    audio: "audio/uk/esports-b1.mp3",
    audioUS: "audio/us/esports-b1.mp3",
    title: "E-sports as a Career",
    level: "B1",
    topic: "Technology & Life",
    grammar: ["Present Perfect", "Conditionals", "Future", "Passive"],
    intro: "Huge prizes, packed stadiums and very short careers: is professional gaming a real option?",
    text: `If someone had told your grandparents that one day people would fill stadiums to watch other people play video games, they probably would have laughed. Today, e-sports is a global industry. The biggest tournaments are watched by millions of fans online, top teams are sponsored by major brands, and some prize pools have reached tens of millions of dollars. In 2022, e-sports was even included as a medal event at the Asian Games in China.

So could gaming be your future job? For a tiny number of players, the answer is yes. The best professionals become celebrities, with huge numbers of followers and salaries that most people can only dream of. Some universities, especially in the United States, now offer scholarships to talented gamers.

But behind the glamour, the reality is tough. Professional players often train for eight to ten hours a day, six days a week, analysing their own mistakes and studying their opponents. Many live together in 'gaming houses', where the schedule is strict. Because reaction times start to slow down in the mid-twenties, careers are short: many players have already retired by the age they would finish university. Long hours in front of a screen can also lead to back pain, wrist injuries, eye strain and poor sleep, which is why top teams now employ fitness coaches and psychologists.

The good news is that you don't have to be a world-class player to work in e-sports. The industry needs coaches, analysts, commentators, event organisers, video editors, marketing experts and software developers. Many of these jobs require skills that you can learn at school: communication, maths, languages and teamwork.

If you're thinking about a career in gaming, experts suggest keeping your options open. Enjoy playing, but keep studying, look after your health and try different roles, such as organising a school tournament. That way, if the dream of becoming a pro doesn't come true, you'll still have plenty of ways to stay in the game.`,
    questions: [
      { q: "How would the writer's readers' grandparents probably have reacted to e-sports?", options: ["*They would have laughed.", "They would have joined in.", "They would have been angry."] },
      { q: "What happened at the Asian Games in 2022?", options: ["*E-sports was a medal event.", "E-sports was banned.", "The first video game was played."] },
      { q: "What do some American universities offer gamers?", options: ["*Scholarships", "Free consoles", "Jobs as teachers"] },
      { q: "How long do professional players often train?", options: ["*Eight to ten hours a day", "Two hours a day", "Only at weekends"] },
      { q: "What do players do in training, apart from playing?", options: ["*Analyse mistakes and study opponents", "Sell games", "Teach children"] },
      { q: "Why are e-sports careers short?", options: ["*Reaction times start to slow down in the mid-twenties.", "Players get bored.", "Games change every year."] },
      { q: "Why do top teams employ fitness coaches and psychologists?", options: ["*Long screen time can harm players' health.", "Players need to learn new games.", "The law says they must."] },
      { q: "Which job in e-sports is NOT mentioned?", options: ["*Doctor", "Commentator", "Video editor"] },
      { q: "Which school skills are useful in e-sports jobs?", options: ["*Communication, maths, languages and teamwork", "Only computer science", "Only art"] },
      { q: "What do experts advise young people who dream of gaming careers?", options: ["*Keep studying and keep their options open", "Leave school early", "Play as much as possible"] }
    ],
    vocab: [
      ["tournament", "a competition with many games"],
      ["sponsor", "give money to a team in exchange for advertising"],
      ["prize pool", "the total money that winners can get"],
      ["scholarship", "money given to a student to pay for their studies"],
      ["glamour", "the exciting, attractive side of something"],
      ["opponent", "the person or team you play against"],
      ["eye strain", "tired, painful eyes from looking at something too long"],
      ["keep your options open", "avoid deciding too early so you have more choices"]
    ],
    gaps: [
      "The biggest tournaments [are watched](watch) by millions of fans.",
      "Some prize pools [have reached/'ve reached](reach) tens of millions of dollars.",
      "In 2022, e-sports [was included](include) at the Asian Games.",
      "Many players [have already retired/'ve already retired](already retire) by their mid-twenties.",
      "If someone [had told/'d told](tell) my grandparents about e-sports, they would have laughed.",
      "If the dream doesn't come true, you [will still have/'ll still have](still have) other options.",
      "If I [were/was](be) a pro player, I would train every day.",
      "Reaction times get [slower](slow) as you get older.",
      "Players spend [a lot of/lots of](many / a lot of) time in front of a screen."
    ],
    writing: "Write an article for your school magazine (100 to 130 words): 'Should students dream of becoming pro gamers?' Give arguments for and against and your own opinion."
  },
  {
    id: "esports-b2",
    audio: "audio/uk/esports-b2.mp3",
    audioUS: "audio/us/esports-b2.mp3",
    title: "E-sports as a Career",
    level: "B2",
    topic: "Technology & Life",
    grammar: ["Passive", "Present Perfect", "Conditionals", "Articles"],
    intro: "Is competitive gaming a real sport? The arguments on both sides.",
    text: `When e-sports was included as a medal event at the 2022 Asian Games in Hangzhou, it marked a remarkable shift. Only two decades earlier, competitive gaming had been a niche hobby, played in bedrooms and internet cafés. Now it was sharing a stage with athletics and swimming. The decision reignited an argument that has divided fans, athletes and officials for years: is e-sports really a sport?

Those who say yes point to the extraordinary demands placed on players. Top professionals can make several hundred precise actions per minute, often with split-second timing, while constantly reading the strategy of their opponents. Studies of players during matches have recorded heart rates comparable to those of some traditional athletes under pressure. Like footballers, e-sports teams train for many hours a day, work with coaches and analysts, and travel the world for tournaments watched by audiences that rival major sporting events. If chess, which involves almost no physical effort, can be recognised as a sport by the International Olympic Committee, why not e-sports?

Sceptics are unconvinced. For them, sport requires significant physical exertion, and sitting in a chair, however intensely, doesn't qualify. They also raise a practical objection: unlike football or tennis, every major e-sport is owned by a private company, which can change the rules, update the game or simply shut it down. A sport whose very existence depends on a business decision, they argue, is fundamentally different from one that belongs to everyone. Others worry about the message it sends to young people at a time when many already spend too long in front of screens.

Interestingly, the players themselves often care less about the label than about the conditions. Careers are short, with many professionals retiring in their mid-twenties as their reaction times begin to slow. Burnout, repetitive strain injuries and poor sleep are common, which is why leading teams have started employing physiotherapists, nutritionists and sports psychologists, exactly as football clubs do. Had the industry taken these risks seriously earlier, some talented players might have enjoyed longer careers.

Perhaps the question 'Is it a sport?' matters less than 'Is it worth doing well?' For the millions who watch and play, the answer is clearly yes. For anyone considering it as a career, the wisest approach may be to treat it like any other competitive field: train hard, protect your health, build skills that will be valuable outside the game, and have a plan for the day the final match ends.`,
    questions: [
      { q: "Why was the 2022 Asian Games significant for e-sports?", options: ["*E-sports was a medal event for the first time at such a major event.", "E-sports was banned there.", "It was the first e-sports tournament ever."] },
      { q: "What did competitive gaming look like two decades earlier?", options: ["*A niche hobby played in bedrooms and cafés", "A major Olympic sport", "A professional career for millions"] },
      { q: "What evidence do supporters give about players' heart rates?", options: ["*They can be similar to traditional athletes' under pressure.", "They are lower than normal.", "They are never measured."] },
      { q: "Why do supporters mention chess?", options: ["*It is recognised as a sport despite little physical effort.", "Many e-sports players also play chess.", "Chess is a video game."] },
      { q: "What is the sceptics' main definition of sport?", options: ["*It requires significant physical exertion.", "It must be played outside.", "It must be watched on TV."] },
      { q: "What practical objection do sceptics raise?", options: ["*Each e-sport is owned by a private company.", "E-sports are too expensive to watch.", "Players are too young."] },
      { q: "Why does ownership by a company matter to sceptics?", options: ["*The company can change or end the game.", "Companies don't pay players.", "Companies don't allow fans."] },
      { q: "What do players often care about more than the label?", options: ["*Their working conditions", "Winning medals", "Becoming famous"] },
      { q: "Why have leading teams hired physiotherapists and psychologists?", options: ["*To deal with injuries, burnout and stress", "To attract sponsors", "To design new games"] },
      { q: "What does the writer suggest might have happened if the industry had acted earlier?", options: ["*Some players might have had longer careers.", "E-sports would be an Olympic sport.", "Fewer people would watch."] },
      { q: "Which question does the writer think matters more?", options: ["*Is it worth doing well?", "Is it a sport?", "Is it profitable?"] },
      { q: "What is the writer's advice for those considering an e-sports career?", options: ["*Treat it like any competitive field and plan for the future.", "Give up school to focus on gaming.", "Avoid e-sports completely."] }
    ],
    vocab: [
      ["niche", "interesting to only a small number of people"],
      ["reignite", "make an argument or feeling start again"],
      ["split-second", "extremely fast"],
      ["rival", "be as good or as big as something else"],
      ["sceptic", "a person who doubts that something is true"],
      ["exertion", "physical or mental effort"],
      ["objection", "a reason for disagreeing"],
      ["fundamentally", "in a basic and important way"],
      ["burnout", "extreme tiredness caused by working too hard for too long"],
      ["repetitive strain injury", "pain caused by doing the same movement again and again"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "E-sports [was included](include) as a medal event in 2022.",
      "Only two decades earlier, competitive gaming [had been/'d been](be) a niche hobby.",
      "The question [has divided/'s divided](divide) fans for years.",
      "Had the industry taken these risks seriously, some players [might have enjoyed](might / enjoy) longer careers.",
      "If chess [can](can) be recognised as a sport, why not e-sports?",
      "Tournaments [are watched](watch) by audiences that rival major sporting events.",
      "Leading teams [have started/'ve started](start) employing physiotherapists.",
      "[–](a / the / –) Burnout is common among [–](a / the / –) professional players.",
      "Players are used to [training](train) for many hours a day.",
      "The older players get, the [slower](slow) their reactions become."
    ],
    writing: "Write an opinion essay (150 to 200 words): 'E-sports should be part of the Olympic Games.' Use arguments from the text and include at least one third or mixed conditional."
  },
  {
    id: "fashion-a1",
    audio: "audio/uk/fashion-a1.mp3",
    audioUS: "audio/us/fashion-a1.mp3",
    title: "Fast vs Slow Fashion",
    level: "A1",
    topic: "Environment",
    grammar: ["Present Simple", "There is / There are", "Imperatives"],
    intro: "Where does your old T-shirt go?",
    text: `Lena buys a new T-shirt. It's only five euros. She wears it two times. Then she doesn't like it any more. She puts it in a clothes bin.

Where does the T-shirt go? It goes on a big ship to Ghana, in Africa. In a big market there, people sell old clothes from Europe. But there are too many clothes. Every week, about fifteen million old clothes arrive in Ghana! Nobody wants a lot of them.

Some old clothes go into the sea. On some beaches, there are mountains of clothes in the sand. Volunteers clean the beaches, but it's very hard work.

What can we do? Buy fewer clothes. Buy good clothes and wear them a lot. Swap clothes with your friends. This is slow fashion!`,
    questions: [
      { q: "How much is Lena's T-shirt?", options: ["*Five euros", "Fifty euros", "Fifteen euros"] },
      { q: "How many times does Lena wear it?", options: ["*Two times", "Ten times", "Every day"] },
      { q: "Where does Lena put the T-shirt?", options: ["*In a clothes bin", "In the sea", "In her bag"] },
      { q: "Where does the T-shirt go?", options: ["*To Ghana", "To a shop in Europe", "To Lena's friend"] },
      { q: "How many old clothes arrive in Ghana every week?", options: ["*About fifteen million", "About fifteen thousand", "About fifty"] },
      { q: "What is on some beaches?", options: ["*Mountains of clothes", "Big ships", "Clothes shops"] },
      { q: "Who cleans the beaches?", options: ["*Volunteers", "Lena", "Tourists"] },
      { q: "Which is slow fashion?", options: ["*Swapping clothes with friends", "Buying a new T-shirt every week", "Wearing clothes two times"] }
    ],
    vocab: [
      ["wear", "have clothes on your body"],
      ["bin", "a container for things you don't want"],
      ["ship", "a big boat"],
      ["arrive", "come to a place"],
      ["volunteer", "a person who works for free to help"],
      ["swap", "give something and get something different back"]
    ],
    gapBank: true,
    gaps: [
      "Lena [buys](buy) a new T-shirt.",
      "She [wears](wear) it two times.",
      "She [doesn't like/does not like](not like) it any more.",
      "[There are](there / be) too many old clothes in Ghana.",
      "Volunteers [clean](clean) the beaches.",
      "[Buy](buy) fewer clothes.",
      "[Swap](swap) clothes with your friends."
    ],
    writing: "Write 4 to 6 sentences about your clothes. What is your favourite piece of clothing? How old is it? What do you do with old clothes?"
  },
  {
    id: "fashion-a2",
    audio: "audio/uk/fashion-a2.mp3",
    audioUS: "audio/us/fashion-a2.mp3",
    title: "Fast vs Slow Fashion",
    level: "A2",
    topic: "Environment",
    grammar: ["Present Simple", "Past Simple", "Comparatives & Superlatives", "Countability"],
    intro: "Cheap clothes, a big market in Ghana and a school clothes swap.",
    text: `What's the difference between fast fashion and slow fashion? Fast fashion is cheap clothes that companies make very quickly. New styles come into the shops every week. Slow fashion means buying fewer, better clothes and wearing them for a long time.

Fast fashion has a big problem. Today, the world makes about twice as many clothes as in the year 2000. Many of them contain plastic. People wear them a few times, and then they throw them away or give them away.

A lot of old clothes from Europe and the USA go to Ghana, in West Africa. About fifteen million pieces arrive there every week. Traders at the huge Kantamanto market in Accra sell many of them. But about forty per cent are rubbish. Some end up in the sea, and the waves bring them back to the beaches. In the sand, the old clothes look like long tentacles.

In 2024, a group of volunteers spent four hours on a beach in Accra. They collected twenty tonnes of rubbish!

Last month, our class decided to try slow fashion. We organised a clothes swap at school. Everybody brought clothes they didn't wear any more. I took home a great jacket, and it was free!

How many clothes do you really need?`,
    questions: [
      { q: "What is fast fashion?", options: ["*Cheap clothes that companies make very quickly", "Clothes for running", "Old clothes from markets"] },
      { q: "What does slow fashion mean?", options: ["*Buying fewer, better clothes and wearing them for a long time", "Buying clothes online", "Wearing clothes only once"] },
      { q: "How is clothes production different from the year 2000?", options: ["*The world makes about twice as many clothes.", "The world makes fewer clothes.", "It's the same."] },
      { q: "What do many fast fashion clothes contain?", options: ["*Plastic", "Wood", "Paper"] },
      { q: "Where is Kantamanto market?", options: ["*In Accra, Ghana", "In London", "In the USA"] },
      { q: "How much of the clothing in Ghana is rubbish?", options: ["*About forty per cent", "About four per cent", "All of it"] },
      { q: "How do old clothes come back to the beaches?", options: ["*The waves bring them back.", "Tourists leave them there.", "Ships bring them."] },
      { q: "What did the volunteers collect in four hours?", options: ["*Twenty tonnes of rubbish", "Twenty old jackets", "Two tonnes of fish"] },
      { q: "What did the writer's class organise?", options: ["*A clothes swap", "A fashion show", "A beach clean"] },
      { q: "How much did the writer's new jacket cost?", options: ["*Nothing", "Five euros", "Twenty euros"] }
    ],
    vocab: [
      ["style", "a particular design of clothes"],
      ["throw away", "put something in the bin"],
      ["piece", "one thing, for example one shirt"],
      ["trader", "a person who buys and sells things"],
      ["huge", "very big"],
      ["end up", "finally be in a place"],
      ["tentacle", "a long, thin arm of an animal like an octopus"],
      ["organise", "plan and prepare something"]
    ],
    gaps: [
      "New styles [come](come) into the shops every week.",
      "People [throw](throw) clothes away after a few weeks.",
      "Traders [sell](sell) many of the old clothes.",
      "In 2024, the volunteers [collected](collect) twenty tonnes of rubbish.",
      "Our class [organised](organise) a clothes swap.",
      "Everybody [brought](bring) old clothes.",
      "Slow fashion clothes are often [better](good) than fast fashion clothes.",
      "How [many](much / many) clothes do you really need?",
      "There is too [much](much / many) rubbish on the beach."
    ],
    writing: "Write a poster text for a clothes swap at your school (50 to 80 words). When and where is it? What can people bring? Why is it a good idea?"
  },
  {
    id: "fashion-b1",
    audio: "audio/uk/fashion-b1.mp3",
    audioUS: "audio/us/fashion-b1.mp3",
    title: "Fast vs Slow Fashion",
    level: "B1",
    topic: "Environment",
    grammar: ["Present Perfect", "Passive", "Conditionals", "Countability"],
    intro: "Your old T-shirt may travel further than you have. Where do unwanted clothes really go?",
    text: `Have you ever bought a T-shirt, worn it twice and then forgotten about it? You're not alone. Over the last twenty-five years, the amount of clothing produced around the world has roughly doubled, while the time we keep each item has fallen. This is the world of fast fashion: cheap clothes, new collections every few weeks and a constant feeling that we need something new.

But what happens to the clothes we no longer want? Many people put them in donation bins, believing they'll go to someone in need. Some of them do, but huge numbers are sold abroad. One of the biggest destinations is Ghana, in West Africa. According to the Or Foundation, a charity in Accra, around fifteen million second-hand garments arrive there every week.

Most of them end up at Kantamanto, one of the largest second-hand clothing markets in the world, where about thirty thousand people buy, repair and resell clothes. Traders buy large bales without knowing exactly what's inside. Unfortunately, about forty per cent of what arrives is too damaged or too poor in quality to sell. It's thrown away, and much of it ends up on open dumps or in the ocean.

The result can be seen on Accra's beaches, where long 'tentacles' of tangled clothes are buried in the sand. Volunteers have organised beach cleans to tackle the problem. During one recent clean, a group collected twenty tonnes of waste in just four hours. Fish and turtles are affected too: local fishermen say they have to go further out to sea to find fish.

So what's the alternative? Slow fashion means buying less, choosing better quality and making clothes last. If everyone wore their clothes for twice as long, the waste would be dramatically reduced. Before you buy something, try the '30 wears test': ask yourself whether you'll really wear it at least thirty times. Repair what you can, swap with friends and shop second-hand.

Next time you're tempted by a bargain, remember that cheap clothes often have a very expensive journey.`,
    questions: [
      { q: "What has happened to clothing production over the last twenty-five years?", options: ["*It has roughly doubled.", "It has fallen.", "It has stayed the same."] },
      { q: "What do many people believe about donation bins?", options: ["*The clothes will go to people in need.", "The clothes will be burned.", "The clothes will be sold in fashion shops."] },
      { q: "What is the Or Foundation?", options: ["*A charity in Accra", "A fashion company", "A clothes shop in Europe"] },
      { q: "What happens at Kantamanto?", options: ["*People buy, repair and resell second-hand clothes.", "New clothes are made.", "Clothes are burned."] },
      { q: "Why is buying a bale risky for traders?", options: ["*They don't know exactly what's inside.", "Bales are very heavy.", "Bales are only sold at night."] },
      { q: "What happens to the forty per cent of clothes that can't be sold?", options: ["*They are thrown away.", "They are sent back to Europe.", "They are given to schools."] },
      { q: "What can be seen on Accra's beaches?", options: ["*Long tentacles of clothes in the sand", "New clothes shops", "Fashion shows"] },
      { q: "How have local fishermen been affected?", options: ["*They have to go further out to sea.", "They catch more fish.", "They have stopped fishing."] },
      { q: "What is the '30 wears test'?", options: ["*Asking if you'll wear something at least thirty times", "Wearing new clothes thirty times a month", "Washing clothes thirty times"] },
      { q: "What does the last sentence mean?", options: ["*Cheap clothes can have a high cost for the environment.", "Cheap clothes are expensive to post.", "You should travel to buy clothes."] }
    ],
    vocab: [
      ["roughly", "about; not exactly"],
      ["collection", "a group of new clothes that a company makes for a season"],
      ["donation", "something you give to help others"],
      ["garment", "a piece of clothing"],
      ["bale", "a large, tightly tied pack of clothes or other material"],
      ["dump", "a place where rubbish is left"],
      ["tackle", "try to deal with a problem"],
      ["bargain", "something you buy for a low price"]
    ],
    gaps: [
      "[Have you ever bought](you / ever / buy) a T-shirt and forgotten about it?",
      "The amount of clothing [has roughly doubled](roughly / double).",
      "Fifteen million garments [are sent](send) to Ghana every week.",
      "About forty per cent of the clothes [are thrown](throw) away.",
      "Volunteers [have organised/'ve organised](organise) beach cleans.",
      "If everyone [wore](wear) their clothes for longer, there would be less waste.",
      "If you [repair](repair) your jeans, they will last for years.",
      "There are too [many](much / many) clothes and too [much](much / many) waste.",
      "Second-hand clothes are often [cheaper](cheap) than new ones."
    ],
    writing: "Write an email to your head teacher (100 to 130 words) suggesting a slow fashion project at your school. Explain the problem and give two practical ideas."
  },
  {
    id: "fashion-b2",
    audio: "audio/uk/fashion-b2.mp3",
    audioUS: "audio/us/fashion-b2.mp3",
    title: "Fast vs Slow Fashion",
    level: "B2",
    topic: "Environment",
    grammar: ["Passive", "Present Perfect", "Conditionals", "Articles"],
    intro: "Who is responsible for the mountains of clothing on West Africa's beaches?",
    text: `Walk along certain stretches of beach in Accra, Ghana's capital, and you may find yourself stepping over what look like enormous grey ropes half buried in the sand. Look closer and you'll realise they are clothes: jeans, jumpers and sports shirts, twisted together by the tide into tangled 'tentacles' metres long. Many still carry the labels of well-known European and American high-street brands.

How did they get there? The story begins in our wardrobes. Over the past two decades, global clothing production has roughly doubled, driven by brands that release new styles every few weeks at prices so low that clothes have almost become disposable. When we tire of them, many of us drop them into donation bins with a clear conscience. A fraction are resold locally, but a large proportion are compressed into bales and shipped abroad.

Ghana is one of the world's biggest importers of second-hand clothing. Around fifteen million garments arrive every week, most of them destined for Kantamanto market in Accra, where some thirty thousand people make a living by sorting, repairing, restyling and reselling them. It is, in many ways, a remarkable example of a circular economy. The problem is volume. Because traders buy bales unseen, they have no control over quality, and roughly forty per cent of what they receive cannot be sold. Much of it is dumped, burned or washed by heavy rain into gutters and out to sea, only to be washed back onto the shore.

Environmental groups have also raised concerns about what the clothes are made of. A 2024 Greenpeace investigation found that the vast majority of garments it sampled at dumpsites contained synthetic fibres, essentially plastic, which can take centuries to break down.

Beach cleans by local volunteers have removed tonnes of textiles, but campaigners point out that cleaning up only treats the symptoms. The Or Foundation, a charity based in Accra, argues that brands should take financial responsibility for what happens to their products at the end of their life, a principle known as extended producer responsibility. Had such rules been introduced twenty years ago, the beaches of Accra might look very different today.

None of this means that donating clothes is wrong, or that second-hand trade should stop. But it does suggest that the most effective solution starts long before the donation bin, at the moment we decide whether to buy something at all. Slow fashion is less about what you wear than about how long you wear it.`,
    questions: [
      { q: "What do the 'grey ropes' on Accra's beaches turn out to be?", options: ["*Clothes twisted together by the sea", "Old fishing nets", "Plastic pipes"] },
      { q: "Why does the writer call some clothes 'almost disposable'?", options: ["*They are so cheap that people throw them away easily.", "They fall apart after one wash.", "They are made of paper."] },
      { q: "What happens to most donated clothes, according to the text?", options: ["*A large proportion are shipped abroad.", "They are all given to local people.", "They are recycled into new clothes."] },
      { q: "Why does the writer describe Kantamanto as 'a remarkable example of a circular economy'?", options: ["*Clothes are repaired and given a new life there.", "The market is round.", "All clothes there are new."] },
      { q: "What is the main problem at Kantamanto?", options: ["*The volume of clothes is too large.", "There aren't enough traders.", "The clothes are too expensive."] },
      { q: "Why do traders have no control over quality?", options: ["*They buy bales without seeing what's inside.", "The government chooses the clothes.", "They can't afford good clothes."] },
      { q: "How do unwanted clothes reach the sea?", options: ["*Rain washes them through gutters.", "Ships dump them on purpose.", "Tourists throw them in."] },
      { q: "What did the Greenpeace investigation find?", options: ["*Most sampled clothes contained synthetic fibres.", "Most clothes were made of cotton.", "The clothes came from Africa."] },
      { q: "What do campaigners mean by 'cleaning up only treats the symptoms'?", options: ["*It doesn't solve the cause of the problem.", "It makes volunteers ill.", "It is the best possible solution."] },
      { q: "What is extended producer responsibility?", options: ["*Brands paying for what happens to their products after use", "Producers making clothes last longer", "Customers repairing their own clothes"] },
      { q: "What is the writer's view on donating clothes?", options: ["*It isn't wrong, but the real solution is buying less.", "It should be banned.", "It solves the problem completely."] },
      { q: "What does the final sentence suggest?", options: ["*Keeping clothes for longer matters more than style.", "Slow fashion is about wearing old-fashioned clothes.", "Fashion is not important."] }
    ],
    vocab: [
      ["stretch", "an area of land or water"],
      ["tide", "the regular rise and fall of the sea"],
      ["wardrobe", "a cupboard for clothes; all the clothes you own"],
      ["disposable", "made to be thrown away after use"],
      ["with a clear conscience", "without feeling guilty"],
      ["destined for", "going to a particular place"],
      ["volume", "the amount or number of something"],
      ["gutter", "a channel at the side of a road that takes away rainwater"],
      ["synthetic", "made artificially, not from natural materials"],
      ["symptom", "a sign of a problem, not its cause"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Many garments [are compressed](compress) into bales and shipped abroad.",
      "Global clothing production [has roughly doubled](roughly / double) over the past two decades.",
      "Had such rules [been introduced](introduce) twenty years ago, the beaches might look different.",
      "If brands [paid](pay) for their waste, they would produce less.",
      "By the time the volunteers finished, they [had collected/'d collected](collect) tonnes of textiles.",
      "Tonnes of textiles [have been removed](remove) by local volunteers.",
      "Synthetic fibres can take [–](a / the / –) centuries to break down.",
      "Kantamanto is one of [the](a / the / –) biggest second-hand markets in [the](a / the / –) world.",
      "We're so used to [buying](buy) cheap clothes that we rarely think about it.",
      "The longer you wear your clothes, the [less](little) waste you create."
    ],
    writing: "Write an opinion essay (150 to 200 words): 'Fashion brands, not customers, should pay to solve the problem of clothing waste.' Use evidence from the text and include at least one passive form and one third conditional."
  },
  {
    id: "futurejobs-a1",
    audio: "audio/uk/futurejobs-a1.mp3",
    audioUS: "audio/us/futurejobs-a1.mp3",
    title: "Jobs in the Future",
    level: "A1",
    topic: "Work & Future",
    grammar: ["Present Simple", "Present Continuous", "There is / There are"],
    intro: "It's the year 2045. Meet three people with brand-new jobs.",
    text: `Imagine it's the year 2045. Robots and computers do a lot of jobs. They drive buses and work in shops. But people have new and exciting jobs too!

Meet Sara. She is a drone traffic controller. There are thousands of drones in the sky over her city. They carry food and parcels. Sara watches them on big screens, and she stops crashes.

This is Tom. He is a robot teacher. He doesn't teach children. He teaches robots! He shows them how to be kind and polite to people.

And this is Ana. She is a farmer, but her farm isn't in the country. It's in a tall building in the city. There are vegetables on every floor.

What job do you want in 2045?`,
    questions: [
      { q: "What year is it in the text?", options: ["*2045", "2025", "2054"] },
      { q: "What do robots do in 2045?", options: ["*They drive buses and work in shops.", "They teach children.", "They grow vegetables."] },
      { q: "What do the drones carry?", options: ["*Food and parcels", "People", "Robots"] },
      { q: "Where does Sara watch the drones?", options: ["*On big screens", "From a plane", "From her window"] },
      { q: "What does Sara stop?", options: ["*Crashes", "Buses", "Robots"] },
      { q: "Who does Tom teach?", options: ["*Robots", "Children", "Farmers"] },
      { q: "What does Tom teach them?", options: ["*To be kind and polite", "To drive buses", "To fly"] },
      { q: "Where is Ana's farm?", options: ["*In a tall building in the city", "In the country", "On a boat"] }
    ],
    vocab: [
      ["robot", "a machine that can do work like a person"],
      ["drone", "a small flying machine with no pilot"],
      ["parcel", "a box or package that you send"],
      ["crash", "when two things hit each other"],
      ["polite", "with good manners"],
      ["floor", "one level of a building"]
    ],
    gapBank: true,
    gaps: [
      "Robots [drive](drive) buses.",
      "Sara [watches](watch) the drones on big screens.",
      "She [stops](stop) crashes.",
      "Tom [doesn't teach/does not teach](not teach) children.",
      "[There are](there / be) vegetables on every floor.",
      "Look! A drone [is flying/'s flying](fly) over our school.",
      "Ana's farm [is](be) in a tall building."
    ],
    writing: "Write 4 to 6 sentences. What job do you want? Why? Can a robot do this job?"
  },
  {
    id: "futurejobs-a2",
    audio: "audio/uk/futurejobs-a2.mp3",
    audioUS: "audio/us/futurejobs-a2.mp3",
    title: "Jobs in the Future",
    level: "A2",
    topic: "Work & Future",
    grammar: ["Present Simple", "Present Continuous", "Future", "Comparatives & Superlatives"],
    intro: "AI is changing the world of work. Here are three new jobs that we invented.",
    text: `Computers and robots are getting smarter every year. AI can already write texts, translate languages and make pictures. So what jobs are people going to do in the future? Nobody knows for sure, but here are some ideas.

Some jobs are disappearing. In many supermarkets, you already pay at a machine, not at a checkout. Other jobs are changing. Doctors, for example, use AI to look at X-rays. But patients still want a real person to talk to.

There are new jobs too. Here are three jobs that we invented.

A memory keeper helps old people save their family stories. She records their voices, collects old photos and makes a digital family book.

A digital detox coach helps people who spend too much time online. He takes groups into the mountains for a week with no phones.

A robot vet repairs home robots when they break. People love their robots, so they get very sad when the robots stop working!

AI is good at many things. But it isn't very good at kindness, new ideas or understanding people's feelings. So these skills are very important for your future.

Which new job do you like best?`,
    questions: [
      { q: "What can AI already do?", options: ["*Write texts, translate and make pictures", "Cook dinner and clean the house", "Teach in every school"] },
      { q: "Where do people pay at a machine?", options: ["*In many supermarkets", "At the doctor's", "In the mountains"] },
      { q: "What do doctors use AI for?", options: ["*To look at X-rays", "To talk to patients", "To drive to work"] },
      { q: "What do patients still want?", options: ["*A real person to talk to", "A robot doctor", "More machines"] },
      { q: "Who invented the three new jobs?", options: ["*The writers of the text", "A famous company", "A robot"] },
      { q: "What does a memory keeper make?", options: ["*A digital family book", "A new phone", "A film for the cinema"] },
      { q: "What does a digital detox coach do?", options: ["*Takes people into the mountains with no phones", "Repairs phones", "Sells computers"] },
      { q: "What does a robot vet do?", options: ["*Repairs home robots", "Looks after animals", "Builds new robots"] },
      { q: "Why do people get sad when their robots break?", options: ["*They love their robots.", "Robots are very expensive.", "They can't cook."] },
      { q: "What is AI NOT very good at?", options: ["*Understanding people's feelings", "Translating languages", "Making pictures"] }
    ],
    vocab: [
      ["AI", "computer programs that can think a little like people"],
      ["translate", "change words into a different language"],
      ["disappear", "go away so that people can't see it any more"],
      ["checkout", "the place in a shop where you pay"],
      ["X-ray", "a photo of the inside of your body"],
      ["invent", "make something new for the first time"],
      ["record", "keep sounds or pictures to use later"],
      ["skill", "something that you can do well"]
    ],
    gaps: [
      "Robots [are getting/'re getting](get) smarter every year.",
      "What jobs [are people going to do](people / do) in the future?",
      "Doctors [use](use) AI to look at X-rays.",
      "We [invented](invent) three new jobs.",
      "A memory keeper [collects](collect) old photos.",
      "AI [isn't/is not](not be) very good at kindness.",
      "Kindness is [more important](important) than speed.",
      "Last year, my grandma [told](tell) me lots of family stories.",
      "Which job is [the best](good) for you?"
    ],
    writing: "Invent a new job for the future (50 to 80 words). What is it called? What does the person do every day? Why can't a robot do it?"
  },
  {
    id: "futurejobs-b1",
    audio: "audio/uk/futurejobs-b1.mp3",
    audioUS: "audio/us/futurejobs-b1.mp3",
    title: "Jobs in the Future",
    level: "B1",
    topic: "Work & Future",
    grammar: ["Future", "Present Perfect", "Conditionals", "Passive"],
    intro: "Will AI take your future job? What experts say, and some jobs that may soon exist.",
    text: `Imagine waking up in 2040. Your breakfast has been delivered by drone, your car drives itself and an AI assistant has already planned your day. But what about your job? Will you even have one?

Every big new technology has changed the world of work. When machines arrived in factories two hundred years ago, many workers lost their jobs, but completely new ones appeared, from train drivers to telephone operators. Most experts believe that AI will do the same, only much faster.

According to the World Economic Forum's Future of Jobs Report 2025, around 92 million jobs could disappear worldwide by 2030, while about 170 million new ones may be created. Jobs that involve repeating the same tasks, such as entering data or working at a checkout, are most at risk. Other jobs won't disappear, but they will change. Teachers, doctors and lawyers are already using AI to save time on paperwork, so that they can spend more time with people.

So which new jobs might appear? Here are a few ideas. Some already exist; others are our own guesses.

An AI trainer teaches computer programs to give better, fairer answers. A drone traffic controller makes sure that thousands of delivery drones don't crash into each other above our cities. A digital detox coach helps people who can't put their phones down. And a climate adapter might help towns get ready for floods and heatwaves by planting trees and redesigning streets.

What skills will you need? Interestingly, the most useful ones aren't technical. Employers say they will be looking for creative thinking, curiosity, flexibility and the ability to work well with others: things that machines still find hard.

If you could design your dream job of the future, what would it be? Whatever you choose, remember that many of the jobs you'll do one day haven't been invented yet.`,
    questions: [
      { q: "What happened when machines arrived in factories?", options: ["*Some jobs were lost, but new ones appeared.", "Everybody lost their jobs.", "Nothing changed."] },
      { q: "What do most experts think AI will do?", options: ["*Change work in a similar way, but faster", "Stop all work completely", "Have no effect on jobs"] },
      { q: "How many new jobs may be created by 2030, according to the report?", options: ["*About 170 million", "About 92 million", "About 17 million"] },
      { q: "Which jobs are most at risk?", options: ["*Jobs where people repeat the same tasks", "Jobs where people help others", "Creative jobs"] },
      { q: "How are teachers and doctors using AI?", options: ["*To save time on paperwork", "To replace their students and patients", "To find new jobs"] },
      { q: "What does an AI trainer do?", options: ["*Teaches computer programs to give better answers", "Trains people to use phones", "Repairs robots"] },
      { q: "What does a drone traffic controller do?", options: ["*Stops delivery drones from crashing", "Delivers parcels", "Builds drones"] },
      { q: "How might a climate adapter help towns?", options: ["*By planting trees and redesigning streets", "By selling air conditioners", "By moving towns to the mountains"] },
      { q: "What kind of skills will employers look for?", options: ["*Skills that machines still find hard", "Mainly technical skills", "Only computer skills"] },
      { q: "What does the writer say about the jobs you will do?", options: ["*Many of them don't exist yet.", "They are all well known today.", "They will all be done by robots."] }
    ],
    vocab: [
      ["deliver", "take something to the place where it is needed"],
      ["expert", "someone who knows a lot about a subject"],
      ["at risk", "in danger"],
      ["paperwork", "writing reports, filling in forms and similar work"],
      ["fair", "treating everyone in an equal way"],
      ["heatwave", "a period of very hot weather"],
      ["employer", "a company or person that gives people jobs"],
      ["flexibility", "being able to change easily"]
    ],
    gaps: [
      "Your breakfast [has been delivered](deliver) by drone.",
      "Every big new technology [has changed/'s changed](change) the world of work.",
      "About 170 million new jobs may [be created](create) by 2030.",
      "Some jobs won't disappear, but they [will change/'ll change](change).",
      "If you [could](can) design your dream job, what would it be?",
      "Many future jobs [haven't been invented/have not been invented](not invent) yet.",
      "Teachers [are already using/'re already using](already use) AI.",
      "If robots [do](do) the boring work, people will have more time.",
      "Creative skills are [harder](hard) for machines than repeating tasks."
    ],
    writing: "Write a short article (100 to 130 words) for your school magazine: 'My job in 2040'. Describe the job, say what a normal day will be like and explain why AI can't do it."
  },
  {
    id: "futurejobs-b2",
    audio: "audio/uk/futurejobs-b2.mp3",
    audioUS: "audio/us/futurejobs-b2.mp3",
    title: "Jobs in the Future",
    level: "B2",
    topic: "Work & Future",
    grammar: ["Future", "Passive", "Conditionals", "Past Simple"],
    intro: "From knocker-uppers to deepfake detectives: what history tells us about work in the age of AI.",
    text: `In the early twentieth century, a worker called a 'knocker-upper' walked the streets of British industrial towns before dawn, tapping on bedroom windows with a long stick to wake factory workers in time for their shifts. The job vanished once cheap alarm clocks became widespread. Lamplighters, ice cutters and telephone switchboard operators went the same way. Even the word 'computer' once referred to a person: in the 1950s and 60s, NASA employed teams of women, known as human computers, to carry out by hand the calculations that sent astronauts into space.

History, then, suggests that technology rarely destroys work altogether; instead, it reshapes it. The question is whether artificial intelligence will follow the same pattern. Unlike earlier machines, which mostly replaced muscle, AI can perform tasks that were once thought to require a human brain: writing reports, translating, spotting illnesses on scans and even composing music. Some economists warn that millions of office jobs could be transformed within a decade, and that the change may be faster than anything we have seen before.

Yet there are reasons for optimism. AI tends to automate tasks rather than entire jobs. A doctor who uses AI to spot problems in X-rays is not replaced; she is freed to spend more time with her patients. Meanwhile, entirely new careers are emerging, and many more will follow. Here are a few that may well appear on job sites by the time you leave university.

Synthetic media detectives will investigate whether a viral video or voice recording is genuine or a deepfake. Memory architects will help families turn decades of photos, messages and recordings into interactive life stories. Rewilding managers will turn abandoned car parks and empty offices into green spaces full of wildlife. Human and AI team coaches will help people and machines work together fairly. And as more daily tasks are handled by machines, connection coaches may be needed to make sure that people still spend time with each other.

What do these imaginary jobs have in common? They rely on qualities that AI still struggles with: judgement, empathy, creativity and the ability to earn people's trust. If you're wondering what to study, the safest bet may not be a particular subject but a mindset: being curious, adaptable and willing to keep learning long after you've left school. After all, the knocker-uppers who did best weren't those who clung to their sticks, but those who learned a new trade.`,
    questions: [
      { q: "Why did the job of knocker-upper disappear?", options: ["*Cheap alarm clocks became common.", "Factories closed at night.", "Workers moved to the countryside."] },
      { q: "What lesson does the writer draw from the history of jobs?", options: ["*Technology usually changes work rather than ending it.", "Technology always destroys more jobs than it creates.", "Old jobs always come back."] },
      { q: "What were NASA's 'human computers'?", options: ["*Women who did complex calculations by hand", "The first electronic computers", "Astronauts who trained on computers"] },
      { q: "How is AI different from earlier machines?", options: ["*It can do tasks that seemed to need a human brain.", "It only does physical work.", "It is much cheaper than factory machines."] },
      { q: "What does 'AI tends to automate tasks rather than entire jobs' mean?", options: ["*AI takes over parts of a job, not the whole job.", "AI does every job completely.", "AI can't do any useful work."] },
      { q: "According to the text, how does AI help the doctor?", options: ["*She has more time for patients.", "She no longer needs to see patients.", "She earns less money."] },
      { q: "What would a synthetic media detective do?", options: ["*Check whether videos and recordings are real", "Make films with AI", "Investigate crimes on the street"] },
      { q: "What would a rewilding manager do?", options: ["*Turn empty buildings and car parks into green spaces", "Look after wild animals in zoos", "Manage a team of robots"] },
      { q: "Why might connection coaches be needed?", options: ["*People may spend less time with each other.", "Phones will stop working.", "Machines will need friends."] },
      { q: "What do the imaginary jobs have in common?", options: ["*They need human qualities that AI finds hard.", "They are all technical jobs.", "They are all very well paid."] },
      { q: "What does the writer suggest is the 'safest bet'?", options: ["*Being curious and willing to keep learning", "Studying computer science", "Choosing a traditional job"] },
      { q: "What is the point of the last sentence?", options: ["*People who adapt to change do better.", "Knocker-uppers were very successful.", "Old tools are still useful today."] }
    ],
    vocab: [
      ["dawn", "the time of day when the sun comes up"],
      ["shift", "a period of time when a group of people work"],
      ["widespread", "common in many places or among many people"],
      ["reshape", "change the form or structure of something"],
      ["automate", "make a machine do something that people did before"],
      ["emerge", "appear or start to exist"],
      ["genuine", "real, not fake"],
      ["empathy", "the ability to understand other people's feelings"],
      ["mindset", "a way of thinking"],
      ["cling to", "hold on tightly to something; refuse to give it up"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "The job [vanished](vanish) once cheap alarm clocks became widespread.",
      "These tasks [were once thought](once / think) to require a human brain.",
      "Millions of office jobs could [be transformed](transform) within a decade.",
      "By the time you leave university, many new jobs [will have appeared](appear).",
      "If the knocker-uppers [hadn't learned/had not learned](not learn) new trades, they would have struggled.",
      "More and more daily tasks [are being handled](handle) by machines.",
      "Synthetic media detectives [will investigate/'ll investigate](investigate) whether videos are genuine.",
      "[–](a / the / –) AI still struggles with [–](a / the / –) empathy.",
      "Keep learning long after you [have left/'ve left](leave) school.",
      "This change may be [faster](fast) than anything we have seen before."
    ],
    writing: "Write an essay (150 to 200 words): 'AI will create more jobs than it destroys.' Do you agree? Use ideas from the text and invent one new job of your own."
  },
  {
    id: "halloween-a1",
    audio: "audio/uk/halloween-a1.mp3",
    audioUS: "audio/us/halloween-a1.mp3",
    title: "Halloween",
    level: "A1",
    topic: "Celebrations & Culture",
    grammar: ["Present Simple", "Present Continuous", "There is / There are"],
    intro: "Costumes, pumpkins and a funny apple game. It's Halloween!",
    text: `It's 31 October. Tonight is Halloween! Mia is ten, and she lives in Manchester, in England. She is wearing a black hat and a long black dress. She is a witch! Her brother Leo is a skeleton.

There is a big orange pumpkin at the door. It has a scary face, and there is a candle inside it.

At six o'clock, the children go out with their dad. They knock on doors and say, "Trick or treat!" People give them sweets. One old man gives them apples.

At home, they play a game. There are apples in a bowl of water. You can't use your hands. You catch an apple with your teeth! Mia's face is all wet, but she is laughing.

Happy Halloween!`,
    questions: [
      { q: "When is Halloween?", options: ["*On 31 October", "On 1 November", "On 24 December"] },
      { q: "Where does Mia live?", options: ["*In Manchester", "In London", "In Prague"] },
      { q: "What is Mia tonight?", options: ["*A witch", "A skeleton", "A cat"] },
      { q: "What is Leo?", options: ["*A skeleton", "A witch", "A pumpkin"] },
      { q: "What is inside the pumpkin?", options: ["*A candle", "Sweets", "An apple"] },
      { q: "What do the children say at the doors?", options: ["*Trick or treat!", "Happy birthday!", "Good morning!"] },
      { q: "What does the old man give them?", options: ["*Apples", "Sweets", "Money"] },
      { q: "How do you catch an apple in the game?", options: ["*With your teeth", "With your hands", "With a spoon"] }
    ],
    vocab: [
      ["witch", "a woman in stories who can do magic"],
      ["skeleton", "all the bones of a body"],
      ["pumpkin", "a big, round, orange vegetable"],
      ["candle", "a stick of wax that gives light"],
      ["scary", "making you afraid"],
      ["knock", "hit a door with your hand so people know you are there"]
    ],
    gapBank: true,
    gaps: [
      "Mia [is wearing/'s wearing](wear) a black hat.",
      "[There is/There's](there / be) a big pumpkin at the door.",
      "The children [go](go) out at six o'clock.",
      "People [give](give) them sweets.",
      "[There are](there / be) apples in a bowl of water.",
      "You [can't use/cannot use](not can use) your hands.",
      "Mia's face is wet, but she [is laughing/'s laughing](laugh)."
    ],
    writing: "Write 4 to 6 sentences. What do you want to be for Halloween? What do you do on 31 October?"
  },
  {
    id: "halloween-a2",
    audio: "audio/uk/halloween-a2.mp3",
    audioUS: "audio/us/halloween-a2.mp3",
    title: "Halloween",
    level: "A2",
    topic: "Celebrations & Culture",
    grammar: ["Past Simple", "Present Simple", "Comparatives & Superlatives", "Articles"],
    intro: "Tereza from Brno has her first real Halloween in Ireland, where it all started.",
    text: `Last October, Tereza from Brno spent a week with her cousin Aoife in Dublin, in Ireland. On 31 October, she had her first real Halloween.

"Halloween started here in Ireland," Aoife told her. About two thousand years ago, people called the Celts had a festival at the end of summer. They believed that on this night, ghosts came back to visit. So people wore masks and made big fires.

In the afternoon, the girls made a jack-o'-lantern. Today people use pumpkins, but in the past, Irish children used turnips. "Turnips are much harder to cut," said Aoife's grandma. "I know because I tried!"

In the evening, Tereza dressed up as a vampire, and Aoife was a zombie. They went from house to house with Aoife's little brother. At every door, they said "Trick or treat!" and got sweets. After that, they watched fireworks in the park.

At home in the Czech Republic, Tereza's family doesn't celebrate Halloween in the same way. On 2 November, they go to the cemetery. They light candles for family members who are not with them any more. It's a quiet day, but it's beautiful too.

"Next year, I'm going to make a turnip lantern," says Tereza.`,
    questions: [
      { q: "Where did Tereza spend a week?", options: ["*In Dublin", "In Brno", "In London"] },
      { q: "Where did Halloween start?", options: ["*In Ireland", "In America", "In the Czech Republic"] },
      { q: "When did the Celts have their festival?", options: ["*At the end of summer", "In spring", "At Christmas"] },
      { q: "What did the Celts believe?", options: ["*Ghosts came back on this night.", "Witches lived in the forest.", "Summer never ended."] },
      { q: "What did Irish children use for lanterns in the past?", options: ["*Turnips", "Pumpkins", "Apples"] },
      { q: "What does Aoife's grandma say about turnips?", options: ["*They are harder to cut.", "They are tastier.", "They are bigger."] },
      { q: "What was Tereza for Halloween?", options: ["*A vampire", "A zombie", "A witch"] },
      { q: "What did the girls do after 'trick or treat'?", options: ["*They watched fireworks.", "They went to bed.", "They made a lantern."] },
      { q: "What does Tereza's family do on 2 November?", options: ["*They light candles at the cemetery.", "They eat a lot of sweets.", "They have a big party."] },
      { q: "What is Tereza going to do next year?", options: ["*Make a turnip lantern", "Visit America", "Be a zombie"] }
    ],
    vocab: [
      ["festival", "a special day or time when people celebrate"],
      ["ghost", "a dead person that some people believe they can see"],
      ["mask", "something you wear over your face"],
      ["jack-o'-lantern", "a pumpkin with a face and a light inside"],
      ["turnip", "a round white or purple vegetable"],
      ["dress up as", "wear special clothes to look like someone else"],
      ["cemetery", "a place where people put the bodies of dead people"],
      ["quiet", "with very little noise"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Last October, Tereza [spent](spend) a week in Dublin.",
      "The Celts [had](have) a festival at the end of summer.",
      "People [wore](wear) masks and made big fires.",
      "Turnips are much [harder](hard) to cut than pumpkins.",
      "Tereza [dressed](dress) up as a vampire.",
      "At every door, the children [got](get) sweets.",
      "Tereza's family [doesn't celebrate/does not celebrate](not celebrate) Halloween in the same way.",
      "Dublin is the capital of [–](a / the / –) Ireland.",
      "Next year, I [am going to make/'m going to make](make) a turnip lantern."
    ],
    writing: "Write about an autumn festival in your country (50 to 80 words). When is it? What do people do? What did you do last year?"
  },
  {
    id: "halloween-b1",
    audio: "audio/uk/halloween-b1.mp3",
    audioUS: "audio/us/halloween-b1.mp3",
    title: "Halloween",
    level: "B1",
    topic: "Celebrations & Culture",
    grammar: ["Past Simple", "Present Perfect", "Past Perfect", "Conditionals"],
    intro: "From Celtic fires to carved turnips and American pumpkins: the long story of 31 October.",
    text: `Every year on 31 October, millions of children around the world put on scary costumes and go out in the dark to collect sweets. But have you ever wondered where Halloween comes from? Its story is much older than you might think.

About two thousand years ago, the Celts, who lived in what is now Ireland, Scotland and parts of France, celebrated a festival called Samhain. It marked the end of the harvest and the start of the dark, cold half of the year. The Celts believed that on this one night, the wall between the world of the living and the world of the dead became thin, and ghosts could walk the earth. To protect themselves, they lit huge fires and wore masks, so that the spirits wouldn't recognise them.

Centuries later, the Christian church made 1 November All Saints' Day, also called All Hallows' Day. The evening before became All Hallows' Eve, which was later shortened to Halloween.

In Ireland and Scotland, children went 'guising'. They dressed up and visited their neighbours, but they had to sing a song or tell a joke before they got any food. They also carved scary faces into turnips and put candles inside. When large numbers of Irish and Scottish people moved to America in the 19th century, they took these traditions with them. There, they discovered pumpkins, which were bigger and much easier to carve. By the 1950s, 'trick or treat' had become a normal part of American childhood.

Thanks to films and TV, Halloween has now spread to many other countries, including the Czech Republic, where it is especially popular with young people. Not everyone is a fan, though. Some people say it has become just another way for shops to make money. Others prefer the quieter Czech tradition of Dušičky on 2 November, when families visit cemeteries and light candles for their relatives.

If you could choose, which would you prefer: a spooky party or a calm evening of candlelight?`,
    questions: [
      { q: "Why did the Celts light fires and wear masks?", options: ["*To protect themselves from spirits", "To celebrate a wedding", "To keep warm at a party"] },
      { q: "What did Samhain mark?", options: ["*The end of the harvest and the start of the dark half of the year", "The beginning of summer", "The new year in spring"] },
      { q: "What did the Celts believe about that night?", options: ["*The dead could visit the world of the living.", "The sun would never come back.", "Children could do magic."] },
      { q: "Where does the name 'Halloween' come from?", options: ["*All Hallows' Eve, the evening before All Saints' Day", "A Celtic word for ghost", "An American film"] },
      { q: "What did children have to do when they went 'guising'?", options: ["*Perform something before they got food", "Pay some money", "Carve a pumpkin for their neighbours"] },
      { q: "What did people carve before they used pumpkins?", options: ["*Turnips", "Apples", "Pieces of wood"] },
      { q: "How did Halloween reach America?", options: ["*Irish and Scottish people took their traditions there.", "The church sent it there.", "It started in a film."] },
      { q: "Why did pumpkins replace turnips?", options: ["*They were bigger and easier to carve.", "They were cheaper.", "Turnips were not allowed."] },
      { q: "What do some people criticise about Halloween today?", options: ["*It's mainly a way for shops to make money.", "It's too short.", "It's only for adults."] },
      { q: "What happens on Dušičky?", options: ["*Families light candles for their relatives at cemeteries.", "Children go trick or treating.", "People have spooky parties."] }
    ],
    vocab: [
      ["costume", "clothes you wear to look like someone or something else"],
      ["harvest", "the time when farmers collect their crops"],
      ["protect", "keep someone safe from danger"],
      ["recognise", "know who someone is when you see them"],
      ["carve", "cut a shape into something"],
      ["neighbour", "someone who lives near you"],
      ["spread", "move to more and more places"],
      ["spooky", "a little scary, often in a fun way"]
    ],
    gaps: [
      "[Have you ever wondered](you / ever / wonder) where Halloween comes from?",
      "The Celts [believed](believe) that ghosts could walk the earth.",
      "They wore masks so that the spirits [wouldn't recognise/would not recognise](not recognise) them.",
      "All Hallows' Eve [was shortened](shorten) to Halloween.",
      "By the 1950s, trick or treat [had become/'d become](become) a normal part of childhood.",
      "Halloween [has spread/'s spread](spread) to many other countries.",
      "Pumpkins are much [easier](easy) to carve than turnips.",
      "If you [could](can) choose, which would you prefer?",
      "While we [were carving](carve) the pumpkin, the lights went out."
    ],
    writing: "Write a short article for your school magazine (100 to 130 words): 'Halloween or Dušičky?' Compare the two traditions and say which one you prefer and why."
  },
  {
    id: "halloween-b2",
    audio: "audio/uk/halloween-b2.mp3",
    audioUS: "audio/us/halloween-b2.mp3",
    title: "Halloween",
    level: "B2",
    topic: "Celebrations & Culture",
    grammar: ["Present Perfect", "Past Perfect", "Conditionals", "Articles"],
    intro: "Why do millions of people pay to be frightened? The science of 'safe fear'.",
    text: `Every Halloween, people queue for hours, and often pay quite a lot of money, for the privilege of being chased through dark corridors by actors in blood-stained masks. Horror films top the cinema charts, and haunted house attractions draw millions of visitors. At first sight, this makes no sense. Fear evolved to keep us away from danger, so why on earth would anyone go looking for it?

Part of the answer lies in what happens inside our bodies. When we sense a threat, a small almond-shaped area of the brain called the amygdala sounds the alarm, and within a fraction of a second, the body is flooded with adrenaline. Our heart races, our breathing speeds up and our muscles get ready to fight or run. Crucially, the thinking part of the brain catches up a moment later and checks whether the danger is real. When it realises that the 'zombie' is just a student earning some extra money, the fear turns into something closer to excitement, and we are left with a pleasant rush of relief.

Researchers at the Recreational Fear Lab at Aarhus University in Denmark have spent years studying this effect, partly by wiring up visitors to a haunted house. They discovered that there is a 'sweet spot': if an experience isn't scary enough, it's boring, but if it's too frightening, people stop enjoying it. The most fun comes from being scared just enough.

There may be benefits beyond the thrill. Some psychologists believe that safe fear works like a rehearsal, letting us practise staying calm under pressure. One study carried out during the coronavirus pandemic even suggested that fans of horror films had coped with the stress slightly better than other people, perhaps because they had had plenty of practice at facing their fears from the safety of the sofa.

Being scared together also seems to bring people closer. Anyone who has screamed and then laughed with friends on a ghost train knows the feeling. The American sociologist Margee Kerr, who has studied visitors to haunted attractions, found that many of them left feeling more confident and in a better mood than when they had arrived.

Of course, not everyone enjoys fear, and that's perfectly normal. Our sweet spot depends on personality, age and past experience. But if you find yourself hiding behind a cushion this Halloween, unable to look away from the screen, you can reassure yourself that your brain knows exactly what it's doing.`,
    questions: [
      { q: "Why does the writer say that the popularity of horror 'makes no sense' at first?", options: ["*Fear developed to help us avoid danger.", "Horror films are usually badly made.", "Haunted houses are too expensive."] },
      { q: "According to Kerr's research, how did many visitors feel after a haunted attraction?", options: ["*More confident and in a better mood", "Exhausted and anxious", "Bored and disappointed"] },
      { q: "What is the role of the amygdala?", options: ["*It detects danger and starts the body's reaction.", "It helps us remember films.", "It controls our breathing all the time."] },
      { q: "What happens when the thinking part of the brain realises the danger isn't real?", options: ["*The fear changes into excitement and relief.", "The fear becomes stronger.", "We immediately fall asleep."] },
      { q: "How did the Aarhus researchers study visitors?", options: ["*They connected them to equipment inside a haunted house.", "They interviewed them years later.", "They showed them photos in a lab."] },
      { q: "What is the 'sweet spot'?", options: ["*A level of fear that is exciting but not too much", "The scariest part of a film", "A safe place to hide in a haunted house"] },
      { q: "What does the word 'rehearsal' suggest about safe fear?", options: ["*It lets us practise staying calm.", "It is only for actors.", "It is always unpleasant."] },
      { q: "What did the pandemic study suggest?", options: ["*Horror fans dealt with the stress a little better.", "Horror films caused more stress.", "Nobody watched horror films during the pandemic."] },
      { q: "Why might horror fans have coped better?", options: ["*They were used to facing fear in a safe way.", "They stayed at home more.", "They didn't watch the news."] },
      { q: "What does the writer say about screaming on a ghost train with friends?", options: ["*It can make people feel closer.", "It often ends friendships.", "It is only fun for children."] },
      { q: "What decides each person's sweet spot?", options: ["*Personality, age and past experience", "The price of the ticket", "The time of year"] },
      { q: "What is the main message of the last paragraph?", options: ["*Whether you enjoy fear or not, your reaction is natural.", "Everybody should watch horror films.", "Hiding behind a cushion is childish."] }
    ],
    vocab: [
      ["queue", "wait in a line"],
      ["privilege", "a special chance that not everyone gets"],
      ["chase", "run after someone to catch them"],
      ["threat", "something that could cause harm or danger"],
      ["be flooded with", "suddenly be filled with a large amount of something"],
      ["crucially", "in a way that is extremely important"],
      ["relief", "the good feeling when something bad stops or doesn't happen"],
      ["thrill", "a strong feeling of excitement"],
      ["cope with", "deal successfully with a difficult situation"],
      ["reassure", "make someone feel less worried"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Researchers [have spent/'ve spent](spend) years studying recreational fear.",
      "If an experience [isn't/is not](not be) scary enough, it's boring.",
      "If I [hadn't gone/had not gone](not go) to the haunted house, I [wouldn't have met/would not have met](not meet) my best friend.",
      "By the time we got out, we [had been screaming/'d been screaming](scream) for twenty minutes.",
      "The study, which [was carried out](carry out) during the pandemic, looked at horror fans.",
      "Visitors left in a better mood than when they [had arrived/'d arrived](arrive).",
      "If she [were/was](be) less nervous, she would enjoy horror films.",
      "[The](a / the / –) amygdala is a small part of [the](a / the / –) brain.",
      "I'm not used to [watching](watch) horror films alone.",
      "The [more](much) frightened you are, the [greater](great) the relief afterwards."
    ],
    writing: "Write an opinion essay (150 to 200 words): 'Being scared can be good for you.' Use ideas from the text and include at least one third or mixed conditional."
  },
  {
    id: "kpop-a1",
    audio: "audio/uk/kpop-a1.mp3",
    audioUS: "audio/us/kpop-a1.mp3",
    title: "The K-pop Phenomenon",
    level: "A1",
    topic: "Music & Culture",
    grammar: ["Present Simple", "Present Continuous", "There is / There are"],
    intro: "Mina loves K-pop. What is it, and why do so many people love it?",
    text: `Mina is twelve, and she lives in Ostrava. She loves K-pop! K-pop is pop music from South Korea.

K-pop groups have four, five, seven or more singers. They sing, and they dance at the same time. Their dances are very difficult. Their clothes are colourful, and their music videos are amazing.

Mina's favourite group has seven members. She knows all their songs, and she watches their videos every day. Right now, she is learning a new dance from a video. She is practising in her bedroom with her friend Ela.

Mina is also learning Korean. She can say "annyeonghaseyo". It means "hello"!

There are K-pop fans in every country in the world. Do you like K-pop?`,
    questions: [
      { q: "Where does Mina live?", options: ["*In Ostrava", "In Seoul", "In Prague"] },
      { q: "Where is K-pop from?", options: ["*South Korea", "Japan", "China"] },
      { q: "What do K-pop singers do at the same time?", options: ["*Sing and dance", "Sing and cook", "Dance and swim"] },
      { q: "What are their clothes like?", options: ["*Colourful", "Black", "Old"] },
      { q: "How many members are in Mina's favourite group?", options: ["*Seven", "Four", "Two"] },
      { q: "What is Mina doing right now?", options: ["*Learning a new dance", "Singing at a concert", "Writing a song"] },
      { q: "What language is Mina learning?", options: ["*Korean", "Japanese", "Spanish"] },
      { q: "What does 'annyeonghaseyo' mean?", options: ["*Hello", "Goodbye", "Thank you"] }
    ],
    vocab: [
      ["group", "a few people who sing or play music together"],
      ["at the same time", "together, not one after the other"],
      ["colourful", "with lots of bright colours"],
      ["amazing", "very, very good"],
      ["member", "a person in a group"],
      ["fan", "a person who loves a singer, group or team"]
    ],
    gapBank: true,
    gaps: [
      "Mina [loves](love) K-pop.",
      "K-pop singers [dance](dance) and sing.",
      "Mina [watches](watch) their videos every day.",
      "Right now, she [is learning/'s learning](learn) a new dance.",
      "Mina and Ela [are practising/'re practising](practise) in the bedroom.",
      "[There are](there / be) K-pop fans in every country.",
      "Mina [doesn't speak/does not speak](not speak) Korean very well yet."
    ],
    writing: "Write 4 to 6 sentences about your favourite music. What is it? Who is your favourite singer or group? Why do you like them?"
  },
  {
    id: "kpop-a2",
    audio: "audio/uk/kpop-a2.mp3",
    audioUS: "audio/us/kpop-a2.mp3",
    title: "The K-pop Phenomenon",
    level: "A2",
    topic: "Music & Culture",
    grammar: ["Past Simple", "Present Simple", "Comparatives & Superlatives"],
    intro: "From a small country to the top of the world's charts: the story of K-pop.",
    text: `Thirty years ago, very few people outside Korea knew Korean songs. Today, K-pop is one of the most popular kinds of music in the world.

K-pop started in South Korea in the 1990s. Music companies looked for talented teenagers. They trained them for years in singing, dancing and languages. Then they put them in groups. The groups made colourful music videos with amazing dances.

In 2012, a funny song called "Gangnam Style" by the singer PSY became a big hit. It was the first video on YouTube with one billion views! Suddenly, people everywhere knew K-pop.

Then came BTS. This boy band started in 2013. In 2018, they gave a speech at the United Nations in New York. They told young people, "Love yourself." In 2020, their song "Dynamite" was number one in the USA. They were the first Korean group with a number one song there.

In 2025, the animated film "KPop Demon Hunters" was a huge hit on Netflix. It's about a K-pop girl group. Its songs went to the top of the charts too.

Today, millions of fans learn Korean, eat Korean food and copy K-pop dances. My little sister watches K-pop dance videos every day. She can do the "Gangnam Style" dance better than me!`,
    questions: [
      { q: "When did K-pop start?", options: ["*In the 1990s", "In the 1960s", "In 2012"] },
      { q: "What did music companies teach the teenagers?", options: ["*Singing, dancing and languages", "Maths and science", "Cooking"] },
      { q: "What was special about 'Gangnam Style'?", options: ["*It was the first YouTube video with one billion views.", "It was the first Korean song.", "It was a sad song."] },
      { q: "When did BTS start?", options: ["*In 2013", "In 2018", "In 2020"] },
      { q: "Where did BTS give a speech?", options: ["*At the United Nations", "At a school in Seoul", "On Netflix"] },
      { q: "What did BTS tell young people?", options: ["*Love yourself.", "Learn Korean.", "Dance every day."] },
      { q: "What happened with 'Dynamite' in 2020?", options: ["*It was number one in the USA.", "It was a film.", "It was BTS's first song."] },
      { q: "What is 'KPop Demon Hunters'?", options: ["*An animated film", "A boy band", "A dance school"] },
      { q: "Which is NOT something fans do?", options: ["*Move to Korea", "Learn Korean", "Copy K-pop dances"] },
      { q: "What can the writer's sister do?", options: ["*Do the 'Gangnam Style' dance", "Speak perfect Korean", "Sing with BTS"] }
    ],
    vocab: [
      ["talented", "very good at something"],
      ["train", "teach someone a skill over a long time"],
      ["hit", "a very successful song or film"],
      ["view", "one time that someone watches a video"],
      ["band", "a music group"],
      ["speech", "a talk to a group of people"],
      ["charts", "lists of the most popular songs every week"],
      ["copy", "do the same thing as someone else"]
    ],
    gaps: [
      "K-pop [started](start) in the 1990s.",
      "Music companies [trained](train) teenagers for years.",
      "In 2012, \"Gangnam Style\" [became](become) a big hit.",
      "In 2018, BTS [gave](give) a speech at the United Nations.",
      "K-pop is one of [the most popular](popular) kinds of music in the world.",
      "Millions of fans [learn](learn) Korean.",
      "My sister [watches](watch) dance videos every day.",
      "She can dance [better](good) than me.",
      "Thirty years ago, people [didn't know/did not know](not know) Korean songs."
    ],
    writing: "Write about your favourite singer or band (50 to 80 words). Where are they from? When did they start? What is their best song? Why do you like them?"
  },
  {
    id: "kpop-b1",
    audio: "audio/uk/kpop-b1.mp3",
    audioUS: "audio/us/kpop-b1.mp3",
    title: "The K-pop Phenomenon",
    level: "B1",
    topic: "Music & Culture",
    grammar: ["Present Perfect", "Passive", "Conditionals", "Past Simple"],
    intro: "Years of training, perfect dances and a worldwide army of fans: how K-pop conquered the world.",
    text: `If you had told someone in Europe in the 1990s that Korean pop songs would one day top the charts in London and Los Angeles, they would probably have laughed. Yet K-pop has become one of the most successful cultural exports of the twenty-first century.

The secret lies partly in the way K-pop stars are made. Big entertainment companies hold auditions for talented children and teenagers, some as young as eleven or twelve. Those who are chosen become 'trainees'. For several years, often while they're still at school, they take daily lessons in singing, dancing, acting and foreign languages. Only a small number of trainees ever make their debut in a group. When they do, they've usually been preparing for years, which explains the extraordinary precision of their dance routines.

The internet has also played a huge role. In 2012, PSY's 'Gangnam Style' became the first video on YouTube to be watched a billion times. A few years later, BTS used social media to talk directly to fans around the world, sharing behind-the-scenes videos and messages. Their fans, known as ARMY, have organised charity campaigns and translated lyrics into dozens of languages. In 2018, BTS were invited to speak at the United Nations, and in 2020, their song 'Dynamite' became the first by a Korean group to reach number one in the US charts.

The 'Korean wave', as it's sometimes called, has spread far beyond music. Korean TV dramas, films, food and beauty products have become hugely popular, and Korean is now one of the fastest-growing languages on learning apps. In 2025, the animated film 'KPop Demon Hunters' became one of the most-watched films ever on Netflix.

Not everything about the industry is glamorous, though. Trainees often work extremely long hours, and stars face pressure to look perfect and behave perfectly in public. Some have spoken openly about stress and exhaustion, and fans increasingly ask companies to treat young performers better.

Whether you love it or not, K-pop has shown that global pop culture no longer has to come from the English-speaking world.`,
    questions: [
      { q: "How would people in the 1990s probably have reacted to the idea of K-pop's success?", options: ["*They would have laughed.", "They would have expected it.", "They would have been worried."] },
      { q: "Who can take part in K-pop auditions?", options: ["*Talented children and teenagers", "Only adults", "Only Korean university students"] },
      { q: "What do trainees learn?", options: ["*Singing, dancing, acting and languages", "Only singing", "Business and marketing"] },
      { q: "Why are K-pop dance routines so precise?", options: ["*Performers have prepared for years.", "Computers control the dancers.", "The dances are very easy."] },
      { q: "What record did 'Gangnam Style' set?", options: ["*The first YouTube video watched a billion times", "The best-selling album ever", "The longest music video"] },
      { q: "How did BTS use social media?", options: ["*To talk directly to fans around the world", "To sell tickets only", "To advertise phones"] },
      { q: "What have ARMY fans done?", options: ["*Organised charity campaigns and translated lyrics", "Started their own band", "Built a theatre"] },
      { q: "What is the 'Korean wave'?", options: ["*The spread of Korean culture around the world", "A dance move", "A type of weather in Korea"] },
      { q: "What problem in the industry does the text mention?", options: ["*Pressure, stress and long working hours", "Low ticket prices", "Too few fans"] },
      { q: "What has K-pop shown, according to the writer?", options: ["*Global pop culture can come from outside the English-speaking world.", "Only Korean music is good.", "English songs are no longer popular."] }
    ],
    vocab: [
      ["export", "a product sold to another country"],
      ["audition", "a short performance to show if you are good enough for a role"],
      ["trainee", "a person who is learning to do a job"],
      ["debut", "the first public performance"],
      ["precision", "being exact and accurate"],
      ["behind-the-scenes", "showing what happens in private, not on stage"],
      ["lyrics", "the words of a song"],
      ["exhaustion", "the state of being extremely tired"]
    ],
    gaps: [
      "K-pop [has become/'s become](become) one of the most successful cultural exports.",
      "Those who [are chosen](choose) become trainees.",
      "When they debut, they [have usually been preparing/'ve usually been preparing](usually / prepare) for years.",
      "In 2018, BTS [were invited](invite) to speak at the United Nations.",
      "If you [had told/'d told](tell) someone in the 1990s, they would have laughed.",
      "If I [could](can) meet any K-pop star, I'd ask about their training.",
      "Some stars [have spoken/'ve spoken](speak) openly about stress.",
      "Korean is one of [the fastest-growing](fast-growing) languages on learning apps.",
      "Only a [few](few / little) trainees ever make their debut."
    ],
    writing: "Write a review (100 to 130 words) of a song or music video you like. Describe it, say what makes it special and who you would recommend it to."
  },
  {
    id: "kpop-b2",
    audio: "audio/uk/kpop-b2.mp3",
    audioUS: "audio/us/kpop-b2.mp3",
    title: "The K-pop Phenomenon",
    level: "B2",
    topic: "Music & Culture",
    grammar: ["Present Perfect", "Passive", "Conditionals", "Articles"],
    intro: "Soft power, superfans and the price of perfection: the global rise of K-pop.",
    text: `In the late 1990s, as South Korea recovered from a severe financial crisis, its government made a decision that would reshape global pop culture: it began to invest heavily in the creative industries. Music, television and film were seen not only as sources of income but as a form of 'soft power', a way of increasing a country's influence by making its culture attractive to the rest of the world. Few at the time could have predicted how spectacularly the strategy would pay off.

K-pop's success rests on a highly organised system. Entertainment companies scout talented young people, sometimes barely into their teens, and put them through years of intensive training in singing, dancing, languages and media skills. Only a fraction of these trainees ever debut. Those who do are launched as carefully designed groups, each with distinct roles, a recognisable visual style and choreography rehearsed until it is flawless. The result is a product of remarkable consistency and polish.

Technology did the rest. K-pop arrived just as YouTube and social media were dissolving the old barriers of geography and language. PSY's 'Gangnam Style' became, in 2012, the first video to pass a billion views, but it was BTS who demonstrated the industry's long-term potential. By sharing seemingly unfiltered glimpses of their lives and engaging directly with fans, they built an intensely loyal global following known as ARMY. Fans translate lyrics within hours of a release, organise mass streaming campaigns and raise money for charity in their idols' names. In 2020, 'Dynamite' became the first song by a Korean act to top the US Billboard Hot 100, and in 2025 the animated Netflix film 'KPop Demon Hunters' carried the genre's sound to an even wider audience.

Yet the industry has faced growing criticism. Former trainees have described punishing schedules, strict diets and contracts that once lasted more than a decade. Performers are expected to maintain a flawless public image, and online abuse can be relentless. After many public debates, regulations have been tightened, and contracts are now limited in length. Many fans argue that had these protections been introduced earlier, much suffering might have been avoided.

What K-pop ultimately reveals is that cultural influence no longer flows in only one direction. For most of the twentieth century, global pop culture was dominated by the United States and Britain. Today, a teenager in Brno may learn Korean phrases from a song, while a teenager in Seoul discovers Czech animation online. Whether that exchange is driven by art, business or national strategy, it has made the world's playlist a great deal more varied.`,
    questions: [
      { q: "What did the South Korean government decide in the late 1990s?", options: ["*To invest heavily in the creative industries", "To ban foreign music", "To close music companies"] },
      { q: "What is 'soft power'?", options: ["*Influence gained by making a country's culture attractive", "Military strength", "Cheap electricity"] },
      { q: "What does 'pay off' mean in the first paragraph?", options: ["*Be successful", "Cost a lot of money", "Be forgotten"] },
      { q: "What happens to most trainees?", options: ["*They never debut.", "They all become stars.", "They become teachers."] },
      { q: "What qualities does the writer say K-pop groups have?", options: ["*Consistency and polish", "Spontaneity and chaos", "Simplicity and silence"] },
      { q: "How did technology help K-pop?", options: ["*It removed barriers of geography and language.", "It made music cheaper to record.", "It replaced the singers."] },
      { q: "How did BTS build their following?", options: ["*By sharing their lives and engaging directly with fans", "By refusing interviews", "By singing only in English"] },
      { q: "Which is NOT mentioned as something ARMY fans do?", options: ["*Write songs for BTS", "Translate lyrics", "Raise money for charity"] },
      { q: "What criticism have former trainees made?", options: ["*Punishing schedules, strict diets and long contracts", "Not enough training", "Too much free time"] },
      { q: "What has changed in the industry recently?", options: ["*Regulations have been tightened and contracts limited.", "Trainees no longer exist.", "All groups have been closed."] },
      { q: "What does K-pop reveal about cultural influence?", options: ["*It no longer flows in only one direction.", "It only comes from the USA.", "It is controlled by governments."] },
      { q: "What is the writer's final point?", options: ["*Global music has become more varied.", "K-pop will soon disappear.", "Business is more important than art."] }
    ],
    vocab: [
      ["severe", "very serious or bad"],
      ["scout", "look for talented people"],
      ["intensive", "involving a lot of work in a short time"],
      ["choreography", "the planned steps and movements of a dance"],
      ["flawless", "perfect; without mistakes"],
      ["polish", "a high quality that comes from a lot of work"],
      ["dissolve", "make something disappear"],
      ["glimpse", "a short look at something"],
      ["relentless", "never stopping"],
      ["tighten", "make rules stricter"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Music and film [were seen](see) as a form of soft power.",
      "Few people [could have predicted](could / predict) how successful it would be.",
      "Choreography is rehearsed until it [is](be) flawless.",
      "Regulations [have been tightened](tighten) in recent years.",
      "Had these protections been introduced earlier, much suffering [might have been avoided](might / avoid).",
      "If performers [had](have) more free time, they might feel less stressed.",
      "Fans translate lyrics within hours of [–](a / the / –) release.",
      "[The](a / the / –) United States dominated [–](a / the / –) global pop culture for decades.",
      "K-pop stars are used to [performing](perform) in front of huge crowds.",
      "The more fans a group has, the [greater](great) the pressure on its members."
    ],
    writing: "Write an essay (150 to 200 words): 'The price of fame is too high for young performers.' Do you agree? Use ideas from the text and include at least one third or mixed conditional."
  },
  {
    id: "learningstyles-a1",
    audio: "audio/uk/learningstyles-a1.mp3",
    audioUS: "audio/us/learningstyles-a1.mp3",
    title: "Learning Styles",
    level: "A1",
    topic: "School & Learning",
    grammar: ["Present Simple", "Comparatives & Superlatives"],
    intro: "Who is the smartest? Maybe everybody!",
    text: `Is your friend good at maths? Is your sister good at music? A scientist called Howard Gardner says that people are smart in different ways.

Meet five friends. Ela loves words. She reads a lot of books, and she writes stories. Petr is good with numbers. He likes puzzles and computer games. Max is musical. He plays the guitar, and he sings all day. Lucy is good at sport. She learns new dances very fast. And Adam loves nature. He knows the names of all the birds in the park.

Who is the smartest? All of them! They are smart in different ways.

And you? Maybe you are good with people. Maybe you are good at drawing. Everyone is good at something!`,
    questions: [
      { q: "Who is Howard Gardner?", options: ["*A scientist", "A singer", "A teacher at Ela's school"] },
      { q: "What does Howard Gardner say?", options: ["*People are smart in different ways.", "Only maths is important.", "Music is for everybody."] },
      { q: "What does Ela love?", options: ["*Words", "Numbers", "Birds"] },
      { q: "What does Petr like?", options: ["*Puzzles and computer games", "Dancing", "Singing"] },
      { q: "What does Max play?", options: ["*The guitar", "Football", "The piano"] },
      { q: "What does Lucy learn very fast?", options: ["*New dances", "New words", "New songs"] },
      { q: "What does Adam know?", options: ["*The names of all the birds in the park", "All the songs on the radio", "Every country in the world"] },
      { q: "Who is the smartest?", options: ["*All of them", "Petr", "Ela"] }
    ],
    vocab: [
      ["smart", "clever; good at learning"],
      ["scientist", "a person who studies the world and does experiments"],
      ["puzzle", "a game where you must find the answer"],
      ["musical", "good at music"],
      ["fast", "quickly"],
      ["nature", "plants, animals and the world outside"]
    ],
    gapBank: true,
    gaps: [
      "People [are](be) smart in different ways.",
      "Ela [reads](read) a lot of books.",
      "Petr [likes](like) puzzles.",
      "Max [plays](play) the guitar.",
      "Lucy [learns](learn) new dances very fast.",
      "Adam [doesn't like/does not like](not like) maths, but he loves nature.",
      "Who is [the smartest](smart)?"
    ],
    writing: "Write 4 to 6 sentences about you. What are you good at? What do you love? How are you smart?"
  },
  {
    id: "learningstyles-a2",
    audio: "audio/uk/learningstyles-a2.mp3",
    audioUS: "audio/us/learningstyles-a2.mp3",
    title: "Learning Styles",
    level: "A2",
    topic: "School & Learning",
    grammar: ["Past Simple", "Present Simple", "Comparatives & Superlatives"],
    intro: "Word smart, picture smart, nature smart: Howard Gardner's eight ways to be clever.",
    text: `Are you smart? Many people think that a smart person is good at maths and languages. But in 1983, an American scientist called Howard Gardner had a new idea. He said that there are many ways to be smart. He called them 'multiple intelligences'.

Gardner described eight kinds of intelligence.

Word smart people like reading, writing and telling stories.
Number smart people enjoy maths, puzzles and experiments.
Picture smart people think in pictures. They are good at drawing and reading maps.
Music smart people remember songs easily. They often play an instrument.
Body smart people learn by moving. They are good at sport, dancing or making things.
People smart people understand others, and they work well in teams.
Self smart people know their own feelings well. They like quiet time to think.
Nature smart people notice plants, animals and the weather.

Most of us have a mix of all eight, but some are stronger than others.

Gardner's idea changed lessons in some schools. Teachers started to use songs, games, pictures and group work. So more students had a chance to show their talents.

Last week, our class did a quiz about it. I'm picture smart and nature smart. My best friend is music smart. Our teacher is people smart, of course!

Which kinds are your strongest?`,
    questions: [
      { q: "What do many people think about smart people?", options: ["*They are good at maths and languages.", "They are good at sport.", "They are good at music."] },
      { q: "When did Gardner have his new idea?", options: ["*In 1983", "In 1938", "Last week"] },
      { q: "How many kinds of intelligence did Gardner describe?", options: ["*Eight", "Five", "Ten"] },
      { q: "What do word smart people like?", options: ["*Reading, writing and telling stories", "Puzzles and experiments", "Plants and animals"] },
      { q: "Who is good at reading maps?", options: ["*Picture smart people", "Music smart people", "Self smart people"] },
      { q: "How do body smart people learn?", options: ["*By moving", "By listening to music", "By reading"] },
      { q: "What do people smart people do well?", options: ["*Work in teams", "Play instruments", "Draw pictures"] },
      { q: "What do self smart people like?", options: ["*Quiet time to think", "Big parties", "Loud music"] },
      { q: "How did Gardner's idea change some schools?", options: ["*Teachers used songs, games, pictures and group work.", "Students stopped doing maths.", "Schools had longer lessons."] },
      { q: "What kind of smart is the writer?", options: ["*Picture smart and nature smart", "Music smart", "People smart"] }
    ],
    vocab: [
      ["intelligence", "the ability to learn and understand things"],
      ["describe", "say what something is like"],
      ["experiment", "a test that scientists do to learn something"],
      ["instrument", "something you play to make music"],
      ["notice", "see something and pay attention to it"],
      ["mix", "a group of different things together"],
      ["talent", "a natural ability to do something well"],
      ["quiz", "a short test, often for fun"]
    ],
    gaps: [
      "In 1983, Howard Gardner [had](have) a new idea.",
      "He [said](say) that there are many ways to be smart.",
      "Picture smart people [think](think) in pictures.",
      "Music smart people [don't forget/do not forget](not forget) songs.",
      "Some intelligences are [stronger](strong) than others.",
      "Teachers [started](start) to use more songs and games.",
      "Last week, our class [did](do) a quiz.",
      "My best friend is [the most musical](musical) person in our class.",
      "Look! Adam [is drawing/'s drawing](draw) a map of the park."
    ],
    writing: "Write about your two strongest kinds of intelligence (50 to 80 words). What do you do well? How do you like to learn new things?"
  },
  {
    id: "learningstyles-b1",
    audio: "audio/uk/learningstyles-b1.mp3",
    audioUS: "audio/us/learningstyles-b1.mp3",
    title: "Learning Styles",
    level: "B1",
    topic: "School & Learning",
    grammar: ["Past Simple", "Present Perfect", "Conditionals", "Passive"],
    intro: "Gardner's multiple intelligences, the popular idea of learning styles, and what really helps you learn.",
    text: `Think about the cleverest person in your class. Who did you think of? Probably someone who gets top marks in maths or languages. But is that the only way to be intelligent?

In 1983, the American psychologist Howard Gardner, a professor at Harvard University, published a book called Frames of Mind. In it, he argued that traditional IQ tests measure only a small part of what people can do. Instead of one general intelligence, he suggested that we all have several different ones. He first described seven and later added an eighth: linguistic (words), logical-mathematical (numbers and reasoning), spatial (pictures and space), musical, bodily (movement), interpersonal (understanding others), intrapersonal (understanding yourself) and naturalist (the natural world).

Gardner's ideas were quickly taken up by teachers around the world. If students had different strengths, they reasoned, lessons should give them different ways in. A history topic, for example, could be explored through a story, a timeline, a song, a role-play or a class debate.

Around the same time, another idea became popular: 'learning styles'. Many students have done quizzes that tell them whether they are visual, auditory or kinaesthetic learners, in other words, whether they learn best by seeing, hearing or doing. It's an attractive idea, but scientists have found very little evidence that teaching people in their 'favourite' style actually helps them learn more. Interestingly, Gardner himself has said that multiple intelligences and learning styles are not the same thing.

So what can you take from all this? First, if you're not top of the class in maths, it doesn't mean you aren't clever. You might be brilliant at understanding people, building things or writing music. Second, don't limit yourself to one way of learning. Most topics are easier to remember if you combine methods: draw a diagram, explain it out loud and then test yourself.

Which of Gardner's intelligences do you think are your strongest?`,
    questions: [
      { q: "Who does the writer think most people imagine as 'the cleverest person'?", options: ["*Someone with top marks in maths or languages", "The best footballer", "The most popular student"] },
      { q: "What did Gardner say about traditional IQ tests?", options: ["*They measure only a small part of what people can do.", "They are the best way to measure intelligence.", "They are too difficult."] },
      { q: "How many intelligences did Gardner describe at first?", options: ["*Seven", "Eight", "Three"] },
      { q: "What does 'intrapersonal' intelligence mean?", options: ["*Understanding yourself", "Understanding other people", "Understanding nature"] },
      { q: "How did teachers use Gardner's ideas?", options: ["*They offered different ways into a topic.", "They stopped teaching maths.", "They tested students' IQ."] },
      { q: "What do learning-style quizzes tell students?", options: ["*Whether they learn best by seeing, hearing or doing", "Which job they should do", "How intelligent they are"] },
      { q: "What have scientists found about learning styles?", options: ["*There is little evidence that they help.", "They are very effective.", "They work only for visual learners."] },
      { q: "What has Gardner said about learning styles?", options: ["*They are different from multiple intelligences.", "They were his idea.", "They are the same as his theory."] },
      { q: "What does the writer say about students who are not good at maths?", options: ["*They can still be very clever.", "They should study harder.", "They have low intelligence."] },
      { q: "What learning advice does the writer give?", options: ["*Combine different methods.", "Use only your favourite style.", "Study only with pictures."] }
    ],
    vocab: [
      ["psychologist", "a scientist who studies the mind and behaviour"],
      ["argue", "give reasons why you think something is true"],
      ["reasoning", "thinking about something in a logical way"],
      ["take up", "start using an idea"],
      ["visual", "connected with seeing"],
      ["auditory", "connected with hearing"],
      ["evidence", "facts that show something is true"],
      ["limit", "stop something from growing or going further"]
    ],
    gaps: [
      "In 1983, Gardner [published](publish) a book called Frames of Mind.",
      "His ideas [were quickly taken up](quickly / take up) by teachers.",
      "Many students [have done/'ve done](do) learning-style quizzes.",
      "Scientists [have found/'ve found](find) very little evidence for learning styles.",
      "If students have different strengths, lessons [should give](should / give) them different ways in.",
      "If I [were/was](be) a teacher, I would use more music in lessons.",
      "Most topics are [easier](easy) to remember if you combine methods.",
      "While I [was drawing](draw) the diagram, I suddenly understood the topic.",
      "There isn't [much](much / many) evidence that learning styles work."
    ],
    writing: "Write a short article (100 to 130 words) for your school website: 'How I learn best'. Describe two methods you use and say which of Gardner's intelligences you think are your strongest."
  },
  {
    id: "learningstyles-b2",
    audio: "audio/uk/learningstyles-b2.mp3",
    audioUS: "audio/us/learningstyles-b2.mp3",
    title: "Learning Styles",
    level: "B2",
    topic: "School & Learning",
    grammar: ["Present Perfect", "Passive", "Conditionals", "Articles"],
    intro: "Multiple intelligences or learning styles? Separating a powerful idea from a popular myth.",
    text: `Few ideas in education have spread as quickly, or been as widely misunderstood, as Howard Gardner's theory of multiple intelligences. When the Harvard psychologist published Frames of Mind in 1983, he was challenging a narrow view of intelligence that had dominated psychology for decades: the notion that a single number, measured by an IQ test, could capture what a person is capable of. Gardner proposed instead that humans possess a range of relatively independent abilities, eventually listing eight of them, from linguistic and logical-mathematical to musical, interpersonal and naturalist intelligence.

The theory struck a chord with teachers, many of whom had watched pupils who struggled with written tests come alive in the workshop, on the football pitch or in the school orchestra. Psychologists, on the other hand, have been more cautious. Critics point out that the intelligences are hard to measure separately, and that people who do well in one area often do well in others, which suggests some underlying general ability after all.

Things became more complicated when Gardner's ideas got tangled up with a different concept: learning styles. According to this popular belief, each of us is either a visual, an auditory or a kinaesthetic learner, and we learn best when information is presented in 'our' style. Surveys have found that the vast majority of teachers in several countries believe this to be true. Yet when researchers have put it to the test, they have found almost no evidence that matching teaching to a student's preferred style improves learning. A major review published in 2008 concluded that the widespread use of learning-style tests in schools was simply not justified.

Gardner himself has tried to set the record straight, insisting that an intelligence is not the same as a style. Being musically intelligent, for example, does not mean you should learn chemistry through songs. If anything, the research points the other way: the best method depends far more on the content than on the learner. Geography is best learned with maps, pronunciation by listening, and a forward roll by actually doing one.

So should schools abandon Gardner's ideas? Not necessarily. The theory's lasting value may lie less in its scientific precision than in its message: that ability takes many forms, and that a student who is not top of the class in maths might be exceptional at understanding people, designing objects or composing music. Had that message never reached classrooms, many young people might not have discovered what they were good at. The trick is to celebrate different strengths without boxing anyone in.`,
    questions: [
      { q: "What view of intelligence was Gardner challenging?", options: ["*That one IQ number shows what a person can do", "That intelligence cannot be measured", "That music is more important than maths"] },
      { q: "Why did the theory 'strike a chord' with teachers?", options: ["*They had seen weak test-takers succeed in other areas.", "It made their lessons shorter.", "It was supported by every psychologist."] },
      { q: "Which criticism of the theory does the text mention?", options: ["*People good in one area are often good in others too.", "Gardner described too few intelligences.", "The theory is too old."] },
      { q: "What does the belief in learning styles claim?", options: ["*People learn best when teaching matches their style.", "Everyone learns in the same way.", "Only visual learners can succeed."] },
      { q: "What did the 2008 review conclude?", options: ["*Using learning-style tests in schools wasn't justified.", "Learning styles improve results a lot.", "More research was not necessary."] },
      { q: "What do surveys show about teachers?", options: ["*Most believe in learning styles.", "Most have never heard of learning styles.", "Most reject Gardner's theory."] },
      { q: "According to Gardner, what is the relationship between intelligences and styles?", options: ["*They are different things.", "They are the same thing.", "Styles are a type of intelligence."] },
      { q: "What does the research suggest the best teaching method depends on?", options: ["*Mainly the content being learned", "Mainly the learner's style", "Mainly the teacher's personality"] },
      { q: "Why does the writer mention a forward roll?", options: ["*Some skills are best learned by doing them.", "PE is the most important subject.", "Kinaesthetic learners are the best."] },
      { q: "Where does the writer think the theory's lasting value lies?", options: ["*In its message that ability takes many forms", "In its scientific accuracy", "In its use of IQ tests"] },
      { q: "What does 'boxing anyone in' mean in the last sentence?", options: ["*Limiting someone to one label", "Making someone do sport", "Giving someone a present"] },
      { q: "What is the writer's overall attitude to Gardner's theory?", options: ["*Appreciative of its message but aware of its weaknesses", "Completely negative", "Completely uncritical"] }
    ],
    vocab: [
      ["dominate", "be the most important or powerful"],
      ["notion", "an idea or belief"],
      ["possess", "have or own"],
      ["strike a chord", "seem familiar or important to people"],
      ["cautious", "careful to avoid problems or mistakes"],
      ["underlying", "real but not immediately obvious"],
      ["tangled up with", "mixed up with something in a confusing way"],
      ["justified", "having a good reason"],
      ["set the record straight", "correct a wrong idea that people have"],
      ["precision", "being exact and accurate"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "The notion of a single intelligence [had dominated/'d dominated](dominate) psychology for decades.",
      "Information should [be presented](present) in the learner's preferred style, according to the myth.",
      "Researchers [have found/'ve found](find) almost no evidence for learning styles.",
      "Had that message never reached classrooms, many students [might not have discovered](might / not / discover) their talents.",
      "If teachers [matched](match) lessons to the content, students would learn more.",
      "Gardner's book [was published](publish) in 1983.",
      "Being musically intelligent doesn't mean you should learn chemistry [through](by / through) songs.",
      "[–](a / the / –) Geography is best learned with [–](a / the / –) maps.",
      "Many teachers are used to [giving](give) learning-style quizzes.",
      "The more methods you combine, the [better](good) you remember."
    ],
    writing: "Write an essay (150 to 200 words): 'Schools should test students to find out their learning style.' Do you agree? Use evidence from the text and include at least one third or mixed conditional."
  },
  {
    id: "money-a1",
    audio: "audio/uk/money-a1.mp3",
    audioUS: "audio/us/money-a1.mp3",
    title: "Can Money Buy Happiness?",
    level: "A1",
    topic: "Life & Goals",
    grammar: ["Present Simple", "Past Simple", "Comparatives & Superlatives"],
    intro: "Two friends, the same money, two different choices.",
    text: `Ella and Max are friends. They are eleven. Last Saturday, their grandma gave them twenty euros each.

Max went to a shop and bought a new phone case. It was cool. He was happy for one day. Then he forgot about it.

Ella did something different. She bought two cinema tickets and some popcorn. She went to the cinema with her best friend. They laughed a lot. With the last two euros, she bought a small cake for her grandma.

A week later, Ella still talks about the film. And she is still happy.

Scientists say that things don't make us happy for a long time. But good times with friends and presents for other people make us happier.

What do you do with your money?`,
    questions: [
      { q: "How old are Ella and Max?", options: ["*Eleven", "Twelve", "Twenty"] },
      { q: "Who gave them money?", options: ["*Their grandma", "Their teacher", "Their mum"] },
      { q: "How much money did they get each?", options: ["*Twenty euros", "Two euros", "Ten euros"] },
      { q: "What did Max buy?", options: ["*A phone case", "Cinema tickets", "A cake"] },
      { q: "How long was Max happy?", options: ["*One day", "One week", "One year"] },
      { q: "Where did Ella go?", options: ["*To the cinema", "To a phone shop", "To school"] },
      { q: "What did Ella buy for her grandma?", options: ["*A small cake", "Popcorn", "A phone case"] },
      { q: "What makes us happier, according to scientists?", options: ["*Good times with friends and presents for others", "New things", "More money in the bank"] }
    ],
    vocab: [
      ["each", "for every person"],
      ["phone case", "a cover for your phone"],
      ["cool", "very good; fashionable"],
      ["forget", "not remember"],
      ["ticket", "a piece of paper that lets you go into a cinema or travel"],
      ["scientist", "a person who studies the world"]
    ],
    gapBank: true,
    gaps: [
      "Their grandma [gave](give) them twenty euros.",
      "Max [bought](buy) a phone case.",
      "Ella [went](go) to the cinema.",
      "They [laughed](laugh) a lot.",
      "Ella still [talks](talk) about the film.",
      "Things [don't make/do not make](not make) us happy for long.",
      "Good times with friends make us [happier](happy)."
    ],
    writing: "Write 4 to 6 sentences. What did you buy last month? Did it make you happy? What makes you happy?"
  },
  {
    id: "money-a2",
    audio: "audio/uk/money-a2.mp3",
    audioUS: "audio/us/money-a2.mp3",
    title: "Can Money Buy Happiness?",
    level: "A2",
    topic: "Life & Goals",
    grammar: ["Past Simple", "Present Simple", "Comparatives & Superlatives", "Countability"],
    intro: "Scientists gave people money and told them how to spend it. Here's what happened.",
    text: `Does money make people happy? Scientists in Canada did an interesting experiment to find out.

They gave people in the street an envelope with some money in it. Some people got five dollars, and some got twenty. Then the scientists told them how to spend it. Half of the people had to spend the money on themselves. They bought a coffee or a T-shirt, for example. The other half had to spend it on someone else. They bought presents for friends or gave money to charity.

In the evening, the scientists called everyone and asked, "How happy are you today?" The people who spent the money on others were happier! And it didn't matter much if they had five dollars or twenty.

Other studies show similar things. A new phone or new trainers make us happy, but only for a short time. Soon we get used to them, and we want something new. But experiences make us happy for longer. A trip, a concert or a day at the lake with friends are experiences. We remember them and talk about them for years.

Of course, money is important. People need money for food, a home and a good life. But after that, more money doesn't always mean more happiness.

What makes you happy?`,
    questions: [
      { q: "Where did the scientists do the experiment?", options: ["*In Canada", "In the USA", "In the Czech Republic"] },
      { q: "What did the scientists give people?", options: ["*An envelope with money", "A coffee", "A T-shirt"] },
      { q: "How much money did people get?", options: ["*Five or twenty dollars", "One hundred dollars", "Fifty dollars"] },
      { q: "What did half of the people have to do?", options: ["*Spend the money on someone else", "Save the money", "Give it back"] },
      { q: "When did the scientists call everyone?", options: ["*In the evening", "The next week", "In the morning"] },
      { q: "Who was happier?", options: ["*People who spent money on others", "People who spent money on themselves", "People with twenty dollars"] },
      { q: "Was the amount of money important?", options: ["*Not very much", "Yes, very important", "Only for children"] },
      { q: "Why do new things make us happy for only a short time?", options: ["*We get used to them.", "They break quickly.", "They are expensive."] },
      { q: "Which is an experience?", options: ["*A day at the lake with friends", "New trainers", "A new phone"] },
      { q: "What does the writer say about money?", options: ["*We need it, but more isn't always better.", "It is not important at all.", "It always makes us happy."] }
    ],
    vocab: [
      ["experiment", "a test to find out something new"],
      ["envelope", "a paper cover for a letter"],
      ["spend", "use money to buy things"],
      ["charity", "an organisation that helps people in need"],
      ["matter", "be important"],
      ["get used to", "start to feel that something is normal"],
      ["experience", "something that happens to you, like a trip or a concert"],
      ["happiness", "the feeling of being happy"]
    ],
    gaps: [
      "The scientists [did](do) an interesting experiment.",
      "They [gave](give) people some money.",
      "Some people [bought](buy) presents for friends.",
      "The people who spent money on others [were](be) happier.",
      "We soon [get](get) used to new things.",
      "Experiences make us happy for [longer](long).",
      "That trip was [the best](good) day of my life.",
      "I don't have [much](much / many) money.",
      "How [many](much / many) presents did you buy?"
    ],
    writing: "Imagine you have fifty euros (50 to 80 words). How do you spend it? Do you buy a thing, an experience or a present for someone? Why?"
  },
  {
    id: "money-b1",
    audio: "audio/uk/money-b1.mp3",
    audioUS: "audio/us/money-b1.mp3",
    title: "Can Money Buy Happiness?",
    level: "B1",
    topic: "Life & Goals",
    grammar: ["Present Perfect", "Conditionals", "Past Simple", "Comparatives & Superlatives"],
    intro: "Lottery winners, new trainers and five-dollar experiments: what science says about money and happiness.",
    text: `If you won a million euros tomorrow, would you be happier? Most people say yes without thinking. But psychologists who have studied the question have found that the answer is more complicated.

In a famous study from 1978, researchers interviewed people who had won large sums in the lottery and compared them with people who hadn't. A year or so later, the winners weren't much happier than anyone else. Even more surprisingly, they took less pleasure in everyday things, like chatting with friends or eating breakfast.

The reason is something psychologists call 'hedonic adaptation'. We get used to good things very quickly. When you buy new trainers, you feel great for a few days. Then they simply become your trainers, and you start wanting the next thing.

So is money useless for happiness? Not at all. Having enough money for food, a safe home and healthcare makes a huge difference, and research suggests that for most people, happiness continues to rise as income grows. But how you spend money may matter as much as how much you have.

In one well-known experiment in Canada, researchers gave people envelopes containing either five or twenty dollars. Some were told to spend it on themselves, and others on someone else. By the evening, those who had spent it on others felt happier, whatever the amount.

Other studies have shown that spending on experiences, such as a trip, a concert or a meal with friends, brings longer-lasting happiness than spending on things. Experiences are often shared with others, they become part of who we are, and we enjoy remembering them. Some researchers have also found that people who use money to buy time, for example by paying someone to do jobs they hate, report feeling more satisfied with life.

So next time you have some money to spend, ask yourself: will this still make me happy in a month? If the answer is no, maybe a day out with friends is the better choice.`,
    questions: [
      { q: "What do most people believe about winning a lot of money?", options: ["*It would make them happier.", "It would make them sad.", "It would change nothing."] },
      { q: "What did the 1978 study find about lottery winners?", options: ["*They weren't much happier than other people.", "They were much happier.", "They had all lost their money."] },
      { q: "What else did the winners experience?", options: ["*Less pleasure in everyday things", "More pleasure in eating", "More friends"] },
      { q: "What is 'hedonic adaptation'?", options: ["*Getting used to good things quickly", "Learning to save money", "Feeling sad after shopping"] },
      { q: "What does research suggest about income and happiness?", options: ["*For most people, happiness rises as income grows.", "Income has no effect on happiness.", "Rich people are always unhappy."] },
      { q: "What happened in the Canadian experiment?", options: ["*People who spent money on others felt happier.", "People who spent twenty dollars felt happier.", "Nobody felt happier."] },
      { q: "Why do experiences bring longer-lasting happiness?", options: ["*They are shared, become part of us and we remember them.", "They are cheaper than things.", "They last for years."] },
      { q: "What does 'buying time' mean in the text?", options: ["*Paying someone to do jobs you hate", "Buying a new watch", "Working more hours"] },
      { q: "Which question does the writer suggest asking?", options: ["*Will this still make me happy in a month?", "Is this the cheapest option?", "Do my friends have this?"] },
      { q: "What is the writer's main idea?", options: ["*How you spend money matters for happiness.", "Money is useless.", "You should never buy things."] }
    ],
    vocab: [
      ["complicated", "not simple"],
      ["sum", "an amount of money"],
      ["lottery", "a game where people buy tickets and can win money"],
      ["take pleasure in", "enjoy"],
      ["adaptation", "the process of changing to fit a new situation"],
      ["income", "money that you earn"],
      ["long-lasting", "continuing for a long time"],
      ["satisfied", "pleased because you have what you wanted"]
    ],
    gaps: [
      "If you [won](win) a million euros, would you be happier?",
      "Psychologists who [have studied/'ve studied](study) the question found it complicated.",
      "The researchers interviewed people who [had won/'d won](win) the lottery.",
      "Those who [had spent/'d spent](spend) money on others felt happier.",
      "If you [spend](spend) money on experiences, you will remember them for years.",
      "Experiences bring [longer-lasting](long-lasting) happiness than things.",
      "I [have never won/'ve never won](never win) anything in my life.",
      "If I [had](have) more free time, I would travel more.",
      "We get used to new things very [quickly](quick)."
    ],
    writing: "Write a short article (100 to 130 words) for a teen magazine: 'How to be happy with your pocket money'. Use ideas from the text and give three tips."
  },
  {
    id: "money-b2",
    audio: "audio/uk/money-b2.mp3",
    audioUS: "audio/us/money-b2.mp3",
    title: "Can Money Buy Happiness?",
    level: "B2",
    topic: "Life & Goals",
    grammar: ["Present Perfect", "Conditionals", "Passive", "Articles"],
    intro: "Does happiness stop rising at a certain income? How two rival studies found common ground.",
    text: `For years, one of the most quoted findings in the science of happiness was a precise figure: seventy-five thousand dollars. In 2010, the Nobel Prize-winning psychologist Daniel Kahneman and the economist Angus Deaton analysed hundreds of thousands of responses from American adults and concluded that, while people's overall satisfaction with life kept rising with income, their day-to-day emotional well-being levelled off at around that annual income. Beyond it, extra money seemed to buy little extra joy.

The idea was immensely appealing. It suggested that once our basic needs were met, chasing a higher salary was largely pointless. Then, in 2021, a young researcher named Matthew Killingsworth challenged it. Using a smartphone app that asked tens of thousands of people how they felt at random moments of the day, he found no plateau at all: happiness continued to rise steadily with income, well beyond seventy-five thousand dollars.

Rather than fighting it out in academic journals, the rivals did something unusual. Together with a third psychologist, Barbara Mellers, acting as a neutral referee, they reanalysed Killingsworth's data and published a joint paper in 2023. Their conclusion reconciled both positions. For most people, happiness does keep increasing with income. But for the least happy fifth of the population, it rises up to about a hundred thousand dollars and then stops, presumably because their unhappiness stems from problems, such as illness or loss, that money cannot fix.

Other research has focused less on how much we earn than on how we spend it. Experiments have found that people who spend money on others report greater happiness than those who spend the same amount on themselves. Experiences tend to provide longer-lasting satisfaction than possessions, partly because they are shared and partly because they resist comparison: your holiday cannot easily be measured against your neighbour's in the way a car can. And there is growing evidence that using money to buy time, by paying to avoid tasks we hate, is linked with greater life satisfaction.

Relative wealth matters too. Studies suggest that people often judge their income less by what it can buy than by how it compares with those around them, which may explain why rising national wealth does not always produce happier citizens.

So can money buy happiness? Up to a point, and for most people, beyond it. But had Kahneman and Killingsworth simply dismissed each other's work, we might still believe in a magic number. Their collaboration offers a lesson of its own: sometimes the most satisfying answers come from people who are willing to admit they might be wrong.`,
    questions: [
      { q: "What did Kahneman and Deaton conclude in 2010?", options: ["*Day-to-day happiness levelled off at around $75,000.", "Money has no effect on happiness.", "Happiness keeps rising forever."] },
      { q: "Why was the $75,000 idea so appealing?", options: ["*It suggested that chasing more money was pointless after a point.", "It was easy to earn that amount.", "It proved that rich people are unhappy."] },
      { q: "How did Killingsworth collect his data?", options: ["*Through an app asking people how they felt at random moments", "By interviewing lottery winners", "By studying tax records"] },
      { q: "What did Killingsworth find in 2021?", options: ["*Happiness kept rising with income.", "Happiness stopped at $75,000.", "Happiness fell as income rose."] },
      { q: "What was unusual about how the rivals dealt with their disagreement?", options: ["*They worked together with a neutral referee.", "They took each other to court.", "They refused to discuss it."] },
      { q: "What did the 2023 joint paper conclude about most people?", options: ["*Their happiness keeps increasing with income.", "Their happiness stops at $100,000.", "Their happiness depends only on health."] },
      { q: "What happens for the least happy fifth of people?", options: ["*Happiness stops rising at about $100,000.", "Happiness never rises.", "Happiness rises without limit."] },
      { q: "Why might money not help the least happy group beyond a point?", options: ["*Their unhappiness comes from problems money can't solve.", "They spend money badly.", "They don't earn enough."] },
      { q: "Why do experiences 'resist comparison'?", options: ["*They are hard to measure against other people's.", "They are always more expensive.", "Nobody talks about them."] },
      { q: "What does research say about 'buying time'?", options: ["*It is linked with greater life satisfaction.", "It makes people lazy.", "It has no effect."] },
      { q: "Why might richer countries not always have happier citizens?", options: ["*People compare their income with others around them.", "Rich countries have worse weather.", "Money loses value over time."] },
      { q: "What lesson does the writer draw from the collaboration?", options: ["*Good answers can come from admitting you might be wrong.", "Scientists should never work together.", "The magic number is still correct."] }
    ],
    vocab: [
      ["level off", "stop rising and stay at the same level"],
      ["appealing", "attractive and interesting"],
      ["plateau", "a period when something stops increasing"],
      ["rival", "a person competing with another"],
      ["referee", "a neutral person who makes sure that something is fair"],
      ["reconcile", "find a way for two different ideas to agree"],
      ["stem from", "be caused by"],
      ["possessions", "things that you own"],
      ["relative", "compared with something else"],
      ["dismiss", "decide that something is not worth considering"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "The figure of $75,000 [was quoted](quote) for years.",
      "Researchers [have found/'ve found](find) that experiences bring more lasting joy.",
      "Had the rivals dismissed each other's work, we [might still believe](might / still / believe) in a magic number.",
      "If they [hadn't worked/had not worked](not work) together, the question would still be open.",
      "The data [was reanalysed/were reanalysed](reanalyse) by all three researchers.",
      "Once basic needs [are met](meet), extra money matters less, the theory said.",
      "If I [had](have) a million euros, I'd give some of it away.",
      "[–](a / the / –) Money can't fix every problem in [–](a / the / –) life.",
      "People are used to [comparing](compare) themselves with their neighbours.",
      "The richer people become, the [more](much) they tend to compare."
    ],
    writing: "Write an opinion essay (150 to 200 words): 'Money can buy happiness, but only if you spend it wisely.' Use evidence from the text and include at least one third or mixed conditional."
  },
  {
    id: "uniforms-a1",
    audio: "audio/uk/uniforms-a1.mp3",
    audioUS: "audio/us/uniforms-a1.mp3",
    title: "School Uniforms",
    level: "A1",
    topic: "School & Learning",
    grammar: ["Present Simple", "Present Continuous", "Comparatives & Superlatives"],
    intro: "Emma wears a uniform to school. Petr doesn't. Who is happier?",
    text: `Emma is twelve, and she lives in Bristol, in England. Every morning, she puts on her school uniform: a white shirt, a blue jumper, a grey skirt and black shoes. All the students at her school wear the same clothes.

Petr is twelve too, and he lives in Brno, in the Czech Republic. Czech schools don't have uniforms. Today, Petr is wearing jeans, a green hoodie and trainers.

Emma likes her uniform. "It's easy," she says. "I don't think about clothes in the morning. And everybody looks the same, so it's fair."

Petr likes his clothes better. "I can wear my favourite things," he says. "My clothes show who I am."

What about you? Do you want a school uniform?`,
    questions: [
      { q: "Where does Emma live?", options: ["*In Bristol", "In Brno", "In London"] },
      { q: "What colour is Emma's jumper?", options: ["*Blue", "Grey", "Green"] },
      { q: "Who wears the same clothes at Emma's school?", options: ["*All the students", "Only the girls", "Only the teachers"] },
      { q: "Do Czech schools have uniforms?", options: ["*No, they don't.", "Yes, they do.", "Only on Mondays."] },
      { q: "What is Petr wearing today?", options: ["*Jeans, a green hoodie and trainers", "A white shirt and a grey skirt", "A blue jumper"] },
      { q: "Why does Emma like her uniform?", options: ["*It's easy and fair.", "It's very cheap.", "Its colour is green."] },
      { q: "Why does Petr like his clothes?", options: ["*He can wear his favourite things.", "They are new.", "His mum chooses them."] },
      { q: "What do Petr's clothes show?", options: ["*Who he is", "His age", "His school"] }
    ],
    vocab: [
      ["uniform", "special clothes that all people in a group wear"],
      ["put on", "start to wear clothes"],
      ["jumper", "a warm piece of clothing for the top of your body"],
      ["hoodie", "a jumper with a hood for your head"],
      ["the same", "not different"],
      ["fair", "equal for everybody"]
    ],
    gapBank: true,
    gaps: [
      "Emma [puts](put) on her uniform every morning.",
      "All the students [wear](wear) the same clothes.",
      "Czech schools [don't have/do not have](not have) uniforms.",
      "Today, Petr [is wearing/'s wearing](wear) jeans.",
      "Emma [likes](like) her uniform.",
      "Petr likes his own clothes [better](good).",
      "Look! The students [are walking/'re walking](walk) to school."
    ],
    writing: "Write 4 to 6 sentences. What do you wear to school? Do you want a uniform? Why or why not?"
  },
  {
    id: "uniforms-a2",
    audio: "audio/uk/uniforms-a2.mp3",
    audioUS: "audio/us/uniforms-a2.mp3",
    title: "School Uniforms",
    level: "A2",
    topic: "School & Learning",
    grammar: ["Past Simple", "Present Simple", "Comparatives & Superlatives", "Articles"],
    intro: "Yellow socks, sailor collars and a class vote: school uniforms around the world.",
    text: `In many countries, students wear school uniforms. In the UK, Ireland, Australia, Japan and India, most schools have one. In other countries, like the Czech Republic, Germany and France, students usually wear their own clothes.

Uniforms are not new. Christ's Hospital, a school near London, opened in 1552. Its students still wear the same uniform today: a long blue coat, a white collar and bright yellow socks! A few years ago, the students voted about it. Most of them wanted to keep it.

In Japan, some girls wear sailor uniforms with a big collar. A navy uniform was the idea for this style about a hundred years ago. In India, uniforms are often bright colours, and every school has its own colour.

So are uniforms a good idea? Some people say yes. Everybody looks the same, so rich and poor students feel equal. Mornings are easier, and students feel part of a team. Other people say no. Uniforms can be expensive, and students can't show their own style.

Last month, our English class had a debate about it. At the end, we voted. Twelve students wanted a uniform, and fourteen students didn't. But we all agreed on one thing: comfortable shoes are the most important!`,
    questions: [
      { q: "In which country do students usually NOT wear uniforms?", options: ["*Germany", "Japan", "Australia"] },
      { q: "When did Christ's Hospital open?", options: ["*In 1552", "In 1952", "In 1855"] },
      { q: "What colour are the socks at Christ's Hospital?", options: ["*Yellow", "Blue", "White"] },
      { q: "What did the students at Christ's Hospital vote for?", options: ["*To keep the old uniform", "To stop wearing uniforms", "New red socks"] },
      { q: "Where did the idea for Japanese sailor uniforms come from?", options: ["*A navy uniform", "A football team", "A film"] },
      { q: "What is special about uniforms in India?", options: ["*They are often bright colours.", "They are always black.", "Students make them."] },
      { q: "Why do some people think uniforms are fair?", options: ["*Rich and poor students look the same.", "They are free.", "Teachers wear them too."] },
      { q: "What is one argument against uniforms?", options: ["*They can be expensive.", "They are too warm.", "They are too easy."] },
      { q: "How many students in the writer's class wanted a uniform?", options: ["*Twelve", "Fourteen", "Twenty-six"] },
      { q: "What did everybody agree on?", options: ["*Comfortable shoes are the most important.", "Uniforms are the best.", "Yellow socks are great."] }
    ],
    vocab: [
      ["collar", "the part of a shirt or coat around your neck"],
      ["bright", "strong and easy to see (about colours)"],
      ["vote", "choose something by putting up your hand or writing on paper"],
      ["sailor", "a person who works on a ship"],
      ["navy", "the part of an army that works on ships"],
      ["equal", "the same in value or importance"],
      ["debate", "a discussion where people give different opinions"],
      ["comfortable", "nice to wear; not hurting"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Christ's Hospital [opened](open) in 1552.",
      "The students [voted](vote) to keep their uniform.",
      "Students in [the](a / the / –) UK usually wear uniforms.",
      "Students in [–](a / the / –) Germany usually wear their own clothes.",
      "Uniforms can be [more expensive](expensive) than normal clothes.",
      "Students [can't show/cannot show](not can show) their own style.",
      "Last month, our class [had](have) a debate.",
      "Fourteen students [didn't want/did not want](not want) a uniform.",
      "Comfortable shoes are [the most important](important)!"
    ],
    writing: "Write about your perfect school clothes (50 to 80 words). Do you want a uniform? What colours? What clothes? Why?"
  },
  {
    id: "uniforms-b1",
    audio: "audio/uk/uniforms-b1.mp3",
    audioUS: "audio/us/uniforms-b1.mp3",
    title: "School Uniforms",
    level: "B1",
    topic: "School & Learning",
    grammar: ["Present Perfect", "Conditionals", "Passive", "Comparatives & Superlatives"],
    intro: "Do uniforms make schools fairer, or do they just make families poorer? Both sides of the debate.",
    text: `Few school topics cause as many arguments as uniforms. In countries such as the UK, Japan and Australia, they're seen as completely normal. In others, including the Czech Republic, most students have never worn one. So which system is better?

Supporters of uniforms usually start with fairness. If everyone wears the same clothes, they say, nobody can be judged for wearing cheap or unfashionable things, and pressure to follow expensive trends disappears, at least during the school day. Uniforms can also create a sense of belonging, the feeling of being part of a team. Many parents like them for practical reasons: there's no morning argument about what to wear, and it's easy to see who belongs on the school grounds.

Opponents have strong arguments too. The first is cost. In England, families have often complained that uniforms with school logos, which can only be bought from one shop, are far more expensive than ordinary clothes. In 2021, a new law was passed to make uniforms more affordable. Critics also say that uniforms limit students' freedom to express their personality, and that teenagers learn more about responsibility if they're allowed to make their own choices.

What about the claim that uniforms improve behaviour and grades? Surprisingly, research has found little evidence. One large American study, published in 2021, compared thousands of children in schools with and without uniforms and found no clear difference in behaviour or attendance. Some students in uniform schools actually reported a weaker sense of belonging.

Some schools have found a middle way. Instead of a strict uniform, they have a simple dress code, for example plain colours and no offensive slogans. Others let students help design their own uniform, or allow trousers and skirts for everyone.

If your school introduced a uniform tomorrow, how would you feel? And if you could design it yourself, what would it look like?`,
    questions: [
      { q: "How are uniforms seen in the UK and Japan?", options: ["*As completely normal", "As old-fashioned", "As a punishment"] },
      { q: "What is the main argument of supporters?", options: ["*Uniforms make things fairer.", "Uniforms are cheaper.", "Uniforms look fashionable."] },
      { q: "What is a 'sense of belonging'?", options: ["*The feeling of being part of a group", "The feeling of owning things", "The feeling of being tired"] },
      { q: "Why do many parents like uniforms?", options: ["*There are no morning arguments about clothes.", "Children grow more slowly.", "They are always free."] },
      { q: "Why are some uniforms in England expensive?", options: ["*Items with logos can only be bought from one shop.", "They are made of silk.", "They change every month."] },
      { q: "What did the law of 2021 try to do?", options: ["*Make uniforms more affordable", "Ban uniforms", "Make all uniforms blue"] },
      { q: "What do critics say uniforms limit?", options: ["*Students' freedom to express their personality", "Students' grades", "Students' sport"] },
      { q: "What did the 2021 American study find?", options: ["*No clear difference in behaviour or attendance", "Much better behaviour with uniforms", "Much worse grades with uniforms"] },
      { q: "What is a 'dress code'?", options: ["*Simple rules about what to wear", "A secret password", "A school uniform shop"] },
      { q: "Which 'middle way' is NOT mentioned?", options: ["*Wearing uniforms only on Fridays", "A simple dress code", "Letting students design the uniform"] }
    ],
    vocab: [
      ["judge", "form an opinion about someone, often unfairly"],
      ["unfashionable", "not popular or modern"],
      ["trend", "a new fashion or style that many people follow"],
      ["sense of belonging", "the feeling of being part of a group"],
      ["affordable", "not too expensive"],
      ["express", "show what you think or feel"],
      ["attendance", "how often students go to school"],
      ["offensive", "rude or likely to upset people"]
    ],
    gaps: [
      "Most Czech students [have never worn/'ve never worn](never wear) a uniform.",
      "In the UK, uniforms [are seen](see) as normal.",
      "In 2021, a new law [was passed](pass).",
      "If everyone [wears](wear) the same clothes, nobody can be judged.",
      "If my school [introduced](introduce) a uniform, I would be unhappy.",
      "If I [could](can) design my uniform, I would choose dark green.",
      "Uniforms with logos are far [more expensive](expensive) than ordinary clothes.",
      "Some schools [have found/'ve found](find) a middle way.",
      "There is [little](little / few) evidence that uniforms improve grades."
    ],
    writing: "Write a for-and-against essay (100 to 130 words): 'Should Czech schools introduce uniforms?' Give two arguments for, two against and your own opinion."
  },
  {
    id: "uniforms-b2",
    audio: "audio/uk/uniforms-b2.mp3",
    audioUS: "audio/us/uniforms-b2.mp3",
    title: "School Uniforms",
    level: "B2",
    topic: "School & Learning",
    grammar: ["Passive", "Present Perfect", "Conditionals", "Articles"],
    intro: "Equality, identity and the price of a blazer: what the evidence says about uniforms.",
    text: `At Christ's Hospital, a boarding school in the south of England, pupils still wear essentially the same outfit as they did in the sixteenth century: a long blue coat, knee breeches and bright yellow socks. When students were asked a few years ago whether they wanted to keep it, an overwhelming majority voted yes. It is an extreme example, but it illustrates something important: uniforms are rarely just about clothes. They are bound up with tradition, identity and ideas about what school is for.

The case in favour rests largely on equality. In a uniform, the argument goes, the child whose family can afford designer trainers and the child whose family cannot are indistinguishable, which protects the latter from teasing and relieves everyone of the pressure to keep up with fashion. Head teachers also argue that uniforms set a purposeful tone, signalling that school is a place of work, much as a suit might in an office.

Yet the evidence that uniforms actually change behaviour or results is surprisingly thin. A large study published in 2021, which followed thousands of American pupils, found no significant effect on behaviour, attendance or a range of social skills. If anything, pupils in uniform schools reported a slightly weaker sense of belonging. Researchers have suggested that any improvement seen after a school introduces a uniform is often the result of other changes introduced at the same time, such as new leadership or stricter rules.

Cost has become a particularly heated issue in Britain. Uniforms carrying a school logo, which can typically be bought from only one supplier, have been criticised for pushing up prices, and charities have warned that the expense places a real burden on low-income families. In response, legislation was passed in 2021 requiring schools in England to keep uniforms affordable, and limits on the number of branded items have since been introduced. Ironically, a measure designed to hide inequality had in some cases made it worse.

Meanwhile, debates about gender have prompted many schools to rethink rules that once required girls to wear skirts. Increasingly, uniform policies allow all pupils to choose between trousers and skirts, a change that would have been unthinkable a generation ago.

Perhaps the most sensible conclusion is that uniforms are neither the miracle their supporters claim nor the oppression their critics fear. What matters more is how a school treats its students. Had schools spent as much energy on building genuine belonging as on regulating the length of skirts, the debate might never have become so heated.`,
    questions: [
      { q: "What does the example of Christ's Hospital illustrate?", options: ["*Uniforms are connected with tradition and identity.", "Uniforms are always unpopular.", "Old uniforms are cheaper."] },
      { q: "According to supporters, how do uniforms protect poorer pupils?", options: ["*Nobody can see who has expensive clothes.", "They receive free trainers.", "They get better grades."] },
      { q: "Why do head teachers compare uniforms to office suits?", options: ["*Both signal a serious place of work.", "Both are expensive.", "Both are uncomfortable."] },
      { q: "How does the writer describe the evidence for uniforms improving behaviour?", options: ["*Surprisingly weak", "Very strong", "Completely unknown"] },
      { q: "What did the 2021 study find about belonging?", options: ["*Pupils in uniform schools felt slightly less belonging.", "Uniforms greatly increased belonging.", "Belonging was not studied."] },
      { q: "Why might schools seem to improve after introducing uniforms?", options: ["*Other changes are often made at the same time.", "Uniforms make students cleverer.", "Teachers give higher marks."] },
      { q: "Why have logo uniforms been criticised in Britain?", options: ["*They push up prices because there is only one supplier.", "The logos are offensive.", "They wear out quickly."] },
      { q: "What did the 2021 legislation require?", options: ["*Schools must keep uniforms affordable.", "All schools must have uniforms.", "Uniforms must be blue."] },
      { q: "What is 'ironic' about expensive uniforms?", options: ["*A measure meant to hide inequality sometimes increased it.", "Rich families prefer cheap uniforms.", "Uniforms were invented by fashion designers."] },
      { q: "How have uniform rules changed regarding gender?", options: ["*All pupils can increasingly choose trousers or skirts.", "Girls must now wear trousers.", "Boys must now wear skirts."] },
      { q: "What is the writer's overall conclusion?", options: ["*How a school treats students matters more than uniforms.", "Uniforms should be banned.", "Every school needs a uniform."] },
      { q: "What does the writer suggest in the final sentence?", options: ["*Schools have focused on the wrong things.", "Skirts should be longer.", "The debate is not important."] }
    ],
    vocab: [
      ["boarding school", "a school where students live during term"],
      ["overwhelming", "very large; much more than others"],
      ["be bound up with", "be closely connected with"],
      ["indistinguishable", "impossible to tell apart"],
      ["tease", "laugh at someone in an unkind way"],
      ["purposeful", "showing a clear aim; serious"],
      ["supplier", "a company that provides goods"],
      ["burden", "something difficult or worrying that you have to deal with"],
      ["legislation", "a law or group of laws"],
      ["oppression", "cruel and unfair control over people"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "When students [were asked](ask) whether they wanted to keep it, most voted yes.",
      "Logo uniforms [have been criticised](criticise) for pushing up prices.",
      "Legislation [was passed](pass) in 2021.",
      "Limits on branded items [have since been introduced](since / introduce).",
      "A measure designed to hide inequality [had made/'d made](make) it worse in some cases.",
      "Had schools focused on belonging, the debate [might never have become](might / never / become) so heated.",
      "If pupils [could](can) choose, many would wear trousers.",
      "[–](a / the / –) Uniforms are rarely just about [–](a / the / –) clothes.",
      "Pupils at Christ's Hospital are used to [wearing](wear) yellow socks.",
      "The [more](much) expensive the uniform, the bigger the burden on families."
    ],
    writing: "Write an opinion essay (150 to 200 words): 'School uniforms do more harm than good.' Use evidence from the text and include at least one passive form and one third conditional."
  },
  {
    id: "unusualjobs-a1",
    audio: "audio/uk/unusualjobs-a1.mp3",
    audioUS: "audio/us/unusualjobs-a1.mp3",
    title: "Unusual Jobs",
    level: "A1",
    topic: "Work & Future",
    grammar: ["Present Simple", "There is / There are"],
    intro: "Meet three people with very strange jobs.",
    text: `Do you want a fun job? Meet three people with very unusual jobs.

Freddie lives in London. He waits in queues for other people! People pay him, and he waits for concert tickets or new trainers. Sometimes he waits for ten hours. He takes a chair, a book and a warm coat.

Rosa is an ice cream taster in the USA. Every day, she tastes new ice creams. She uses a gold spoon, because a gold spoon doesn't change the taste. She doesn't eat all the ice cream. She tastes it, and then she spits it out!

Ken builds big models with Lego bricks. He works at a Lego park in England. His models are houses, ships and animals. One model has two hundred thousand bricks!

Which job do you like?`,
    questions: [
      { q: "Where does Freddie live?", options: ["*In London", "In the USA", "In Japan"] },
      { q: "What does Freddie do?", options: ["*He waits in queues for other people.", "He sells tickets.", "He makes trainers."] },
      { q: "What does Freddie take with him?", options: ["*A chair, a book and a warm coat", "A bed and a TV", "Ice cream"] },
      { q: "What is Rosa's job?", options: ["*Ice cream taster", "Cook", "Teacher"] },
      { q: "What kind of spoon does Rosa use?", options: ["*A gold spoon", "A plastic spoon", "A big spoon"] },
      { q: "Does Rosa eat all the ice cream?", options: ["*No, she spits it out.", "Yes, every day.", "Yes, but only on Fridays."] },
      { q: "What does Ken build?", options: ["*Models with Lego bricks", "Real houses", "Ships for the sea"] },
      { q: "How many bricks has one of Ken's models got?", options: ["*Two hundred thousand", "Two hundred", "Two thousand"] }
    ],
    vocab: [
      ["unusual", "different and strange"],
      ["queue", "a line of people who are waiting"],
      ["trainers", "sports shoes"],
      ["taste", "try food to see what it is like"],
      ["spit out", "push food out of your mouth"],
      ["brick", "a small block for building"]
    ],
    gapBank: true,
    gaps: [
      "Freddie [lives](live) in London.",
      "People [pay](pay) him to wait.",
      "Rosa [tastes](taste) new ice creams every day.",
      "She [doesn't eat/does not eat](not eat) all the ice cream.",
      "Ken [works](work) at a Lego park.",
      "[There are](there / be) two hundred thousand bricks in one model.",
      "I [can't wait/cannot wait](not can wait) for ten hours!"
    ],
    writing: "Write 4 to 6 sentences about a job you like. What does the person do every day? Why do you like it?"
  },
  {
    id: "unusualjobs-a2",
    audio: "audio/uk/unusualjobs-a2.mp3",
    audioUS: "audio/us/unusualjobs-a2.mp3",
    title: "Unusual Jobs",
    level: "A2",
    topic: "Work & Future",
    grammar: ["Past Simple", "Present Simple", "Present Continuous", "Comparatives & Superlatives"],
    intro: "A day with a golf ball diver, and a few more jobs you never knew about.",
    text: `Last summer, I spent a day with Jake. Jake is a golf ball diver in Florida, in the USA.

Golf players often hit their balls into lakes. They don't go in and get them. But Jake does! He puts on his diving clothes and goes into the dark water. He can't see anything, so he finds the balls with his hands. On a good day, he finds about three thousand balls. Then he cleans them and sells them again.

"It isn't an easy job," Jake told me. "The water is cold and dirty. And in Florida, there are sometimes alligators in the lakes!"

Was he scared? "Sometimes," he laughed. "But I love my job. Every day is different, and I'm my own boss."

There are many other unusual jobs. In Tokyo, train pushers help people get into very full trains in the morning. In China, panda nannies look after baby pandas. They feed them, play with them and clean their homes. And some holiday companies pay people to test water slides. They go down the slides all day and write reports!

Right now, I'm writing a report too. It's about my day with Jake. My hands are still cold!

Which job is the best for you?`,
    questions: [
      { q: "Where does Jake work?", options: ["*In Florida", "In Tokyo", "In China"] },
      { q: "What does Jake look for?", options: ["*Golf balls", "Fish", "Old coins"] },
      { q: "How does Jake find the balls?", options: ["*With his hands", "With his eyes", "With a dog"] },
      { q: "How many balls does he find on a good day?", options: ["*About three thousand", "About three hundred", "About thirty"] },
      { q: "What does Jake do with the balls?", options: ["*He cleans them and sells them.", "He throws them away.", "He gives them to children."] },
      { q: "Which is NOT a problem in Jake's job?", options: ["*The water is too hot.", "The water is cold.", "There are sometimes alligators."] },
      { q: "Why does Jake love his job?", options: ["*Every day is different and he's his own boss.", "It's very easy.", "He works with his friends."] },
      { q: "What do train pushers do?", options: ["*They help people get into full trains.", "They drive trains.", "They clean trains."] },
      { q: "What do panda nannies do?", options: ["*They look after baby pandas.", "They sell toy pandas.", "They take photos for tourists."] },
      { q: "What is the writer doing right now?", options: ["*Writing a report", "Diving in a lake", "Testing a water slide"] }
    ],
    vocab: [
      ["diver", "a person who swims under water"],
      ["lake", "a big area of water with land all around it"],
      ["alligator", "a big animal like a crocodile"],
      ["scared", "afraid"],
      ["boss", "the person who tells you what to do at work"],
      ["nanny", "a person who looks after children"],
      ["feed", "give food to"],
      ["report", "a text that tells people about something"]
    ],
    gaps: [
      "Last summer, I [spent](spend) a day with Jake.",
      "Jake [puts](put) on his diving clothes.",
      "He [can't see/cannot see](not can see) anything in the water.",
      "\"It [isn't/is not](not be) an easy job,\" Jake told me.",
      "Jake [laughed](laugh) at my question.",
      "Right now, I [am writing/'m writing](write) a report.",
      "The water in the lake is [colder](cold) than the sea.",
      "Which job is [the most interesting](interesting)?",
      "Panda nannies [play](play) with the baby pandas."
    ],
    writing: "Write about an unusual job you know about (50 to 80 words). What does the person do? Is it easy or difficult? Do you want this job?"
  },
  {
    id: "unusualjobs-b1",
    audio: "audio/uk/unusualjobs-b1.mp3",
    audioUS: "audio/us/unusualjobs-b1.mp3",
    title: "Unusual Jobs",
    level: "B1",
    topic: "Work & Future",
    grammar: ["Present Perfect", "Past Simple", "Conditionals", "Countability"],
    intro: "Snake milkers, pet food tasters and panda nannies: would you do any of these jobs?",
    text: `When you were little, what did you want to be? A doctor, a footballer, a vet? It's unlikely that anyone said 'a snake milker' or 'a professional queuer'. Yet these are real jobs, and the people who do them often love their work.

In London, for example, a few people earn money by standing in queues for others. Customers pay them to wait for concert tickets, limited-edition trainers or a table at a popular restaurant. Some professional queuers have earned around twenty pounds an hour, and they have learned to bring a folding chair, snacks and plenty of patience.

Some unusual jobs are more serious than they sound. Snake milkers carefully hold venomous snakes and collect their venom, which is then used to make medicine for people who have been bitten. It's dangerous work, and many snake milkers have been bitten themselves at least once.

Other jobs need an excellent sense of taste or smell. Pet food tasters check that dog and cat food has the right smell and texture, although they usually spit it out rather than swallow it. Ice cream tasters protect their tongues so carefully that one American taster's taste buds were insured for a million dollars.

Then there are the dream jobs. In 2014, a panda centre in China advertised for 'panda nannies' to look after the animals for a year: feeding them, playing with them and taking photos for the public. Thousands of people applied. Similarly, some hotels and mattress companies have paid people to test beds by sleeping in them.

So what do all these workers have in common? Most of them didn't plan their careers. They noticed an opportunity, tried something new and discovered that they were good at it.

If you had the chance, which of these jobs would you choose? And which would you never do, even if someone offered you a fortune?`,
    questions: [
      { q: "Why does the writer mention doctors, footballers and vets?", options: ["*They are typical jobs children dream of.", "They are unusual jobs.", "They are badly paid."] },
      { q: "What do professional queuers do?", options: ["*They wait in queues for other people.", "They organise concerts.", "They work in restaurants."] },
      { q: "What have queuers learned to bring?", options: ["*A folding chair, snacks and patience", "A tent and a sleeping bag", "Tickets and money"] },
      { q: "Why is snake venom collected?", options: ["*To make medicine for people who have been bitten", "To sell to zoos", "To feed other snakes"] },
      { q: "What is true about many snake milkers?", options: ["*They have been bitten at least once.", "They are afraid of snakes.", "They work only at night."] },
      { q: "What do pet food tasters check?", options: ["*The smell and texture of the food", "The price of the food", "How much animals eat"] },
      { q: "What do pet food tasters usually do with the food?", options: ["*They spit it out.", "They swallow it.", "They give it to their pets."] },
      { q: "What was insured for a million dollars?", options: ["*An ice cream taster's taste buds", "A panda", "A golden spoon"] },
      { q: "What did the panda nannies have to do?", options: ["*Feed and play with the pandas and take photos", "Build a new panda centre", "Teach children about pandas"] },
      { q: "What do most of these workers have in common?", options: ["*They didn't plan their careers.", "They studied for many years.", "They all work with animals."] }
    ],
    vocab: [
      ["unlikely", "probably not true or not going to happen"],
      ["limited edition", "made in small numbers, so hard to get"],
      ["patience", "being able to wait calmly"],
      ["venomous", "able to bite and put poison into the body"],
      ["texture", "how something feels when you touch or eat it"],
      ["swallow", "make food go down your throat"],
      ["insure", "pay a company that will give you money if something is lost or damaged"],
      ["apply", "ask formally for a job"]
    ],
    gaps: [
      "Some queuers [have earned/'ve earned](earn) twenty pounds an hour.",
      "The venom [is used](use) to make medicine.",
      "Many snake milkers [have been bitten/'ve been bitten](bite) at least once.",
      "In 2014, a panda centre [advertised](advertise) for panda nannies.",
      "If I [had](have) the chance, I would test water slides.",
      "I [wouldn't milk/would not milk](not milk) a snake, even if you paid me a fortune.",
      "Pet food tasters spit out the food [rather than](instead) swallow it.",
      "Queuers need [a lot of/lots of](many / a lot of) patience.",
      "How [many](much / many) people applied for the job?"
    ],
    writing: "Write a job advert (100 to 130 words) for an unusual job that you invent. Say what the person will do, what skills they need and why someone would enjoy it."
  },
  {
    id: "unusualjobs-b2",
    audio: "audio/uk/unusualjobs-b2.mp3",
    audioUS: "audio/us/unusualjobs-b2.mp3",
    title: "Unusual Jobs",
    level: "B2",
    topic: "Work & Future",
    grammar: ["Present Perfect", "Passive", "Conditionals", "Articles"],
    intro: "Foley artists, iceberg wranglers and golf ball divers: the hidden jobs behind everyday life.",
    text: `Ask a group of teenagers what they'd like to do for a living, and you'll probably hear the same handful of answers: doctor, lawyer, game designer, influencer. Yet the world of work is far stranger and more varied than most careers advisers would have you believe. Behind almost every everyday experience, there's someone doing a job you never knew existed.

Consider the films you watch. Many of the sounds in them weren't recorded on set at all. They were created afterwards by Foley artists, named after Jack Foley, who pioneered the technique in Hollywood in the early days of sound film. Working in studios packed with junk, they walk on trays of gravel to imitate footsteps, squeeze bags of cornflour to recreate the crunch of snow and flap old gloves to sound like a bird's wings. If they do their job well, you'll never notice it.

Or think about the morning rush hour in Tokyo, where trains can be so crowded that railway staff, known as oshiya or 'pushers', have traditionally helped squeeze the last passengers inside so that the doors can close. Although they are less common today, the job reveals how a city of millions keeps moving.

Some unusual jobs are surprisingly well paid. Golf ball divers, who search the muddy bottoms of golf-course lakes for lost balls, can collect thousands in a single day. The balls are cleaned and resold, and experienced divers can earn more than many office workers. The downside? Almost zero visibility, cold water and, in Florida, the occasional alligator.

Meanwhile, off the coast of Newfoundland in Canada, iceberg wranglers use ships and enormous ropes to tow icebergs away from oil platforms. Others harvest chunks of ancient ice, which are melted and sold as some of the purest water in the world.

What lessons can we draw from these careers? First, jobs follow needs: wherever there's a problem, someone will eventually be paid to solve it. Second, many of these workers didn't set out to do what they do now. They stumbled into it, and had they insisted on following a conventional path, they might never have found work they love. Finally, unusual doesn't mean unimportant. Without Foley artists, films would sound strangely empty; without iceberg wranglers, oil platforms would be at risk.

So when someone asks what you want to be, it's fine not to know yet. The perfect job for you might be one you haven't even heard of.`,
    questions: [
      { q: "What point does the writer make in the first paragraph?", options: ["*There are many more kinds of jobs than most teenagers know about.", "Most teenagers want to be doctors.", "Careers advisers give bad advice on purpose."] },
      { q: "Why might golf ball divers earn more than office workers?", options: ["*They can collect and resell thousands of balls a day.", "Golf clubs pay them a high salary.", "The job is dangerous, so the government pays extra."] },
      { q: "When are many film sounds created?", options: ["*After the film has been shot", "Before the actors arrive", "During rehearsals"] },
      { q: "Who was Jack Foley?", options: ["*A pioneer of creating sound effects for films", "A famous Hollywood actor", "The inventor of the microphone"] },
      { q: "How do Foley artists imitate snow?", options: ["*By squeezing bags of cornflour", "By walking on gravel", "By freezing water in the studio"] },
      { q: "What does the writer say about a Foley artist's good work?", options: ["*The audience doesn't notice it.", "It wins prizes every year.", "It is always very loud."] },
      { q: "What is the job of the oshiya in Tokyo?", options: ["*Helping to push passengers into crowded trains", "Selling tickets at stations", "Driving trains in the rush hour"] },
      { q: "Which is NOT mentioned as a difficulty for golf ball divers?", options: ["*Strong currents", "Poor visibility", "Alligators"] },
      { q: "Why do iceberg wranglers tow icebergs?", options: ["*To keep oil platforms safe", "To bring them to warmer countries", "To make films"] },
      { q: "What happens to the ancient ice that some people harvest?", options: ["*It is melted and sold as very pure water.", "It is sent to museums.", "It is used to cool oil platforms."] },
      { q: "What does 'stumbled into it' suggest about these workers?", options: ["*They found their job by chance.", "They had an accident at work.", "They planned their career carefully."] },
      { q: "What is the writer's final message?", options: ["*It's fine not to know your future job yet.", "You should choose a job as early as possible.", "Unusual jobs are only for adventurous people."] }
    ],
    vocab: [
      ["handful", "a small number"],
      ["on set", "in the place where a film is being made"],
      ["pioneer", "be one of the first people to develop something"],
      ["imitate", "copy the way something sounds or looks"],
      ["visibility", "how far or how well you can see"],
      ["tow", "pull something along behind a vehicle or ship"],
      ["harvest", "collect something that grows or exists naturally"],
      ["chunk", "a thick, solid piece"],
      ["stumble into", "start doing something by chance"],
      ["conventional", "normal and traditional"]
    ],
    gapNote: "Type – (a dash) where no word is needed.",
    gaps: [
      "Many of the sounds [weren't recorded/were not recorded](not record) on set at all.",
      "The balls [are cleaned](clean) and resold.",
      "Had they insisted on a conventional path, they [might never have found](might / never / find) work they love.",
      "If Foley artists [didn't exist/did not exist](not exist), films would sound empty.",
      "Railway staff [have traditionally helped](traditionally / help) passengers get on.",
      "By the time the diver came up, he [had collected/'d collected](collect) over a thousand balls.",
      "Wherever there's a problem, someone will eventually [be paid](pay) to solve it.",
      "[–](a / the / –) Golf ball divers often work in [–](a / the / –) cold water.",
      "She's used to [working](work) in the dark.",
      "Iceberg water is one of [the purest](pure) waters in the world."
    ],
    writing: "Write an essay (150 to 200 words): 'The best job is not always the best-paid one.' Do you agree? Use examples from the text and include at least one third or mixed conditional."
  }

  /* ← To add a lesson, paste a new block above this line (and put a comma after the } before it). */
];
