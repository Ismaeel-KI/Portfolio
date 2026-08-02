import type { SkillCategory } from '@/types'

export const skillCategories: SkillCategory[] = [
  {
    category: 'Programming',
    skills: ['Python', 'Java', 'C++', 'TypeScript'],
  },
  {
    category: 'AI / ML',
    skills: ['LangChain', 'LangGraph', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy'],
  },
  {
    category: 'Backend',
    skills: ['FastAPI', 'Flask', 'REST APIs', 'SQL', 'SQLite'],
  },
  {
    category: 'Frontend',
    skills: ['React', 'Tailwind CSS', 'Node.js'],
  },
  {
    category: 'Quantum',
    skills: ['Qiskit', 'Linear Algebra', 'Quantum Algorithms'],
  },
  {
    category: 'Tools',
    skills: ['Git', 'Docker', 'Linux', 'Vercel'],
  },
]
