// ─────────────────────────────────────────────────────────────
// All portfolio content lives here. Edit this file to update the site.
// Items marked TODO are placeholders. Replace them before you deploy.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Akriti Kumari", // TODO: confirm your full name
  role: "Data Analyst",
  // Roles cycled by the typing animation in the intro
  roles: ["Data Analyst", "SQL & Python Analyst", "Power BI Developer", "Insight Storyteller"],
  // Your photo: add it at public/profile.jpg (portrait, about 800x1000px works best)
  photo: "/profile.jpg",
  tagline:
    "I turn raw data into clear, decision-ready insights using SQL, Python, Excel and Power BI.",
  location: "Dehradun, Uttarakhand, India",
  email: "your.email@example.com", // TODO
  linkedin: "https://www.linkedin.com/in/your-profile", // TODO
  github: "https://github.com/akritikumari-gitt", // TODO: confirm
  resumeUrl: "/resume.pdf", // put your resume PDF at public/resume.pdf
  // Create a free form at https://formspree.io and paste its ID here (e.g. "xyzabcd").
  // While empty, the contact form opens the visitor's email app instead.
  formspreeId: "",
};

export const about = [
  "I'm a Computer Science graduate (B.Tech, 2026) focused on data analytics. I enjoy asking the right business question, cleaning messy data, and presenting what it means in a way that people can act on.",
  "My engineering background helps me work across the full data flow: writing SQL to extract and join data, using Python (Pandas, NumPy) to clean and analyse it, and building interactive dashboards in Power BI and Excel. I've also published two IEEE research papers involving machine learning and multi-objective optimization.",
];

export const highlights = [
  { value: "2", label: "IEEE publications" },
  { value: "92%", label: "Model accuracy (LSTM research)" },
  { value: "15+", label: "Events led as WIE Chair" },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages & Querying", items: ["SQL", "Python", "DAX"] },
  {
    group: "Python for Data",
    items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter Notebook"],
  },
  {
    group: "BI & Spreadsheets",
    items: ["Power BI", "Power Query", "Excel", "Pivot Tables", "XLOOKUP", "Data Modeling"],
  },
  {
    group: "Analysis",
    items: [
      "Data Cleaning",
      "Exploratory Data Analysis",
      "KPI Reporting",
      "Data Visualization",
      "Descriptive Statistics",
    ],
  },
  { group: "Databases", items: ["MySQL / PostgreSQL", "MongoDB"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Figma"] },
];

export type ChartKind = "line" | "bar";

export type Project = {
  title: string;
  summary: string;
  tools: string[];
  insights: string[];
  chart: {
    kind: ChartKind;
    title: string;
    unit: string; // shown in tooltip, e.g. "₹ Lakh" or "%"
    data: { label: string; value: number }[];
  };
  github?: string;
  live?: string;
};

// TODO: These are SAMPLE projects with illustrative numbers.
// Replace each one with your own real project, dataset and results.
export const projects: Project[] = [
  {
    title: "Retail Sales Performance Dashboard",
    summary:
      "Built an interactive Power BI dashboard on two years of retail transactions to track revenue, profit margin and regional performance for store managers.",
    tools: ["Power BI", "DAX", "SQL", "Power Query"],
    insights: [
      "Modeled a star schema (fact sales + date, product, region dimensions) from raw CSVs.",
      "Wrote DAX measures for YoY growth, profit margin and running totals.",
      "Found that Q4 drove 38% of annual revenue, which informed inventory planning.",
    ],
    chart: {
      kind: "line",
      title: "Monthly revenue (₹ Lakh)",
      unit: "₹ Lakh",
      data: [
        { label: "Jan", value: 42 },
        { label: "Feb", value: 39 },
        { label: "Mar", value: 47 },
        { label: "Apr", value: 45 },
        { label: "May", value: 51 },
        { label: "Jun", value: 49 },
        { label: "Jul", value: 53 },
        { label: "Aug", value: 56 },
        { label: "Sep", value: 58 },
        { label: "Oct", value: 67 },
        { label: "Nov", value: 74 },
        { label: "Dec", value: 81 },
      ],
    },
    github: "https://github.com/", // TODO
  },
  {
    title: "Customer Churn Analysis",
    summary:
      "Analysed a 7,000-customer telecom dataset in Python to find what drives churn and which customer segments are most at risk.",
    tools: ["Python", "Pandas", "Seaborn", "Jupyter"],
    insights: [
      "Cleaned missing and inconsistent values and engineered tenure bands.",
      "Month-to-month contracts churned at 43% vs 3% for two-year contracts.",
      "Recommended contract-upgrade offers for high-value month-to-month users.",
    ],
    chart: {
      kind: "bar",
      title: "Churn rate by contract type (%)",
      unit: "%",
      data: [
        { label: "Monthly", value: 43 },
        { label: "1-year", value: 11 },
        { label: "2-year", value: 3 },
      ],
    },
    github: "https://github.com/", // TODO
  },
  {
    title: "E-commerce SQL Analysis",
    summary:
      "Answered 15 business questions on an e-commerce orders database using SQL, from best-selling categories to repeat-purchase behaviour.",
    tools: ["SQL", "PostgreSQL", "CTEs", "Window Functions"],
    insights: [
      "Used CTEs and window functions (RANK, LAG) for cohort and trend analysis.",
      "Electronics led revenue, but Home & Kitchen had the highest repeat rate.",
      "Identified that 20% of customers produced 64% of total revenue.",
    ],
    chart: {
      kind: "bar",
      title: "Revenue by category (₹ Lakh)",
      unit: "₹ Lakh",
      data: [
        { label: "Electronics", value: 128 },
        { label: "Fashion", value: 94 },
        { label: "Home", value: 76 },
        { label: "Beauty", value: 41 },
        { label: "Sports", value: 29 },
      ],
    },
    github: "https://github.com/", // TODO
  },
  {
    title: "HR Attrition Excel Dashboard",
    summary:
      "Created a one-page Excel dashboard for HR to monitor employee attrition by department, age group and salary band.",
    tools: ["Excel", "Pivot Tables", "Power Query", "Slicers"],
    insights: [
      "Cleaned and merged three HR sheets using Power Query.",
      "Built pivot charts with slicers so HR can filter by department and year.",
      "Sales had the highest attrition (21%), mostly employees under 2 years tenure.",
    ],
    chart: {
      kind: "bar",
      title: "Attrition rate by department (%)",
      unit: "%",
      data: [
        { label: "Sales", value: 21 },
        { label: "Support", value: 16 },
        { label: "Tech", value: 12 },
        { label: "HR", value: 9 },
        { label: "Finance", value: 7 },
      ],
    },
    github: "https://github.com/", // TODO
  },
];

export const experience = [
  {
    role: "Frontend Developer Intern",
    org: "Saukhyam Foundation",
    period: "Nov 2025 – Jul 2026",
    location: "India",
    points: [
      "Contributed to dashboard interfaces that present API-driven data to users in a clear, usable way.",
      "Built responsive, reusable UI components with React.js and Tailwind CSS.",
      "Turned UI/UX designs into accessible, functional components.",
      "Worked with the team to improve application workflows and user experience.",
    ],
  },
];

export const research = [
  {
    title: "Neural Networks for Smart Augmented Reality Interfaces in Human-Computer Interaction",
    venue: "IEEE",
    description:
      "AR-based patient monitoring framework combining IoT sensor data with LSTM models, achieving 92% detection accuracy.",
  },
  {
    title: "Multi-Objective Optimization of Reinforced Concrete Buildings using NSGA-II",
    venue: "IEEE",
    description:
      "Applied NSGA-II to balance reliability, cost and failure probability, and analysed Pareto-optimal trade-offs.",
  },
];

// TODO: Replace with certifications you actually hold, with their real links.
export const certifications = [
  { name: "Google Data Analytics Professional Certificate", issuer: "Google / Coursera", year: "2025", url: "" },
  { name: "Microsoft Power BI Data Analyst (PL-300)", issuer: "Microsoft", year: "2026", url: "" },
  { name: "SQL (Intermediate)", issuer: "HackerRank", year: "2025", url: "" },
];

export const education = {
  degree: "B.Tech in Computer Science and Engineering",
  school: "Tula's Institute of Engineering and Management",
  period: "2022 – 2026",
  location: "Dehradun, Uttarakhand",
  awards: ["1st Runner-Up, 3D Printing", "2nd Runner-Up, Ideathon"],
};

export const leadership = {
  role: "Chair, Women in Engineering (WIE)",
  org: "Tula's Institute",
  period: "Jan 2024 – Jan 2025",
  points: [
    "Organized and coordinated 15+ technical events, including workshops, conferences and tech programs.",
    "Managed logistics, budgeting and speaker coordination while leading cross-functional student teams.",
  ],
};
