// 大陆 I · Foundations — 所有题目数据
// 每个章节 22 题：6 Warm-up + 10 Core + 4 Challenge + 2 Passage

export interface Exercise {
  title: string;
  content: string;
  passage?: boolean;
}

export interface Chapter {
  id: string;
  title: string;
  subtitle: string;
  targetCPM: number;
  boss: boolean;
  exercises: Exercise[];
}

export interface World {
  id: string;
  title: string;
  subtitle: string;
  mode: 'latex' | 'mermaid';
  chapters: Chapter[];
}

export const foundationsWorlds: World[] = [
  /* ═══════════ World 1 · LaTeX Fundamentals ═══════════ */
  {
    id: 'w1',
    title: 'LaTeX Fundamentals',
    subtitle: 'Build your foundation',
    mode: 'latex',
    chapters: [
      /* Chapter 1.1 — Fractions & Roots */
      {
        id: 'c1.1',
        title: 'Fractions & Roots',
        subtitle: 'The building blocks',
        targetCPM: 70,
        boss: false,
        exercises: [
          { title: 'Simple fraction',      content: '\\frac{a}{b}' },
          { title: 'One half',             content: '\\frac{1}{2}' },
          { title: 'Three quarters',       content: '\\frac{3}{4}' },
          { title: 'Square root',          content: '\\sqrt{x}' },
          { title: 'Root of nine',         content: '\\sqrt{9}' },
          { title: 'Display fraction',     content: '\\dfrac{x}{y}' },
          { title: 'Fraction of sum',      content: '\\frac{1}{x+1}' },
          { title: 'Sum over difference',  content: '\\frac{a+b}{c-d}' },
          { title: 'Pythagorean root',     content: '\\sqrt{x^2+y^2}' },
          { title: 'Cube root',            content: '\\sqrt[3]{8}' },
          { title: 'Nth root',             content: '\\sqrt[n]{x}' },
          { title: 'Root over fraction',   content: '\\frac{\\sqrt{a}}{b}' },
          { title: 'Polynomial fraction',  content: '\\dfrac{x^2-1}{x+1}' },
          { title: 'Gaussian coefficient', content: '\\frac{1}{\\sqrt{2\\pi}}' },
          { title: 'Golden ratio',         content: '\\frac{1+\\sqrt{5}}{2}' },
          { title: 'Harmonic term',        content: '\\frac{1}{n(n+1)}' },
          { title: 'Nested root',          content: '\\sqrt{\\frac{1-x}{1+x}}' },
          { title: 'Double fraction',      content: '\\dfrac{\\sqrt{a^2+b^2}}{\\sqrt{c^2+d^2}}' },
          { title: 'Recursive root',       content: '\\sqrt{\\sqrt{x}+\\sqrt{y}}' },
          { title: 'Relativistic factor',  content: '\\dfrac{1}{\\sqrt{1-\\frac{v^2}{c^2}}}' },
          {
            title: 'The Golden Ratio',
            passage: true,
            content: 'The golden ratio appears when a line is divided such that\nthe whole is to the larger part as the larger is to the smaller:\n\n$\\phi = \\frac{1+\\sqrt{5}}{2} \\approx 1.618$\n\nIts reciprocal satisfies $\\frac{1}{\\phi} = \\phi - 1$, a\ncurious identity unique to $\\phi$.'
          },
          {
            title: 'The Relativistic Factor',
            passage: true,
            content: 'In special relativity, the Lorentz factor governs how\ntime and length transform between frames:\n\n$\\gamma = \\dfrac{1}{\\sqrt{1-\\frac{v^2}{c^2}}}$\n\nAt low velocities $\\gamma \\approx 1$, but as $v \\to c$,\n$\\gamma \\to \\infty$, meaning no massive object reaches $c$.'
          }
        ]
      },

      /* Chapter 1.2 — Scripts */
      {
        id: 'c1.2',
        title: 'Scripts',
        subtitle: 'Superscripts and subscripts',
        targetCPM: 75,
        boss: false,
        exercises: [
          { title: 'Squared',              content: 'x^2' },
          { title: 'Cubed',                content: 'x^3' },
          { title: 'Index i',              content: 'x_i' },
          { title: 'Index n',              content: 'x_n' },
          { title: 'Negative power',       content: 'x^{-1}' },
          { title: 'Power n',              content: 'x^n' },
          { title: 'Group exponent',       content: 'x^{2n+1}' },
          { title: 'Matrix index',         content: 'a_{ij}' },
          { title: 'Complex exponential',  content: 'e^{ikx}' },
          { title: 'Sum of squares',       content: 'x_1^2 + x_2^2' },
          { title: 'First derivative',     content: "f'(x)" },
          { title: 'Squared plus one',     content: 'x^2 + 1' },
          { title: 'Polynomial',           content: 'ax^2 + bx + c' },
          { title: 'Exponential decay',    content: 'e^{-\\lambda t}' },
          { title: 'Nth derivative',       content: 'f^{(n)}(x)' },
          { title: 'Index pair',           content: 'a_{i,j}' },
          { title: 'Sum with bounds',      content: '\\sum_{i=1}^{n}' },
          { title: 'Double index power',   content: 'a_{i,j}^{k+1}' },
          { title: 'Nested exponents',     content: 'e^{x^{2}}' },
          { title: 'Tower of powers',      content: 'x^{y^{z}}' },
          {
            title: 'Polynomial Form',
            passage: true,
            content: 'A general quadratic polynomial in one variable\ntakes the form:\n\n$p(x) = ax^2 + bx + c$\n\nIts coefficients $a$, $b$, and $c$ determine both\nthe shape of the parabola and the position of\nits roots $x_1$ and $x_2$.'
          },
          {
            title: 'Exponential Decay',
            passage: true,
            content: 'Radioactive nuclei decay according to an exponential law.\nIf $N_0$ is the initial count, then at time $t$:\n\n$N(t) = N_0 \\, e^{-\\lambda t}$\n\nThe half-life $t_{1/2}$ satisfies $N(t_{1/2}) = N_0 / 2$,\ngiving $t_{1/2} = \\frac{\\ln 2}{\\lambda}$.'
          }
        ]
      },

      /* Chapter 1.3 — Greek Letters */
      {
        id: 'c1.3',
        title: 'Greek Letters',
        subtitle: 'Alpha, beta, gamma...',
        targetCPM: 65,
        boss: false,
        exercises: [
          { title: 'Alpha',                content: '\\alpha' },
          { title: 'Beta',                 content: '\\beta' },
          { title: 'Gamma',                content: '\\gamma' },
          { title: 'Delta',                content: '\\delta' },
          { title: 'Theta',                content: '\\theta' },
          { title: 'Pi',                   content: '\\pi' },
          { title: 'Lambda times x',       content: '\\lambda x' },
          { title: 'Sigma squared',        content: '\\sigma^2' },
          { title: 'Mu plus minus sigma',  content: '\\mu \\pm \\sigma' },
          { title: 'Theta plus phi',       content: '\\theta + \\phi' },
          { title: 'Omega',                content: '\\omega' },
          { title: 'Capital Delta',        content: '\\Delta' },
          { title: 'Capital Omega',        content: '\\Omega' },
          { title: 'Alpha beta gamma',     content: '\\alpha\\beta\\gamma' },
          { title: 'Pi over two',          content: '\\frac{\\pi}{2}' },
          { title: 'Sum of angles',        content: '\\alpha + \\beta + \\gamma' },
          { title: 'Uncertainty',          content: '\\Delta x \\, \\Delta p' },
          { title: 'Gamma function',       content: '\\Gamma(n+1) = n!' },
          { title: 'Sigma mu formula',     content: '\\sigma^2 = E[(X-\\mu)^2]' },
          { title: 'Epsilon delta',        content: '\\forall \\epsilon > 0, \\exists \\delta > 0' },
          {
            title: 'The Normal Distribution',
            passage: true,
            content: 'The normal distribution is fully characterised by\ntwo parameters: its mean $\\mu$ and its standard\ndeviation $\\sigma$. Its density is:\n\n$f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} \\, e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$\n\nWithin $\\mu \\pm \\sigma$ lies about 68\\% of the\nprobability mass.'
          },
          {
            title: 'Heisenberg Uncertainty',
            passage: true,
            content: "Heisenberg's uncertainty principle places a lower bound\non the product of positional and momentum spreads:\n\n$\\Delta x \\, \\Delta p \\geq \\frac{\\hbar}{2}$\n\nHere $\\hbar$ denotes the reduced Planck constant.\nThe inequality is saturated by Gaussian states."
          }
        ]
      },

      /* Chapter 1.4 — Classic Formulas (BOSS) */
      {
        id: 'c1.4',
        title: 'Classic Formulas',
        subtitle: 'Equations worth memorising',
        targetCPM: 80,
        boss: true,
        exercises: [
          { title: 'Pythagorean',          content: 'a^2 + b^2 = c^2' },
          { title: 'Mass-energy',          content: 'E = mc^2' },
          { title: 'Euler identity',       content: 'e^{i\\pi} + 1 = 0' },
          { title: 'Circle area',          content: 'A = \\pi r^2' },
          { title: 'Sphere volume',        content: 'V = \\frac{4}{3}\\pi r^3' },
          { title: 'Force',                content: 'F = ma' },
          { title: 'Quadratic formula',    content: 'x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}' },
          { title: 'Binomial coefficient', content: '\\binom{n}{k} = \\frac{n!}{k!(n-k)!}' },
          { title: 'Sinc limit',           content: '\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1' },
          { title: 'Arithmetic series',    content: '\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}' },
          { title: 'Geometric series',     content: '\\sum_{n=0}^{\\infty} x^n = \\frac{1}{1-x}' },
          { title: 'Harmonic sum',         content: 'H_n = \\sum_{k=1}^{n} \\frac{1}{k}' },
          { title: "Euler's formula",      content: 'e^{i\\theta} = \\cos\\theta + i\\sin\\theta' },
          { title: 'Trig identity',        content: '\\sin^2\\theta + \\cos^2\\theta = 1' },
          { title: "de Moivre's",          content: '(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta' },
          { title: 'Golden equation',      content: '\\phi^2 = \\phi + 1' },
          { title: 'Gaussian integral',    content: '\\int_0^\\infty e^{-x^2} dx = \\frac{\\sqrt{\\pi}}{2}' },
          { title: 'Taylor series',        content: 'f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!}(x-a)^n' },
          { title: 'Basel problem',        content: '\\sum_{n=1}^{\\infty} \\frac{1}{n^2} = \\frac{\\pi^2}{6}' },
          { title: 'Stirling formula',     content: 'n! \\sim \\sqrt{2\\pi n} \\left(\\frac{n}{e}\\right)^n' },
          {
            title: 'The Quadratic Story',
            passage: true,
            content: 'The quadratic formula gives the roots of any\npolynomial $ax^2 + bx + c = 0$ with $a \\neq 0$:\n\n$x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$\n\nThe discriminant $\\Delta = b^2 - 4ac$ determines\nthe nature of the roots. When $\\Delta > 0$ there\nare two distinct real roots; when $\\Delta = 0$\nthere is one repeated root; when $\\Delta < 0$\nthere are two complex conjugate roots.'
          },
          {
            title: "Euler's Identity",
            passage: true,
            content: "Euler's identity unites five of the most fundamental\nconstants of mathematics in a single equation:\n\n$e^{i\\pi} + 1 = 0$\n\nIt follows directly from Euler's formula\n$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ by setting\n$\\theta = \\pi$. The result is often called the\nmost beautiful equation in mathematics."
          }
        ]
      }
    ]
  },

  /* ═══════════ World 2 · LaTeX Advanced ═══════════ */
  {
    id: 'w2',
    title: 'LaTeX Advanced',
    subtitle: 'Higher mathematics',
    mode: 'latex',
    chapters: [
      /* Chapter 2.1 — Sums & Integrals */
      {
        id: 'c2.1',
        title: 'Sums & Integrals',
        subtitle: 'Big operators in action',
        targetCPM: 75,
        boss: false,
        exercises: [
          { title: 'Basic sum',            content: '\\sum_{i=1}^{n} i' },
          { title: 'Basic product',        content: '\\prod_{i=1}^{n} i' },
          { title: 'Basic integral',       content: '\\int f(x) \\, dx' },
          { title: 'Definite integral',    content: '\\int_a^b f(x) \\, dx' },
          { title: 'Integral of one',      content: '\\int dx = x + C' },
          { title: 'Integral of x',        content: '\\int x \\, dx' },
          { title: 'Sum of squares',       content: '\\sum_{i=1}^{n} i^2' },
          { title: 'Sum of cubes',         content: '\\sum_{i=1}^{n} i^3' },
          { title: 'Infinite product',     content: '\\prod_{i=1}^{\\infty} p_i' },
          { title: 'Improper integral',    content: '\\int_0^\\infty e^{-x} \\, dx' },
          { title: 'Double integral',      content: '\\iint_D f(x,y) \\, dA' },
          { title: 'Triple integral',      content: '\\iiint_V \\rho \\, dV' },
          { title: 'Contour integral',     content: '\\oint_C F \\cdot dr' },
          { title: 'Integration by parts', content: '\\int u \\, dv = uv - \\int v \\, du' },
          { title: 'Sum over set',         content: '\\sum_{x \\in S} f(x)' },
          { title: 'Limit of sum',         content: '\\lim_{n \\to \\infty} \\sum_{i=1}^{n} a_i' },
          { title: 'Nested sum',           content: '\\sum_{i=1}^n \\sum_{j=1}^n a_{ij}' },
          { title: 'Gradient integral',    content: '\\int_\\gamma \\nabla f \\cdot d\\vec{r}' },
          { title: 'Fourier coefficient',  content: 'a_n = \\frac{1}{\\pi} \\int_{-\\pi}^{\\pi} f(x) \\cos(nx) \\, dx' },
          { title: 'Laplace transform',    content: '\\mathcal{L}\\{f\\}(s) = \\int_0^\\infty e^{-st} f(t) \\, dt' },
          {
            title: 'Integration by Parts',
            passage: true,
            content: 'Integration by parts follows from the product rule of\ndifferentiation. With $u = u(x)$ and $v = v(x)$:\n\n$\\int u \\, dv = uv - \\int v \\, du$\n\nFor example, with $u = x$ and $dv = e^x dx$:\n\n$\\int x \\, e^x \\, dx = x e^x - \\int e^x \\, dx = (x-1) e^x + C$'
          },
          {
            title: 'The Arithmetic Series',
            passage: true,
            content: 'The sum of the first $n$ positive integers admits a\nremarkably clean closed form:\n\n$\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}$\n\nThe same trick gives sums of higher powers, such as:\n\n$\\sum_{i=1}^{n} i^2 = \\frac{n(n+1)(2n+1)}{6}$'
          }
        ]
      },

      /* Chapter 2.2 — Matrices & Vectors */
      {
        id: 'c2.2',
        title: 'Matrices & Vectors',
        subtitle: 'Linear algebra notation',
        targetCPM: 70,
        boss: false,
        exercises: [
          { title: 'Vector v',             content: '\\vec{v}' },
          { title: 'Unit vector',          content: '\\hat{n}' },
          { title: 'Vector a',             content: '\\vec{a}' },
          { title: 'Norm',                 content: '\\|v\\|' },
          { title: 'Transpose',            content: 'A^T' },
          { title: 'Inverse',              content: 'A^{-1}' },
          { title: 'Column vector',        content: '\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}' },
          { title: 'Row vector',           content: '\\begin{pmatrix} a & b & c \\end{pmatrix}' },
          { title: '2x2 parentheses',      content: '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}' },
          { title: '2x2 brackets',         content: '\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}' },
          { title: 'Determinant bars',     content: '\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}' },
          { title: 'Dot product',          content: '\\vec{a} \\cdot \\vec{b}' },
          { title: 'Cross product',        content: '\\vec{a} \\times \\vec{b}' },
          { title: 'Matrix product',       content: 'AB = C' },
          { title: 'Identity equation',    content: 'A A^{-1} = I' },
          { title: 'Trace',                content: '\\operatorname{tr}(A)' },
          { title: '3x3 matrix',           content: '\\begin{pmatrix} a_{11} & a_{12} & a_{13} \\\\ a_{21} & a_{22} & a_{23} \\\\ a_{31} & a_{32} & a_{33} \\end{pmatrix}' },
          { title: 'Eigenvalue equation',  content: 'A\\vec{v} = \\lambda\\vec{v}' },
          { title: 'Determinant formula',  content: '\\det(A) = \\sum_\\sigma \\operatorname{sgn}(\\sigma) \\prod_i a_{i,\\sigma(i)}' },
          { title: 'Quadratic form',       content: '\\vec{x}^T A \\vec{x}' },
          {
            title: 'The Eigenvalue Problem',
            passage: true,
            content: 'For a square matrix $A$, a non-zero vector $\\vec{v}$\nis an eigenvector if it satisfies:\n\n$A\\vec{v} = \\lambda\\vec{v}$\n\nfor some scalar $\\lambda$, the eigenvalue. Eigenvalues\nare roots of the characteristic polynomial:\n\n$\\det(A - \\lambda I) = 0$'
          },
          {
            title: 'Rotation in the Plane',
            passage: true,
            content: 'A counter-clockwise rotation by angle $\\theta$ in $\\mathbb{R}^2$\nis represented by the matrix:\n\n$R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$\n\nOne checks $R_\\theta R_\\phi = R_{\\theta+\\phi}$ and\n$R_\\theta^T = R_{-\\theta} = R_\\theta^{-1}$.'
          }
        ]
      },

      /* Chapter 2.3 — Calculus & Inequalities (BOSS) */
      {
        id: 'c2.3',
        title: 'Calculus & Inequalities',
        subtitle: 'The heavy machinery',
        targetCPM: 85,
        boss: true,
        exercises: [
          { title: 'Derivative',           content: '\\frac{dy}{dx}' },
          { title: 'Second derivative',    content: '\\frac{d^2 y}{dx^2}' },
          { title: 'Partial',              content: '\\frac{\\partial f}{\\partial x}' },
          { title: 'Nabla f',              content: '\\nabla f' },
          { title: 'Less than or equal',   content: 'a \\leq b' },
          { title: 'Greater than or equal',content: 'a \\geq b' },
          { title: 'Chain rule',           content: '\\frac{df}{dx} = \\frac{df}{du} \\frac{du}{dx}' },
          { title: 'Product rule',         content: '(fg)\\,\' = f\\,\'g + fg\\,\'' },
          { title: 'Quotient rule',        content: "\\left(\\frac{f}{g}\\right)' = \\frac{f'g - fg'}{g^2}" },
          { title: 'Mixed partial',        content: '\\frac{\\partial^2 f}{\\partial x \\partial y}' },
          { title: 'Divergence',           content: '\\nabla \\cdot \\vec{F}' },
          { title: 'Curl',                 content: '\\nabla \\times \\vec{F}' },
          { title: 'Laplacian',            content: '\\nabla^2 f' },
          { title: 'Triangle inequality',  content: '|a+b| \\leq |a| + |b|' },
          { title: 'AM-GM inequality',     content: '\\frac{a+b}{2} \\geq \\sqrt{ab}' },
          { title: 'Cauchy-Schwarz',       content: '|\\langle u, v \\rangle| \\leq \\|u\\| \\, \\|v\\|' },
          { title: 'Green theorem',        content: '\\oint_C P \\, dx + Q \\, dy = \\iint_D \\left( \\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} \\right) dA' },
          { title: 'Fourier transform',    content: '\\hat{f}(\\xi) = \\int_{-\\infty}^{\\infty} f(x) e^{-2\\pi i x \\xi} \\, dx' },
          { title: 'Stokes theorem',       content: '\\iint_S (\\nabla \\times \\vec{F}) \\cdot d\\vec{S} = \\oint_{\\partial S} \\vec{F} \\cdot d\\vec{r}' },
          { title: 'Divergence theorem',   content: '\\iiint_V (\\nabla \\cdot \\vec{F}) \\, dV = \\oiint_{\\partial V} \\vec{F} \\cdot d\\vec{S}' },
          {
            title: 'The Chain Rule',
            passage: true,
            content: 'If $y$ depends on $u$ and $u$ on $x$, then the rate\nof change of $y$ with respect to $x$ is the product\nof the intermediate rates:\n\n$\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}$\n\nIn multiple variables it generalises to a sum over\nall intermediate variables, weighted by partial\nderivatives.'
          },
          {
            title: "Green's Theorem",
            passage: true,
            content: "Green's theorem relates a line integral around a\nsimple closed curve $C$ to a double integral over\nthe region $D$ it encloses:\n\n$\\oint_C P \\, dx + Q \\, dy = \\iint_D \\left( \\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} \\right) dA$\n\nIt is a two-dimensional instance of the more\ngeneral Stokes' theorem."
          }
        ]
      }
    ]
  },

  /* ═══════════ World 3 · Mermaid Diagrams ═══════════ */
  {
    id: 'w3',
    title: 'Mermaid Diagrams',
    subtitle: 'Visual thinking in code',
    mode: 'mermaid',
    chapters: [
      /* Chapter 3.1 — Flowcharts */
      {
        id: 'c3.1',
        title: 'Flowcharts',
        subtitle: 'From simple to branching',
        targetCPM: 90,
        boss: false,
        exercises: [
          { title: 'Two nodes',            content: 'flowchart TD\n  A --> B' },
          { title: 'Two labeled nodes',    content: 'flowchart LR\n  A[Start] --> B[End]' },
          { title: 'Three linear',         content: 'flowchart LR\n  A --> B --> C' },
          { title: 'Round node',           content: 'flowchart TD\n  A(Start) --> B[Next]' },
          { title: 'Circle node',          content: 'flowchart TD\n  A((Start)) --> B[Next]' },
          { title: 'Decision',             content: 'flowchart TD\n  A{Check} --> B[OK]' },
          { title: 'Three-step pipeline',  content: 'flowchart LR\n  A[Input] --> B[Process] --> C[Output]' },
          { title: 'Yes/No branch',        content: 'flowchart TD\n  A{Valid?} -->|Yes| B[Save]\n  A -->|No| C[Reject]' },
          { title: 'Subroutine',           content: 'flowchart LR\n  A[Main] --> B[[Sub]]\n  B --> C[Return]' },
          { title: 'Database node',        content: 'flowchart LR\n  A[App] --> B[(DB)]' },
          { title: 'Thick arrow',          content: 'flowchart LR\n  A[Request] ==> B[Server]' },
          { title: 'Dotted arrow',         content: 'flowchart LR\n  A[User] -.-> B[Cache]' },
          { title: 'No-arrow link',        content: 'flowchart LR\n  A --- B' },
          { title: 'Multi-branch',         content: 'flowchart TD\n  A{Status} -->|OK| B[Save]\n  A -->|Fail| C[Retry]\n  A -->|Error| D[Log]' },
          { title: 'Five-step pipeline',   content: 'flowchart LR\n  A --> B --> C --> D --> E' },
          { title: 'Convergence',          content: 'flowchart TD\n  A --> C\n  B --> C\n  C --> D' },
          { title: 'Auth flow',            content: 'flowchart TD\n  A[Request] --> B{Authenticated?}\n  B -->|Yes| C[Check Perm]\n  B -->|No| D[401]\n  C --> E[Process]' },
          { title: 'Retry loop',           content: 'flowchart TD\n  A[Start] --> B[Try]\n  B --> C{Success?}\n  C -->|Yes| D[End]\n  C -->|No| B' },
          { title: 'Pipeline with error',  content: 'flowchart LR\n  A[Load] --> B[Parse]\n  B --> C{Valid?}\n  C -->|Yes| D[Save]\n  C -->|No| E[Log]\n  D --> F[Done]' },
          { title: 'Complex dispatch',     content: 'flowchart TD\n  A[Event] --> B{Type}\n  B -->|Click| C[Handler1]\n  B -->|Hover| D[Handler2]\n  B -->|Drag| E[Handler3]\n  C --> F[Render]\n  D --> F\n  E --> F' },
          {
            title: 'Request Lifecycle',
            passage: true,
            content: 'flowchart TD\n  A[Client] --> B{Auth?}\n  B -->|Yes| C[Permissions]\n  B -->|No| D[401 Error]\n  C --> E{Has Access?}\n  E -->|Yes| F[Process]\n  E -->|No| G[403 Error]\n  F --> H[(Database)]\n  H --> I[Response]\n  D --> I\n  G --> I'
          },
          {
            title: 'Deployment Pipeline',
            passage: true,
            content: 'flowchart LR\n  A[Commit] --> B[Build]\n  B --> C{Tests Pass?}\n  C -->|No| D[Notify Dev]\n  C -->|Yes| E[Stage]\n  E --> F{Smoke OK?}\n  F -->|No| D\n  F -->|Yes| G[Deploy Prod]\n  G --> H[Monitor]'
          }
        ]
      },

      /* Chapter 3.2 — Sequence & Class */
      {
        id: 'c3.2',
        title: 'Sequence & Class',
        subtitle: 'Interactions and structure',
        targetCPM: 85,
        boss: false,
        exercises: [
          { title: 'Simple call',          content: 'sequenceDiagram\n  A->>B: Hello' },
          { title: 'Dashed reply',         content: 'sequenceDiagram\n  A-->>B: Reply' },
          { title: 'Basic class',          content: 'classDiagram\n  class Animal' },
          { title: 'Two classes',          content: 'classDiagram\n  class Dog\n  class Cat' },
          { title: 'Inheritance',          content: 'classDiagram\n  Animal <|-- Dog' },
          { title: 'Composition',          content: 'classDiagram\n  Car *-- Engine' },
          { title: 'Request-response',     content: 'sequenceDiagram\n  Client->>Server: GET /users\n  Server-->>Client: 200 OK' },
          { title: 'Three parties',        content: 'sequenceDiagram\n  A->>B: Hi\n  B->>C: Relay\n  C-->>A: Reply' },
          { title: 'Note overlay',         content: 'sequenceDiagram\n  A->>B: Sync\n  Note over A,B: Handshake' },
          { title: 'Loop block',           content: 'sequenceDiagram\n  loop Poll\n    A->>B: Check\n    B-->>A: Status\n  end' },
          { title: 'Alt block',            content: 'sequenceDiagram\n  A->>B: Request\n  alt Success\n    B-->>A: 200\n  else Failure\n    B-->>A: 500\n  end' },
          { title: 'Activation',           content: 'sequenceDiagram\n  A->>+B: Call\n  B-->>-A: Return' },
          { title: 'Class with field',     content: 'classDiagram\n  class User {\n    +String name\n    +int age\n  }' },
          { title: 'Class with method',    content: 'classDiagram\n  class Dog {\n    +bark()\n    +fetch()\n  }' },
          { title: 'Multiplicity',         content: 'classDiagram\n  User "1" --> "*" Order' },
          { title: 'Aggregation',          content: 'classDiagram\n  Team o-- Player' },
          { title: 'Full auth sequence',   content: 'sequenceDiagram\n  Client->>Auth: credentials\n  Auth->>DB: verify\n  DB-->>Auth: user record\n  Auth-->>Client: token\n  Client->>API: request+token\n  API-->>Client: data' },
          { title: 'Class hierarchy',      content: 'classDiagram\n  Animal <|-- Mammal\n  Mammal <|-- Dog\n  Mammal <|-- Cat\n  class Animal {\n    +move()\n  }' },
          { title: 'Conditional sequence', content: 'sequenceDiagram\n  User->>Cache: get(key)\n  alt cached\n    Cache-->>User: value\n  else miss\n    Cache->>DB: fetch(key)\n    DB-->>Cache: value\n    Cache-->>User: value\n  end' },
          { title: 'Rich class',           content: 'classDiagram\n  class Account {\n    -String id\n    -double balance\n    +deposit(amount)\n    +withdraw(amount)\n    +getBalance() double\n  }' },
          {
            title: 'OAuth Handshake',
            passage: true,
            content: 'sequenceDiagram\n  User->>App: Open login\n  App->>Provider: Redirect + state\n  User->>Provider: Enter credentials\n  Provider-->>User: Consent screen\n  User->>Provider: Approve\n  Provider->>App: code + state\n  App->>Provider: Exchange code\n  Provider-->>App: access_token\n  App-->>User: Logged in'
          },
          {
            title: 'Domain Model',
            passage: true,
            content: 'classDiagram\n  class Customer {\n    +String id\n    +String email\n    +placeOrder()\n  }\n  class Order {\n    +String id\n    +Date placedAt\n    +addItem(product)\n    +total() double\n  }\n  class Product {\n    +String sku\n    +double price\n  }\n  Customer "1" --> "*" Order\n  Order "*" --> "*" Product'
          }
        ]
      },

      /* Chapter 3.3 — Advanced Diagrams (BOSS) */
      {
        id: 'c3.3',
        title: 'Advanced Diagrams',
        subtitle: 'State, ER, and beyond',
        targetCPM: 95,
        boss: true,
        exercises: [
          { title: 'State start',          content: 'stateDiagram-v2\n  [*] --> Idle' },
          { title: 'State transition',     content: 'stateDiagram-v2\n  Idle --> Running' },
          { title: 'ER basic',             content: 'erDiagram\n  USER ||--o{ ORDER : places' },
          { title: 'Mind map root',        content: 'mindmap\n  root((Topic))' },
          { title: 'Pie basic',            content: 'pie\n  "A" : 60\n  "B" : 40' },
          { title: 'Gantt title',          content: 'gantt\n  title Project' },
          { title: 'State three-step',     content: 'stateDiagram-v2\n  [*] --> Idle\n  Idle --> Running\n  Running --> [*]' },
          { title: 'State loop',           content: 'stateDiagram-v2\n  [*] --> Idle\n  Idle --> Active\n  Active --> Idle\n  Active --> [*]' },
          { title: 'ER three entities',    content: 'erDiagram\n  USER ||--o{ ORDER : places\n  ORDER ||--|{ ITEM : contains' },
          { title: 'ER with attributes',   content: 'erDiagram\n  USER {\n    string name\n    string email\n  }' },
          { title: 'Mind map nested',      content: 'mindmap\n  root((Topic))\n    Branch1\n      Leaf1\n      Leaf2\n    Branch2' },
          { title: 'Gantt task',           content: 'gantt\n  title Project\n  Task1 :a, 2024-01-01, 7d' },
          { title: 'Pie with title',       content: 'pie\n  title Votes\n  "A" : 40\n  "B" : 35\n  "C" : 25' },
          { title: 'Journey basic',        content: 'journey\n  title My Day\n  section Work\n    Coffee: 5: Me' },
          { title: 'Quadrant basic',       content: 'quadrantChart\n  title Priority\n  x-axis Low --> High\n  y-axis Low --> High' },
          { title: 'Timeline basic',       content: 'timeline\n  title History\n  2020 : Event A\n  2021 : Event B' },
          { title: 'Rich state machine',   content: 'stateDiagram-v2\n  [*] --> Pending\n  Pending --> Active: start\n  Active --> Paused: pause\n  Paused --> Active: resume\n  Active --> Done: finish\n  Done --> [*]' },
          { title: 'Full ER model',        content: 'erDiagram\n  CUSTOMER ||--o{ ORDER : places\n  ORDER ||--|{ LINE_ITEM : contains\n  PRODUCT ||--o{ LINE_ITEM : appears_in\n  CATEGORY ||--o{ PRODUCT : groups' },
          { title: 'Multi-phase gantt',    content: 'gantt\n  title Release Plan\n  section Design\n    Research :a, 2024-01-01, 14d\n    Mockups  :b, after a, 10d\n  section Build\n    API      :c, after b, 20d\n    UI       :d, after b, 25d' },
          { title: 'Complex mindmap',      content: 'mindmap\n  root((Project))\n    Frontend\n      React\n      CSS\n    Backend\n      API\n      Database\n    DevOps\n      CI/CD\n      Monitoring' },
          {
            title: 'Order State Machine',
            passage: true,
            content: 'stateDiagram-v2\n  [*] --> Pending\n  Pending --> Paid: payment_received\n  Pending --> Cancelled: cancel\n  Paid --> Shipped: dispatch\n  Shipped --> Delivered: confirm\n  Delivered --> [*]\n  Paid --> Refunded: refund\n  Refunded --> [*]\n  Cancelled --> [*]'
          },
          {
            title: 'E-commerce Schema',
            passage: true,
            content: 'erDiagram\n  CUSTOMER ||--o{ ORDER : places\n  ORDER ||--|{ LINE_ITEM : contains\n  PRODUCT ||--o{ LINE_ITEM : appears_in\n  CATEGORY ||--o{ PRODUCT : groups\n  CUSTOMER {\n    string id\n    string email\n    date joined\n  }\n  ORDER {\n    string id\n    date placed\n    float total\n  }'
          }
        ]
      }
    ]
  }
];
