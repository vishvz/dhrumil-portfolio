// Single source of truth for site + terminal content.
// Phone number deliberately omitted (public site).

export const SITE_URL = "https://dhrumil.vercel.app"; // TODO: real domain
export const LINKEDIN = "https://www.linkedin.com/in/dhrumil-solanki-890288246/"; // TODO: real profile URL
export const RESUME_PDF = "/Dhrumil_Solanki_Resume.pdf";

// Email split so plain-text scrapers reading the HTML don't get it.
export const EMAIL_PARTS = ["solankidhrumil1808rr", "gmail.com"] as const;

export const person = {
  name: "Dhrumil Solanki",
  role: "Application security consultant",
  location: "Mumbai, India",
  summary:
    "I like building things that work and fixing things that don't. Shipping web apps taught me where they break. Now I find those breaks before someone else does.",
  approach: [
    "I test the way an attacker would: start from what the app trusts, then find out who else it trusts by accident.",
    "I write findings the way a developer wants to read them: a request that reproduces it, why it matters, and the smallest fix.",
    "Before security, I built MERN apps for a living. That's why my reports name the line of code, not just the CWE.",
  ],
};

export type Job = {
  org: string;
  title: string;
  place: string;
  start: string;
  end: string;
  points: string[];
};

export const experience: Job[] = [
  {
    org: "KPMG India",
    title: "Associate Consultant",
    place: "Mumbai",
    start: "Aug 2026",
    end: "Present",
    points: [
      "Black-box and gray-box assessments of production web apps and APIs.",
      "Finding broken access control, IDOR and XSS, mapped to the OWASP Top 10 and OWASP API Security Top 10.",
    ],
  },
  {
    org: "KPMG India",
    title: "Cyber security intern",
    place: "Mumbai",
    start: "Feb 2026",
    end: "Aug 2026",
    points: [
      "Black-box web application testing and vulnerability assessments.",
      "Wrote security controls documentation: app security requirements and how to implement them.",
      "Helped build TRACE, a SAST-based change management and vulnerability tracking tool.",
    ],
  },
  {
    org: "Creative Infoway",
    title: "Software developer",
    place: "Ahmedabad",
    start: "Feb 2023",
    end: "Aug 2024",
    points: [
      "Built and maintained full-stack MERN apps (MongoDB, Express, React, Node).",
      "CRUD services and database query tuning.",
    ],
  },
  {
    org: "Silverwing Technologies",
    title: "Web developer intern",
    place: "Ahmedabad",
    start: "Aug 2019",
    end: "Jan 2020",
    points: ["Designed and built interactive interfaces in HTML, CSS and JavaScript."],
  },
];

export type Project = {
  name: string;
  kind: string;
  when: string;
  body: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    name: "Payload Morph",
    kind: "Detection research tool",
    when: "Oct 2025",
    body: "Takes known payloads and rewrites them into functionally equivalent variants, to measure how far signature-based static detection can be trusted. Built to understand both sides: how evasion works, and what defenders should look for instead.",
    tags: ["Python", "Static analysis", "Red team"],
  },
  {
    name: "NCX 2025 & SECEX 2025",
    kind: "White team / technical assistant",
    when: "2025, Delhi",
    body: "Represented Rashtriya Raksha University at national cyber exercises run by NSCS and NCIIPC. Supported large-scale defence simulations with Red, Blue and White teams.",
    tags: ["Cyber range", "Blue team", "Exercise control"],
  },
  {
    name: "TRACE",
    kind: "SAST change tracking, KPMG",
    when: "2026",
    body: "Contributed to an internal tool that ties static analysis findings to code changes, so vulnerabilities are tracked from introduction to fix.",
    tags: ["SAST", "AppSec", "Tooling"],
  },
  {
    name: "e-Complaint System",
    kind: "Full-stack web app",
    when: "Jun 2023",
    body: "Complaint tracking with an admin dashboard, task assignment and role-based authentication for users and administrators.",
    tags: ["MERN", "RBAC", "Auth"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Application security",
    items: ["Web app testing", "API testing", "OWASP Top 10", "OWASP API Top 10", "Burp Suite", "Access control & IDOR", "XSS"],
  },
  { group: "Offensive", items: ["Red teaming", "Active Directory", "Metasploit", "MITRE ATT&CK", "MITRE D3FEND"] },
  { group: "Network & recon", items: ["Networking", "Nmap", "Wireshark", "Nessus", "Linux"] },
  { group: "Code", items: ["Python", "Bash", "PowerShell", "JavaScript", "SQL"] },
  { group: "Web development", items: ["React", "Next.js", "Node & Express", "MongoDB", "Tailwind", "HTML & CSS"] },
];

export const certs = [
  { short: "CEH", name: "Certified Ethical Hacker", issuer: "EC-Council" },
  { short: "CNSP", name: "Certified Network Security Practitioner", issuer: "The SecOps Group" },
  { short: "CAP", name: "Certified AppSec Practitioner", issuer: "The SecOps Group" },
];

export const education = [
  { school: "Rashtriya Raksha University", degree: "M.Tech, Cyber Security", place: "Gandhinagar", when: "2026" },
  { school: "Government Engineering College", degree: "B.E., Computer Engineering", place: "Modasa", when: "2023" },
];
