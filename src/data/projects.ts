export const projectCategories = ["UI", "Fullstack", "System Design", "DVA", "GenAI", "ML", "Robotics"] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  longDescription: string;
  image: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  problem: string;
  built: string;
  features: string[];
  architecture: string[];
  challenges: string[];
  learnings: string[];
  future: string[];
  resources: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    slug: "maintainex",
    title: "Maintainex",
    category: "Fullstack",
    description: "An open-source maintenance tracking dashboard for repository and organization activity.",
    longDescription:
      "Maintainex is a full-stack maintenance dashboard for manually tracking repository activity, organizations, analytics, calendars, and open-source work across a clean product surface.",
    image: "/projects/maintainex.svg",
    techStack: ["Next.js", "TypeScript", "Express", "Prisma", "PostgreSQL", "Tailwind CSS"],
    githubUrl: "https://github.com/KatalKavya96/Maintainex",
    liveUrl: "https://maintainex-pi.vercel.app",
    problem: "Open-source maintenance work often lives across GitHub tabs, notes, calendars, and disconnected dashboards.",
    built:
      "I built a Next.js frontend with responsive dashboard pages and an Express/Prisma backend for activities, organizations, repositories, and analytics.",
    features: ["Activity tracking", "Repository and organization pages", "Analytics summaries", "Calendar views", "Local storage fallback"],
    architecture: ["Next.js client", "Express REST API", "Controller-service-repository backend", "Prisma ORM", "PostgreSQL database"],
    challenges: ["Designing an editable maintenance workflow", "Keeping frontend usable without a backend URL", "Structuring a modular backend"],
    learnings: ["API boundary design", "Dashboard state modeling", "Prisma schema design", "Production deployment ergonomics"],
    future: ["GitHub API sync", "Contribution reminders", "Team workspaces", "Richer repository health scoring"],
    resources: [
      { label: "GitHub Repo", url: "https://github.com/KatalKavya96/Maintainex" },
      { label: "Live Demo", url: "https://maintainex-pi.vercel.app" }
    ]
  },
  {
    slug: "electrify",
    title: "Electrify",
    category: "System Design",
    description: "A full-stack EV charging station platform with booking, station management, roles, and payments.",
    longDescription:
      "Electrify is an EV charging station management system designed around station owners, customers, managers, and admins, with booking flows, machine tracking, notifications, and clean architecture.",
    image: "/projects/electrify.svg",
    techStack: ["React 19", "TypeScript", "Node.js", "Express", "Prisma", "MySQL", "Cloudinary", "JWT"],
    githubUrl: "https://github.com/KatalKavya96/Electrify",
    liveUrl: "https://electrify.1forge.in",
    problem: "EV charging infrastructure needs coordinated booking, station availability, machine-level pricing, owner workflows, and payment status tracking.",
    built:
      "I helped build a modular EV platform with role-based access, station registration, booking lifecycle states, payment records, and clean backend layering.",
    features: ["Role-based dashboards", "Station and machine registration", "Slot booking", "Payment tracking", "Notification model"],
    architecture: ["Domain models", "Application use-cases", "Infrastructure adapters", "Express controllers", "React presentation layer"],
    challenges: ["Preventing booking conflicts", "Modeling multi-role permissions", "Keeping station and machine data granular"],
    learnings: ["Clean architecture", "Complex schema modeling", "Auth workflows", "Operational product design"],
    future: ["Real-time station status", "Map-based station discovery", "Automated payment gateway integration"],
    resources: [
      { label: "GitHub Repo", url: "https://github.com/KatalKavya96/Electrify" },
      { label: "Live Demo", url: "https://electrify.1forge.in" }
    ]
  },
  {
    slug: "worksync",
    title: "WorkSync",
    category: "Fullstack",
    description: "A team task and productivity tracker for student teams, clubs, projects, and shared workspaces.",
    longDescription:
      "WorkSync gives teams a central hub for planning, assigning, filtering, and tracking work with roles, project workspaces, task metadata, and analytics.",
    image: "/projects/worksync.svg",
    techStack: ["React", "React Router", "Tailwind CSS", "Node.js", "Express", "Prisma", "MySQL"],
    githubUrl: "https://github.com/KatalKavya96/WorkSync",
    liveUrl: "https://work-sync-blond.vercel.app/",
    problem: "Student teams often coordinate through chats and spreadsheets, causing unclear ownership and missed deadlines.",
    built: "I built a project workspace with auth, task CRUD, subtasks, priorities, due dates, filters, search, and analytics views.",
    features: ["JWT auth", "Project workspaces", "Role-based access", "Task filters and sorting", "Burn-down analytics"],
    architecture: ["React frontend", "Express REST API", "Prisma data layer", "Hosted frontend/backend/database"],
    challenges: ["Designing task filters cleanly", "Balancing role access with simple UX", "Surfacing progress insights"],
    learnings: ["Team workflow modeling", "REST endpoint design", "Project analytics basics"],
    future: ["Real-time collaboration", "Comment threads", "Calendar integrations"],
    resources: [
      { label: "GitHub Repo", url: "https://github.com/KatalKavya96/WorkSync" },
      { label: "Live Demo", url: "https://work-sync-blond.vercel.app/" }
    ]
  },
  {
    slug: "levelup",
    title: "LevelUp Push-Up Muscle Builder",
    category: "Fullstack",
    description: "A full-stack fitness guide for muscle-targeted push-up variations, timers, and workout tracking.",
    longDescription:
      "LevelUp is a production-style fitness app where users select target muscles, fetch matching push-up exercises, and run local workout sessions with timers and instruction panels.",
    image: "/projects/levelup.svg",
    techStack: ["Next.js", "TypeScript", "Framer Motion", "Express", "Prisma", "MySQL"],
    githubUrl: "https://github.com/KatalKavya96/LevelUp",
    problem: "Fitness apps often show generic exercise lists instead of muscle-targeted guidance with clear set tracking and mistakes to avoid.",
    built:
      "I built a split frontend/backend app with muscle selectors, exercise cards, timers, seeded exercise data, and a layered API architecture.",
    features: ["Muscle selector", "Exercise API", "Workout timer", "Set tracking", "Instruction and mistake panels"],
    architecture: ["Next.js frontend", "Express backend", "Domain entities", "Prisma repositories", "Seeded MySQL data"],
    challenges: ["Keeping timer state local and predictable", "Modeling exercise-to-muscle relationships", "Making workout cards scannable"],
    learnings: ["Domain-driven backend structure", "Fitness product UX", "Seed workflows with Prisma"],
    future: ["User accounts", "Progress history", "Custom workout plans"],
    resources: [{ label: "GitHub Repo", url: "https://github.com/KatalKavya96/LevelUp" }]
  },
  {
    slug: "property-price-intelligence",
    title: "Property Price Intelligence",
    category: "ML",
    description: "An ML and agentic advisory system for residential property price prediction and market reasoning.",
    longDescription:
      "This project predicts residential property prices using the Ames Housing dataset, compares models, deploys a Streamlit app, and extends the workflow with RAG and LangGraph advisory logic.",
    image: "/projects/property-price-intelligence.svg",
    techStack: ["Python", "Pandas", "Scikit-learn", "Streamlit", "ChromaDB", "LangGraph", "OpenRouter"],
    githubUrl: "https://github.com/KatalKavya96/Property_Price_Prediction",
    liveUrl: "https://propertypriceprediction-fnyvytg8tkpakmnaubbayr.streamlit.app/",
    problem: "Real estate decisions need price prediction, comparable context, market signals, and a grounded advisory explanation.",
    built:
      "I built a pipeline with preprocessing, log-target modeling, model comparison, Streamlit deployment, and an AI advisory layer using retrieval and LangGraph.",
    features: ["Ames Housing preprocessing", "Linear Regression model", "Streamlit UI", "Sensitivity insights", "RAG advisory workflow"],
    architecture: ["Data audit", "Preprocessing pipeline", "Model artifact", "Streamlit inference", "RAG and LangGraph advisory layer"],
    challenges: ["Preventing train/deploy mismatch", "Handling skewed sale prices", "Keeping AI advisory grounded"],
    learnings: ["Pipeline reliability", "Target transformations", "Model comparison", "RAG workflow design"],
    future: ["Real-time market APIs", "SHAP explanations", "Uncertainty bands", "Multi-agent validation"],
    resources: [
      { label: "GitHub Repo", url: "https://github.com/KatalKavya96/Property_Price_Prediction" },
      { label: "Live Demo", url: "https://propertypriceprediction-fnyvytg8tkpakmnaubbayr.streamlit.app/" }
    ]
  },
  {
    slug: "real-estate-advisory-agent",
    title: "Real Estate Advisory Agent",
    category: "GenAI",
    description: "A RAG and LangGraph layer that turns property predictions into structured advisory reports.",
    longDescription:
      "This GenAI case study extends the property price prediction work with retrieval, comparable analysis, LangGraph workflow nodes, LLM report generation, and fallback advisory logic.",
    image: "/projects/research-copilot.svg",
    techStack: ["Streamlit", "ChromaDB", "Sentence Transformers", "LangGraph", "OpenRouter", "RAG"],
    githubUrl: "https://github.com/KatalKavya96/Property_Price_Prediction",
    liveUrl: "https://propertypriceprediction-fnyvytg8tkpakmnaubbayr.streamlit.app/",
    problem: "A raw ML price is useful, but real estate decisions also need comparables, risks, market context, and an explainable recommendation.",
    built:
      "I designed an advisory pipeline that combines ML prediction, comparable analysis, retrieval, LangGraph nodes, LLM output, and rule-based fallback responses.",
    features: ["Comparable analysis", "RAG evidence retrieval", "LangGraph workflow", "LLM advisory report", "Fallback system"],
    architecture: ["User input", "ML prediction", "Comparable analysis", "Vector retrieval", "LangGraph orchestration", "Structured report"],
    challenges: ["Grounding generated advice", "Handling API failure", "Separating prediction from recommendation"],
    learnings: ["RAG boundaries", "Agent workflow design", "Fallback planning", "AI product disclaimers"],
    future: ["Multi-agent validation", "Richer market datasets", "Real-time property APIs"],
    resources: [
      { label: "GitHub Repo", url: "https://github.com/KatalKavya96/Property_Price_Prediction" },
      { label: "Live Demo", url: "https://propertypriceprediction-fnyvytg8tkpakmnaubbayr.streamlit.app/" }
    ]
  },
  {
    slug: "nyc-ticketing-analysis",
    title: "NYC Parking Ticketing Analysis",
    category: "DVA",
    description: "A data visualization capstone turning NYC summons data into executive dashboards and policy recommendations.",
    longDescription:
      "This DVA project converts NYC parking ticket data into dashboards for enforcement, location analysis, vehicle insights, repeat offenders, and operational policy recommendations.",
    image: "/projects/nyc-ticketing-analysis.svg",
    techStack: ["Tableau", "Python", "Pandas", "NumPy", "SciPy", "Statsmodels", "Jupyter"],
    githubUrl: "https://github.com/KatalKavya96/SectionC_G12_NYC_Ticketing_Analysis",
    problem: "Raw ticketing data is hard to turn into staffing, revenue, safety, and policy decisions without clear analytical storytelling.",
    built:
      "I built a dashboard suite with city-level KPIs, violation heatmaps, offender insights, statistical testing, and recommendations for patrol and collection strategy.",
    features: ["Executive overview", "Violation treemap", "Borough heatmaps", "Offender tiers", "Statistical testing"],
    architecture: ["CSV/Excel inputs", "Python analysis", "Statistical methods", "Tableau dashboard suite", "Recommendation layer"],
    challenges: ["Cleaning large civic datasets", "Separating executive and analyst views", "Making recommendations measurable"],
    learnings: ["Dashboard storytelling", "Operational analytics", "Time-series and hypothesis testing"],
    future: ["Automated refresh", "Street-level geospatial overlays", "Interactive policy simulator"],
    resources: [{ label: "GitHub Repo", url: "https://github.com/KatalKavya96/SectionC_G12_NYC_Ticketing_Analysis" }]
  },
  {
    slug: "cheff-diet-tracker",
    title: "Cheff Diet Plan Tracker",
    category: "UI",
    description: "A polished 7-day vegetarian gym diet app with meal tracking, grocery planning, and analysis views.",
    longDescription:
      "Cheff is a Next.js diet planning product for a repeating 7-day pure vegetarian gym plan, including meal details, grocery checklists, tracker states, benefits, settings, and consistency analysis.",
    image: "/projects/cheff-diet-tracker.svg",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "Neon", "Recharts", "Zod"],
    githubUrl: "https://github.com/KatalKavya96/Cheff",
    liveUrl: "https://cheff-murex.vercel.app",
    problem: "Diet plans become hard to follow when meals, groceries, benefits, and progress live in separate notes.",
    built:
      "I built a product-style diet tracker with an active-day dashboard, meal detail modal, grocery planner, tracker statuses, and charted consistency analysis.",
    features: ["7-day cycle logic", "Meal detail modal", "Grocery planner", "Meal status tracker", "Recharts analysis"],
    architecture: ["App Router pages", "Feature modules", "Prisma schema", "Seeded diet data", "Date-cycle utilities"],
    challenges: ["Designing repeat-cycle logic", "Organizing rich meal data", "Keeping grocery and meal logs date-aware"],
    learnings: ["Dashboard UX", "Date utilities", "Data seeding", "Prisma-backed product flows"],
    future: ["User-specific plans", "Macro targets", "Recipe substitutions"],
    resources: [
      { label: "GitHub Repo", url: "https://github.com/KatalKavya96/Cheff" },
      { label: "Live Demo", url: "https://cheff-murex.vercel.app" }
    ]
  },
  {
    slug: "autonomous-systems-lab",
    title: "Autonomous Systems Lab",
    category: "Robotics",
    description: "A Python workspace for autonomous-systems and agent experiments, connected to robotics and systems learning.",
    longDescription:
      "Autonomous Systems Lab is a public Python repo for robotics-adjacent exploration. The README is intentionally sparse, so this card frames it as an evolving lab rather than an overclaimed finished product.",
    image: "/projects/autonomous-systems-lab.svg",
    techStack: ["Python", "Agents", "Autonomous Systems", "Robotics"],
    githubUrl: "https://github.com/KatalKavya96/autonomous-systems-lab",
    problem: "Robotics and autonomous systems need small, testable experiments before they become full hardware or simulation projects.",
    built: "I keep this as a lightweight lab space for experiments around autonomous behavior, agents, and robotics systems thinking.",
    features: ["Python experiment workspace", "Agent lab direction", "Autonomous systems focus", "Public learning trail"],
    architecture: ["Small scripts", "Experiment-first structure", "Future simulation modules"],
    challenges: ["Keeping experiments scoped", "Documenting evolving research", "Bridging software ideas to physical systems"],
    learnings: ["Agent-oriented experimentation", "Robotics system decomposition", "Research logging"],
    future: ["Simulation demos", "Telemetry UI", "Hardware integration notes"],
    resources: [{ label: "GitHub Repo", url: "https://github.com/KatalKavya96/autonomous-systems-lab" }]
  },
  {
    slug: "space-technology-website",
    title: "Space Technology Website",
    category: "UI",
    description: "An early space-tech website project connected to Kavya's interest in SAST and space systems.",
    longDescription:
      "A public front-end project for a space technology company concept. It represents Kavya's early web craft and interest in space-tech storytelling.",
    image: "/projects/space-technology-website.svg",
    techStack: ["HTML", "CSS", "JavaScript", "Space Tech"],
    githubUrl: "https://github.com/KatalKavya96/Space_Technology_Company_Website",
    problem: "Space-tech concepts need a strong visual identity and clear information architecture to make complex ideas approachable.",
    built: "I built a front-end website concept focused on space technology presentation, visual hierarchy, and responsive layout.",
    features: ["Space-tech landing layout", "Responsive sections", "Visual storytelling", "Early portfolio craft"],
    architecture: ["Static frontend", "CSS layout system", "Content sections"],
    challenges: ["Creating a futuristic feel with simple web primitives", "Balancing visuals and readability"],
    learnings: ["Landing page hierarchy", "Responsive CSS", "Theme-driven web design"],
    future: ["Case-study rewrite", "Motion polish", "SAST project integration"],
    resources: [{ label: "GitHub Repo", url: "https://github.com/KatalKavya96/Space_Technology_Company_Website" }]
  }
];
