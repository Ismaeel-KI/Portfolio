import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'email-agent',
    title: 'AI Email & Meeting Assistant',
    description:
      'An agentic assistant built at the Flipr Labs Hackathon that triages inbound email, transcribes live meetings, and drafts follow-up actions. Orchestrated with LangGraph for stateful multi-step reasoning and Deepgram for low-latency speech-to-text.',
    tech: ['LangGraph', 'Deepgram', 'FastAPI', 'Python'],
    githubUrl: 'https://github.com/Ismaeel-KI',
    featured: true,
  },
  {
    id: 'labbuddy',
    title: 'LabBuddy — Smart Lab Record Generator',
    description:
      'An Android app that turns handwritten lab observations into formatted PDF lab records. Built with a FastAPI + SQLite backend for record storage and a custom PDF generation pipeline.',
    tech: ['FastAPI', 'SQLite', 'Android', 'Python'],
    githubUrl: 'https://github.com/Ismaeel-KI',
    featured: true,
  },
  {
    id: 'churn-prediction',
    title: 'Customer Churn Prediction Pipeline',
    description:
      'An end-to-end ML pipeline that cleans, engineers features from, and models customer behavior data to flag at-risk accounts, with evaluation across multiple classifiers.',
    tech: ['Scikit-learn', 'Pandas', 'NumPy', 'Python'],
    githubUrl: 'https://github.com/Ismaeel-KI',
  },
  {
    id: 'quantum-visualizer',
    title: 'Quantum Algorithm Visualizer',
    description:
      'A research-driven tool for visualizing qubit states and gate operations step by step, built to build intuition for variational and search-based quantum algorithms.',
    tech: ['Qiskit', 'Python', 'NumPy'],
    githubUrl: 'https://github.com/Ismaeel-KI',
  },
]
