# Read · Understand · Write: how the reading website works

The website is a few files and one folder:

- **index.html** is the website itself. You never need to change it.
- **lessons.js** holds all the texts and exercises. This is the only file you edit.
- **readalong.js** says when each word starts in the recordings (made automatically).
- **audio** holds the read-along recordings (British in `audio/uk`, American in `audio/us`).

## Putting it online (once)

The files live in the GitHub repository **Komenskeho288/English_Reading**.

1. Open the repository on github.com and click **Settings** → **Pages** (left menu).
2. Under **Branch**, choose **main** and **/(root)**, then click **Save**.
3. Wait two minutes. The website is at **https://komenskeho288.github.io/English_Reading/**

Share that address in Google Classroom. It never changes when you add texts.

## What students do

Every text has up to five steps:

1. **Read.** With **Read-along** switched on, a recording reads the text and each word lights up as it is spoken. Students can tap a sentence to start from there, choose Slow or Normal speed and a British or American voice. Strong readers switch Read-along off and read on their own. The website remembers the choice.
2. **Questions.** Multiple choice. Only first tries count. A **Show the text** button lets students look back at the text at any time.
3. **Words.** Match words from the text with their meanings.
4. **Fill the gaps.** Grammar practice: students write the right form of the word in brackets.
5. **Write.** A short writing task. The text stays on the student's device. They copy it and hand it in where you ask (for example in Google Classroom).

Best scores are saved only on the student's own device. You don't see them.

## Adding or changing a text

1. In the repository, click **lessons.js**, then the **pencil icon** (Edit).
2. Copy a whole lesson block, from its `{` to its `},`, and paste it just before the line `/* ← To add a lesson...`.
3. Change the words inside the quotes. Click **Commit changes**.

```js
{
  id: "my-text-a2",                 // short name, no spaces, different for every text
  title: "My Text",                 // the same title for the A1, A2, B1 and B2 versions
  level: "A2",
  topic: "Environment",
  grammar: ["Past Simple", "Comparatives & Superlatives"],
  intro: "One line shown on the card.",
  text: `First paragraph.

Second paragraph.`,                 // empty line = new paragraph
  questions: [
    { q: "Where did she go?", options: ["*To Spain", "To Italy", "To France"] }   // * = right answer
  ],
  vocab: [
    ["notice", "see something for the first time"]     // word, meaning
  ],
  gaps: [
    "She [was reading](read) when I came in.",          // [answer](hint)
    "He [has lived/'s lived](live) here for years.",    // several right answers, separated by /
    "She lives in [–](a / the / –) Prague."             // – = no word needed
  ],
  gapNote: "Type – (a dash) where no word is needed.",  // optional extra instruction
  gapBank: true,                                        // optional: show the answers in a box (easier, good for A1)
  writing: "Write 60 to 80 words about ..."             // optional
},
```

**Short forms are accepted automatically** in the gap fill: if the answer is `was not`, students may also type `wasn't` (and the other way round). Any apostrophe works (' ’ ` ´), and accents don't matter. For the article gaps, students can type `–`, `-` or `0` for "no article".

**Recordings:** a new or changed text has no matching recording. The website then reads it with the student's device voice, and highlighting still works. To keep things tidy, delete the old recording lines (`audio`, `audioUS`) of a text you change.

## Lengths and levels

| Level | Words | Questions | Words to match | Gaps |
|---|---|---|---|---|
| A1 | about 150 | 8 | 6 | 6 to 7 (with word box) |
| A2 | about 250 | 10 | 8 | 8 |
| B1 | about 350 | 10 | 8 | 8 |
| B2 | about 450 | 12 | 10 | 10 |

B1 and B2 questions use different words from the text and are not in text order, so students must understand, not just find matching words.

## Grammar by level

| Level | Grammar used in the texts and gaps |
|---|---|
| A1 | Present Simple, Present Continuous, simple Past Simple, *going to*, Imperatives, Countability (much / many, a lot of), Articles a / an / the |
| A2 | + Past Continuous, Present Perfect, *will*, Present Continuous for plans, first conditional, *the* with some names (the USA, the Netherlands) |
| B1 | + Present Perfect Continuous, Past Perfect, second conditional, articles with geographical names |
| B2 | + Past Perfect Continuous, third and mixed conditionals |

Each text shows only its 3 to 5 main grammar points as tags. Use these names so the Grammar filter groups texts correctly: Present Simple, Present Continuous, There is / There are, Past Simple, Past Continuous, Future, Present Perfect, Past Perfect, Conditionals, Imperatives, Countability, Comparatives & Superlatives, Articles. (Continuous forms such as the present perfect continuous go under Present Perfect.)

The texts also use everyday spoken expressions ("Sound familiar?", "Let's be honest") and idioms (a night owl, a drop in the ocean, set in stone), and the word-matching exercise usually includes one or two of them.

## If the website goes blank after an edit

Almost always a missing comma or quote mark. Open **lessons.js** → **History** to compare with the last version, fix it and commit again. GitHub keeps every older version.
