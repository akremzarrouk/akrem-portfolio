/* ================================================================
   ★ THIS IS THE ONLY FILE YOU EDIT TO ADD OR CHANGE PROJECTS ★

   Every project on the website (the cards on the homepage AND the
   full project pages) is generated from the list below.

   HOW TO ADD A NEW PROJECT (no coding needed):
   1. Copy one whole block — everything from a  {  to its matching  },
   2. Paste it right after another project's  },
   3. Change the text between the quotes "..."
   4. Save the file. Done — the new card and its page appear
      automatically.

   RULES OF THUMB:
   • Keep the quotes " " around every piece of text.
   • Keep the commas at the end of each line exactly as they are.
   • "id" must be unique and use-dashes-like-this (no spaces).
   • "category" must be exactly one of:
       "Data Science / ML"   or   "Personal"   or   "Freelance"
   • To leave a link out, just put "" (empty quotes).
   • Images: drop a picture into the assets/img folder, then write
     its path, e.g. "assets/img/my-screenshot.png".
     Leave "" and the site shows a neat placeholder instead.
   ================================================================ */

const PROJECTS = [

  /* ─────────────────────────────────────────────
     PROJECT 1 — Mars Rover Pathfinding Simulator
     ───────────────────────────────────────────── */
  {
    id: "mars-rover-pathfinding",          // unique, dashes, no spaces
    title: "Mars Rover Pathfinding Simulator",
    category: "Data Science / ML",         // must match a category exactly
    year: "2026",
    role: "Personal research project",
    status: "In progress",                 // shows on the project page
    description:
      "An interactive simulator that plans safe rover routes across Martian terrain using classic search algorithms and terrain-cost modeling.",
    tags: ["Python", "A* Search", "Simulation", "NumPy", "Robotics"],
    liveUrl: "",                           // e.g. "https://my-demo.netlify.app" — "" hides the button
    repoUrl: "",                           // e.g. "https://github.com/you/repo" — "" hides the button
    image: "",                             // e.g. "assets/img/mars-rover.png" — "" shows a placeholder

    /* The sections below become the full write-up on the project page.
       Add or remove sections freely — each needs a "heading" and "body". */
    caseStudy: [
      {
        heading: "The problem",
        body: "Rovers on Mars can't be driven with a joystick — signals take minutes to arrive. Route planning has to happen ahead of time, balancing distance against terrain risk. [PLACEHOLDER — replace with your own summary once the project is further along.]"
      },
      {
        heading: "Approach",
        body: "Model the terrain as a weighted grid (slope, rock density, sand risk), then compare pathfinding algorithms — A*, Dijkstra, and greedy best-first — on cost, safety, and compute time. Visualize each candidate route over a rendered heightmap. [PLACEHOLDER]"
      },
      {
        heading: "What I learned",
        body: "[PLACEHOLDER — 2–3 sentences on the most interesting technical or personal takeaway.]"
      }
    ],

    /* Extra screenshots for the project page (optional).
       Add as many as you like: "assets/img/whatever.png" */
    gallery: []
  },

  /* ─────────────────────────────────────────────
     PROJECT 2 — US Airline Delay Analysis
     ───────────────────────────────────────────── */
  {
    id: "airline-delay-analysis",
    title: "US Airline Performance & Delay Analysis",
    category: "Data Science / ML",
    year: "2025",
    role: "Solo analysis",
    status: "Completed",
    description:
      "Processed a 35M+ row US flight dataset in Python to identify delay drivers and built classification models predicting flight-diversion risk.",
    tags: ["Python", "Pandas", "Machine Learning", "Feature Engineering", "Big Data"],
    liveUrl: "",
    repoUrl: "",                           // ← paste your GitHub repo link here
    image: "",
    caseStudy: [
      {
        heading: "The problem",
        body: "Flight delays cost airlines and passengers billions each year. Using the 2003–2007 US flight dataset (35M+ rows), the goal was to find the structural drivers of delays and test whether diversion risk could be predicted ahead of time."
      },
      {
        heading: "Approach",
        body: "Cleaned and engineered features across the full dataset in Python, ran exploratory analysis on departure time, carrier, and weather proxies, then trained and evaluated classification models for diversion risk, reaching a ROC-AUC of roughly 0.65–0.68."
      },
      {
        heading: "Outcome",
        body: "Early-morning flights showed a significantly lower delay probability — a directly actionable scheduling insight. The findings were translated into operational recommendations for schedule optimization and delay-risk mitigation."
      }
    ],
    gallery: []
  },

  /* ─────────────────────────────────────────────
     PROJECT 3 — Superstore Profitability (Tableau)
     ───────────────────────────────────────────── */
  {
    id: "superstore-tableau",
    title: "Superstore E-commerce Profitability Analysis",
    category: "Data Science / ML",
    year: "2025",
    role: "Solo analysis",
    status: "Completed",
    description:
      "Five interactive Tableau dashboards revealing discount rate as the primary driver of profit erosion, and 27 high-margin segments worth ~39% of revenue.",
    tags: ["Tableau", "Business Analytics", "Dashboards", "Customer Segmentation"],
    liveUrl: "",                           // ← paste your Tableau Public link here
    repoUrl: "",
    image: "",
    caseStudy: [
      {
        heading: "The problem",
        body: "A retailer's 2020–2024 sales data showed healthy revenue but inconsistent profit. The question: where exactly is margin being lost, and which customer–product combinations actually make money?"
      },
      {
        heading: "Approach",
        body: "Built five interactive Tableau dashboards covering sales, profit, discounting, and customer behavior, then segmented customers and products to isolate the profitable core of the business."
      },
      {
        heading: "Outcome",
        body: "Discount rate emerged as the primary driver of profit variability (correlation ≈ −0.85), with heavy-discount segments eroding margin. 27 high-margin customer–product combinations were identified, contributing roughly 39% of total revenue, alongside concrete discount-threshold recommendations."
      }
    ],
    gallery: []
  },

  /* ─────────────────────────────────────────────
     PROJECT 4 — Outbreak (game)
     ───────────────────────────────────────────── */
  {
    id: "outbreak-game",
    title: "Outbreak",
    category: "Personal",
    year: "2026",
    role: "Design & development",
    status: "In progress",
    description:
      "A browser strategy game about containing a spreading outbreak — systems design, simple simulation logic, and a lot of playtesting.",
    tags: ["JavaScript", "Game Design", "Simulation"],
    liveUrl: "",
    repoUrl: "",
    image: "",
    caseStudy: [
      {
        heading: "The idea",
        body: "[PLACEHOLDER — describe the core loop of Outbreak in 2–3 sentences: what the player does, what makes it tense or fun.]"
      },
      {
        heading: "Building it",
        body: "[PLACEHOLDER — the most interesting technical or design challenge and how you solved it.]"
      }
    ],
    gallery: []
  },

  /* ─────────────────────────────────────────────
     PROJECT 5 — GRE Flashcard App
     ───────────────────────────────────────────── */
  {
    id: "gre-flashcards",
    title: "GRE Vocabulary Flashcard App",
    category: "Personal",
    year: "2026",
    role: "Design & development",
    status: "In active use",
    description:
      "A spaced-repetition flashcard app built for my own GRE prep — flip cards with etymology and mnemonics, plus an SM-2-style quiz mode that tracks what I actually retain.",
    tags: ["JavaScript", "Spaced Repetition", "SM-2", "UX"],
    liveUrl: "",
    repoUrl: "",
    image: "",
    caseStudy: [
      {
        heading: "Why build it",
        body: "Generic flashcard tools didn't fit how I study. I wanted cards enriched with etymology, mnemonics, and synonym/antonym connections, and a review schedule that adapts to what I keep forgetting."
      },
      {
        heading: "How it works",
        body: "Each study session's unfamiliar words get added as flip cards. A two-phase quiz mode with SM-2-style scheduling decides when each word comes back, so review time goes where it's needed. [PLACEHOLDER — add results, e.g. words learned so far.]"
      }
    ],
    gallery: []
  },

  /* ─────────────────────────────────────────────
     PROJECT 6 — MDA Céramique (freelance)
     ───────────────────────────────────────────── */
  {
    id: "mda-ceramique",
    title: "MDA Céramique — Artisan Ceramics Site",
    category: "Freelance",
    year: "2026",
    role: "Freelance web developer",
    status: "Live",
    description:
      "A warm terracotta-toned single-page site for a Tunisian ceramics workshop, with a WhatsApp-to-form ordering flow and custom SVG illustrations.",
    tags: ["HTML/CSS/JS", "SPA", "SVG Illustration", "WhatsApp Integration", "Responsive"],
    liveUrl: "",                           // ← paste the live MDA Céramique URL here
    repoUrl: "",
    image: "",                             // ← e.g. "assets/img/mda-home.png"
    caseStudy: [
      {
        heading: "The client",
        body: "MDA Céramique is an artisan ceramics workshop that needed a web presence matching the warmth of its craft — and a simple way for customers to place orders without a full e-commerce backend."
      },
      {
        heading: "What I built",
        body: "A multi-view single-page application with a terracotta/Mediterranean design system and custom SVG illustrations. Orders flow from a structured form straight into WhatsApp — the channel the client already uses daily — so no backend or payment integration was needed."
      },
      {
        heading: "Quality & delivery",
        body: "The three-view layout was verified with automated Playwright checks across screen sizes before handoff, and the site ships as fast, dependency-free static files."
      }
    ],
    gallery: []
  },

  /* ─────────────────────────────────────────────
     PROJECT 7 — Mehdi Dghayes Architecture Portfolio
     ───────────────────────────────────────────── */
  {
    id: "mehdi-dghayes-portfolio",
    title: "Mehdi Dghayes — Architecture Portfolio",
    category: "Freelance",
    year: "2026",
    role: "Freelance web developer",
    status: "Live",
    description:
      "A minimalist single-file portfolio for an architect, featuring CSS floor-plan animations and an SVG isometric hero.",
    tags: ["HTML/CSS", "Single-file", "CSS Animation", "SVG", "Minimalist Design"],
    liveUrl: "",                           // ← paste the live portfolio URL here
    repoUrl: "",
    image: "",
    caseStudy: [
      {
        heading: "The client",
        body: "Architect Mehdi Dghayes needed a portfolio as considered as his own work: restrained, precise, and fast to load anywhere."
      },
      {
        heading: "What I built",
        body: "A single-file HTML portfolio with a minimalist architectural aesthetic. Floor plans draw themselves with pure CSS animation, and the hero features custom SVG isometric artwork — no frameworks, no build step, instant loading."
      },
      {
        heading: "Why single-file",
        body: "One file means trivial hosting, zero maintenance, and no dependencies to break — a deliberate engineering choice matching the client's need for something durable and low-touch."
      }
    ],
    gallery: []
  }

];

/* Do not edit below this line ­— it just makes the list available
   to the pages. */
if (typeof window !== "undefined") window.PROJECTS = PROJECTS;
