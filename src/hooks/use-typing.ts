'use client';
import { useState, useCallback, useRef } from 'react';

// 打字引擎状态
export interface TypingState {
  typed: string;
  startTime: number | null;
  endTime: number | null;
  errors: number;
  totalKeystrokes: number;
  isCompleted: boolean;
}

const initialState: TypingState = {
  typed: '',
  startTime: null,
  endTime: null,
  errors: 0,
  totalKeystrokes: 0,
  isCompleted: false,
};

export function useTyping(target: string) {
  const [state, setState] = useState<TypingState>(initialState);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [elapsed, setElapsed] = useState(0);

  // 开始计时
  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setState((s) => {
        if (s.startTime && !s.endTime) {
          setElapsed(Date.now() - s.startTime);
        }
        return s;
      });
    }, 100);
  }, []);

  // 停止计时
  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // 添加一个字符
  const appendChar = useCallback(
    (ch: string) => {
      setState((prev) => {
        if (prev.isCompleted) return prev;

        const newStartTime = prev.startTime ?? Date.now();
        if (!prev.startTime) startTimer();

        const expected = target[prev.typed.length];
        const newErrors = ch !== expected ? prev.errors + 1 : prev.errors;
        const newTyped = prev.typed + ch;
        const newKeystrokes = prev.totalKeystrokes + 1;

        // 检查是否完成
        const completed = newTyped.length >= target.length && newTyped === target;
        const endTime = completed ? Date.now() : null;

        if (completed) stopTimer();

        return {
          typed: newTyped,
          startTime: newStartTime,
          endTime,
          errors: newErrors,
          totalKeystrokes: newKeystrokes,
          isCompleted: completed,
        };
      });
    },
    [target, startTimer, stopTimer]
  );

  // 退格
  const backspace = useCallback(() => {
    setState((prev) => {
      if (prev.typed.length === 0) return prev;
      return { ...prev, typed: prev.typed.slice(0, -1) };
    });
  }, []);

  // 重置
  const reset = useCallback(() => {
    stopTimer();
    setState(initialState);
    setElapsed(0);
  }, [stopTimer]);

  // 计算当前统计数据
  const typed = state.typed;
  let correctCount = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === target[i]) correctCount++;
  }
  const accuracy = typed.length === 0 ? 100 : Math.round((correctCount / typed.length) * 100);
  const currentElapsed = state.endTime
    ? state.endTime - (state.startTime || 0)
    : elapsed;
  const minutes = currentElapsed / 60000;
  const cpm = minutes > 0 ? Math.round(typed.length / minutes) : 0;

  return {
    ...state,
    elapsed: currentElapsed,
    accuracy,
    cpm,
    appendChar,
    backspace,
    reset,
  };
}
