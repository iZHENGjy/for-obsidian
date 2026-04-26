'use client';
import { useState, useCallback } from 'react';

// 章节进度数据结构
export interface ChapterProgress {
  completed: boolean;
  stars: number;
  bestCPM: number;
  bestAccuracy: number;
}

// 从 localStorage 读取进度
function loadProgress(): Record<string, ChapterProgress> {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(localStorage.getItem('fo-progress') || '{}');
  } catch {
    return {};
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<Record<string, ChapterProgress>>(loadProgress);

  // 保存章节完成结果
  const saveChapterResult = useCallback(
    (chapterId: string, stars: number, avgCpm: number, avgAcc: number) => {
      setProgress((prev) => {
        const existing = prev[chapterId] || {};
        const updated = {
          ...prev,
          [chapterId]: {
            completed: true,
            stars: Math.max(existing.stars || 0, stars),
            bestCPM: Math.max(existing.bestCPM || 0, avgCpm),
            bestAccuracy: Math.max(existing.bestAccuracy || 0, avgAcc),
          },
        };
        localStorage.setItem('fo-progress', JSON.stringify(updated));
        return updated;
      });
    },
    []
  );

  return { progress, saveChapterResult };
}
