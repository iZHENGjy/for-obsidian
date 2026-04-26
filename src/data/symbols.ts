// 左侧边栏符号速查数据

export interface SymbolItem {
  syntax: string;
  name: string;
}

export interface SymbolGroup {
  category: string;
  items: SymbolItem[];
}

export const SYMBOLS: Record<string, SymbolGroup[]> = {
  latex: [
    { category: 'Fractions & Roots', items: [
      { syntax: '\\frac{a}{b}', name: 'Fraction' },
      { syntax: '\\dfrac{a}{b}', name: 'Display fraction' },
      { syntax: '\\sqrt{x}', name: 'Square root' },
      { syntax: '\\sqrt[n]{x}', name: 'Nth root' },
      { syntax: '\\binom{n}{k}', name: 'Binomial' },
    ]},
    { category: 'Scripts', items: [
      { syntax: 'x^2', name: 'Superscript' },
      { syntax: 'x_i', name: 'Subscript' },
      { syntax: 'x^{2n+1}', name: 'Group super' },
      { syntax: 'x_{ij}', name: 'Group sub' },
    ]},
    { category: 'Sums & Integrals', items: [
      { syntax: '\\sum_{i=1}^{n}', name: 'Summation' },
      { syntax: '\\prod_{i=1}^{n}', name: 'Product' },
      { syntax: '\\int_a^b', name: 'Integral' },
      { syntax: '\\iint', name: 'Double integral' },
      { syntax: '\\oint', name: 'Contour integral' },
      { syntax: '\\lim_{x \\to 0}', name: 'Limit' },
    ]},
    { category: 'Greek Letters', items: [
      { syntax: '\\alpha', name: 'alpha' },
      { syntax: '\\beta', name: 'beta' },
      { syntax: '\\gamma', name: 'gamma' },
      { syntax: '\\delta', name: 'delta' },
      { syntax: '\\theta', name: 'theta' },
      { syntax: '\\lambda', name: 'lambda' },
      { syntax: '\\mu', name: 'mu' },
      { syntax: '\\pi', name: 'pi' },
      { syntax: '\\sigma', name: 'sigma' },
      { syntax: '\\phi', name: 'phi' },
      { syntax: '\\omega', name: 'omega' },
      { syntax: '\\Delta', name: 'Delta (cap)' },
      { syntax: '\\Omega', name: 'Omega (cap)' },
    ]},
    { category: 'Relations', items: [
      { syntax: '\\leq', name: 'Less or eq' },
      { syntax: '\\geq', name: 'Greater or eq' },
      { syntax: '\\neq', name: 'Not equal' },
      { syntax: '\\approx', name: 'Approx' },
      { syntax: '\\equiv', name: 'Equivalent' },
    ]},
    { category: 'Matrices', items: [
      { syntax: '\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}', name: 'Parentheses' },
      { syntax: '\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}', name: 'Brackets' },
      { syntax: '\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}', name: 'Determinant' },
    ]},
    { category: 'Vectors & Calculus', items: [
      { syntax: '\\vec{v}', name: 'Vector' },
      { syntax: '\\hat{x}', name: 'Unit vector' },
      { syntax: '\\nabla', name: 'Nabla' },
      { syntax: '\\partial', name: 'Partial' },
      { syntax: '\\infty', name: 'Infinity' },
    ]},
  ],
  mermaid: [
    { category: 'Chart Types', items: [
      { syntax: 'flowchart TD', name: 'Flowchart down' },
      { syntax: 'flowchart LR', name: 'Flowchart right' },
      { syntax: 'sequenceDiagram', name: 'Sequence' },
      { syntax: 'classDiagram', name: 'Class' },
      { syntax: 'stateDiagram-v2', name: 'State' },
      { syntax: 'erDiagram', name: 'ER' },
      { syntax: 'mindmap', name: 'Mind map' },
      { syntax: 'gantt', name: 'Gantt' },
      { syntax: 'pie', name: 'Pie chart' },
    ]},
    { category: 'Node Shapes', items: [
      { syntax: 'A[Square]', name: 'Rectangle' },
      { syntax: 'A(Round)', name: 'Rounded' },
      { syntax: 'A((Circle))', name: 'Circle' },
      { syntax: 'A{Diamond}', name: 'Decision' },
      { syntax: 'A[[Sub]]', name: 'Subprocess' },
      { syntax: 'A[(Database)]', name: 'Database' },
    ]},
    { category: 'Arrows', items: [
      { syntax: 'A --> B', name: 'Solid arrow' },
      { syntax: 'A --- B', name: 'No arrow' },
      { syntax: 'A -.-> B', name: 'Dotted' },
      { syntax: 'A ==> B', name: 'Thick' },
      { syntax: 'A -->|label| B', name: 'Labeled' },
    ]},
    { category: 'Sequence', items: [
      { syntax: 'A->>B: Message', name: 'Solid message' },
      { syntax: 'A-->>B: Reply', name: 'Dashed reply' },
      { syntax: 'Note over A: Note', name: 'Note' },
      { syntax: 'loop Loop', name: 'Loop block' },
    ]},
  ],
};
