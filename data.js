/* =========================================================
   YOUR PORTFOLIO CONTENT — this is the only file you edit.
   To add a project: copy one { ... } block inside PROJECTS,
   paste it below the last one (add a comma between blocks),
   change the text, and put its screenshots in images/<name>/.
   Leave a link as "" to hide that button.
   ========================================================= */

const PROFILE = {
  name: "Kaleab Gebremariam",
  headline: "Data Science · Blockchain Intelligence · Mobile Apps",
  location: "Bari, Italy",
  photo: "images/profile.jpg",
  about:
    "MSc student in AI & Data Science at Politecnico di Bari with a background in Computer Engineering. " +
    "I work as a freelance Blockchain Intelligence Researcher — tracing funds across exchanges, clustering wallets " +
    "and profiling entities for AML investigations — and I build and ship products end to end, from Flutter apps to MERN web apps.",
  skills: [
    "Python", "Machine Learning", "SQL", "On-chain analysis", "Wallet clustering", "AML / Compliance",
    "Flutter", "Dart", "React", "Node.js", "MongoDB", "Localization (Ge'ez script)"
  ],
  links: {
    email: "teamekaleab925@gmail.com",
    linkedin: "https://www.linkedin.com/in/kaleab-gebremariam-686481324/",
    github: "https://github.com/Kalil20000task",
    cv: ""          // e.g. "files/Kaleab-Gebremariam-CV.pdf"
  }
};

const PROJECTS = [
  {
    title: "ChainTrace — Blockchain AML Screening",
    tag: "Blockchain analytics · Smart contracts · Master's project",
    summary: "Explainable money-laundering risk scores for crypto wallets, verifiable on-chain.",
    problem:
      "Exchanges must check whether incoming crypto is linked to crime, sanctions or fraud. Existing detection techniques " +
      "mostly exist as research algorithms or closed commercial tools, and a bare risk score is not acceptable for a " +
      "compliance decision - nor can an auditor later prove that a report wasn't changed.",
    solution:
      "I designed and built ChainTrace for my Master's course in Software Architecture (Politecnico di Bari). An analyst " +
      "submits an Ethereum or Bitcoin address; the system traces funds across several hops, clusters addresses owned by " +
      "the same entity, matches them against mixers and sanctioned or illicit addresses, and explains every point of a " +
      "0-100 risk score with evidence transactions on an interactive fund-flow graph. Each report's SHA-256 hash is " +
      "anchored in a Solidity smart contract, so any later modification is detected.",
    features: [
      "Multi-hop tracing on Ethereum (Etherscan) and Bitcoin (Esplora) through one adapter interface",
      "Address clustering: multi-input and change heuristics (Bitcoin), deposit-address heuristic (Ethereum)",
      "Five pluggable risk rules: sanctions proximity, mixer exposure, illicit counterparties, peel chains, fast pass-through",
      "Explainable score: every point linked to a rule, a plain-English reason and the evidence transactions",
      "Tamper-evident reports: write-once ReportRegistry smart contract (Solidity, OpenZeppelin), on-demand verification",
      "Asynchronous architecture: FastAPI, Redis job queue, worker with retries, event-driven anchoring",
      "One-command deployment with Docker Compose (6 services); 78 automated tests and GitHub Actions CI"
    ],
    tech: ["Python", "FastAPI", "Redis / RQ", "PostgreSQL", "NetworkX", "Solidity", "Hardhat", "web3.py", "React", "TypeScript", "Cytoscape.js", "Docker"],
    images: [
      { src: "images/chaintrace/1-report-mixer.jpg", caption: "Explainable risk report" },
      { src: "images/chaintrace/2-fund-flow-btc.jpg", caption: "Fund-flow graph with wallet clustering" },
      { src: "images/chaintrace/3-peel-chain.jpg", caption: "Peel chain from darknet funds" },
      { src: "images/chaintrace/4-integrity.jpg", caption: "On-chain verification" },
      { src: "images/chaintrace/5-home.jpg", caption: "Demo scenarios" }
    ],
    links: {
      live: "",
      liveLabel: "Live demo",
      code: "https://github.com/Kalil20000task/chaintrace",
      video: ""
    }
  },

  {
    title: "KASH — Agentic AI Project Planner",
    tag: "Agentic AI · Hackathon project · Project lead & architect",
    summary: "Emails in, Gantt chart out.",
    problem:
      "In a hospital IT department, project status lives in inboxes. Vendors confirm dates by email, meetings are agreed in Teams " +
      "and delays come up in progress meetings. Someone then has to read every message and redraw the Excel Gantt chart by hand, " +
      "so the plan is slow to update and often out of date.",
    solution:
      "At the Var Group Z!ng Hackathon (Rimini, 2026) I was project leader and architecture & design lead of a 4-person team " +
      "that built KASH for the GVM Care & Research challenge: I led the team and designed the system architecture and the product. " +
      "An AI agent reads Outlook emails, Teams messages, meeting notes and voice messages, works out what changed in the plan " +
      "(confirmed dates, delays, new meetings, blockers) and proposes the update. The project manager approves it in one click, " +
      "and the Gantt chart, dashboard and audit log update automatically.",
    features: [
      "Automatic Outlook mailbox sync through Microsoft Graph, plus an Outlook add-in and a Teams message action",
      "LLM agent with a strict JSON schema: every change comes with an evidence quote, confidence score and inference flag",
      "Human-in-the-loop: the AI only proposes; validation blocks invalid dates, invented values and stale edits",
      "Prompt-injection resistant: instructions hidden in emails are ignored",
      "Resource Gantt in the planners' own Excel layout, plus Excel import, update comparison and export",
      "Voice messages transcribed with Whisper and analysed like emails",
      "Map of Italy showing where work is on track or at risk, plus workload charts and a full audit trail",
      "52 automated tests, Docker setup, runs offline without an API key"
    ],
    tech: ["Python", "OpenAI", "Whisper", "Streamlit", "FastAPI", "Microsoft Graph", "SQLAlchemy", "Plotly", "Docker"],
    images: [
      { src: "images/kash/1-dashboard.jpg", caption: "Dashboard" },
      { src: "images/kash/2-gantt.jpg", caption: "Resource Gantt chart" },
      { src: "images/kash/3-review.jpg", caption: "Reviewing an AI proposal from an email" },
      { src: "images/kash/4-excel-update.jpg", caption: "Updated Excel plan turned into 12 proposed changes" },
      { src: "images/kash/5-map.jpg", caption: "Where the work is" }
    ],
    links: {
      live: "",
      liveLabel: "Live demo",
      code: "https://github.com/Kalil20000task/KASH-Project-planner-and-gantt-chart",
      video: ""
    }
  },

  {
    title: "Walmart Sales Forecasting with a GRU",
    tag: "Deep learning · Time series · MSc project",
    summary: "One neural network forecasting 2,660 store-department sales series, 1-4 weeks ahead.",
    problem:
      "Retailers plan stock and staff on weekly sales forecasts for thousands of store-department combinations. " +
      "A simple 'same week last year' rule (seasonal naive) is a strong baseline that many models fail to beat.",
    solution:
      "I built a global GRU in PyTorch that learns from all 2,660 Walmart series at once and forecasts weeks 1-4 directly. " +
      "It is evaluated with a strict chronological protocol (no data leakage), a hyperparameter grid search selected on " +
      "validation only, a feature ablation and a separate holiday-season backtest. On the main test period it beats seasonal " +
      "naive by 11-17% (WAPE 8.7% at 1 week) and wins on 79% of series - while the holiday backtest honestly shows where it " +
      "fails: Thanksgiving and Christmas peaks, where last year's values are the better guide.",
    features: [
      "Global GRU with store, department and horizon embeddings; direct multi-horizon (t+1 to t+4) forecasts",
      "WAPE 8.7% / 9.1% / 9.4% at 1 / 2 / 4 weeks: 16.5% / 13.0% / 10.9% better than seasonal naive",
      "Beats the baseline on 79% of series and in every store type",
      "Grid search over 18 configurations, selected on validation WAPE only; test set used once",
      "Feature ablation: external covariates (markdowns, CPI, fuel...) made forecasts worse, so they were dropped",
      "Holiday backtest analysis with error breakdowns by department, store type and holiday week",
      "Reproducible: single pipeline script, one-click Colab notebook, results tables in the repo"
    ],
    tech: ["Python", "PyTorch", "GRU / RNN", "pandas", "NumPy", "Matplotlib", "Google Colab"],
    images: [
      { src: "images/gru/1-forecast_origins.jpg", caption: "4-week forecasts from several origins" },
      { src: "images/gru/2-wape_by_horizon.jpg", caption: "Error by horizon vs baselines" },
      { src: "images/gru/3-forecast_by_horizon.jpg", caption: "Every week as origin, t+1 to t+4" },
      { src: "images/gru/4-holiday_forecast_by_horizon.jpg", caption: "Holiday backtest: where seasonal naive wins" }
    ],
    links: {
      live: "",
      liveLabel: "Live demo",
      code: "https://github.com/Kalil20000task/Sales-forecasting-with-GRU-model",
      video: ""
    }
  },

  {
    title: "Brain Tumour MRI Classification with PCA / SVD",
    tag: "Machine learning · Linear algebra · Team project",
    summary: "Compressing MRI scans 164x without losing diagnostic accuracy - and finding the leakage in a public dataset.",
    problem:
      "MRI images are high-dimensional (16,384 pixels even at 128x128), which makes classical classifiers slow. " +
      "The question: how many components does a classifier actually need to tell glioma, meningioma, pituitary " +
      "tumour and healthy scans apart - and how trustworthy are results on a popular public dataset?",
    solution:
      "In a 3-person course project at Politecnico di Bari we compared PCA and truncated SVD as compressors with SVM and " +
      "Random Forest classifiers. For this version I re-engineered the pipeline: fixed a class-label mix-up that had " +
      "attached results to the wrong tumour types, made the PCA-vs-SVD comparison meaningful, detected that 7% of the " +
      "test images also appear in the training set, and replaced a single fixed setting with a leakage-free, " +
      "cross-validated sweep over the number of components.",
    features: [
      "100 SVD components (164x compression) match raw-pixel accuracy: 88.2% weighted F1, with ~270x faster SVM training",
      "Accuracy peaks at k = 50-100 and drops at k = 500: more components add noise the classifier overfits",
      "Duplicate detection: 114 test images leaked from training - the model scores 100% on them vs 87.6% on unseen scans",
      "Leakage-free protocol: de-duplicated data, reducer refitted inside every cross-validation fold",
      "Reconstruction quality measured properly (PSNR in pixel space), 'eigen-brain' visualisation",
      "Clinical error analysis: 11% of gliomas misread as healthy - the error that matters most",
      "Clean Python package, 9 unit tests, reproducible experiment script; original course code kept for comparison"
    ],
    tech: ["Python", "scikit-learn", "NumPy", "OpenCV", "PCA / SVD", "SVM", "Random Forest", "pandas", "Matplotlib", "pytest"],
    images: [
      { src: "images/mri/1-reconstructions.jpg", caption: "MRI scans reconstructed from k components" },
      { src: "images/mri/2-compression_vs_accuracy.jpg", caption: "Information kept, image quality and accuracy vs k" },
      { src: "images/mri/3-model_comparison.jpg", caption: "Accuracy and training time of all models" },
      { src: "images/mri/4-confusion_best.jpg", caption: "Confusion matrix of the best model" },
      { src: "images/mri/5-eigenimages.jpg", caption: "Principal components ('eigen-brains')" }
    ],
    links: {
      live: "",
      liveLabel: "Live demo",
      code: "",
      video: ""
    }
  },

  {
    title: "Eri Tour & Travel — Booking Platform",
    tag: "Full-stack web app · MERN",
    summary: "Safari bookings online, with a secure back office.",
    problem:
      "A tour agency selling East African safaris needed more than a brochure site: customers should be able to browse tours " +
      "and request bookings online, and the team needed one place to manage packages, bookings and customer questions.",
    solution:
      "I built a full-stack platform with a React website and an Express/MongoDB API. Customers browse and filter tour packages, " +
      "see day-by-day itineraries and send booking requests through a 3-step form with a live price estimate. The team works in " +
      "an admin panel with real-time stats, booking and payment tracking, package management, enquiries and staff accounts.",
    features: [
      "3-step booking form with validation, package pre-selection and price estimate",
      "Admin dashboard: bookings by status, confirmed revenue, monthly chart, most-booked tours",
      "Booking management: confirm or cancel, payment status (unpaid / deposit / paid), search and filters",
      "Tour package editor with itinerary; inactive tours disappear from the website automatically",
      "Secure login: bcrypt passwords, JWT sessions, admin/staff roles enforced on the server",
      "Server-side validation and pricing (customers can't set their own price), rate limiting, Helmet",
      "REST API with 41 automated tests (Jest + Supertest)"
    ],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT", "Jest"],
    images: [
      { src: "images/eri/1-booking-review.jpg", caption: "Booking form with price estimate" },
      { src: "images/eri/2-admin-dashboard.jpg", caption: "Admin dashboard" },
      { src: "images/eri/3-admin-bookings.jpg", caption: "Managing bookings and payments" },
      { src: "images/eri/4-admin-inquiries.jpg", caption: "Customer enquiries" }
    ],
    links: {
      live: "",
      liveLabel: "Live demo",
      code: "https://github.com/Kalil20000task/Tour-and-Travel-Agency",
      video: ""
    }
  },

  {
    title: "Hisab — Debt & Credit Manager",
    tag: "Mobile App · Live on Google Play",
    summary: "A shop's credit book, in your pocket.",
    problem:
      "Many small shops sell to regular customers on credit and track it in paper notebooks. " +
      "Entries get lost, totals are miscalculated, and customers dispute what they owe.",
    solution:
      "I designed, built and published Hisab: a digital ledger where the shop owner records each credit or payment in seconds, " +
      "sees who owes what at a glance, and sends the customer a time-stamped receipt on WhatsApp so there is nothing to argue about later.",
    features: [
      "Dashboard with total outstanding credit, customers owing and accounts cleared",
      "Calculator-style entry: add several items (45 + 4 + 31) and save the total in one step",
      "Automatic WhatsApp receipts with item notes and the running balance",
      "Import customers straight from phone contacts, with international dialling codes",
      "Four languages: English, Tigrinya, Amharic and Portuguese, including Ge'ez script",
      "User accounts with Firebase Auth (including Google sign-in), data synced to the cloud with Firestore",
      "Subscriptions with a 30-day free trial and Flutterwave payments, protected by Firestore security rules",
      "In-app support chat, with Cloud Functions sending push notifications to a separate admin app",
      "PDF statements you can print or share, plus light/dark themes"
    ],
    tech: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore", "Cloud Functions", "FCM", "Flutterwave", "WhatsApp integration", "i18n"],
    images: [
      { src: "images/hisab/1-welcome.jpg", caption: "Welcome screen with language picker" },
      { src: "images/hisab/2-dashboard.jpg", caption: "Dashboard" },
      { src: "images/hisab/3-add-credit-receipt.jpg", caption: "Add credit + WhatsApp receipt" },
      { src: "images/hisab/4-calculator.jpg", caption: "Calculator-style amount entry" },
      { src: "images/hisab/5-add-customer.jpg", caption: "Add customer / import contacts" }
    ],
    links: {
      live: "https://play.google.com/store/apps/details?id=com.kaliapps.hsab",
      liveLabel: "Google Play",
      code: "https://github.com/Kalil20000task/Hisab-Credit-management",
      video: ""   // add a YouTube/Drive link to a 30–60s demo when you have one
    }
  }

  /* ---- Next project template (copy, paste above this comment, add a comma) ----
  ,{
    title: "",
    tag: "",
    summary: "",
    problem: "",
    solution: "",
    features: [""],
    tech: [""],
    images: [{ src: "images/project-name/1.png", caption: "" }],
    links: { live: "", liveLabel: "Live demo", code: "", video: "" }
  }
  */
];
