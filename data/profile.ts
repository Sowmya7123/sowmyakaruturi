export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "mail";
  handle: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface ProfileData {
  name: string;
  shortName: string;
  brandMark: string;
  availability: string;
  headlineGreeting: string;
  roleTitle: string;
  animatedRoles: string[];
  heroIntro: string;
  resumeUrl: string;
  email: string;
  phone: string;
  location: string;
  socials: SocialLink[];
  about: {
    heading: string;
    lead: string;
    journey: string;
    specialization: string;
    approach: string;
    highlights: string[];
  };
  stats: StatItem[];
  contact: {
    heading: string;
    subtext: string;
    responseNote: string;
  };
}

/**
 * Centralized personal profile & portfolio copy.
 * Update any field here to refresh content across the entire portfolio.
 */
export const profileData: ProfileData = {
  name: "Karuturi Sree Lakshmi Sowmya",
  shortName: "Sowmya Karuturi",
  brandMark: "SOWMYA.K",
  availability: "Available for Opportunities",
  headlineGreeting: "Hi, I'm Sowmya Karuturi",
  roleTitle: "Data Analytics & AI Developer",
  animatedRoles: [
    "Data Analytics & BI Dashboards",
    "Generative & Agentic AI Solutions",
    "Python, Pandas & SQL Pipelines",
    "Modern Interactive Web Apps",
  ],
  heroIntro:
    "Dynamic and results-driven technology professional specializing in Data Analytics, Data Science, Generative AI, and Agentic AI. Proficient in Python, SQL, Power BI, and modern web technologies—building data-driven solutions that create meaningful business impact.",
  resumeUrl: "/resume/Sowmya_Karuturi_Resume.pdf",
  email: "kslsowmya7123@gmail.com",
  phone: "+91 9052727123",
  location: "Andhra Pradesh, India",
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sree-lakshmi-sowmya-karuturi-64903a38a",
      icon: "linkedin",
      handle: "sree-lakshmi-sowmya-karuturi",
    },
    {
      label: "GitHub",
      // Editable placeholder: replace with your actual GitHub profile URL
      href: "https://github.com/sowmyakaruturi",
      icon: "github",
      handle: "@sowmyakaruturi",
    },
    {
      label: "Email",
      href: "mailto:kslsowmya7123@gmail.com",
      icon: "mail",
      handle: "kslsowmya7123@gmail.com",
    },
  ],
  about: {
    heading: "Turning raw data & emerging AI into clear, actionable impact.",
    lead: "I'm a Computer Science & Engineering undergraduate (9.65 CGPA) and Data Analytics with AI practitioner passionate about leveraging data science, Generative AI, and Agentic AI to solve real-world problems.",
    journey:
      "My journey began with a strong academic foundation in Computer Science at Vignan's Nirula Institute of Technology and Science for Women, complemented by NPTEL certification in Python and hands-on experience at MyDream Corporate Training. Along the way, I have focused on transforming complex datasets into executive-ready insights while delivering technical training and mentoring aspiring learners.",
    specialization:
      "I specialize in end-to-end data workflows—data cleaning and transformation with Python, Pandas, and NumPy; querying relational databases with SQL and MySQL; crafting interactive Power BI and Tableau dashboards with DAX; and exploring Generative & Agentic AI alongside core web technologies (HTML, CSS, JavaScript).",
    approach:
      "Every problem starts with data quality and clarity. I systematically eliminate noise, outliers, and inconsistencies, conduct thorough Exploratory Data Analysis (EDA) to uncover meaningful correlations, and present findings through intuitive visualizations and clean interfaces that drive confident decision-making.",
    highlights: [
      "Data Analytics, Data Science & Generative / Agentic AI",
      "Technical Training Delivery & Peer Mentorship",
      "Executive Power BI (DAX), Tableau & Excel Reporting",
      "AP Mega Hackathon Participant & NPTEL Python Certified",
    ],
  },
  stats: [
    {
      value: "9.65",
      label: "B.Tech CSE CGPA",
      detail: "Out of 10.0 at Vignan's Nirula Institute",
    },
    {
      value: "Aug '25",
      label: "Data Analytics w/ AI",
      detail: "MyDream Corporate Training (Present)",
    },
    {
      value: "18+",
      label: "Core Technologies",
      detail: "Python, SQL, Power BI, Tableau, AI & Web",
    },
    {
      value: "NPTEL",
      label: "Python Certified",
      detail: "The Joy of Computing Using Python",
    },
  ],
  contact: {
    heading: "Let's Build Something Together",
    subtext:
      "Whether you're looking for a Data Analytics & AI intern, a collaborator for data-driven web applications, or technical training initiatives, my inbox is always open.",
    responseNote: "Typically responds within 24 hours.",
  },
};
