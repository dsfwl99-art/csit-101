# CSIT-101 Chapter 1 – Study Site

A free study website for **CSIT-101: Introduction to Artificial Intelligence – Chapter 1**.

It has:

- **9 lessons**, each with a simple summary, key terms (with Arabic), flashcards, and a 10-question quiz
- a **Glossary** of all terms (A–Z), with search in English and Arabic
- an **All Flashcards** page, with a filter by lesson
- a **40-question Final Exam**, with new random questions on every attempt
- progress saving, dark mode, and a layout that works on phones, iPads, and computers

All content comes from the course slides. The site is plain HTML, CSS, and JavaScript. There is no build step and no server code.

---

## Folder structure

```
index.html        Home page
lesson.html       One lesson page (lesson.html?id=1 … id=9)
glossary.html     All terms A–Z
flashcards.html   All flashcards
exam.html         Final exam
favicon.svg       Site icon
css/styles.css    All styles (light and dark mode)
js/               Code (you do not need to change this to edit content)
  theme.js        Light / dark mode
  progress.js     Saves progress in the browser (localStorage)
  app.js          Header, menu, settings, home page
  lesson.js       Lesson page
  glossary.js     Glossary page
  flashcards.js   Flashcards
  quiz.js         Quizzes and final exam
data/             CONTENT (edit these files to change the text)
  lessons.js      Summaries and key terms (glossary + flashcards)
  quiz-bank.js    All quiz questions, and how many go in the final exam
```

---

## How to publish the site on GitHub Pages (free)

You need a free GitHub account. You do this only once.

### Step 1 – Create a GitHub account
1. Go to **https://github.com** and click **Sign up**.
2. Follow the steps and verify your email.

### Step 2 – Create a new repository
1. After you sign in, click the **+** button (top right) and choose **New repository**.
2. **Repository name:** for example `csit101-chapter1`.
3. Choose **Public**. (GitHub Pages is free for public repositories.)
4. Click **Create repository**.

### Step 3 – Upload the files
1. On the new repository page, click the link **uploading an existing file**.
2. Open the site folder on your computer.
3. Select **everything inside it**: `index.html`, `lesson.html`, `glossary.html`, `flashcards.html`, `exam.html`, `favicon.svg`, `README.md`, and the folders `css`, `js`, and `data`.
   - Drag them all into the GitHub upload box. The folders must keep their names.
   - You do **not** need to upload the `.claude` folder. It was only used for testing.
4. Scroll down and click **Commit changes**.

> **Important:** `index.html` must be in the **main (top) level** of the repository, not inside another folder.

### Step 4 – Turn on GitHub Pages
1. In your repository, click **Settings** (top menu).
2. In the left menu, click **Pages**.
3. Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
4. Under **Branch**, choose **main** and **/ (root)**. Click **Save**.
5. Wait 1–2 minutes and refresh the page. You will see:
   **"Your site is live at https://YOUR-USERNAME.github.io/csit101-chapter1/"**

### Step 5 – Share the link
Copy that link and send it to your classmates. That's it! 🎉

---

## How to edit the content later

You can edit files directly on GitHub: open the file, click the **pencil icon ✏️**, make your change, then click **Commit changes**. The site updates after 1–2 minutes.

### Change a summary or a key term
Open **`data/lessons.js`**. Each lesson looks like this:

```js
{
  id: 3,
  title: "Types of AI",
  short: "One line for the home page.",
  slides: "Slides 30–31",
  summary: `
<h3>A heading</h3>
<p>Some text with a <strong>bold key term</strong>.</p>
`,
  glossary: [
    { term: "Weak AI", def: "Simple English definition.", ar: "الترجمة العربية" },
    { term: "Theory of Mind AI", def: "…", ar: "…", arNote: "شرح قصير بالعربية (اختياري)" }
  ]
}
```

- `summary` is HTML. Use `<h3>`, `<p>`, `<ul><li>`, `<strong>`, and tables.
- Every item in `glossary` is shown in **Key Terms**, the **Glossary** page, and the **Flashcards**.
- `arNote` is optional. Use it for a short Arabic explanation of difficult terms.

### Add or change a quiz question
Open **`data/quiz-bank.js`**. Questions are grouped by lesson number (`1:` to `9:`).

**Multiple choice:** the **first** option is always the correct one. The site shuffles the options for students.

```js
{ q: "Weak AI is also known as:", o: ["Narrow AI", "General AI", "AGI", "Augmented Intelligence"], e: "Short explanation of why." },
```

**True / False:**

```js
{ tf: false, q: "Theory of mind AI already exists today.", e: "Short explanation of why." },
```

Rules:
- Each lesson needs **at least 7 multiple-choice** and **at least 3 true/false** questions (a lesson quiz uses 10).
- Multiple-choice questions need **exactly 4 different options**.
- Wrong options should come from the same lesson, so they look realistic.

### Change the final exam
At the bottom of `data/quiz-bank.js`:

```js
window.EXAM_PLAN = { 1: 5, 2: 5, 3: 5, 4: 4, 5: 4, 6: 4, 7: 4, 8: 5, 9: 4 };
```

This means "take 5 questions from lesson 1, 5 from lesson 2, …". The total is 40. Each lesson's list must have at least that many questions.

### Careful with quotes
Text is inside quotation marks `"…"`. If your text needs a quotation mark inside it, write `\"` (for example `"also called \"Machine Intelligence\""`). Do not forget the comma `,` between items.

---

## Test the site on your own computer (optional)

Pages that use JavaScript files do not always work when you double-click `index.html`. For a correct test, run a small local web server in the site folder, for example:

- **VS Code:** install the extension **Live Server**, then right-click `index.html` → **Open with Live Server**.
- **Python** (if installed): open a terminal in the site folder and run `python -m http.server 8000`, then open `http://localhost:8000`.

---

## Notes

- **Progress** (completed lessons, quiz scores, known flashcards) is saved only in each student's own browser. Students can reset it in **Settings** (gear icon).
- **Note on the history of the term "AI":** the slides say Alan Turing coined the term in 1950. Many other sources say John McCarthy (1956). The quiz uses the slides' answer, and the History lesson shows a small note about this.
- Fonts (Inter and IBM Plex Sans Arabic) load from Google Fonts. Without internet access, the site uses the device's normal fonts.
