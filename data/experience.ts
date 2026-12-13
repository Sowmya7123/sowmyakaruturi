export interface TimelineEntry {
  id: string;
  type: "experience" | "education" | "certification" | "achievement";
  title: string;
  organization: string;
  duration: string;
  badge?: string;
  description: string;
  bullets: string[];
  tags: string[];
}

export const timelineData: TimelineEntry[] = [
  {
    id: "mydream-data-analytics",
    type: "experience",
    title: "Data Analytics with AI",
    organization: "MyDream Corporate Training",
    duration: "Aug 2025 – Present",
    badge: "Current Role",
    description:
      "Hands-on analytics, reporting, and AI-assisted data workflows—transforming raw datasets into executive dashboards and decision-ready insights.",
    bullets: [
      "Performed end-to-end data cleaning, preprocessing, and transformation using Python, Pandas, and NumPy—resolving missing values, duplicates, outliers, and inconsistent formats.",
      "Conducted Exploratory Data Analysis (EDA) and statistical computations to uncover trends, correlations, and business insights visualized via Matplotlib (bar, line, histogram, scatter, and pie charts).",
      "Authored structured SQL queries (SELECT, WHERE, GROUP BY, ORDER BY, JOIN, subqueries, and aggregates) to extract and analyze relational datasets.",
      "Designed interactive Power BI dashboards with charts, cards, slicers, drill-down views, and custom DAX calculated columns and measures.",
      "Built Microsoft Excel analytical reports utilizing Pivot Tables, Pivot Charts, conditional formatting, VLOOKUP, XLOOKUP, IF, SUMIF, COUNTIF, and INDEX-MATCH.",
    ],
    tags: ["Python", "Pandas", "NumPy", "SQL", "Power BI", "DAX", "Matplotlib", "MS Excel"],
  },
  {
    id: "vignans-btech-cse",
    type: "education",
    title: "B.Tech in Computer Science and Engineering",
    organization: "Vignan's Nirula Institute of Technology and Science for Women",
    duration: "2025 – Present",
    badge: "CGPA: 9.65 / 10",
    description:
      "Pursuing undergraduate studies in Computer Science & Engineering with a strong academic record and focus on data structures, databases, AI, and web technologies.",
    bullets: [
      "Maintaining an outstanding academic standing of 9.65 / 10 CGPA.",
      "Applying core CS fundamentals across Python programming, MySQL database management, and modern web development.",
      "Leading collaborative technical activities and mentoring peers in coding and analytics workflows.",
    ],
    tags: ["Computer Science", "Python", "MySQL", "Web Technologies", "9.65 CGPA"],
  },
  {
    id: "nptel-python-cert",
    type: "certification",
    title: "The Joy of Computing Using Python",
    organization: "NPTEL Certification",
    duration: "Certified",
    badge: "Certification",
    description:
      "Completed the accredited NPTEL certification covering Python programming fundamentals, algorithmic thinking, and computational problem-solving.",
    bullets: [
      "Mastered Python control structures, data structures, and modular problem decomposition.",
      "Built practical scripts and computational exercises reinforcing clean coding habits.",
    ],
    tags: ["NPTEL", "Python", "Algorithmic Thinking"],
  },
  {
    id: "ap-mega-hackathon",
    type: "achievement",
    title: "AP Mega Hackathon Participant",
    organization: "Andhra Pradesh Mega Hackathon",
    duration: "Achievement",
    badge: "Hackathon",
    description:
      "Collaborated in a high-intensity hackathon environment to ideate, prototype, and present technology-driven solutions under tight deadlines.",
    bullets: [
      "Worked across ideation, data modeling, and presentation within a collaborative team setting.",
      "Strengthened rapid prototyping, adaptability, and technical communication skills.",
    ],
    tags: ["Teamwork", "Rapid Prototyping", "Problem Solving"],
  },
];
