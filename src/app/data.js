export const philosophy =
  "Think in systems. Act with precision. Build with intent. Deliver with impact.";

export const focusTags = [
  "Risk Modeling",
  "Financial Systems",
  "Data-Driven Decisions",
  "Efficiency",
  "Systems Thinking",
  "Decision Making",
];

export const opportunityAreas = [
  "Enterprise Risk Management",
  "Operational Risk Management",
  "Corporate Finance",
  "Financial Analytics",
  "Internal Audit",
  "Intelligent Automation",
];

export const experiences = [
  {
    company: "CVS Health",
    role: "Incoming Corporate Finance Summer Analyst",
    date: "Summer 2027",
    logo: "/cvs-health.png",
    accent: "red",
    bullets: [
      "Incoming Corporate Finance Summer Analyst, with an upcoming focus on financial analysis, strategic decision-making, and business performance within a leading healthcare organization.",
    ],
  },
  {
    company: "M&T Bank",
    role: "SPOC Analyst Intern",
    date: "Summer 2026",
    logo: "/mt.png",
    accent: "green",
    impact: { label: "Reporting build", context: "Automated 39 Power Queries across 37 tabs", before: "3 days", after: "Under 1 hour" },
    bullets: [
      "Built a 180+ employee master roster across 15+ source files, preventing silent record drops.",
      "Standardized 12 months of reporting supporting a $10B+ loan servicing portfolio.",
    ],
  },
  {
    company: "City of Buffalo",
    role: "Risk Management Intern",
    date: "Summer 2025",
    logo: "/buffalo.png",
    accent: "blue",
    impact: { label: "Service processing", beforeDays: 12, afterDays: 2 },
    bullets: [
      "Developed operational frameworks serving 20,000+ residents.",
      "Built regression models using census data to analyze community trends.",
    ],
  },
  {
    company: "Bank of America",
    role: "Student Leader Intern",
    date: "Summer 2024",
    logo: "/bofa.png",
    accent: "red",
    bullets: [
      "Built VBA-based tracking systems contributing to a 98% retention rate.",
      "Conducted 13 interviews to assess operational risk and improve reporting.",
      "Supported leadership programming for 70+ participants.",
    ],
  },
  {
    company: "Northland Workforce Training Center",
    role: "Operations & Automation Intern",
    date: "Summer 2023",
    logo: "/northland.png",
    accent: "slate",
    impact: { label: "Processing with validation systems", beforeDays: 6, afterDays: 4 },
    bullets: [
      "Automated workflows reducing manual entry by 40% across a 250+ vehicle fleet database.",
      "Improved data accuracy to 95%+ through cross-team collaboration.",
    ],
  },
];

export const leadershipRoles = [
  {
    title: "President",
    organization: "Residence Hall Association",
    tag: "Strategy & Budget",
    context:
      "Direct Residence Hall Association operations through a three-year presidential tenure, overseeing annual budgets, campus programming, executive board coordination, and organizational strategy.",
    proof:
      "Manages cumulative budgets exceeding $50,000 and leads event planning, vendor coordination, funding allocation, and campus partnerships. Secured NEACURH and NACURH affiliation and earned awards representing Canisius University at regional and national residence hall leadership initiatives.",
  },
  {
    title: "Executive Vice President",
    organization: "Alpha Kappa Psi, Delta Tau Chapter",
    tag: "Chapter Operations",
    context:
      "Spearheads chapter operations and professional development initiatives, supporting member engagement, organizational planning, and leadership development.",
    proof:
      "Selected as a 2026 Alpha Kappa Psi Academy Fellow and attended the 2026 Convention in New Orleans for professional development, leadership training, and networking. Coordinates officers and supports chapter budgeting and accountability.",
  },
  {
    title: "Resident Assistant",
    organization: "Canisius University",
    tag: "Residential Life",
    context:
      "Supports residential operations by fostering a safe, inclusive, and accountable living environment for students.",
    proof:
      "Contributes to community development through conflict resolution, policy enforcement, event support, student mentorship, and residential engagement.",
  },
  {
    title: "Academic Tutor",
    organization: "Quantitative, Analytical & Writing Coursework",
    tag: "Student Support",
    context:
      "Conducts an average of 50+ tutoring sessions per semester across mathematics, economics, English, management, and other academic disciplines.",
    proof:
      "Develops individualized explanations, structured practice strategies, and problem-solving techniques that simplify complex material, build academic confidence, and support student learning.",
  },
];

export const skillGroups = [
  { title: "Programming & Query Languages", items: ["Python", "Java", "SQL", "JavaScript", "VBA"] },
  { title: "Data Science & Analytics", items: ["Pandas", "NumPy", "Scikit-learn", "Regression Modeling", "Statistical Analysis", "Data Visualization"] },
  { title: "Financial & Business Analytics", items: ["Financial Modeling", "KPI Reporting", "Forecasting", "Excel", "Power Query", "Power BI", "Tableau"] },
  { title: "Frameworks & Engineering", items: ["FastAPI", "Flask", "Git", "REST APIs", "AWS", "Boto3"] },
  { title: "Documentation & Development", items: ["LaTeX", "IntelliJ"] },
];

export const proofMetrics = [
  { label: "Completed internships", value: "4", detail: "+ Incoming CVS Health role in 2027" },
  { label: "Residents served", value: "20,000+", detail: "Public-sector operational frameworks" },
  { label: "Processing time reduction", value: "83%", detail: "City of Buffalo: 12 days to 2 days (rounded)" },
  { label: "Technical projects", value: "7", detail: "Six selected projects and Varyn AI" },
  { label: "Leadership budgets", value: "$50,000+", detail: "Cumulative campus responsibility" },
  { label: "Tutoring sessions", value: "50+", detail: "Average per academic semester" },
];

export const proofHighlights = [
  "Built regression models using census data",
  "Reduced service processing time from 12 days to 2 days",
  "Automated workflows across 250+ records",
  "Led initiatives impacting 70+ participants",
  "Developed real-time risk monitoring systems",
  "Improved data accuracy to 95%+",
];

export const projects = [
  {
    title: "Credit Risk Mini-Model",
    image: "/credit-risk.png",
    featured: true,
    tags: ["Python", "FastAPI", "Machine Learning"],
    description:
      "Developed a logistic regression model to predict credit risk and deployed it with FastAPI for real-time predictions.",
    impact: "Shows applied financial modeling, API design, and decision support.",
    proof: [
      "Modeled borrower risk with interpretable classification logic.",
      "Exposed predictions through an API-ready backend workflow.",
      "Connects machine learning output to practical credit decisioning.",
    ],
    github: "https://github.com/abujallow/credit-risk-mini",
  },
  {
    title: "Risk Monitoring System",
    image: "/risk-monitoring.png",
    featured: true,
    tags: ["Python", "Data Analysis"],
    description:
      "Built a volatility monitoring system that tracks market conditions and triggers alerts from predefined risk thresholds.",
    impact: "Connects market analytics with practical operational risk monitoring.",
    proof: [
      "Tracks market movement against defined risk conditions.",
      "Turns volatility signals into actionable monitoring alerts.",
      "Reflects risk awareness beyond static reporting.",
    ],
    github: "https://github.com/abujallow/risk-monitoring-system",
  },
  {
    title: "Market Dashboard",
    image: "/market-dashboard.png",
    featured: false,
    tags: ["Python", "Flask", "Data Visualization"],
    description:
      "Built an interactive financial dashboard using Plotly and yFinance to visualize market trends and investment signals.",
    impact: "Demonstrates data storytelling and dashboard delivery for finance workflows.",
    proof: [
      "Uses market data to support fast visual interpretation.",
      "Highlights dashboard thinking for repeated analysis workflows.",
      "Balances technical implementation with decision-friendly presentation.",
    ],
    github: "https://github.com/abujallow/market-dashboard",
  },
  {
    title: "Banking Logging System",
    image: "/banking-logging.png",
    featured: true,
    tags: ["Java", "Logging", "File Handling"],
    description:
      "Designed a Java application with structured logging, file handling, and configurable levels for transaction monitoring.",
    impact: "Highlights backend fundamentals and operational reliability thinking.",
    proof: [
      "Applies structured logging concepts to banking-style operations.",
      "Uses configurable levels for cleaner monitoring and debugging.",
      "Shows attention to auditability, reliability, and maintainability.",
    ],
    github: "https://github.com/abujallow/banking-logging-java",
  },
  {
    title: "Java Data Analyzer",
    image: "/java-data-analyzer.png",
    featured: false,
    tags: ["Java", "JavaFX", "Statistics"],
    description:
      "Built a JavaFX desktop app that processes numeric files, calculates statistics, and exports results using backend logic.",
    impact: "Shows applied software design, analysis, and user-facing tooling.",
    proof: [
      "Processes external data files through a simple desktop interface.",
      "Calculates statistical summaries for quick analysis.",
      "Demonstrates practical Java, UI, and file-handling experience.",
    ],
    github: "https://github.com/abujallow/java-data-analyzer",
  },
  {
    title: "Probability Simulation Engine",
    image: "/probability-simulation.png",
    featured: false,
    tags: ["Java", "Simulation", "Probability"],
    description:
      "Built a Java application that simulates randomized card hands, tracks combinations, and exports probability results.",
    impact: "Demonstrates simulation design and quantitative reasoning.",
    proof: [
      "Runs repeated randomized trials to estimate probability behavior.",
      "Tracks unique combinations and coverage progress over time.",
      "Connects programming fundamentals with quantitative modeling.",
    ],
    github: "https://github.com/abujallow/probability-simulation-engine",
  },
];
