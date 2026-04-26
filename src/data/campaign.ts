// 大陆结构总索引 — 汇总所有大陆，定义地图结构
import { foundationsWorlds, type World } from './foundations';

export interface ContinentPreviewWorld {
  id: string;
  title: string;
  subtitle: string;
}

export interface Continent {
  id: string;
  title: string;
  subtitle: string;
  unlocked: boolean;
  comingIn?: string;
  worlds: World[] | ContinentPreviewWorld[];
}

export const CAMPAIGN: { continents: Continent[] } = {
  continents: [
    {
      id: 'foundations',
      title: 'Foundations',
      subtitle: 'The syntax everyone needs',
      unlocked: true,
      worlds: foundationsWorlds,
    },
    {
      id: 'ml',
      title: 'Machine Learning',
      subtitle: 'From tensors to transformers',
      unlocked: false,
      comingIn: 'v0.4',
      worlds: [
        { id: 'w-ml-1', title: 'Linear Algebra for ML', subtitle: 'Tensors, norms, projections' },
        { id: 'w-ml-2', title: 'Probability & Statistics', subtitle: 'Distributions, expectations, inference' },
        { id: 'w-ml-3', title: 'Gradient Methods', subtitle: 'Backprop, SGD, optimizers' },
      ],
    },
    {
      id: 'quantum',
      title: 'Quantum Mechanics',
      subtitle: 'The language of the small',
      unlocked: false,
      comingIn: 'later',
      worlds: [
        { id: 'w-q-1', title: 'Dirac Notation', subtitle: 'Bras, kets, operators' },
        { id: 'w-q-2', title: 'Operators & Commutators', subtitle: 'Hamiltonians and observables' },
        { id: 'w-q-3', title: 'Wave Mechanics', subtitle: 'Schrödinger, Heisenberg, path integrals' },
      ],
    },
    {
      id: 'chemistry',
      title: 'Chemistry',
      subtitle: 'Structures and reactions',
      unlocked: false,
      comingIn: 'later',
      worlds: [
        { id: 'w-c-1', title: 'Chemical Formulas', subtitle: 'Subscripts, states, balancing' },
        { id: 'w-c-2', title: 'Reaction Arrows', subtitle: 'Equilibria, mechanisms, kinetics' },
        { id: 'w-c-3', title: 'Thermodynamics', subtitle: 'Enthalpy, entropy, free energy' },
      ],
    },
    {
      id: 'circuits',
      title: 'Electrical Circuits',
      subtitle: 'From Ohm to Maxwell',
      unlocked: false,
      comingIn: 'later',
      worlds: [
        { id: 'w-e-1', title: 'Circuit Laws', subtitle: 'Ohm, Kirchhoff, Thévenin' },
        { id: 'w-e-2', title: 'Signals & Transforms', subtitle: 'Laplace, Fourier, Z-transform' },
        { id: 'w-e-3', title: 'Electromagnetism', subtitle: 'Maxwell, fields, waves' },
      ],
    },
  ],
};
