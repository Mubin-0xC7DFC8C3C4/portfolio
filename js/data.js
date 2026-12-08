/* =========================================================
   Portfolio Project Case Studies & Skill Metadata
   ========================================================= */

const PORTFOLIO_PROJECTS = [
  {
    id: "uniconnect",
    title: "UniConnect",
    subtitle: "Centralized student, faculty, and registrar academic portal with role-based access control.",
    summary:
      "Full-stack university administration portal centralizing student routines, courses, results, notices, and registration workflows. Built with React, TypeScript, TanStack Start, Better Auth, and PostgreSQL with PGLite local parity and fail-closed production security.",
    filters: ["TypeScript", "React", "PostgreSQL"],
    tags: ["React", "TypeScript", "TanStack Start", "Better Auth", "PostgreSQL", "PGLite", "Tailwind CSS", "Cloudflare"],
    githubUrl: "https://github.com/Mubin-0xC7DFC8C3C4/uniconnect",
    mockup: {
      theme: "light",
      headerLeft: "UniConnect Portal",
      headerRight: "Student · Faculty · Admin",
      title: "Centralized Academic System",
      sub: "Role-isolated routines, CGPA records, OTP registration & ordered SQL migrations.",
      stats: [
        { val: "3 Roles", lbl: "Student / Faculty / Admin" },
        { val: "Postgres", lbl: "+ PGLite Fallback" },
        { val: "Better Auth", lbl: "No-Store Route Guards" }
      ]
    },
    caseStudy: {
      whatItIs:
        "UniConnect is a single-origin full-stack academic portal built with React, TypeScript, and TanStack Start that unifies student routines, course catalogs, CGPA results, notices, and administrative approvals.",
      whatIOwned:
        "Solo end-to-end engineering: file-based routing, student/faculty/admin interfaces, Better Auth email/password authentication, ordered SQL migrations across PostgreSQL and PGLite, sliding-window rate limiting, and Render + Cloudflare deployment setup.",
      whyItMatters:
        "University records are often scattered across static PDFs and disconnected spreadsheets. UniConnect enforces server-side role guards, private no-store caching, and fail-closed production checks so sensitive academic records remain consistent and protected.",
      scopeNote:
        "Full-stack web application supporting deployed Supabase/PostgreSQL databases as well as an embedded PGLite fallback for zero-setup local previews.",
      problem:
        "Academic workflows span distinct user roles—students needing personalized schedules and results, faculty managing assigned sections, and registrars verifying registrations—requiring strict identity isolation and protection against public endpoint abuse.",
      method:
        "Implemented TanStack Start server functions backed by parameterized SQL queries, shared PostgreSQL/PGLite schema migrations, dedicated admin sign-in endpoints, and in-process IP/email rate limiting.",
      result:
        "Delivered a complete role-separated portal with automated migration tracking, unit/integration test suites for auth and database invariants, and production deployment on Render behind a Cloudflare Workers reverse proxy.",
      architecture: [
        {
          step: "Step 1",
          name: "Client & File-Based Routing",
          desc: "React 19, TypeScript, TanStack Router, and Zustand UI state with non-persisted session flags."
        },
        {
          step: "Step 2",
          name: "Server Functions & Route Guards",
          desc: "TanStack Start server loaders verifying Better Auth sessions and active student, faculty, or admin profiles."
        },
        {
          step: "Step 3",
          name: "Dual-Driver SQL Persistence",
          desc: "Unified parameterized SQL interface running ordered migrations on PostgreSQL (production) or PGLite (local preview)."
        },
        {
          step: "Step 4",
          name: "Security & Edge Delivery",
          desc: "CSP/HSTS security headers, sliding-window rate limiters, and Cloudflare Workers proxy fronting Render."
        }
      ],
      metricsHeading: "System & Architecture Verification",
      metricsSub: "Key implemented modules and engineering safeguards.",
      metricsHeaders: ["Component", "Implementation", "Verification"],
      metricsRows: [
        ["Authentication", "Better Auth + dedicated /api/auth/admin/sign-in", "Server-side session gates"],
        ["Database Layer", "PostgreSQL pool + PGLite embedded fallback", "Ordered SQL migrations"],
        ["Abuse Protection", "IP & email sliding-window rate limiters", "Unit & integration tests"],
        ["Deployment", "Render Node server + Cloudflare Workers origin", "/api/health monitoring"]
      ]
    }
  },
  {
    id: "network-traffic-anomaly",
    title: "Network Traffic Anomaly Detection",
    subtitle: "Rigorous ML evaluation testing whether simulated traffic features contain signal beyond chance.",
    summary:
      "Exploratory classification experiment comparing Logistic Regression, Random Forest, and XGBoost on a 9:1 imbalanced network-traffic dataset. Uses repeated stratified CV, shuffled-label permutation tests, per-feature ROC-AUC diagnostics, and a 5-tab Streamlit dashboard.",
    filters: ["Python", "Scikit-learn", "XGBoost", "Streamlit"],
    tags: ["Python", "Scikit-learn", "XGBoost", "Pandas", "NumPy", "Streamlit", "Plotly", "ROC-AUC"],
    githubUrl: "https://github.com/Mubin-0xC7DFC8C3C4/Network-Traffic-Anomaly-Detection",
    mockup: {
      theme: "light",
      headerLeft: "ML Diagnostic Lab",
      headerRight: "90% Normal · 10% Malicious",
      title: "Network Traffic Anomaly Detection",
      sub: "Repeated 5x5 Stratified CV, permutation null tests & per-feature ROC-AUC analysis.",
      stats: [
        { val: "0.494", lbl: "LogReg / RF CV AUC" },
        { val: "0.592", lbl: "95% Luck Threshold" },
        { val: "5 Tabs", lbl: "Streamlit Explorer" }
      ]
    },
    caseStudy: {
      whatItIs:
        "An educational machine-learning and statistical diagnostics project evaluating whether a 1,000-record simulated network-traffic dataset (90% normal, 10% malicious) carries learnable signal.",
      whatIOwned:
        "Solo implementation: EDA, zero-variance feature removal, categorical port encoding, stratified train/test splitting, Logistic Regression / Random Forest / XGBoost pipelines, permutation null tests, and a read-only 5-tab Streamlit app.",
      whyItMatters:
        "On 90/10 imbalanced data, a naive classifier achieves 90% accuracy while catching zero attacks. Rather than reporting inflated accuracy, this project proves via permutation testing that complex models cannot invent signal absent from raw features.",
      scopeNote:
        "Reproducible offline ML diagnostic study and Streamlit artifact viewer; explicitly scoped as an educational experiment rather than a live intrusion-detection service.",
      problem:
        "Small simulated intrusion datasets can produce misleading single-split scores. The goal was to separate genuine predictive signal from sampling noise across linear and tree-based classifiers.",
      method:
        "Removed constant features (mean_packet_size), one-hot encoded destination ports, ran 5x5 repeated stratified cross-validation on 800 training records, and benchmarked against 1,000 shuffled-label permutations and a positive-control synthetic feature.",
      result:
        "All three models scored near the 0.500 Dummy baseline (0.447–0.494 mean ROC-AUC), and the strongest single feature (packet_count_5s at 0.589 AUC) stayed below the 0.592 shuffled 95th-percentile luck threshold—confirming the pipeline works while exposing weak dataset signal.",
      architecture: [
        {
          step: "Step 1",
          name: "Data Audit & Leakage Control",
          desc: "Validated 1,000 records, dropped zero-variance mean_packet_size, and isolated a stratified 200-row holdout set."
        },
        {
          step: "Step 2",
          name: "Model-Specific Preprocessing",
          desc: "One-hot encoded dst_port categories and applied StandardScaler inside pipelines for Logistic Regression."
        },
        {
          step: "Step 3",
          name: "Repeated CV & Permutation Tests",
          desc: "Evaluated Dummy, LogReg, Random Forest, and XGBoost across 25 out-of-fold splits plus shuffled-label null runs."
        },
        {
          step: "Step 4",
          name: "Interactive Streamlit Result Viewer",
          desc: "Built a 5-tab read-only Streamlit dashboard allowing interactive decision-threshold and confusion-matrix inspection."
        }
      ],
      metricsHeading: "Repeated Stratified Cross-Validation Results",
      metricsSub: "25 out-of-fold evaluation rounds on the 800-record training split.",
      metricsHeaders: ["Model", "ROC-AUC (Mean ± Std)", "Avg Precision", "Permutation p-value"],
      metricsRows: [
        ["Dummy Baseline", "0.5000 ± 0.0000", "0.1000", "—"],
        ["Logistic Regression", "0.4944 ± 0.0686", "0.1254", "0.644"],
        ["Random Forest", "0.4942 ± 0.0576", "0.1294", "0.366"],
        ["XGBoost", "0.4470 ± 0.0635", "0.1185", "—"]
      ]
    }
  },
  {
    id: "fraud-transaction-detection",
    title: "Fraud Transaction Detection System",
    subtitle: "Multi-module exploratory fraud analysis and modular architecture for the 6.36M-row PaySim dataset.",
    summary:
      "Foundation for a multi-perspective financial fraud analysis system on 6,362,620 PaySim transactions (0.13% fraud). Combines verified large-scale EDA and class-imbalance profiling with a modular package design spanning graph cycle detection, ML, Bayesian inference, and temporal modeling.",
    filters: ["Python", "Scikit-learn"],
    tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn", "NetworkX", "pgmpy"],
    githubUrl: "https://github.com/Mubin-0xC7DFC8C3C4/fraud-transaction-detection",
    mockup: {
      theme: "dark",
      headerLeft: "PaySim Risk Engine",
      headerRight: "6,362,620 Transactions",
      title: "Fraud Transaction Detection",
      sub: "Extreme class-imbalance profiling (99.87% vs 0.13%) & modular multi-signal layout.",
      stats: [
        { val: "6.36M", lbl: "Verified Rows" },
        { val: "0.129%", lbl: "Fraud Prevalence" },
        { val: "6 Modules", lbl: "Graph · ML · Bayes · Time" }
      ]
    },
    caseStudy: {
      whatItIs:
        "A modular exploratory fraud-risk system built around the 6.36M-transaction PaySim dataset, pairing verified dataset-inspection notebooks with a structured Python package layout for multi-signal risk scoring.",
      whatIOwned:
        "Solo project: large-scale PaySim dataset inspection, null/duplicate auditing, extreme class-imbalance analysis, fraud-vs-legitimate visualization, and modular package scaffolding across six analytical boundaries.",
      whyItMatters:
        "Financial fraud occurs in roughly 1 out of every 775 transactions in PaySim. Addressing this requires quantifying class imbalance upfront, separating rule-based flags (isFlaggedFraud) from ground-truth labels (isFraud), and organizing independent analytical views.",
      scopeNote:
        "Currently implemented through dataset inspection, quality auditing, class-imbalance visualization, and package architecture scaffolding; downstream ML, graph, Bayesian, temporal, and Streamlit modules are structured as next-stage milestones.",
      problem:
        "Raw accuracy on 99.87% legitimate transactions hides complete failure to catch fraud, while monolithic scripts make it difficult to combine relational graph signals, supervised probabilities, and temporal anomalies.",
      method:
        "Profiled all 11 PaySim fields across 6,362,620 rows (534 MB), verified zero missing/duplicate records, visualized class distribution, and architected isolated packages under src/ for processing, graph traversal, ML, Bayesian CPTs, temporal analysis, and risk aggregation.",
      result:
        "Established a clean, leakage-aware exploratory baseline and modular repository blueprint ready for chronological train/test splitting and multi-model integration.",
      architecture: [
        {
          step: "Step 1",
          name: "Dataset Inspection & Quality Audit (Implemented)",
          desc: "Loaded 6,362,620 PaySim rows, validated 11 schema columns, and confirmed zero missing or duplicate entries."
        },
        {
          step: "Step 2",
          name: "Class-Imbalance Profiling (Implemented)",
          desc: "Quantified 6,354,407 legitimate (99.8709%) vs. 8,213 fraudulent (0.1291%) records to guide recall-focused evaluation."
        },
        {
          step: "Step 3",
          name: "Modular Analytical Packages (Scaffolded)",
          desc: "Structured isolated modules for NetworkX graph cycles, scikit-learn classifiers, pgmpy Bayesian networks, and Markov temporal checks."
        },
        {
          step: "Step 4",
          name: "Risk Aggregation & Dashboard (Planned)",
          desc: "Designed normalized 0–100 risk score fusion and Streamlit investigator inspection interface."
        }
      ],
      metricsHeading: "PaySim Dataset Audit Summary",
      metricsSub: "Verified metrics from notebooks/01_dataset_inspection.ipynb.",
      metricsHeaders: ["Metric", "Observed Value", "Notes"],
      metricsRows: [
        ["Total Transactions", "6,362,620 rows × 11 cols", "534 MB in-memory DataFrame"],
        ["Legitimate (isFraud = 0)", "6,354,407 (99.8709%)", "Majority class"],
        ["Fraudulent (isFraud = 1)", "8,213 (0.1291%)", "~1:774 imbalance ratio"],
        ["Missing / Duplicate Rows", "0 nulls · 0 duplicates", "Verified across all 11 fields"]
      ]
    }
  },
  {
    id: "iot-sensor-anomaly",
    title: "IoT Sensor Anomaly Detection",
    subtitle: "Offline time-series temperature anomaly detection using chronological preprocessing and Isolation Forest.",
    summary:
      "Self-contained Python data-science pipeline that cleans 97,606 historical IoT temperature readings, parses and sorts timestamps chronologically, and detects univariate outliers with an unsupervised Isolation Forest model (flagging 1,745 unusual readings).",
    filters: ["Python", "Scikit-learn"],
    tags: ["Python", "Pandas", "Scikit-learn", "Isolation Forest", "Matplotlib", "Jupyter"],
    githubUrl: "https://github.com/Mubin-0xC7DFC8C3C4/iot-anomaly-detection",
    mockup: {
      theme: "light",
      headerLeft: "IOT-temp.csv",
      headerRight: "Isolation Forest (c=0.02)",
      title: "IoT Sensor Anomaly Detection",
      sub: "97,606 chronological temperature observations · 1,745 anomalies flagged (1.79%).",
      stats: [
        { val: "97,606", lbl: "Sensor Readings" },
        { val: "1,745", lbl: "Flagged Outliers" },
        { val: "24–40°C", lbl: "Normal Band" }
      ]
    },
    caseStudy: {
      whatItIs:
        "An offline Jupyter-notebook anomaly detection pipeline analyzing 97,606 historical indoor/outdoor IoT temperature readings using unsupervised Isolation Forest.",
      whatIOwned:
        "Solo educational implementation: CSV ingestion, missing-value inspection, datetime parsing, chronological sorting, Isolation Forest modeling, and time-series scatter visualization.",
      whyItMatters:
        "Continuous IoT telemetry often lacks labeled fault ground truth. Unsupervised isolation trees provide a fast, interpretable baseline for surfacing extreme readings (such as 48–49°C outdoor spikes) for maintenance review.",
      scopeNote:
        "Historical batch CSV analysis and static chart generation; explicitly scoped as an offline analytical demonstration rather than a live MQTT streaming monitor.",
      problem:
        "Raw sensor logs store timestamps as unparsed strings and lack ground-truth fault labels, requiring chronological normalization and unsupervised outlier scoring.",
      method:
        "Validated zero missing values across 97,606 rows, parsed noted_date via pd.to_datetime, sorted chronologically, and fitted scikit-learn IsolationForest (contamination=0.02, random_state=42) on temperature readings.",
      result:
        "Flagged 1,745 anomalous observations (~1.79% of records), predominantly clustering outside the 24–40°C range (48–49°C outdoor readings), and exported an annotated time-series plot.",
      architecture: [
        {
          step: "Step 1",
          name: "Ingestion & Quality Checks",
          desc: "Loaded data/IOT-temp.csv (97,606 rows, 5 columns) and verified zero missing timestamps or temperatures."
        },
        {
          step: "Step 2",
          name: "Datetime Parsing & Chronological Sort",
          desc: "Converted noted_date strings into pandas datetime objects and ordered records sequentially."
        },
        {
          step: "Step 3",
          name: "Unsupervised Isolation Forest",
          desc: "Trained IsolationForest(contamination=0.02, random_state=42) to isolate extreme temperature points."
        },
        {
          step: "Step 4",
          name: "Time-Series Visualization",
          desc: "Plotted continuous sensor readings overlaid with red scatter anomaly markers and exported anomaly_plot.png."
        }
      ],
      metricsHeading: "Pipeline Execution Summary",
      metricsSub: "Verified outputs from analysis.ipynb.",
      metricsHeaders: ["Parameter / Metric", "Value", "Detail"],
      metricsRows: [
        ["Dataset Volume", "97,606 rows × 5 cols", "Zero missing values retained"],
        ["Model Configuration", "IsolationForest (c=0.02)", "random_state=42, univariate temp"],
        ["Detected Anomalies", "1,745 readings (1.79%)", "Mostly >45°C (48–49°C Out)"],
        ["Exported Artifact", "anomaly_plot.png", "Time-series line + red markers"]
      ]
    }
  }
];

const SKILL_LOGOS = [
  {
    name: "Python",
    relatedFilter: "Python",
    relatedNames: ["Network Traffic Anomaly Detection", "Fraud Transaction Detection System", "IoT Sensor Anomaly Detection"],
    svg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.052 3.24-3.148V3.202S18.28 0 11.914 0zM8.708 1.85a1.046 1.046 0 1 1 0 2.093 1.046 1.046 0 0 1 0-2.093z"/><path d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.42-3.35 3.42H9.451s-3.24-.052-3.24 3.148v5.292S5.72 24 12.086 24zm3.206-1.85a1.046 1.046 0 1 1 0-2.093 1.046 1.046 0 0 1 0 2.093z"/></svg>`
  },
  {
    name: "PyTorch",
    relatedFilter: "Python",
    relatedNames: ["Deep Learning & Neural Network Workflows"],
    svg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12.005 0L4.952 7.053a9.865 9.865 0 0 0 0 14.022 9.866 9.866 0 0 0 14.022 0c3.984-3.9 3.986-10.205.085-14.023l-1.744 1.743c2.904 2.905 2.904 7.634 0 10.538s-7.634 2.904-10.538 0-2.904-7.634 0-10.538l4.647-4.646.582-.665V0zm3.568 3.899a1.327 1.327 0 0 0-1.327 1.327 1.327 1.327 0 0 0 1.327 1.328A1.327 1.327 0 0 0 16.9 5.226 1.327 1.327 0 0 0 15.573 3.9z"/></svg>`
  },
  {
    name: "Scikit-learn",
    relatedFilter: "Scikit-learn",
    relatedNames: ["Network Traffic Anomaly Detection", "Fraud Transaction Detection System", "IoT Sensor Anomaly Detection"],
    svg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="8.5" cy="14.5" r="5.5"/><circle cx="16.5" cy="8.5" r="4.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>`
  },
  {
    name: "SQL / PostgreSQL",
    relatedFilter: "PostgreSQL",
    relatedNames: ["UniConnect"],
    svg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`
  },
  {
    name: "Git",
    relatedFilter: "All",
    relatedNames: ["All Repositories on GitHub"],
    svg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M23.546 10.93L13.067.452a1.55 1.55 0 0 0-2.188 0L8.708 2.627l2.76 2.76a1.838 1.838 0 0 1 2.327 2.341l2.66 2.66a1.838 1.838 0 0 1 1.9 3.039 1.837 1.837 0 0 1-2.6 0 1.846 1.846 0 0 1-.404-1.996l-2.48-2.48v6.53a1.838 1.838 0 1 1-1.512-.054V8.83a1.838 1.838 0 0 1-.998-2.41L7.63 3.694.454 10.87a1.55 1.55 0 0 0 0 2.189l10.48 10.477a1.55 1.55 0 0 0 2.186 0l10.426-10.426a1.55 1.55 0 0 0 0-2.18z"/></svg>`
  },
  {
    name: "Java",
    relatedFilter: "All",
    relatedNames: ["Core Object-Oriented & Backend Coursework"],
    svg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>`
  },
  {
    name: "JavaScript / TypeScript",
    relatedFilter: "TypeScript",
    relatedNames: ["UniConnect"],
    svg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.603-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245H10.8v5.82c0 1.245.06 2.385-.135 2.73-.3.63-1.08.555-1.44.435-.36-.18-.54-.435-.75-.795l-1.83 1.11c.3.645.75 1.215 1.32 1.56.855.51 2.01.66 3.21.39.78-.225 1.455-.69 1.815-1.425.51-.93.405-2.055.405-3.3v-6.705z"/></svg>`
  },
  {
    name: "React",
    relatedFilter: "React",
    relatedNames: ["UniConnect"],
    svg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/></svg>`
  },
  {
    name: "HTML5",
    relatedFilter: "React",
    relatedNames: ["UniConnect"],
    svg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/></svg>`
  },
  {
    name: "CSS3",
    relatedFilter: "React",
    relatedNames: ["UniConnect"],
    svg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z"/></svg>`
  }
];
