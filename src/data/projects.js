export const projects = [
  {
    id: 'oasis',
    title: 'OASIS',
    subtitle: 'Operational Alarms, Summaries & Spatial Insights Search',
    description:
      'Datacenter monitoring and spatial intelligence platform — real-time alarming, SLA analytics, and 2D/3D infrastructure visualization for enterprise operations teams.',
    stack: ['Node.js', 'Python', 'React.js', 'FastAPI', 'WebSocket', 'MySQL'],
    highlights: [
      'WebSocket-streamed telemetry powering live monitoring dashboards',
      'Analytics pipelines detecting SLA violations and operational anomalies',
      '2D/3D infrastructure visualization for datacenter layouts and server racks',
      'Thermal and power analysis modules for energy efficiency insights',
    ],
    accent: 'from-emerald-400 via-cyan-400 to-violet-500',
    links: { github: null, demo: null },
    category: 'Real-Time · Analytics',
  },
  {
    id: 'transformer-circularity',
    title: 'Transformer Circularity System',
    subtitle: 'Enterprise asset lifecycle & material recovery platform',
    description:
      'End-to-end traceability platform for managing transformer component lifecycles — from active operation through dismantling and material recovery for reuse.',
    stack: ['Node.js', 'MySQL', 'REST APIs', 'Hedera Hashgraph', 'Solidity'],
    highlights: [
      'RESTful APIs integrating MySQL with distributed ledger for immutable asset records',
      'Material recovery system enabling transformer dismantling and component reuse',
      'Full lifecycle event tracking from manufacture through decommissioning',
      'Enterprise-grade auditability with hybrid on-chain and relational data layers',
    ],
    accent: 'from-violet-500 via-fuchsia-500 to-cyan-400',
    links: { github: null, demo: null },
    category: 'Enterprise · Asset Management',
  },
  {
    id: 'hearn',
    title: 'HEARN',
    subtitle: 'Hitachi Enterprise Asset-based Revenue Network',
    description:
      'Hybrid investment platform for oil field infrastructure — structured asset tokenization, investor onboarding workflows, and governance mechanisms on a scalable dual-storage architecture.',
    stack: ['Node.js', 'Solidity', 'Hedera', 'ERC-20', 'MySQL', 'Web3'],
    highlights: [
      'Dual-layer architecture: MySQL for fast transactional queries, distributed ledger for tamper-proof records',
      'ERC-20 Green Energy Token (GET) with staking and governance mechanics',
      'NFT minting and structured investor onboarding workflows',
      'KYC-aware access control tied to investor wallet identity',
    ],
    accent: 'from-fuchsia-500 via-violet-500 to-cyan-400',
    links: { github: null, demo: null },
    category: 'FinTech · Platform Architecture',
  },
];
