// 右侧边栏快捷键数据

export interface ShortcutItem {
  label: string;
  key: string;
}

export interface ShortcutGroup {
  group: string;
  items: ShortcutItem[];
}

export const SHORTCUTS: ShortcutGroup[] = [
  { group: 'Navigation', items: [
    { label: 'Back to map', key: 'Esc × 2' },
    { label: 'Next exercise', key: '→' },
    { label: 'Previous', key: '←' },
    { label: 'Reset input', key: 'Esc' },
    { label: 'Skip exercise', key: 'Tab' },
  ]},
  { group: 'View', items: [
    { label: 'Toggle left panel', key: 'Ctrl+B' },
    { label: 'Toggle right panel', key: 'Ctrl+L' },
  ]},
  { group: 'Latex Suite (Obsidian)', items: [
    { label: 'Inline math', key: 'mk' },
    { label: 'Display math', key: 'dm' },
    { label: 'Fraction', key: '//' },
    { label: 'Square root', key: 'sq' },
    { label: 'Summation', key: 'sum' },
    { label: 'Integral', key: 'int' },
  ]},
];
