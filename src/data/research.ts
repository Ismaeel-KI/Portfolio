import type { Paper, ResearchInterest } from '@/types'

export const researchInterests: ResearchInterest[] = [
  {
    title: 'Quantum Algorithms',
    description: 'Search, optimization, and simulation algorithms that exploit superposition and entanglement for computational advantage.',
  },
  {
    title: 'Quantum Machine Learning',
    description: 'Hybrid classical-quantum models and the boundary conditions under which quantum circuits offer a learning advantage.',
  },
  {
    title: 'Variational Quantum Computing',
    description: 'Parameterized circuits trained with classical optimizers, and their application to near-term, noisy quantum hardware.',
  },
  {
    title: 'Quantum Information',
    description: 'The theory of entanglement, error correction, and information transfer that underlies reliable quantum computation.',
  },
]

export const readingList: Paper[] = [
  {
    title: 'Quantum Machine Learning',
    authors: 'Biamonte, J., Wittek, P., Pancotti, N., et al.',
    venue: 'Nature',
    year: '2017',
    url: 'https://www.nature.com/articles/nature23474',
  },
  {
    title: 'A variational eigenvalue solver on a photonic quantum processor',
    authors: 'Peruzzo, A., McClean, J., Shadbolt, P., et al.',
    venue: 'Nature Communications',
    year: '2014',
    url: 'https://www.nature.com/articles/ncomms5213',
  },
  {
    title: 'Quantum supremacy using a programmable superconducting processor',
    authors: 'Arute, F., Arya, K., Babbush, R., et al.',
    venue: 'Nature',
    year: '2019',
    url: 'https://www.nature.com/articles/s41586-019-1666-5',
  },
]
