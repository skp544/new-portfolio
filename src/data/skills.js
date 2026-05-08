import {
  Code2,
  Server,
  Database,
  Cloud,
  Brain,
  Wrench,
  Languages,
  Cpu,
} from 'lucide-react';

export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: Code2,
    accent: 'from-violet-500 to-fuchsia-500',
    skills: ['React.js', 'React Native', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: Server,
    accent: 'from-fuchsia-500 to-cyan-400',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'WebSockets'],
  },
  {
    id: 'languages',
    title: 'Languages',
    icon: Languages,
    accent: 'from-cyan-400 to-emerald-400',
    skills: ['JavaScript', 'TypeScript', 'Python', 'HTML5', 'CSS3'],
  },
  {
    id: 'database',
    title: 'Databases',
    icon: Database,
    accent: 'from-emerald-400 to-cyan-400',
    skills: ['MySQL', 'MongoDB'],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    icon: Cloud,
    accent: 'from-cyan-400 to-violet-500',
    skills: ['AWS EC2', 'Server Deployment', 'API Integration', 'Performance Optimization'],
  },
  {
    id: 'ai',
    title: 'AI / LLM',
    icon: Brain,
    accent: 'from-violet-500 to-cyan-400',
    skills: ['OpenAI API', 'Ollama (Local LLMs)', 'AI Automation', 'ML Integration'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: Wrench,
    accent: 'from-emerald-400 to-violet-500',
    skills: ['Git', 'GitHub', 'Postman', 'MySQL Workbench', 'PgAdmin', 'MongoDB Compass'],
  },
  {
    id: 'distributed',
    title: 'Distributed Systems',
    icon: Cpu,
    accent: 'from-fuchsia-500 to-violet-500',
    skills: ['Hedera Hashgraph', 'Smart Contracts', 'Solidity', 'ERC-20', 'Web3'],
  },
];
