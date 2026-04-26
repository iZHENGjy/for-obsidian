// 浮动按键提示数据 — 鼠标悬停在特殊字符上时显示键位

export interface KeyHint {
  name: string;
  keys: string;
}

export const KEY_HINTS: Record<string, KeyHint> = {
  '\\': { name: 'Backslash', keys: 'Right of ]' },
  '{':  { name: 'Left brace', keys: 'Shift + [' },
  '}':  { name: 'Right brace', keys: 'Shift + ]' },
  '^':  { name: 'Caret', keys: 'Shift + 6' },
  '_':  { name: 'Underscore', keys: 'Shift + -' },
  '$':  { name: 'Dollar', keys: 'Shift + 4' },
  '&':  { name: 'Ampersand', keys: 'Shift + 7' },
  '|':  { name: 'Pipe', keys: 'Shift + \\' },
  '~':  { name: 'Tilde', keys: 'Shift + `' },
  '@':  { name: 'At', keys: 'Shift + 2' },
  '#':  { name: 'Hash', keys: 'Shift + 3' },
  '%':  { name: 'Percent', keys: 'Shift + 5' },
  '*':  { name: 'Asterisk', keys: 'Shift + 8' },
  '<':  { name: 'Less than', keys: 'Shift + ,' },
  '>':  { name: 'Greater than', keys: 'Shift + .' },
  '(':  { name: 'Left paren', keys: 'Shift + 9' },
  ')':  { name: 'Right paren', keys: 'Shift + 0' },
  '!':  { name: 'Exclamation', keys: 'Shift + 1' },
  '+':  { name: 'Plus', keys: 'Shift + =' },
  ':':  { name: 'Colon', keys: 'Shift + ;' },
  '"':  { name: 'Double quote', keys: "Shift + '" },
  '?':  { name: 'Question', keys: 'Shift + /' },
};
