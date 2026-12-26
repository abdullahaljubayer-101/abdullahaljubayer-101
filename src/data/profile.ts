// All site content lives here, so updating the portfolio never means touching components.
// Source: my remote CV (Dec 2026).

export const site = {
  url: "https://abdullahaljubayer.com",
  name: "Abdullah Al Jubayer",
  title: "Full-Stack Software Engineer | Next.js, Node.js, Python | AI-first",
  description:
    "Abdullah Al Jubayer is an AI-first full-stack software engineer (TypeScript, Next.js, Node.js, Python) and the builder of DakghorOS. Open to remote roles in any time zone.",
};

export const profile = {
  name: "Abdullah Al Jubayer",
  role: "Full-Stack Software Engineer",
  tagline: "AI-first",
  location: "Dhaka, Bangladesh",
  timeZone: "Asia/Dhaka",
  available: "Available now · Remote, any time zone",
  email: "imjubayer08@gmail.com",
  phone: { display: "+880 1833 515098", href: "tel:+8801833515098" },
  summary: [
    "Full-stack software engineer with 2 years of building and running production software for real businesses, in TypeScript (Next.js, Node.js) and Python.",
    "I built DakghorOS, an order-operations SaaS for Shopify sellers that an e-commerce brand runs its daily orders on, and I built and maintained two online stores with 10,000+ orders. I ship fast with AI coding agents (Claude Code, Cursor, Codex) and review every line they write.",
    "I'm a CSE graduate from United International University (CGPA 3.42). There I led 12–15 group projects with teams of 4–6, coordinating tasks, faculty communication and presentations.",
  ],
};

export const socials = [
  { label: "GitHub", href: "https://github.com/abdullahaljubayer-101" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdullahaljubayer101/" },
  { label: "X", href: "https://x.com/jubayer_101_" },
  { label: "YouTube", href: "https://youtube.com/@abdullahaljubayer101" },
  { label: "Instagram", href: "https://instagram.com/abdullahaljubayer_101" },
  { label: "Facebook", href: "https://facebook.com/abdullahaljubayer101" },
];

export type Experience = {
  period: string;
  company: string;
  url?: string;
  role: string;
  type: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    period: "Oct 2024 – Nov 2026",
    company: "Lumpy Bumpy, Quill & Co. and two educational institutions",
    role: "Freelance Full-Stack Software Engineer",
    type: "E-commerce and internal tools, remote",
    points: [
      "Moved Lumpy Bumpy from WordPress/WooCommerce to Shopify with custom Liquid frontend code, and built Quill & Co.'s Shopify store; the two stores have taken 10,000+ orders and BDT 8M+ in sales.",
      "Built courier API integrations, webhooks and invoice automation, then replaced the manual order workflow with DakghorOS.",
      "Ran hosting, security, Meta and TikTok ads, and finance and stock-management sheet pipelines for both stores.",
      "Delivered two paid PHP, JavaScript and MySQL management systems (admissions, records, results, notices) for two educational institutions, each used by about 100 staff.",
    ],
  },
  {
    period: "Apr 2026 – Sep 2026",
    company: "Meraki Enterprise Limited",
    url: "https://merakilifestylebd.shop/",
    role: "Full-Stack Web Developer",
    type: "Full-time",
    points: [
      "Fixed the brand's WordPress/WooCommerce store end to end: repaired the theme and frontend with custom HTML, CSS and PHP, and fixed the WooCommerce backend.",
      "Ran Meta ads on the fixed site, driving 10,000+ BDT in sales per day; owned site operations and SEO.",
    ],
  },
  {
    period: "Jan 2026 – Mar 2026",
    company: "Ahsania Mission Cancer and General Hospital",
    url: "https://amcghbd.org/",
    role: "Web Developer Intern",
    type: "Full-time",
    points: [
      "Built the frontend of an online doctor-appointment booking feature that lets patients book a doctor from the hospital website (Python Django, Oracle).",
      "Contributed backend work under a senior developer, who handled the production deployment.",
    ],
  },
];

export type Project = {
  name: string;
  summary: string;
  stack: string[];
  links: { label: string; href: string }[];
};

const gh = (repo: string) => `https://github.com/abdullahaljubayer-101/${repo}`;

export const projects: Project[] = [
  {
    name: "DakghorOS",
    summary:
      "My order-operations SaaS for Shopify sellers, in daily use at Lumpy Bumpy (500+ orders, 27 courier payouts reconciled). It imports Shopify orders, books courier parcels, syncs delivery status back to Shopify and prints invoices over Web Bluetooth.",
    stack: ["Next.js", "TypeScript", "Supabase", "Shopify GraphQL API"],
    links: [
      { label: "Live", href: "https://dakghor-os.abdullahaljubayer.com" },
      { label: "Code", href: gh("dakghor-os") },
    ],
  },
  {
    name: "RxSync",
    summary:
      "Led a six-person team and built AI prescription scanning: a camera photo goes to the OpenAI API and comes back as structured JSON, which turns into a medicine schedule with reminders.",
    stack: ["React Native", "Expo", "OpenAI API"],
    links: [{ label: "Code", href: gh("rxsync-medical-assistant") }],
  },
  {
    name: "Life Pulse",
    summary:
      "Led a productivity and team-collaboration app. Built the Node.js backend and its REST APIs.",
    stack: ["React Native", "Node.js", "Express", "MySQL"],
    links: [
      { label: "App", href: gh("life-pulse-productivity-app") },
      { label: "API", href: gh("life-pulse-api") },
    ],
  },
  {
    name: "Campus Crave",
    summary:
      "Led a three-person team on a campus food-ordering platform for UIU, with live orders, pay later, chat, and separate dashboards for vendors and admins.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    links: [
      { label: "Live", href: "https://campus-crave-uiu.vercel.app" },
      { label: "Code", href: gh("campus-crave-food-ordering-app") },
    ],
  },
  {
    name: "CompileX",
    summary:
      "Led system design and core development of a competitive programming and job platform: practice problems, learning paths, leaderboard and a jobs board.",
    stack: ["TypeScript", "React", "Tailwind CSS"],
    links: [{ label: "Code", href: gh("compilex-coding-platform") }],
  },
  {
    name: "NeoShell",
    summary:
      "A desktop terminal simulator. Practice Windows CMD, macOS Zsh and Linux Bash commands on an in-memory virtual file system, so nothing touches the real disk.",
    stack: ["Java", "Swing", "Maven"],
    links: [{ label: "Code", href: gh("neoshell-terminal-simulator") }],
  },
  {
    name: "404 Funhouse",
    summary:
      "A lightweight API tester that runs in the browser. Send requests, inspect responses and run quick tests without installing anything.",
    stack: ["JavaScript", "HTML", "Tailwind CSS"],
    links: [
      { label: "Live", href: "https://abdullahaljubayer-101.github.io/404-funhouse-api-tester/" },
      { label: "Code", href: gh("404-funhouse-api-tester") },
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Java", "C/C++", "PHP", "Python", "SQL"] },
  {
    group: "Frontend & Mobile",
    items: ["React", "Next.js", "React Native", "Expo", "HTML", "CSS", "SASS", "Tailwind CSS", "Bootstrap", "Radix UI", "Zustand", "Framer Motion", "Figma", "Framer"],
  },
  {
    group: "Backend",
    items: ["Node.js", "NestJS", "Express.js", "Spring Boot", "Laravel", "REST APIs", "GraphQL", "Microservices", "Webhooks", "OpenAI API"],
  },
  {
    group: "Databases & BaaS",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Prisma", "Drizzle", "Supabase", "Firebase", "Appwrite"],
  },
  {
    group: "Tools & DevOps",
    items: ["Git", "GitHub", "Jira", "Docker", "CI/CD", "AWS", "Linux", "cPanel", "Vercel", "Postman", "Automated testing"],
  },
  { group: "AI coding tools", items: ["Claude Code", "Cursor", "Codex"] },
  { group: "E-commerce", items: ["WordPress", "WooCommerce", "Shopify", "Shopify Liquid"] },
];

export const education = [
  {
    period: "2021 – 2026",
    school: "United International University, Dhaka",
    degree: "BSc in Computer Science and Engineering",
    detail: "CGPA 3.42 / 4.00",
    note: "Final year design project: CollabMind, an LLM-based approach for connecting researchers with similar interests.",
  },
  {
    period: "2020",
    school: "Khulna Public College",
    degree: "Higher Secondary Certificate (Science), Jessore Board",
    detail: "GPA 5.00 / 5.00",
  },
  {
    period: "2018",
    school: "Nakipur Govt. H. C. Pilot Secondary School",
    degree: "Secondary School Certificate (Science), Jessore Board",
    detail: "GPA 5.00 / 5.00",
  },
];

export const achievements = [
  { year: "2023", title: "Coders Combat 2.0", result: "9th place" },
  { year: "2022", title: "Coders Combat 1.0", result: "12th place" },
  {
    title: "Codebooster",
    result: "2nd runner-up in Round 1 (the competition was cancelled after that round)",
    href: "https://drive.google.com/file/d/1XsrJKyDtsJz7kRad-NhdOtt1iJtWTSdh/view",
  },
];

export const languages = [
  { name: "Bengali", level: "Native" },
  { name: "English", level: "Advanced speaking and writing" },
  { name: "Hindi", level: "Intermediate speaking" },
];

export const references = [
  {
    name: "Dr. Al-Sakib Khan Pathan",
    title: "Professor, Department of CSE, United International University",
    relation: "Faculty member and final-year project mentor",
    email: "sakib@cse.uiu.ac.bd",
  },
  {
    name: "Mr. Nahid Hossain",
    title: "Assistant Professor, Department of CSE, United International University",
    relation: "Faculty member and final-year project mentor",
    email: "nahid@cse.uiu.ac.bd",
  },
];
