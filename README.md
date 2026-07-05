# Akrem Zarrouk — Personal Portfolio

A fast, framework-free portfolio site. Plain HTML, CSS, and JavaScript — no
build step, no installs, nothing to maintain. Open `index.html` in a browser
and it just works; drag the folder onto a host and it's live.

**Why this stack?** Every project card and case-study page is generated from
one data file (`js/projects.js`). Adding a project means editing that single
file — no HTML knowledge needed. And because there's no build tool, nothing
can ever "break" from an outdated dependency.

---

## 📁 What's in the folder

```
akrem-portfolio/
├── index.html        ← the landing page
├── project.html      ← the template every project page uses (don't edit)
├── css/styles.css    ← all styling (dark + light themes)
├── js/
│   ├── projects.js   ← ★ THE ONLY FILE YOU EDIT TO ADD PROJECTS ★
│   ├── main.js       ← site behavior (don't edit)
│   └── project.js    ← renders project pages (don't edit)
├── assets/
│   ├── akrem-cv.pdf  ← put your CV here (see below)
│   └── img/          ← put project screenshots here
└── README.md         ← this file
```

---

## 1 · Deploying the site

### Option A — Netlify (easiest, ~2 minutes)

1. Go to <https://app.netlify.com> and log in (free account).
2. In the left menu click **Sites**, then find the box that says
   **"Drag and drop your site output folder here."**
3. Drag the whole `akrem-portfolio` folder from your computer onto that box.
4. Wait ~30 seconds. Netlify gives you a link like
   `https://random-name-12345.netlify.app` — your site is live.
5. To get a nicer address: **Site configuration → Change site name** →
   type something like `akrem-zarrouk` → your site becomes
   `https://akrem-zarrouk.netlify.app`.

**Updating the site later:** make your changes locally, then go to
**Deploys** and drag the folder onto the page again. The new version replaces
the old one.

### Option B — Vercel

1. Go to <https://vercel.com> and log in (free account).
2. The simplest path is via GitHub:
   - Put this folder in a GitHub repository (on github.com click
     **New repository → uploading an existing file**, and drag all the
     files in).
   - In Vercel click **Add New → Project**, pick that repository,
     and click **Deploy**. Leave every setting at its default —
     Vercel detects it's a plain static site.
3. Done — you get a link like `https://akrem-portfolio.vercel.app`.
   Every time you change files on GitHub, Vercel redeploys automatically.

---

## 2 · Activating the contact form (Formspree)

Right now the form has a placeholder and won't send anything. To fix that:

1. Go to <https://formspree.io> and create a free account
   (the free plan is plenty: 50 messages/month).
2. Click **New form**, name it anything (e.g. "Portfolio contact"),
   and set the email where you want messages delivered.
3. Formspree shows you an endpoint that looks like:
   `https://formspree.io/f/abcdwxyz`
4. Open **`index.html`** in any text editor (Notepad works).
   Press Ctrl+F and search for **`YOUR_FORM_ID`**.
5. Replace `YOUR_FORM_ID` with your code (the part after `/f/`), so the
   line becomes:
   ```html
   <form class="contact-form reveal" action="https://formspree.io/f/abcdwxyz" method="POST">
   ```
6. Save, re-deploy (drag the folder to Netlify again), and test it by
   sending yourself a message. The very first submission asks you to
   confirm your email once — that's normal.

---

## 3 · Adding a new project (no coding needed)

Everything lives in **`js/projects.js`**. Open it in any text editor.

**Step by step:**

1. Open `js/projects.js`.
2. Find any existing project. A project is everything from a `{` down to
   its matching `},` — including that comma. For example, the block that
   starts with `id: "gre-flashcards"`.
3. Select that whole block (from `{` to `},`) and **copy** it.
4. **Paste** it directly below, right after the `},` of any project.
5. Now change the text between the quotes:
   - `id`: a unique short name with dashes, e.g. `"kaggle-housing-prices"`.
     This becomes the page's web address — never reuse an existing id.
   - `title`: the project name people see.
   - `category`: must be **exactly** one of these three:
     `"Data Science / ML"` or `"Personal"` or `"Freelance"`.
   - `year`, `role`, `status`: short labels shown on the project page.
   - `description`: 1–2 sentences shown on the card.
   - `tags`: the tech list. Keep the square brackets and quotes:
     `["Python", "Scikit-learn"]`
   - `liveUrl` / `repoUrl`: paste full links (starting with `https://`),
     or leave as `""` to hide those buttons.
   - `image`: a screenshot path like `"assets/img/kaggle.png"`,
     or `""` to show a tidy placeholder.
   - `caseStudy`: the write-up sections on the project page. Each one is
     `{ heading: "...", body: "..." }`. Add or delete sections freely —
     just keep the commas between them.
   - `gallery`: extra screenshots, e.g.
     `["assets/img/shot1.png", "assets/img/shot2.png"]`, or `[]` for none.
6. Save the file and refresh the site — the new card and its full page
   appear automatically. To remove a project, delete its whole block
   (including the trailing `},`).

**⚠ The three things that break the file** (and how to avoid them):
- A missing quote `"` — every piece of text needs one at each end.
- A missing comma `,` after a line or after a `}` block.
- Two projects with the same `id`.

If the projects section ever shows up empty after an edit, one of those
three happened — undo your change (Ctrl+Z), save, and try again slowly.

---

## 4 · Your CV and project screenshots

**CV:** Export your CV as a PDF, rename the file to exactly
`akrem-cv.pdf`, and put it inside the **`assets`** folder (replacing the
placeholder file). Both "Download CV" buttons then work automatically.
(If you'd rather use a different filename, search `index.html` and
`project.html` for `akrem-cv.pdf` and change it in both files.)

**Screenshots:** Put images inside **`assets/img/`**. Then, in
`js/projects.js`, set the project's `image` (card + page hero) and
optionally `gallery` (extra shots) to the matching paths, e.g.
`"assets/img/mda-home.png"`. PNG or JPG both work; aim for roughly
1200px-wide images so they look sharp.

**Social links:** In `index.html`, search for `YOUR_GITHUB_USERNAME` and
`YOUR_LINKEDIN_USERNAME` (each appears twice — in the link and in the
visible text) and replace them with your real usernames.

---

## ✅ Placeholder checklist (everything marked for you)

| Placeholder | Where | What to do |
|---|---|---|
| `YOUR_FORM_ID` | `index.html` (contact form) | Paste your Formspree code |
| `YOUR_GITHUB_USERNAME` | `index.html` (contact section, 2 places) | Your GitHub username |
| `YOUR_LINKEDIN_USERNAME` | `index.html` (contact section, 2 places) | Your LinkedIn username |
| `assets/akrem-cv.pdf` | `assets/` folder | Replace with your real CV PDF |
| `liveUrl` / `repoUrl` = `""` | `js/projects.js` | Paste live-site / GitHub links |
| `image` / `gallery` = `""` / `[]` | `js/projects.js` | Add screenshot paths |
| `[PLACEHOLDER ...]` text | `js/projects.js` case studies | Replace with your own words |
