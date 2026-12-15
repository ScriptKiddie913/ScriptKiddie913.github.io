import type { BotAvatarType } from 'bot-avatars'
import type { OrbState } from 'thinking-orbs'

export interface CompetencyArea {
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
  system: string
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
  'eBPF',
  'Suricata',
  'Zeek',
  'Volatility',
  'IDA Pro',
  'Ghidra',
  'Sliver C2',
  'Cobalt Strike',
  'Caido',
  'Burp Suite Pro',
  'BloodHound',
  'YARA',
  'Sigma Rules',
  'Elastic Security',
  'Microsoft Sentinel',
  'CrowdStrike Falcon',
  'OpenCTI',
  'MISP',
  'MITRE ATT&CK',
  'Ollama',
  'vLLM',
  'LangChain',
  'Ontologies & Causal Graphs',
  'GeoPandas',
  'PostGIS',
  'Apache Kafka',
]

export const CONSOLE_STEPS: {
  title: string
  detail: string
  orbState: OrbState
  statusText: string
}[] = [
  {
    title: 'Vajra · Endpoint Telemetry',
    detail: 'Monitor entropy bursts & abnormal filesystem writes',
    orbState: 'connecting',
    statusText: 'Vajra listening…',
  },
  {
    title: 'Naga · Behavioral Graph',
    detail: 'Correlate process trees & privilege escalations',
    orbState: 'searching',
    statusText: 'Naga correlating…',
  },
  {
    title: 'Kala · Memory Triage',
    detail: 'Inspect volatile memory & payload artifacts',
    orbState: 'working',
    statusText: 'Kala analyzing…',
  },
  {
    title: 'AiBrain · Ontology Sync',
    detail: 'Link entities into persistent causal memory',
    orbState: 'solving',
    statusText: 'AiBrain indexing…',
  },
  {
    title: 'Kavach · Containment',
    detail: 'Isolate endpoint & terminate malicious execution',
    orbState: 'composing',
    statusText: 'Kavach enforcing…',
  },
]

export const COMPETENCY_AREAS: CompetencyArea[] = [
  {
    title: 'Ontologies & Agentic Systems',
    items: [
      'Typed security ontologies, causal graphs & persistent agent memory',
      'Autonomous no-human-in-the-loop defense & mitigation loops',
      'Multi-agent orchestration across detection, forensics & OSINT',
      'Local-first LLM inference & adversarial prompt red-teaming',
    ],
  },
  {
    title: 'Offensive Security & Research',
    items: [
      'Web application, API & mobile security assessments',
      'Confirmed P1-severity vulnerability disclosure to NASA',
      'Red-team C2 architecture, reflective loading & evasion research',
      'CVE analysis, exploit verification & coordinated disclosure',
    ],
  },
  {
    title: 'Ransomware Defense & Forensics',
    items: [
      'Real-time ransomware behavioral monitoring & automated containment',
      'Volatile memory analysis & malware reverse engineering',
      'Self-learning firewall policies & kernel-level traffic inspection',
      'Stealer-log credential scanning & dark web leak correlation',
    ],
  },
  {
    title: 'Geospatial & Threat Intelligence',
    items: [
      'Real-time maritime, aviation & news-derived threat mapping',
      'Automated dark web reconnaissance & dynamic query expansion',
      'Threat actor tracking, IOC extraction & pattern correlation',
      'Isolated, reproducible simulation environments for exploit research',
    ],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'chakravyu',
    title: 'Chakravyu',
    category: 'Ransomware Defense',
    orbState: 'working',
    featured: true,
    status: 'Active',
    description:
      'Multi-agent ransomware monitoring hub providing real-time detection, behavioral correlation, volatile memory triage, and automated containment across monitored endpoints.',
    tech: [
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
    id: 'apex-fox',
    title: 'Apex Fox',
    category: 'Autonomous Firewall',
    orbState: 'solving',
    featured: true,
    status: 'Active',
    description:
      'Self-learning, no-human-in-the-loop LLM firewall that autonomously detects and mitigates network threats in real time, eliminating reliance on static rule sets.',
    tech: [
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
    id: 'aibrain',
    title: 'AiBrain',
    category: 'Ontology & Memory',
    orbState: 'connecting',
    status: 'Active',
    description:
      'Persistent cognitive memory, semantic ontology graph, and cross-agent coordination engine — enabling grounded recall, causal impact analysis, and shared state across autonomous agents.',
    tech: ['Ontology Graph', 'Causal Memory', 'RAG', 'Vector Search', 'Multi-Agent Sync'],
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
      'AI/ML Correlation',
      'GeoPandas',
      'PostGIS',
      'Kafka',
      'Elasticsearch',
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
      'LLM-assisted dark web scraping and OSINT system that dynamically expands search scope from arbitrary user queries and extracts indicators of compromise (IOCs).',
    tech: [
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
    category: 'Simulation Range',
    orbState: 'composing',
    status: 'Live',
    description:
      'Isolated offensive security research range for testing exploits, defensive agents, and adversarial techniques inside reproducible virtualized environments.',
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
    id: 'chakravyu-vajra',
    name: 'Vajra',
    system: 'Chakravyu',
    type: 'mech',
    role: 'Process & Entropy Sentinel',
    task: 'Watches endpoint file write velocity, entropy spikes, and shadow-copy tampering in real time.',
    color: '#e8643a',
  },
  {
    id: 'chakravyu-naga',
    name: 'Naga',
    system: 'Chakravyu',
    type: 'hexagon',
    role: 'Behavioral Correlation Agent',
    task: 'Traces anomalous process trees, privilege escalations, and lateral execution chains.',
    color: '#b8aea2',
  },
  {
    id: 'chakravyu-kala',
    name: 'Kala',
    system: 'Chakravyu',
    type: 'star',
    role: 'Volatile Memory Analyst',
    task: 'Performs automated memory triage and inspects suspicious payload artifacts before state evaporates.',
    color: '#d47952',
  },
  {
    id: 'chakravyu-kavach',
    name: 'Kavach',
    system: 'Chakravyu',
    type: 'square',
    role: 'Containment Enforcer',
    task: 'Isolates compromised hosts, suspends encryption threads, and locks down lateral movement.',
    color: '#8c8278',
  },
  {
    id: 'aibrain-unit',
    name: 'AiBrain',
    system: 'Ontology Core',
    type: 'clover',
    role: 'Ontology & Causal Graph',
    task: 'Connects threat entities, dependencies, and prior incident outcomes into persistent memory.',
    color: '#c9a26d',
  },
  {
    id: 'perseus-unit',
    name: 'Perseus',
    system: 'Geo Intel',
    type: 'circle',
    role: 'Geospatial Correlator',
    task: 'Correlates live vessel, aircraft, and open-source threat feeds against historical patterns.',
    color: '#d9b88f',
  },
  {
    id: 'apexfox-unit',
    name: 'Apex Fox',
    system: 'Network Defense',
    type: 'flower',
    role: 'Autonomous Firewall',
    task: 'Learns network traffic baselines and synthesizes real-time mitigation policies.',
    color: '#a86448',
  },
  {
    id: 'darkagent-unit',
    name: 'DarkAgent',
    system: 'Dark Web OSINT',
    type: 'ghost',
    role: 'Adaptive Recon Crawler',
    task: 'Expands investigative scope dynamically across hidden services to extract leak indicators.',
    color: '#ece5db',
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
      'Independent security research practice engineering local-first, privacy-preserving agentic systems, ontology-driven memory platforms, and autonomous defense tooling:',
    bullets: [
      'Architected Chakravyu, Apex Fox, AiBrain, Perseus, DarkAgent, and Iliad for autonomous defense, ontology correlation, and adversary emulation.',
      'Built agentic penetration-testing and dark web reconnaissance workflows designed to operate without human-in-the-loop bottlenecks.',
    ],
  },
  {
    when: 'Ongoing',
    role: 'Bug Bounty Hunter',
    org: 'ComOlho & Independent Research',
    bullets: [
      'Conducted freelance and program-based vulnerability research across multiple paid and unpaid engagements.',
      'Reported a valid P1-severity vulnerability to NASA through responsible disclosure.',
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
    title: 'AI / LLM Security & Ontologies',
    items: [
      'Agentic Automation Frameworks',
      'Ontologies & Knowledge Graphs',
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
    title: 'Languages & Spoken',
    items: [
      'Python',
      'Go',
      'Rust',
      'SQL',
      'Bash',
      'TypeScript',
      'Java',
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
    name: 'SoTaNik_AI',
    handle: 'sotanikai.in',
    href: 'https://sotanikai.in',
  },
]
