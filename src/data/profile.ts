// All site content lives here, so updating the portfolio never means touching components.
// Source: my Master CV (V4).

export const site = {
  url: "https://abdullahaljubayer.com",
  name: "Abdullah Al Jubayer",
  title: "Software Engineer | Full-Stack Developer",
  description:
    "Abdullah Al Jubayer is a full-stack software engineer in Dhaka, Bangladesh, building production web and mobile apps with TypeScript, React, Next.js, Node.js, Java and PHP/Laravel.",
};

export const profile = {
  name: "Abdullah Al Jubayer",
  role: "Software Engineer",
  tagline: "Full-Stack Developer",
  location: "Dhaka, Bangladesh",
  timeZone: "Asia/Dhaka",
  available: "Available to join immediately",
  email: "imjubayer08@gmail.com",
  phone: { display: "+880 1833 515098", href: "tel:+8801833515098" },
  summary: [
    "Full-stack software engineer with 2 years of part-time, full-time, internship and freelance experience building and running production systems in TypeScript/JavaScript, Java, PHP/Laravel and Node.js.",
    "I've built and run the software behind two live online stores (8,000+ and 2,000+ orders), two paid institutional management systems, and an AI prescription-scanning app built on the OpenAI API. I use AI coding tools (Claude Code, Cursor, Codex) every day.",
    "I'm a CSE graduate from United International University. There I led 12–15 group projects with teams of 4–6, coordinating tasks, faculty communication and presentations.",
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
    period: "Oct 2024 – Present",
    company: "Lumpy Bumpy",
    url: "https://lumpybumpy.shop/",
    role: "Full-Stack Software Engineer",
    type: "Part-time",
    points: [
      "Ran the store on WordPress WooCommerce for 2 years; now on Shopify with custom Shopify Liquid frontend code.",
      "Built the internal software behind 8,000+ orders and BDT 7M in sales.",
      "Built courier API integrations, webhooks and invoice automation; manage hosting, marketing and inventory.",
    ],
  },
  {
    period: "Feb 2026 – Present",
    company: "Quill & Co.",
    url: "https://quillandco.store/",
    role: "Full-Stack Software Engineer",
    type: "Part-time",
    points: [
      "Built internal software and a Shopify store (2,000+ orders, BDT 1M) with custom Liquid themes and API integrations.",
    ],
  },
  {
    period: "Apr 2026 – Sep 2026",
    company: "Meraki Enterprise Limited",
    url: "https://merakilifestylebd.shop/",
    role: "Web Developer",
    type: "Full-time",
    points: [
      "Maintained the web app (frontend and backend); ran operations, Excel reporting, Meta ads, SEO and PR.",
    ],
  },
  {
    period: "Jan 2026 – Mar 2026",
    company: "Ahsania Mission Cancer and General Hospital",
    url: "https://amcghbd.org/",
    role: "Web Developer Intern",
    type: "Full-time",
    points: [
      "Worked on the website and backend for a planned online doctor appointment booking feature.",
    ],
  },
  {
    period: "Oct 2025 – Dec 2025",
    company: "Two educational institutions (BNDUGDM and KAMFDM)",
    role: "Freelance Web Developer",
    type: "Freelance",
    points: [
      "Delivered two paid PHP/JavaScript/MySQL systems (admissions, records, results, notices), each used by about 100 staff.",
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
      "Led a campus food-ordering platform for UIU and designed its complete MySQL data layer.",
    stack: ["React", "Express", "MySQL"],
    links: [
      { label: "App", href: gh("campus-crave-food-ordering-app") },
      { label: "API", href: gh("campus-crave-api") },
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
    detail: "CGPA 3.41 / 4.00",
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
