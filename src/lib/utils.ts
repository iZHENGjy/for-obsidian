// 通用工具函数

// HTML 转义
export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c)
  );
}

// 获取练习的难度标签
export function getLevelLabel(exIdx: number): string {
  if (exIdx >= 20) return 'Passage';
  if (exIdx >= 16) return 'Challenge';
  if (exIdx >= 6) return 'Core';
  return 'Warm-up';
}

// 罗马数字
export const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
