import {
  Code2,
  Server,
  Database,
  Cloud,
  Brain,
  Boxes,
  Wrench,
  Languages,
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
    skills: ['JavaScript', 'TypeScript', 'Python'],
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
    skills: ['AWS EC2', 'Deployment', 'Performance Optimization', 'API Integration'],
  },
  {
    id: 'ai',
    title: 'AI / LLM',
    icon: Brain,
    accent: 'from-violet-500 to-cyan-400',
    skills: ['OpenAI API', 'Ollama', 'AI Automation'],
  },
  {
    id: 'blockchain',
    title: 'Blockchain',
    icon: Boxes,
    accent: 'from-fuchsia-500 to-violet-500',
    skills: ['Solidity', 'Hedera Hashgraph', 'ERC-20', 'NFTs', 'Smart Contracts'],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: Wrench,
    accent: 'from-emerald-400 to-violet-500',
    skills: ['Git', 'GitHub', 'Postman', 'MySQL Workbench', 'MongoDB Compass'],
  },
];
