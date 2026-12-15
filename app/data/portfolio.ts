import type { BotAvatarType } from 'bot-avatars'
import type { OrbState } from 'thinking-orbs'

export interface FocusArea {
  code: string
  title: string
  items: string[]
}

export interface ProjectItem {
  id: string
  title: string
  orbState: OrbState
  status: string
  hot?: boolean
  paragraphs: string[]
  tags: string[]
  link?: {
    href: string
    label: string
  }
}

export interface AgentBot {
  id: string
  name: string
  type: BotAvatarType
  role: string
  task: string
  color: string
}

export interface ExperienceItem {
  when: string
  role: string
  org: string
  certId?: string
  summary: string
  bullets?: string[]
}

export type CredentialCategory = 'all' | 'off' | 'net' | 'blue' | 'res' | 'ai'

export interface CredentialItem {
  id: string
  title: string
  badge?: string
  issuer: string
  date: string
  category: Exclude<CredentialCategory, 'all'>
  credentialId?: string
}

export interface CredentialFilter {
  key: CredentialCategory
  label: string
  count: number
}

export const MARQUEE_TOOLS: string[] = [
  'Nessus',
  'Burp Suite Pro',
  'OpenCTI',
  'Splunk',
  'Maltego',
  'LLM Pentest Tools',
  'TPOT (Honeypot)',
  'Ghidra',
  'HexStrike',
  'Python',
  'Java',
  'C',
  'Bash',
  'SQL',
  'React',
  'JavaScript',
]

export const CONSOLE_STEPS: {
  title: string
  detail: string
  orbState: OrbState
  statusText: string
}[] = [
  {
    title: 'Resolve watchlist',
    detail: 'BreachForums · Nulled · more sources',
    orbState: 'connecting',
    statusText: 'Connecting…',
  },
  {
    title: 'Detect domain changes',
    detail: 'takedown → locate the successor',
    orbState: 'searching',
    statusText: 'Searching…',
  },
  {
    title: 'Collect new posts',
    detail: 'extract leak indicators',
    orbState: 'working',
    statusText: 'Working…',
  },
  {
    title: 'Correlate entities',
    detail: 'match against known intelligence',
    orbState: 'solving',
    statusText: 'Solving…',
  },
  {
    title: 'Compose brief',
    detail: 'summary queued for analyst review',
    orbState: 'composing',
    statusText: 'Composing…',
  },
]

export const FOCUS_AREAS: FocusArea[] = [
  {
    code: 'A',
    title: 'Offensive security & bug bounty',
    items: [
      'Web application & API security testing',
      'Authentication & authorization bypass',
      'Business logic flaws & access control issues',
      'OWASP Top 10 & OWASP API Top 10',
      'CVE analysis & exploit research',
      'Responsible disclosure & coordinated reporting',
    ],
  },
  {
    code: 'B',
    title: 'Recon, OSINT & dark web intelligence',
    items: [
      'Advanced recon, enumeration & asset discovery',
      'Username, domain, IP & infrastructure OSINT',
      'Underground forum monitoring',
      'Leak analysis & breach intelligence correlation',
      'Threat actor & campaign tracking',
    ],
  },
  {
    code: 'C',
    title: 'AI-driven security research',
    items: [
      'LLM-assisted pentesting & security automation',
      'Agentic AI for threat monitoring & correlation',
      'AI-based data structuring & analysis',
      'Honeypot deployment & attack pattern analysis',
    ],
  },
  {
    code: 'D',
    title: 'Threat intelligence & blue team',
    items: [
      'MITRE ATT&CK framework',
      'Threat modeling & adversary emulation',
      'SIEM analysis & log correlation',
      'Incident detection & threat contextualization',
    ],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'osint-hub',
    title: 'SoTaNik OSINT HUB',
    orbState: 'connecting',
    status: 'In development',
    hot: true,
    paragraphs: [
      'An LLM-backed open source intelligence tool built for comprehensive intelligence gathering, data correlation and threat analysis.',
      'Integrates multiple OSINT sources with AI-driven analysis to support faster, better-grounded decisions.',
    ],
    tags: ['Python', 'LLM', 'OSINT', 'AI/ML'],
  },
  {
    id: 'forum-monitor',
    title: 'Agentic AI Forum Monitor',
    orbState: 'searching',
    status: 'Live',
    paragraphs: [
      'An autonomous system that continuously monitors underground forums — BreachForums, Nulled and others — for data leaks and security threats.',
      'Adapts automatically when domains change and delivers real-time threat intelligence.',
    ],
    tags: ['Python', 'AI agents', 'Dark web', 'Threat intel'],
  },
  {
    id: 'security-labs',
    title: 'SoTaNik Security Labs',
    orbState: 'solving',
    status: 'Live',
    paragraphs: [
      'A professional CTF platform and security training environment with advanced challenges across web exploitation, cryptography, forensics, reverse engineering and penetration testing methodology.',
    ],
    tags: ['CTF platform', 'Security training', 'Labs'],
    link: {
      href: 'https://labs.sotanikai.in',
      label: 'Access the labs',
    },
  },
]

export const AGENT_ROSTER: AgentBot[] = [
  {
    id: 'recon-ghost',
    name: 'Shadow Scout',
    type: 'ghost',
    role: 'Dark Web Recon',
    task: 'Tracks forum domain rotations and onion mirrors.',
    color: '#ece5db',
  },
  {
    id: 'triage-mech',
    name: 'Exploit Triage',
    type: 'mech',
    role: 'Vulnerability Scorer',
    task: 'Prioritizes high-severity findings from raw scan feeds.',
    color: '#e8643a',
  },
  {
    id: 'osint-clover',
    name: 'Entity Weaver',
    type: 'clover',
    role: 'OSINT Correlator',
    task: 'Cross-links handles, domains, and infrastructure clues.',
    color: '#c9a26d',
  },
  {
    id: 'malware-star',
    name: 'Binary Analyst',
    type: 'star',
    role: 'Reverse Triage',
    task: 'Extracts IOCs and payload signatures for review.',
    color: '#d47952',
  },
  {
    id: 'intel-hexagon',
    name: 'Threat Mapper',
    type: 'hexagon',
    role: 'ATT&CK Alignment',
    task: 'Maps observed TTPs onto MITRE ATT&CK matrices.',
    color: '#b8aea2',
  },
  {
    id: 'honeypot-flower',
    name: 'Trap Watcher',
    type: 'flower',
    role: 'Honeypot Telemetry',
    task: 'Monitors TPOT sensors for emergent brute-force patterns.',
    color: '#a86448',
  },
  {
    id: 'api-circle',
    name: 'Endpoint Prober',
    type: 'circle',
    role: 'API Fuzzing',
    task: 'Audits auth boundaries and object-level access controls.',
    color: '#d9b88f',
  },
  {
    id: 'brief-square',
    name: 'Brief Composer',
    type: 'square',
    role: 'Analyst Reporting',
    task: 'Synthesizes verified intelligence into concise briefs.',
    color: '#8c8278',
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    when: '2024 — Present',
    role: 'Founder & Lead Developer',
    org: 'SoTaNik_AI',
    summary: 'Founded and leading development of security and OSINT tooling:',
    bullets: [
      'Agentic AI system monitoring BreachForums, Nulled and other underground forums for data leaks',
      'Automated domain tracking that adapts when forums shut down',
      'Building SoTaNik OSINT HUB — an LLM-backed OSINT platform (in development)',
      'AI-driven threat intelligence correlation and analysis',
    ],
  },
  {
    when: 'Ongoing',
    role: 'Freelance Bug Bounty Hunter',
    org: 'ComOlho & various platforms',
    summary:
      'Active across paid and unpaid bug bounty programs, discovering and responsibly disclosing vulnerabilities. Multiple acknowledgments and rewards for critical findings.',
  },
  {
    when: 'Ongoing',
    role: 'CTF Participant & Organizer',
    org: 'picoCTF · HackTheBox · Defcon · SCPCTF',
    summary:
      'Active in major CTF competitions and host of SCPCTF, a self-run sponsored event (January 2026). Focus on web exploitation, cryptography, forensics and reverse engineering.',
  },
  {
    when: '1 month',
    role: 'Security Analyst Intern',
    org: 'Shadowfox',
    certId: 'SF10VIP03',
    summary:
      'Intensive internship covering threat analysis, vulnerability assessment and security operations — hands-on identification of vulnerabilities and implementation of defensive measures.',
  },
]

export const CREDENTIAL_FILTERS: CredentialFilter[] = [
  { key: 'all', label: 'All', count: 17 },
  { key: 'off', label: 'Offensive', count: 4 },
  { key: 'net', label: 'Network', count: 6 },
  { key: 'blue', label: 'Blue team & DFIR', count: 3 },
  { key: 'res', label: 'Research', count: 2 },
  { key: 'ai', label: 'AI & Cloud', count: 2 },
]

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'cjmap',
    title: 'Certified Junior Mobile App Pen Tester 2.0',
    badge: 'CJMAP 2.0',
    issuer: 'Sturtle Security Pvt Ltd.',
    date: 'Dec 2025',
    category: 'off',
    credentialId: 'STURSEC/2024/CJMAP2/001',
  },
  {
    id: 'jwpt',
    title: 'Junior Web Penetration Tester (JWPT)',
    issuer: 'HackersDaddy',
    date: '2025',
    category: 'off',
    credentialId: 'JWPT2K25B5405',
  },
  {
    id: 'cap',
    title: 'Certified AppSec Practitioner (CAP)',
    badge: 'With merit',
    issuer: 'The SecOps Group · PentestingExams.com',
    date: 'Sep 2024',
    category: 'off',
    credentialId: '9092500',
  },
  {
    id: 'ceh-cisco',
    title: 'Ethical Hacker',
    issuer: 'Cisco',
    date: 'Certified',
    category: 'off',
  },
  {
    id: 'cnsp',
    title: 'Certified Network Security Practitioner (CNSP)',
    badge: 'With merit',
    issuer: 'The SecOps Group · PentestingExams.com',
    date: 'Jan 2025',
    category: 'net',
    credentialId: '9584055',
  },
  {
    id: 'olsa',
    title: 'Legacy-System Security Associate',
    badge: 'OLSA',
    issuer: 'OPSWAT Academy',
    date: 'Dec 2025',
    category: 'net',
    credentialId: 'fEqaeI1-cw',
  },
  {
    id: 'ossa',
    title: 'Secure Storage Associate',
    badge: 'OSSA',
    issuer: 'OPSWAT Academy',
    date: 'Dec 2025',
    category: 'net',
    credentialId: 'Rm0In6XDuQ',
  },
  {
    id: 'owpa',
    title: 'Web-Traffic Protection Associate',
    badge: 'OWPA',
    issuer: 'OPSWAT Academy',
    date: 'Dec 2025',
    category: 'net',
    credentialId: 'Ucc9lLmmew',
  },
  {
    id: 'onsa',
    title: 'Network Security Associate',
    badge: 'ONSA',
    issuer: 'OPSWAT Academy',
    date: 'Nov 2025',
    category: 'net',
    credentialId: 'cw4bjypADQ',
  },
  {
    id: 'oesa',
    title: 'Email Security Associate',
    badge: 'OESA',
    issuer: 'OPSWAT Academy',
    date: 'Oct 2025',
    category: 'net',
    credentialId: 'L_7vwJeZuA',
  },
  {
    id: 'btja',
    title: 'Blue Team Junior Analyst (BTJA)',
    issuer: 'Security Blue Team',
    date: 'Jul 2024',
    category: 'blue',
    credentialId: '437075840',
  },
  {
    id: 'cysa',
    title: 'CompTIA Cybersecurity Analyst+: Digital Forensics',
    issuer: 'CompTIA',
    date: 'Certified',
    category: 'blue',
  },
  {
    id: 'iso27001',
    title: 'ISO/IEC 27001:2022 Information Security Associate',
    issuer: 'Skillfront',
    date: 'Certified',
    category: 'blue',
    credentialId: '95156658792412',
  },
  {
    id: 'comolho',
    title: 'ComOlho Bug Bounty',
    badge: 'Researcher',
    issuer: 'ComOlho Bug Bounty',
    date: 'Dec 2024',
    category: 'res',
  },
  {
    id: 'dsgroup',
    title: 'DS Group Certificate Research Program',
    badge: 'Researcher',
    issuer: 'DS Group',
    date: 'Dec 2024',
    category: 'res',
  },
  {
    id: 'databricks',
    title: 'Academy Accreditation — Generative AI Fundamentals',
    issuer: 'Databricks',
    date: 'Sep 2024',
    category: 'ai',
    credentialId: '116710928',
  },
  {
    id: 'oracle',
    title: 'Oracle Certified Foundation Associate',
    issuer: 'Oracle',
    date: '2025',
    category: 'ai',
  },
]

export const SECURITY_TOOLS = [
  'Nessus',
  'Burp Suite Pro',
  'OpenCTI',
  'Splunk',
  'Maltego',
  'LLM Pentest Tools',
  'TPOT (Honeypot)',
  'Ghidra',
  'HexStrike',
]

export const PROGRAMMING_STACK = [
  'Python',
  'Java',
  'C',
  'Bash',
  'SQL',
  'React',
  'JavaScript',
]

export const SPOKEN_LANGUAGES = [
  { name: 'English', level: 'Advanced' },
  { name: 'Hindi', level: 'Advanced' },
  { name: 'Bengali', level: 'Advanced' },
  { name: 'Russian', level: 'Low-key' },
]

export const ADDITIONAL_TECH = [
  'Windows Terminal',
  'PHP',
  'Cloudflare',
  'Firebase',
  'Vercel',
  'Netlify',
  'WordPress',
  'Vite',
  'Tailwind',
  'Streamlit',
  'React Query',
  'React Native',
  'Next.js',
  'Node.js',
  'Apache',
  'Nginx',
  'Postgres',
  'Supabase',
  'Canva',
  'Figma',
  'Pandas',
  'TensorFlow',
  'GitLab',
  'GitHub',
  'GitHub Actions',
  'GitLab CI',
  'OpenAPI',
  'Raspberry Pi',
  'Tampermonkey',
  'Tor',
  'WireGuard',
]

export const PRINCIPLES = [
  {
    title: 'Lessons, not trophies',
    description:
      'Every vulnerability is a lesson. Every exploit is an opportunity to strengthen defenses.',
  },
  {
    title: 'Light on hidden threats',
    description:
      'Dark web reconnaissance isn’t about finding darkness — it’s about bringing light to what’s hidden.',
  },
  {
    title: 'Amplify, don’t replace',
    description:
      'AI-assisted security isn’t replacing human intuition; it’s amplifying it.',
  },
]

export const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    handle: 'ScriptKiddie913',
    href: 'https://github.com/ScriptKiddie913',
  },
  {
    name: 'LinkedIn',
    handle: 'sagnik-saha',
    href: 'https://www.linkedin.com/in/sagnik-saha-7ba227237/',
  },
  {
    name: 'HackTheBox',
    handle: '#2003556',
    href: 'https://app.hackthebox.com/users/2003556',
  },
  {
    name: 'SoTaNik_AI',
    handle: 'sotanikai.in',
    href: 'https://sotanikai.in',
  },
]
