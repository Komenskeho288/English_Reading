# "Send to my teacher": results and writing (set up once, about 10 minutes)

When a student presses **Send to my teacher**, their writing goes straight into a Google Sheet in **your** school Google Drive. Each class gets its own tab: date, name, class, school account, text, level, number of words, the writing itself, and an empty column for your mark or comment.

The last step of every text, **Send to my teacher**, has two buttons:

- **Send my results** adds a row to the **Scores** tab: date, name, class, school account, text, level, try number (1st, 2nd … time this student sent this text), the scores for Questions, Words and Gaps, the total and the total in %. Only the student's **first try** at each task counts, so scores can't be pushed up by guessing again.
- **Send my writing** adds the text to the class tab (as described above).

A **Summary** tab updates itself: one line per student with how many results they have sent, their average % and their best %.

Nothing goes through Claude or any other company. It all stays in your school Google account, and it's free.

**Several teachers can use the site.** Each teacher makes their own Sheet (steps below) and chooses their own short **teacher code**, for example `VAN`. Students type their teacher's code once, and the text goes only to that teacher. You never receive other teachers' students' work, and texts sent with the wrong code are rejected. Strangers can't send anything either, because sending only works for people signed in with a school Google account.

Every teacher who wants to collect writing follows Steps 1 to 5 once.

## Step 1. Make the Sheet

1. Sign in to Google with your **school** account. Open **drive.google.com** → **New** → **Google Sheets**.
2. Name it, for example **Reading – student writing**.

## Step 2. Add the script

1. In the Sheet, click **Extensions** → **Apps Script**. A new tab opens.
2. Delete everything in the editor (the few lines `function myFunction() {}`).
3. Open the file **send-to-teacher/Code.gs** from the English_Reading repository, copy **all** of it and paste it into the editor.
4. Near the top, change `const TEACHER_CODE = "VAN";` to **your** code, for example `"NOV"`. Use 2 to 6 letters or numbers, different from the other teachers' codes.
5. Click the **save** icon (💾).

Every text and every result is also saved in a Google Drive folder, **English Reading – student work (your code)**, with one subfolder per class: a Google Doc you can write comments in, plus a PDF (`SAVE_TO_DRIVE`). It also arrives by email as a **PDF** and a **Word** file (`SEND_EMAIL`). Change either to `false` if you don't want it. To keep all classes in one tab, change `ONE_TAB_PER_CLASS` to `false`.

## Step 3. Publish it as a web app

1. Click the blue **Deploy** button (top right) → **New deployment**.
2. Click the gear ⚙️ next to "Select type" → **Web app**.
3. Fill in:
   - **Description:** Reading writing
   - **Execute as:** **Me** (your account)
   - **Who has access:** **Anyone within** your school (it shows your school's name)
4. Click **Deploy**.
5. Google asks for permission: **Authorize access** → choose your school account → **Allow**.
   If you see "Google hasn't verified this app", click **Advanced** → **Go to … (unsafe)**. That's normal for a script you wrote yourself.
6. Copy the **Web app URL**. It starts with `https://script.google.com/macros/s/` and ends with `/exec`.

Test it: paste the URL into a new browser tab. You should see **"You're signed in"**.

## Step 4. Add yourself to the website

The person who looks after the GitHub repository does this (or you, if you have the login):

1. On GitHub, open the English_Reading repository → **teachers.js** → pencil icon (Edit).
2. Add one line for the teacher inside the `[` `]`, with your code, your name as students should see it, and your URL:
   ```js
   { code: "NOV", name: "Mrs Nováková", sendTo: "https://script.google.com/macros/s/AKfy.../exec" },
   ```
3. Click **Commit changes**. About a minute later, every Write step shows the **Send to my teacher** box.

## Step 5. Tell your students

Give your classes your code, or share a link that fills it in for them:
`https://komenskeho288.github.io/English_Reading/?teacher=NOV`

The website remembers the name, class and code on the student's device, so they only type them once. Send one text yourself to check that it lands in your Sheet.

## Colleagues who only want emails (no Sheet, no script)

One teacher's script can serve colleagues too. Their students' work then appears in a Drive folder shared with the colleague (under **Shared with me**, one subfolder per class), as a Google Doc and a PDF. To email it to them as well, set `EMAIL_COLLEAGUES` to `true`. The colleague doesn't need to set anything up.

1. In **your** script, find `const EMAIL_TEACHERS = {` and add one line per colleague with a new code and their school email, for example `"NOV": "novakova@komenskeho288.cz",`. Save.
2. **Deploy** → **Manage deployments** → ✏️ → Version: **New version** → **Deploy**. The URL stays the same.
3. In **teachers.js**, add a line for the colleague with their code and name, and **your** web app URL as `sendTo`.

Their email addresses stay inside your script and never appear on the website. The files are created by your account, and a copy of everything is kept in your Sheet's "Sent to colleagues" tab (set `KEEP_COPY` to `false` to stop that).

To test the emails, choose **testEmail** at the top of the Apps Script editor and click **Run**. A sample appears in your Drive folder and inbox.

## Good to know

- **Students** type their name, class and teacher code. Because access is limited to your school, they must be signed in to their **school** Google account, and the Sheet also records which account sent the text. That way nobody outside the school can send rubbish.
- **If students get a Google error page** when they press Send, it's usually because they're signed in to several Google accounts in the same browser. Ask them to use a browser profile with only their school account. If that's a problem for many students, go back to Step 3 (**Deploy** → **Manage deployments** → ✏️) and set **Who has access** to **Anyone**. The URL stays the same, but the "School account" column will then be empty.
- **Students who are not signed in** can still read and do every exercise; signing in is only needed to send. If they press Send while signed out, Google shows its sign-in page in the new tab. After they sign in, Google shows "You're signed in": they go back to the reading tab and press Send again. Nothing is lost: their writing and their scores stay on the page (and on the device, even if they reload it).
- **Changing the script later:** after editing Code.gs, use **Deploy** → **Manage deployments** → ✏️ → **Version: New version** → **Deploy**. The URL doesn't change.
- **Privacy:** only you can open the Sheet. It holds students' names, classes and texts, so treat it like any other class record and delete old rows at the end of the school year.
