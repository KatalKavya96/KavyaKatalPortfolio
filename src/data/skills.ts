export type SkillGroup = {
  group: string;
  items: string[];
};

// Add or remove skills here. Components render these groups automatically.
export const skills: SkillGroup[] = [
  {
    group: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Vite", "Tailwind CSS", "GSAP", "Framer Motion"]
  },
  {
    group: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "Google OAuth", "API Design", "Layered Architecture"]
  },
  {
    group: "Database",
    items: ["PostgreSQL", "MySQL", "Neon", "Aiven", "Prisma", "Data Modeling"]
  },
  {
    group: "DevOps / Tools",
    items: ["Git", "GitHub", "Docker", "Vercel", "Render", "Cloudinary", "Linux", "CI/CD"]
  },
  {
    group: "AI/ML",
    items: ["Python", "Pandas", "NumPy", "Scikit-learn", "Streamlit", "RAG", "LangGraph", "ChromaDB", "Jupyter"]
  },
  {
    group: "Robotics / Hardware",
    items: ["C++", "Autonomous Systems", "Cubesat Concepts", "Sensors", "Control Systems", "Space Tech"]
  },
  {
    group: "Open Source",
    items: ["Apache Airflow", "Meshery", "Layer5", "SAST", "Issue Triage", "Docs", "UI Fixes", "Bug Fixes"]
  }
];
