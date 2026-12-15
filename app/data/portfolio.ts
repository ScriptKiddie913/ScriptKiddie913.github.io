import type { BotAvatarType } from 'bot-avatars'
import type { OrbState } from 'thinking-orbs'

export interface CompetencyArea {
  id: string
  title: string
  summary: string
  botType: BotAvatarType
  botColor: string
  items: string[]
}

export interface ProjectItem {
  id: string
  title: string
  category: 'Defense' | 'Ontology' | 'Intelligence' | 'Red-Team' | 'Range'
  orbState: OrbState
  status: string
  description: string
  architecture: string
  tech: string[]
  link?: {
    href: string
    label: string
  }
}

export interface ChakravyuAgent {
  id: string
  name: string
  type: BotAvatarType
  role: string
  responsibility: string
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

export const COMPETENCY_AREAS: CompetencyArea[] = [
  {
    id: 'ontologies',
    title: 'Ontologies & Agentic Systems',
    summary:
      'Persistent knowledge graphs, causal dependency tracking, and multi-agent architectures engineered for deterministic autonomous security workflows.',
    botType: 'clover',
    botColor: '#d9a04e',
    items: [
      'Typed security ontologies, causal graphs & persistent agent memory',
      'Autonomous no-human-in-the-loop defense & mitigation loops',
      'Multi-agent orchestration across detection, forensics & OSINT',
      'Local-first LLM inference & adversarial prompt red-teaming',
    ],
  },
  {
    id: 'offensive',
    title: 'Offensive Security & Research',
    summary:
      'Adversarial testing across web, API, mobile, and red-team infrastructure — backed by coordinated disclosure of critical findings.',
    botType: 'square',
    botColor: '#e07b39',
    items: [
      'Web application, API & mobile security assessments',
      'Confirmed P1-severity vulnerability disclosure to NASA',
      'Red-team C2 architecture, reflective loading & evasion research',
      'CVE analysis, exploit verification & coordinated disclosure',
    ],
  },
  {
    id: 'ransomware',
    title: 'Ransomware Defense & Forensics',
    summary:
      'Endpoint behavioral telemetry, volatile memory triage, and automated kernel-level containment built to stop encryption campaigns early.',
    botType: 'hexagon',
    botColor: '#b8aea2',
    items: [
      'Real-time ransomware behavioral monitoring & automated containment',
      'Volatile memory analysis & malware reverse engineering',
      'Self-learning firewall policies & kernel-level traffic inspection',
      'Stealer-log credential scanning & dark web leak correlation',
    ],
  },
  {
    id: 'geospatial',
    title: 'Geospatial & Threat Intelligence',
    summary:
      'Correlating live maritime, aviation, and dark web telemetry against historical patterns to anticipate emerging infrastructure threats.',
    botType: 'star',
    botColor: '#d47952',
    items: [
      'Real-time maritime, aviation & news-derived threat mapping',
      'Automated dark web reconnaissance & dynamic query expansion',
      'Threat actor tracking, IOC extraction & pattern correlation',
      'Isolated, reproducible simulation environments for exploit research',
    ],
  },
]

export const CHAKRAVYU_AGENTS: ChakravyuAgent[] = [
  {
    id: 'entropy-sentinel',
    name: 'Entropy & File Watcher',
    type: 'mech',
    role: 'Filesystem & Encryption Sensor',
    responsibility:
      'Monitors rapid file modification bursts, anomalous entropy shifts, and shadow-copy tampering across endpoints.',
    color: '#e07b39',
  },
  {
    id: 'behavior-correlator',
    name: 'Process Tree Correlator',
    type: 'hexagon',
    role: 'Behavioral Graph Agent',
    responsibility:
      'Links parent-child process anomalies, credential access attempts, and lateral execution chains in real time.',
    color: '#b8aea2',
  },
  {
    id: 'memory-analyst',
    name: 'Volatile Memory Triage',
    type: 'star',
    role: 'Forensic Inspection Agent',
    responsibility:
      'Captures and analyzes volatile process memory and injected payload artifacts before runtime state clears.',
    color: '#d9a04e',
  },
  {
    id: 'containment-enforcer',
    name: 'Automated Containment Guard',
    type: 'square',
    role: 'Endpoint Isolation Agent',
    responsibility:
      'Suspends malicious threads, revokes host network routes, and quarantines compromised endpoints automatically.',
    color: '#ece5db',
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'chakravyu',
    title: 'Chakravyu',
    category: 'Defense',
    orbState: 'working',
    status: 'Live',
    description:
      'Multi-agent ransomware monitoring hub providing real-time detection, behavioral analysis, volatile memory triage, and automated containment across monitored endpoints.',
    architecture:
      'Four coordinated agents handle filesystem entropy monitoring, process-tree correlation, memory inspection, and automated host isolation.',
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
    link: {
      href: 'https://chakravyu.sotanikai.in/',
      label: 'chakravyu.sotanikai.in',
    },
  },
  {
    id: 'aibrain',
    title: 'AiBrain',
    category: 'Ontology',
    orbState: 'connecting',
    status: 'Live',
    description:
      'Persistent cognitive memory, semantic ontology graph, and cross-agent coordination platform — enabling grounded recall, causal impact analysis, and shared state across autonomous agents.',
    architecture:
      'Typed entity ontology, temporal memory graph, semantic + lexical hybrid retrieval, and cross-agent handoff protocol.',
    tech: ['Ontology Graph', 'Causal Memory', 'RAG', 'Vector Search', 'Multi-Agent Sync'],
    link: {
      href: 'https://aibrain.disavowed913.in/',
      label: 'aibrain.disavowed913.in',
    },
  },
  {
    id: 'apex-fox',
    title: 'Apex Fox',
    category: 'Defense',
    orbState: 'solving',
    status: 'Active',
    description:
      'Self-learning, no-human-in-the-loop LLM firewall that autonomously detects and mitigates network threats in real time, eliminating reliance on static rule sets.',
    architecture:
      'Continuous packet inspection and Suricata/Zeek telemetry paired with local LLM policy synthesis over eBPF and nftables.',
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
    id: 'perseus',
    title: 'Perseus',
    category: 'Intelligence',
    orbState: 'searching',
    status: 'Active',
    description:
      'AI-powered geospatial intelligence platform for proactive defense, mapping real-time vessel, aircraft, and news-derived threats and correlating them against historical patterns.',
    architecture:
      'Streaming geospatial ingestion over PostGIS and Kafka with ML correlation models and live interactive map rendering.',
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
    category: 'Intelligence',
    orbState: 'searching',
    status: 'Active',
    description:
      'LLM-assisted dark web scraping and OSINT system that dynamically expands search scope from arbitrary user queries and extracts indicators of compromise (IOCs).',
    architecture:
      'Tor-routed adaptive crawler with LLM query expansion, proxy rotation, and structured IOC indexing.',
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
    category: 'Red-Team',
    orbState: 'working',
    status: 'Research',
    description:
      'Custom command-and-control (C2) framework built for red-team operations, featuring encrypted operator-implant communication and a modular payload architecture.',
    architecture:
      'Go-based operator server over mTLS/gRPC with malleable traffic profiles, encrypted channels, and cross-platform implant modules.',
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
    category: 'Range',
    orbState: 'composing',
    status: 'Live',
    description:
      'Isolated offensive security research range for testing exploits, defensive agents, and adversarial techniques inside reproducible virtualized environments.',
    architecture:
      'Provisioned with Proxmox, Terraform, Ansible, pfSense segmentation, and WireGuard/OpenVPN access tunnels.',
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
      label: 'labs.sotanikai.in',
    },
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
        detail: '10757209',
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
        detail: '437075840',
      },
      {
        name: 'ISO/IEC 27001:2022 Information Security Associate',
        issuer: 'Skillfront',
        detail: '95156658792412',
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
    name: 'Chakravyu',
    handle: 'chakravyu.sotanikai.in',
    href: 'https://chakravyu.sotanikai.in/',
  },
  {
    name: 'AiBrain',
    handle: 'aibrain.disavowed913.in',
    href: 'https://aibrain.disavowed913.in/',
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
