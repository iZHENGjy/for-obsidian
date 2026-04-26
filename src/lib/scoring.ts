// 三星评分算法

export interface ExerciseScore {
  title: string;
  cpm: number;
  acc: number;
  time: number;
  skipped: boolean;
  passage: boolean;
}

// 根据平均准确率和 CPM 计算星级
export function calculateStars(
  scores: ExerciseScore[],
  targetCPM: number
): number {
  const validScores = scores.filter((s) => !s.skipped);
  const avgCpm = validScores.length
    ? Math.round(validScores.reduce((sum, s) => sum + s.cpm, 0) / validScores.length)
    : 0;
  const avgAcc = scores.length
    ? Math.round(scores.reduce((sum, s) => sum + s.acc, 0) / scores.length)
    : 0;

  let stars = 0;
  if (avgAcc >= 80) stars = 1;
  if (avgAcc >= 95) stars = 2;
  if (avgAcc === 100 && avgCpm >= targetCPM) stars = 3;
  return stars;
}

// 计算汇总统计
export function computeStats(scores: ExerciseScore[]) {
  const validScores = scores.filter((s) => !s.skipped);
  const avgCpm = validScores.length
    ? Math.round(validScores.reduce((sum, s) => sum + s.cpm, 0) / validScores.length)
    : 0;
  const avgAcc = scores.length
    ? Math.round(scores.reduce((sum, s) => sum + s.acc, 0) / scores.length)
    : 0;
  const totalTime = scores.reduce((sum, s) => sum + s.time, 0);
  return { avgCpm, avgAcc, totalTime };
}

// 格式化时间 (毫秒 → mm:ss)
export function fmtTime(ms: number): string {
  const s = Math.floor(ms / 1000);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
