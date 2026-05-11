export type ModuleId = string;

export interface CurriculumModule {
  id: ModuleId;
  title: string;
  description: string;
  keyConcepts: string[];
}

export const curriculum: CurriculumModule[] = [
  {
    id: "module-1",
    title: "The Core: CIA Triad & Fundamentals",
    description: "Start your journey. Learn about Confidentiality, Integrity, Availability, and what a hacker actually is.",
    keyConcepts: ["CIA Triad", "White Hat vs Black Hat", "Threats vs Vulnerabilities"],
  },
  {
    id: "module-2",
    title: "Networking 101: How the Web Works",
    description: "Understand the battlefield. Learn IP addresses, MAC addresses, DNS, and HTTP.",
    keyConcepts: ["IP Addresses", "DNS", "Packets & Routing", "HTTP/HTTPS"],
  },
  {
    id: "module-3",
    title: "Command Line Mastery",
    description: "A hacker's weapon is the terminal. Learn basic Linux/Unix commands.",
    keyConcepts: ["Navigation (cd, ls)", "File manipulation", "Permissions (chmod)"],
  },
  {
    id: "module-4",
    title: "Reconnaissance & Footprinting",
    description: "The first phase of ethical hacking. How to gather information without attacking.",
    keyConcepts: ["Passive vs Active Recon", "OSINT", "Whois & DNS Enumeration"],
  },
  {
    id: "module-5",
    title: "Web Vulnerabilities (OWASP Basics)",
    description: "Look at common flaws in web apps. Intro to XSS and SQLi.",
    keyConcepts: ["Cross-Site Scripting (XSS)", "SQL Injection (SQLi)", "Input Validation"],
  },
  {
    id: "module-6",
    title: "Cryptography: Keeping Secrets",
    description: "How encryption works and why it matters in cybersecurity.",
    keyConcepts: ["Hashing vs Encryption", "Symmetric vs Asymmetric", "Salting"],
  },
  {
    id: "module-7",
    title: "Intro to AI in Cybersecurity",
    description: "The paradigm shift. How AI changes the threat landscape for defenders and attackers.",
    keyConcepts: ["AI for Threat Detection", "Automated Malware", "LLM Integration in security"],
  },
  {
    id: "module-8",
    title: "LLM Vulnerabilities: Prompt Injection",
    description: "Attacking the brain of AI. Learn how Prompt Injection and Jailbreaking works.",
    keyConcepts: ["Prompt Injection", "Jailbreaking Rules", "Direct vs Indirect Injection"],
  },
  {
    id: "module-9",
    title: "Advanced AI Hacking: Model Inversion & Poisoning",
    description: "Going deeper into AI flaws. How data can be extracted or corrupted.",
    keyConcepts: ["Data Poisoning", "Model Inversion", "Training Data Extraction"],
  },
  {
    id: "module-10",
    title: "Capstone: Defending the AI Web",
    description: "Apply everything you've learned. Build defensive strategies.",
    keyConcepts: ["Red Teaming LLMs", "Defensive Prompting", "Zero Trust Architecture"],
  }
];
