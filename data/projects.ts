export interface ProjectItem {
  id: string;
  title: string;
  category: "Data Analytics" | "AI & Data Science" | "Web & BI";
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  highlights: string[];
  liveUrl: string;
  githubUrl: string;
  isSamplePlaceholder?: boolean;
}

/**
 * Featured projects showcase.
 * Note: These are customizable sample case-study templates aligned with Sowmya's
 * verified skillset (Python, Pandas, SQL, Power BI, DAX, Generative AI, HTML/CSS/JS).
 * Replace liveUrl, githubUrl, and descriptions with your deployed repositories anytime.
 */
export const projectsData: ProjectItem[] = [
  {
    id: "executive-sales-bi-suite",
    title: "Executive Sales & KPI Intelligence Dashboard",
    category: "Data Analytics",
    summary:
      "End-to-end revenue, regional performance, and customer retention analytics powered by SQL, Python ETL, and interactive Power BI DAX modeling.",
    description:
      "Sample showcase built around MyDream Corporate Training analytics workflows: automated missing-value handling and outlier detection in Python (Pandas & NumPy), normalized MySQL queries with multi-table JOINs, and an executive Power BI report with dynamic slicers, drill-through views, and custom DAX measures.",
    image: "/images/project-bi.svg",
    imageAlt: "Executive Sales & KPI Intelligence Power BI Dashboard Preview",
    technologies: ["Power BI", "DAX", "Python", "Pandas", "MySQL", "MS Excel"],
    highlights: [
      "Automated data cleaning pipeline handling duplicates, nulls, and schema normalization",
      "Custom DAX measures for YoY growth, rolling averages, and cohort retention",
      "Cross-filtered interactive cards, slicers, and regional drill-down visuals",
    ],
    liveUrl: "https://github.com/sowmyakaruturi",
    githubUrl: "https://github.com/sowmyakaruturi",
    isSamplePlaceholder: true,
  },
  {
    id: "agentic-eda-assistant",
    title: "Agentic EDA & Insight Generator",
    category: "AI & Data Science",
    summary:
      "AI-assisted exploratory data analysis workspace that profiles CSV datasets, detects anomalies, and generates Matplotlib & Seaborn insight reports.",
    description:
      "Sample Generative & Agentic AI workflow combining automated Python statistical profiling (NumPy, Pandas) with structured LLM reasoning to surface key correlations, distribution skews, and plain-English executive summaries for business stakeholders.",
    image: "/images/project-ai.svg",
    imageAlt: "Agentic EDA & Insight Generator Visualization Preview",
    technologies: ["Python", "Generative AI", "Agentic AI", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    highlights: [
      "Automated histogram, scatter plot, and correlation heatmap generation",
      "Multi-step agentic workflow for anomaly detection and insight narration",
      "Exportable Jupyter Notebook & executive summary output",
    ],
    liveUrl: "https://github.com/sowmyakaruturi",
    githubUrl: "https://github.com/sowmyakaruturi",
    isSamplePlaceholder: true,
  },
  {
    id: "sql-retail-warehouse-explorer",
    title: "Retail Operations SQL & Web Analytics Portal",
    category: "Web & BI",
    summary:
      "Relational MySQL analytics layer paired with an interactive web dashboard for tracking inventory turnover, order fulfillment, and supplier KPIs.",
    description:
      "Sample full-cycle analytics project demonstrating complex SQL querying (subqueries, GROUP BY aggregations, and multi-table JOINs) integrated with Excel Pivot Tables (XLOOKUP / INDEX-MATCH) and a responsive HTML5, CSS3, and JavaScript showcase interface.",
    image: "/images/project-web.svg",
    imageAlt: "Retail Operations SQL & Web Analytics Portal Preview",
    technologies: ["SQL", "MySQL", "HTML5", "CSS3", "JavaScript", "Tableau", "MS Excel"],
    highlights: [
      "Optimized SQL queries for multi-dimensional revenue & inventory slicing",
      "Interactive Tableau & web views with responsive mobile-first layout",
      "Excel reconciliation workbook featuring XLOOKUP and Pivot Charts",
    ],
    liveUrl: "https://github.com/sowmyakaruturi",
    githubUrl: "https://github.com/sowmyakaruturi",
    isSamplePlaceholder: true,
  },
];
