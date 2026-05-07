export const projects = [
  {
    id: 'transformer-circularity',
    title: 'Transformer Circularity System',
    subtitle: 'Blockchain-enabled asset lifecycle for transformer material recovery',
    description:
      'End-to-end traceability platform that tokenizes transformer components and tracks them across their recovery lifecycle on Hedera with smart-contract-enforced custody.',
    stack: ['Node.js', 'MySQL', 'Hedera Hashgraph', 'Solidity', 'Smart Contracts'],
    highlights: [
      'Immutable on-chain asset tracking across the recovery lifecycle',
      'Solidity smart contracts enforcing custody, transfer, and decommissioning',
      'Tokenized representation of transformer components for circularity reporting',
      'MySQL operational layer paired with on-chain proofs for hybrid auditability',
    ],
    accent: 'from-violet-500 via-fuchsia-500 to-cyan-400',
    links: { github: '#', demo: null },
    category: 'Blockchain · Enterprise',
  },
  {
    id: 'hearn',
    title: 'HEARN',
    subtitle: 'Hitachi Enterprise Asset-based Revenue Network',
    description:
      'Hybrid blockchain investment platform that tokenizes enterprise assets as NFTs and ERC-20 instruments, enabling staking, governance, and structured investor onboarding.',
    stack: ['Solidity', 'Hedera', 'ERC-20', 'NFTs', 'Web3', 'MySQL'],
    highlights: [
      'NFT-based tokenization of enterprise revenue assets',
      'Staking and on-chain governance for token holders',
      'Hybrid architecture bridging Hedera + EVM-compatible primitives',
      'KYC-aware investor onboarding tied to wallet identity',
    ],
    accent: 'from-fuchsia-500 via-violet-500 to-cyan-400',
    links: { github: '#', demo: null },
    category: 'Blockchain · Web3',
  },
  {
    id: 'oasis',
    title: 'OASIS',
    subtitle: 'Operational Alarms, Summaries & Spatial Insights Search',
    description:
      'Datacenter monitoring platform with real-time alarming, SLA tracking, and a 2D/3D spatial layer for thermal and power analytics across infrastructure.',
    stack: ['Node.js', 'Python', 'React.js', 'FastAPI', 'WebSocket', 'MySQL'],
    highlights: [
      'Real-time analytics with WebSocket-streamed telemetry',
      'SLA monitoring with rule-based alarm summarization',
      '2D and 3D infrastructure visualization for spatial context',
      'Thermal and power analysis surfaced as actionable insights',
    ],
    accent: 'from-emerald-400 via-cyan-400 to-violet-500',
    links: { github: '#', demo: null },
    category: 'Real-Time · AI Analytics',
  },
];
