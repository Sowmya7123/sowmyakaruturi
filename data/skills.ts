export type SkillIconName =
  | "bar-chart"
  | "database"
  | "code"
  | "globe"
  | "sparkles"
  | "wrench";

export interface SkillItem {
  name: string;
  level: string;
  detail: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: SkillIconName;
  accent: string;
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "data-analytics",
    title: "Data Analysis & Visualization",
    subtitle: "EDA, statistical analysis & executive BI storytelling",
    icon: "bar-chart",
    accent: "from-violet-500/20 to-indigo-500/20",
    items: [
      { name: "Pandas", level: "Core", detail: "Filtering, merging, grouping & ETL" },
      { name: "NumPy", level: "Core", detail: "Vectorized math & statistical ops" },
      { name: "Power BI & DAX", level: "Core", detail: "Slicers, drill-downs & measures" },
      { name: "Tableau", level: "Proficient", detail: "Interactive visual dashboards" },
      { name: "Matplotlib", level: "Core", detail: "Charts, histograms & scatter plots" },
      { name: "Seaborn", level: "Proficient", detail: "Statistical data visualization" },
    ],
  },
  {
    id: "ai-science",
    title: "AI, Data Science & Modeling",
    subtitle: "Intelligent automation & machine learning foundations",
    icon: "sparkles",
    accent: "from-fuchsia-500/20 to-violet-500/20",
    items: [
      { name: "Data Science & EDA", level: "Core", detail: "Trend discovery & correlation analysis" },
      { name: "Generative AI", level: "Focus", detail: "LLM workflows & prompt engineering" },
      { name: "Agentic AI", level: "Focus", detail: "Autonomous multi-step AI systems" },
      { name: "Machine Learning", level: "Core", detail: "Predictive modeling & evaluation" },
    ],
  },
  {
    id: "programming",
    title: "Programming Languages",
    subtitle: "Clean, analytical & web-ready coding foundations",
    icon: "code",
    accent: "from-blue-500/20 to-cyan-500/20",
    items: [
      { name: "Python", level: "Core", detail: "Data pipelines, scripting & NPTEL certified" },
      { name: "SQL", level: "Core", detail: "Joins, subqueries & window aggregations" },
      { name: "JavaScript", level: "Proficient", detail: "Interactive client-side logic" },
    ],
  },
  {
    id: "databases",
    title: "Databases & Data Prep",
    subtitle: "Structured querying, data hygiene & schema mastery",
    icon: "database",
    accent: "from-sky-500/20 to-blue-500/20",
    items: [
      { name: "MySQL", level: "Core", detail: "Relational querying & schema design" },
      { name: "Data Cleaning", level: "Core", detail: "Outliers, duplicates & missing values" },
      { name: "MS Excel Analytics", level: "Core", detail: "Pivot Tables, XLOOKUP & INDEX-MATCH" },
    ],
  },
  {
    id: "web-frontend",
    title: "Frontend & Web Technologies",
    subtitle: "Responsive interfaces & version-controlled workflows",
    icon: "globe",
    accent: "from-indigo-500/20 to-blue-500/20",
    items: [
      { name: "HTML5", level: "Core", detail: "Semantic & accessible markup" },
      { name: "CSS3", level: "Core", detail: "Modern responsive layouts & styling" },
      { name: "JavaScript (ES6+)", level: "Proficient", detail: "DOM manipulation & web interactions" },
      { name: "Git & GitHub", level: "Core", detail: "Branching, collaboration & PRs" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    subtitle: "Daily productivity, coding & reporting suite",
    icon: "wrench",
    accent: "from-purple-500/20 to-blue-500/20",
    items: [
      { name: "VS Code & Visual Studio", level: "Daily", detail: "Development & debugging" },
      { name: "Jupyter Notebook", level: "Daily", detail: "Reproducible EDA & notebooks" },
      { name: "MS PowerPoint & Word", level: "Daily", detail: "Executive reporting & training decks" },
      { name: "GitHub", level: "Daily", detail: "Repository management & showcase" },
    ],
  },
];

export const softSkills: string[] = [
  "Communication & Collaboration",
  "Adaptability & Flexibility",
  "Time Management & Organization",
  "Leadership & Teamwork",
  "Technical Training & Mentoring",
  "Ethical & Responsible AI",
];
