import type { BotAvatarType } from 'bot-avatars'
import type { OrbState } from 'thinking-orbs'

export interface CompetencyArea {
  code: string
  title: string
  items: string[]
}

export interface ProjectItem {
  id: string
  title: string
  category: string
  orbState: OrbState
  featured?: boolean
  status: string
  description: string
  tech: string[]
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
  meta?: string
  summary?: string
  bullets?: string[]
}

export interface CertificationGroup {
  id: string
  track: string
  items: {
    name: string
    issuer: string
    detail?: string
  }[]
}

export interface SkillGroup {
  title: string
  items: string[]
}

export const MARQUEE_TOOLS: string[] = [
  'Burp Suite Pro',
  'Caido',
  'Cobalt Strike',
  'Sliver C2',
  'Suricata',
  'eBPF',
  'Volatility',
  'YARA',
  'Ghidra',
  'IDA Pro',
  'Elastic Security',
  'OpenCTI',
  'LangChain',
  'Ollama',
  'vLLM',
  'Python',
  'Go',
  'Rust',
]

export const CONSOLE_STEPS: {
  title: string
  detail: string
  orbState: OrbState
  statusText: string
}[] = [
  {
    title: 'Ingest telemetry & feeds',
    detail: 'Suricata · eBPF · OSQuery · stealer logs',
    orbState: 'connecting',
    statusText: 'Ingesting…',
  },
  {
    title: 'Expand dark web scope',
    detail: 'Tor · dynamic query expansion · IOCs',
    orbState: 'searching',
    statusText: 'Scanning…',
  },
  {
    title: 'Correlate entities & memory',
    detail: 'AiBrain graph · Perseus geo-context',
    orbState: 'working',
    statusText: 'Correlating…',
  },
  {
    title: 'Synthesize autonomous defense',
    detail: 'Apex Fox nftables · Chakravyu containment',
    orbState: 'solving',
    statusText: 'Mitigating…',
  },
  {
    title: 'Publish analyst brief',
    detail: 'Verified evidence & remediation queued',
    orbState: 'composing',
    statusText: 'Composing…',
  },
]

export const COMPETENCY_AREAS: CompetencyArea[] = [
  {
    code: 'A',
    title: 'Offensive Security & Bug Bounty',
    items: [
      'Web application, API & mobile penetration testing',
      'Confirmed P1-severity disclosure to NASA',
      'Red-team C2 engineering, reflective loading & evasion',
      'CVE analysis, exploit research & responsible disclosure',
    ],
  },
  {
    code: 'B',
    title: 'Detection, Forensics & Malware',
    items: [
      'Self-learning firewall & automated ransomware containment',
      'Memory forensics, reverse engineering (Volatility, IDA Pro, Ghidra)',
      'SIEM, YARA, Sigma rules & MITRE ATT&CK alignment',
      'Honeypot deployment (T-Pot) & stealer-log credential scanning',
    ],
  },
  {
    code: 'C',
    title: 'AI / LLM Security & Agents',
    items: [
      'Autonomous no-human-in-the-loop defense pipelines',
      'Agentic frameworks, LangChain, RAG & local inference (Ollama, vLLM)',
      'Prompt-injection & LLM red-teaming',
      'Persistent agent memory graphs & threat correlation',
    ],
  },
  {
    code: 'D',
    title: 'Systems & Cloud Infrastructure',
    items: [
      'Python, Go, Rust, C, SQL, Bash & TypeScript/React',
      'eBPF, iptables/nftables, Suricata, Zeek & Kafka pipelines',
      'Docker, Kubernetes, AWS, Terraform & Ansible',
      'Isolated CTF & exploit lab orchestration (Proxmox, pfSense)',
    ],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'apex-fox',
    title: 'Apex Fox',
    category: 'Autonomous Defense',
    orbState: 'solving',
    featured: true,
    status: 'Active',
    description:
      'Self-learning, no-human-in-the-loop LLM firewall that autonomously detects and mitigates network threats in real time, eliminating reliance on static rule sets.',
    tech: [
      'Python',
      'LLM Agents',
      'LangChain',
      'Ollama',
      'Suricata',
      'iptables/nftables',
      'eBPF',
      'Zeek',
      'Scapy',
      'Redis',
      'Docker',
      'Kubernetes',
      'Prometheus',
      'Grafana',
    ],
  },
  {
    id: 'chakravyu',
    title: 'Chakravyu',
    category: 'Endpoint & DFIR',
    orbState: 'working',
    featured: true,
    status: 'Active',
    description:
      'Ransomware monitoring hub providing real-time detection, behavioral analysis, and automated containment of ransomware activity across monitored endpoints.',
    tech: [
      'Python',
      'YARA',
      'Sigma Rules',
      'Elastic Stack',
      'Volatility',
      'Sysmon',
      'OSQuery',
      'Kafka',
      'Redis',
      'PostgreSQL',
      'Docker',
      'Kubernetes',
      'Grafana',
    ],
  },
  {
    id: 'aibrain',
    title: 'AiBrain',
    category: 'Agentic Memory',
    orbState: 'connecting',
    status: 'Active',
    description:
      'Persistent cognitive memory, semantic knowledge graph, and cross-agent coordination platform for autonomous AI workflows — enabling grounded recall, causal impact analysis, and multi-agent handoffs.',
    tech: ['Python', 'LLM Agents', 'Knowledge Graph', 'RAG', 'Vector Search', 'MCP'],
  },
  {
    id: 'perseus',
    title: 'Perseus',
    category: 'Geospatial Intel',
    orbState: 'searching',
    status: 'Active',
    description:
      'AI-powered geospatial intelligence platform for proactive defense, mapping real-time vessel, aircraft, and news-derived threats and correlating them against historical patterns.',
    tech: [
      'Python',
      'AI/ML Correlation',
      'GeoPandas',
      'PostGIS',
      'Kafka',
      'Elasticsearch',
      'React',
      'Mapbox/Leaflet.js',
      'Docker',
      'Kubernetes',
      'Redis',
      'PostgreSQL',
    ],
  },
  {
    id: 'darkagent',
    title: 'DarkAgent',
    category: 'Dark Web OSINT',
    orbState: 'searching',
    status: 'Active',
    description:
      'LLM-assisted dark web scraping and OSINT system that dynamically expands search scope from arbitrary user queries and extracts indicators of compromise (IOCs) via integrated tooling.',
    tech: [
      'Python',
      'LangChain',
      'Ollama',
      'Tor',
      'Selenium',
      'Scrapy',
      'BeautifulSoup',
      'PostgreSQL',
      'Redis',
      'Elasticsearch',
      'Proxy Rotation',
    ],
  },
  {
    id: 'iliad',
    title: 'Iliad',
    category: 'Red-Team C2',
    orbState: 'working',
    status: 'Research',
    description:
      'Custom command-and-control (C2) framework built for red-team operations, featuring encrypted operator-implant communication and a modular payload architecture.',
    tech: [
      'Go',
      'TLS/mTLS',
      'Protocol Buffers',
      'gRPC',
      'AES-256 / ChaCha20',
      'SQLite',
      'Docker',
      'Reflective DLL Loading',
      'Process Injection',
      'Malleable Profiles',
    ],
  },
  {
    id: 'security-labs',
    title: 'SoTaNik_AI Security Labs',
    category: 'CTF & Range',
    orbState: 'composing',
    status: 'Live',
    description:
      'Hands-on security research and CTF lab environment for testing exploits, tooling, and offensive techniques in isolated, reproducible environments.',
    tech: [
      'Docker',
      'Linux',
      'Kubernetes',
      'Vagrant',
      'VirtualBox',
      'Proxmox',
      'Terraform',
      'Ansible',
      'Nginx',
      'OpenVPN',
      'pfSense',
    ],
    link: {
      href: 'https://labs.sotanikai.in',
      label: 'Access the labs',
    },
  },
]

export const AGENT_ROSTER: AgentBot[] = [
  {
    id: 'apex-fox-bot',
    name: 'Apex Fox',
    type: 'mech',
    role: 'Autonomous Firewall',
    task: 'Synthesizes eBPF and nftables rules in real time.',
    color: '#e8643a',
  },
  {
    id: 'darkagent-bot',
    name: 'DarkAgent',
    type: 'ghost',
    role: 'Dark Web Recon',
    task: 'Expands Tor queries and extracts verified IOCs.',
    color: '#ece5db',
  },
  {
    id: 'aibrain-bot',
    name: 'AiBrain',
    type: 'clover',
    role: 'Cognitive Graph',
    task: 'Links causal memory and coordinates agent state.',
    color: '#c9a26d',
  },
  {
    id: 'perseus-bot',
    name: 'Perseus',
    type: 'star',
    role: 'Geospatial Intel',
    task: 'Correlates live vessel, aircraft, and threat feeds.',
    color: '#d47952',
  },
  {
    id: 'chakravyu-bot',
    name: 'Chakravyu',
    type: 'hexagon',
    role: 'Ransomware Containment',
    task: 'Isolates anomalous endpoint encryption behavior.',
    color: '#b8aea2',
  },
  {
    id: 'iliad-bot',
    name: 'Iliad',
    type: 'square',
    role: 'Adversary Emulation',
    task: 'Exercises mTLS C2 channels and detection resilience.',
    color: '#8c8278',
  },
  {
    id: 'credscan-bot',
    name: 'CredScan',
    type: 'circle',
    role: 'Stealer-Log Triage',
    task: 'Flags exposed credentials from stealer-log streams.',
    color: '#d9b88f',
  },
  {
    id: 'honeypot-bot',
    name: 'Lab Sentinel',
    type: 'flower',
    role: 'Range Telemetry',
    task: 'Captures exploit attempts across isolated T-Pot nodes.',
    color: '#a86448',
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    when: 'Current',
    role: 'Security and AI Intern',
    org: 'Mondee',
    bullets: [
      'Designing and developing a self-learning, no-human-in-the-loop firewall system for automated threat mitigation.',
      'Building an automated credential-scanning pipeline that identifies exposed credentials from stealer-log data.',
    ],
  },
  {
    when: '2024 — Present',
    role: 'Founder & Lead Researcher',
    org: 'SoTaNik_AI',
    summary:
      'Independent security research practice building local-first, privacy-preserving security, autonomous pentest, and OSINT tooling:',
    bullets: [
      'Engineered AiBrain, Perseus, DarkAgent, and SoTaNik_AI Security Labs for intelligence correlation and offensive testing.',
      'Built agentic penetration-testing and dark web reconnaissance workflows containerized with Docker.',
    ],
  },
  {
    when: 'Ongoing',
    role: 'Bug Bounty Hunter',
    org: 'ComOlho (Freelance)',
    bullets: [
      'Conducted freelance and program-based vulnerability research across multiple paid and unpaid engagements.',
      'Reported a valid P1-severity vulnerability to NASA through responsible disclosure.',
    ],
  },
  {
    when: '2025 — 2026',
    role: 'CTF Competitor & Organizer',
    org: 'picoCTF · HackTheBox · DEF CON · SCPCTF · IMFCTF',
    bullets: [
      'Competed in Capture The Flag competitions hosted by picoCTF, HackTheBox, DEF CON, and other organizers.',
      'Independently designed, sponsored, and hosted two CTF competitions: SCPCTF (2026) and IMFCTF (2025).',
    ],
  },
  {
    when: '1 Month',
    role: 'Security Analyst Intern',
    org: 'Shadowfox',
    meta: 'Certificate ID: SF10VIP03',
    summary:
      'Completed a security analyst internship focused on applied offensive and defensive security assessment.',
  },
]

export const EDUCATION = {
  degree: 'B.Tech, Computer Science and Engineering',
  school: 'Kalinga Institute of Industrial Technology (KIIT)',
  location: 'Bhubaneswar, Odisha, India',
  period: 'Aug 2024 — Present',
  cgpa: '8.95',
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Offensive Security',
    items: [
      'Burp Suite Pro',
      'Caido',
      'Cobalt Strike',
      'Sliver C2',
      'Metasploit',
      'Impacket',
      'BloodHound',
      'Nuclei',
      'HexStrike',
      'Ghidra',
    ],
  },
  {
    title: 'Detection & Threat Intel',
    items: [
      'Microsoft Sentinel',
      'Splunk',
      'Elastic Security',
      'CrowdStrike Falcon',
      'OpenCTI',
      'MISP',
      'Maltego',
      'SOCRadar',
      'MITRE ATT&CK Navigator',
    ],
  },
  {
    title: 'Forensics & Malware Analysis',
    items: [
      'Volatility',
      'YARA',
      'IDA Pro',
      'x64dbg',
      'Autopsy',
      'T-Pot (Honeypot)',
      'Wireshark',
    ],
  },
  {
    title: 'AI / LLM Security & Engineering',
    items: [
      'Agentic Automation Frameworks',
      'LangChain',
      'RAG Pipelines',
      'Vector Databases',
      'Ollama',
      'vLLM',
      'Prompt-Injection & LLM Red-Teaming',
    ],
  },
  {
    title: 'Cloud & Infrastructure',
    items: ['Docker', 'Kubernetes', 'AWS', 'Linux Administration', 'CI/CD'],
  },
  {
    title: 'Programming & Spoken',
    items: [
      'Python',
      'Go',
      'Rust',
      'SQL',
      'Bash',
      'JavaScript / TypeScript',
      'Java',
      'React',
      'English · Hindi · Bengali',
    ],
  },
]

export const CERTIFICATION_GROUPS: CertificationGroup[] = [
  {
    id: 'offensive',
    track: 'Offensive & AppSec',
    items: [
      {
        name: 'CNSP — Network Security Practitioner (Merit)',
        issuer: 'The SecOps Group',
        detail: 'ID: 10757209',
      },
      {
        name: 'C-JMAP v2.0 — Junior Mobile App Pen Tester',
        issuer: 'Sturtles Limited',
        detail: 'STURSEC/2024/CJMAP2/001',
      },
      {
        name: 'JWPT — Junior Web Penetration Tester',
        issuer: 'HackersDaddy',
        detail: 'JWPT2K25B5405',
      },
      {
        name: 'Ethical Hacker',
        issuer: 'Cisco',
      },
    ],
  },
  {
    id: 'opswat',
    track: 'OPSWAT Academy (5x)',
    items: [
      { name: 'OESA', issuer: 'Email Security Associate' },
      { name: 'ONSA', issuer: 'Network Security Associate' },
      { name: 'OSSA', issuer: 'Storage Security Associate' },
      { name: 'OLSA', issuer: 'Legacy Systems Associate' },
      { name: 'OWPA', issuer: 'Web Traffic Associate' },
    ],
  },
  {
    id: 'defensive',
    track: 'Blue Team, DFIR & Governance',
    items: [
      {
        name: 'CySA+ Digital Forensics',
        issuer: 'CompTIA',
      },
      {
        name: 'Blue Team Junior Analyst (BTJA)',
        issuer: 'Security Blue Team',
        detail: 'ID: 437075840',
      },
      {
        name: 'ISO/IEC 27001:2022 Information Security Associate',
        issuer: 'Skillfront',
        detail: 'ID: 95156658792412',
      },
    ],
  },
  {
    id: 'cloud',
    track: 'Cloud & Foundations',
    items: [
      {
        name: 'Oracle Certified Foundations Associate',
        issuer: 'Oracle',
        detail: '2025',
      },
    ],
  },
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
    name: 'Email',
    handle: 'sagnik@sotanikai.in',
    href: 'mailto:sagnik@sotanikai.in',
  },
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
