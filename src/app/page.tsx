'use client';
import { useState, useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CAMPAIGN } from '@/data/campaign';
import type { World, Chapter } from '@/data/foundations';
import { useProgress } from '@/hooks/use-progress';
import { useTyping } from '@/hooks/use-typing';
import { fmtTime, computeStats, calculateStars, type ExerciseScore } from '@/lib/scoring';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MapView from '@/components/MapView';
import Workspace from '@/components/Workspace';
import ChapterComplete from '@/components/ChapterComplete';
import FlashStatus from '@/components/FlashStatus';
import { escapeHtml } from '@/lib/utils';

// 当前导航位置
interface NavState {
  continentIdx: number;
  worldIdx: number;
  chapterIdx: number;
  exIdx: number;
}

export default function Home() {
  // 视图状态
  const [view, setView] = useState<'map' | 'workspace'>('map');
  const [nav, setNav] = useState<NavState>({ continentIdx: 0, worldIdx: 0, chapterIdx: 0, exIdx: 0 });
  const [leftOpen, setLeftOpen] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);
  const [chapterScores, setChapterScores] = useState<ExerciseScore[]>([]);
  const [showComplete, setShowComplete] = useState(false);
  const [flashMsg, setFlashMsg] = useState('');
  const [flashVisible, setFlashVisible] = useState(false);
  const flashTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 进度管理
  const { progress, saveChapterResult } = useProgress();

  // 获取当前数据
  const cont = CAMPAIGN.continents[nav.continentIdx];
  const world = cont.unlocked ? (cont.worlds as World[])[nav.worldIdx] : undefined;
  const chapter = world?.chapters?.[nav.chapterIdx];
  const exercise = chapter?.exercises?.[nav.exIdx];
  const target = exercise?.content || '';

  // 打字引擎
  const typing = useTyping(target);

  // 完成练习后的自动推进
  const advanceTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const completedHandledRef = useRef(false);

  // 清理 timeout
  useEffect(() => {
    return () => {
      if (advanceTimeoutRef.current) clearTimeout(advanceTimeoutRef.current);
    };
  }, []);

  // 当切换题目时重置 handled 标记
  useEffect(() => {
    completedHandledRef.current = false;
  }, [nav.exIdx, nav.chapterIdx, nav.worldIdx, nav.continentIdx]);

  // 监听练习完成
  useEffect(() => {
    if (!typing.isCompleted || !chapter || !exercise) return;
    if (completedHandledRef.current) return;
    completedHandledRef.current = true;

    const cpm = typing.cpm;
    const acc = typing.totalKeystrokes === 0
      ? 100
      : Math.round(((typing.totalKeystrokes - typing.errors) / typing.totalKeystrokes) * 100);
    const time = typing.elapsed;

    // 闪现通知
    const timeStr = fmtTime(time).replace(/^00:/, '');
    setFlashMsg(`done · ${timeStr}s · ${acc}% · ${cpm} cpm`);
    setFlashVisible(true);
    if (flashTimeoutRef.current) clearTimeout(flashTimeoutRef.current);
    flashTimeoutRef.current = setTimeout(() => setFlashVisible(false), 1500);

    advanceTimeoutRef.current = setTimeout(() => {
      const score: ExerciseScore = {
        title: exercise.title,
        cpm,
        acc,
        time,
        skipped: false,
        passage: !!exercise.passage,
      };

      setChapterScores((prev) => {
        const next = [...prev, score];
        if (nav.exIdx >= chapter.exercises.length - 1) {
          // 章节完成
          const { avgCpm, avgAcc } = computeStats(next);
          const stars = calculateStars(next, chapter.targetCPM);
          saveChapterResult(chapter.id, stars, avgCpm, avgAcc);
          setShowComplete(true);
        } else {
          // 下一题
          setNav((n) => ({ ...n, exIdx: n.exIdx + 1 }));
          typing.reset();
        }
        return next;
      });
    }, 750);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typing.isCompleted]);

  // 跳过练习
  const skipExercise = useCallback(() => {
    if (!chapter || !exercise) return;
    const score: ExerciseScore = {
      title: exercise.title,
      cpm: 0,
      acc: 0,
      time: 0,
      skipped: true,
      passage: !!exercise.passage,
    };
    setChapterScores((prev) => {
      const next = [...prev, score];
      if (nav.exIdx >= chapter.exercises.length - 1) {
        const { avgCpm, avgAcc } = computeStats(next);
        const stars = calculateStars(next, chapter.targetCPM);
        saveChapterResult(chapter.id, stars, avgCpm, avgAcc);
        setShowComplete(true);
      } else {
        setNav((n) => ({ ...n, exIdx: n.exIdx + 1 }));
        typing.reset();
      }
      return next;
    });
  }, [chapter, exercise, nav.exIdx, typing, saveChapterResult]);

  // 上一题
  const prevExercise = useCallback(() => {
    if (nav.exIdx > 0) {
      setNav((n) => ({ ...n, exIdx: n.exIdx - 1 }));
      setChapterScores((prev) => prev.slice(0, -1));
      typing.reset();
    }
  }, [nav.exIdx, typing]);

  // 下一题（手动）
  const nextExercise = useCallback(() => {
    if (!chapter) return;
    if (nav.exIdx < chapter.exercises.length - 1) {
      setNav((n) => ({ ...n, exIdx: n.exIdx + 1 }));
      typing.reset();
    }
  }, [chapter, nav.exIdx, typing]);

  // 开始某章节
  const startChapter = useCallback(
    (ci: number, wi: number, chi: number) => {
      setNav({ continentIdx: ci, worldIdx: wi, chapterIdx: chi, exIdx: 0 });
      setChapterScores([]);
      setShowComplete(false);
      setView('workspace');
      typing.reset();
    },
    [typing]
  );

  // 回到地图
  const goToMap = useCallback(() => {
    setView('map');
    setShowComplete(false);
    typing.reset();
  }, [typing]);

  // 下一章节
  const nextChapter = useCallback(() => {
    const c = CAMPAIGN.continents[nav.continentIdx];
    const w = (c.worlds as World[])[nav.worldIdx];
    if (nav.chapterIdx < w.chapters.length - 1) {
      startChapter(nav.continentIdx, nav.worldIdx, nav.chapterIdx + 1);
    } else if (nav.worldIdx < c.worlds.length - 1) {
      startChapter(nav.continentIdx, nav.worldIdx + 1, 0);
    }
  }, [nav, startChapter]);

  // 全局键盘事件
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();

      // Ctrl 快捷键
      if (e.ctrlKey || e.metaKey) {
        if (k === 'b') { e.preventDefault(); setLeftOpen((v) => !v); return; }
        if (k === 'l') { e.preventDefault(); setRightOpen((v) => !v); return; }
        return;
      }

      // 章节完成弹窗中的键盘
      if (showComplete) {
        if (k === 'enter' || k === 'arrowright') {
          e.preventDefault();
          nextChapter();
        } else if (k === 'escape') {
          e.preventDefault();
          goToMap();
        } else if (k === 'r') {
          e.preventDefault();
          startChapter(nav.continentIdx, nav.worldIdx, nav.chapterIdx);
        }
        return;
      }

      // 地图视图不处理打字
      if (view === 'map') return;

      // 打字视图键盘处理
      if (e.key === 'Escape') {
        e.preventDefault();
        if (typing.typed) {
          typing.reset();
        } else {
          goToMap();
        }
        return;
      }

      if (e.key === 'Tab') {
        e.preventDefault();
        skipExercise();
        return;
      }

      if (e.key === 'ArrowLeft' && !typing.typed) {
        e.preventDefault();
        prevExercise();
        return;
      }

      if (e.key === 'ArrowRight' && typing.isCompleted) {
        e.preventDefault();
        nextExercise();
        return;
      }

      if (typing.isCompleted) return;

      if (e.key === 'Backspace') {
        e.preventDefault();
        typing.backspace();
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        typing.appendChar('\n');
        return;
      }

      if (e.key.length === 1) {
        e.preventDefault();
        typing.appendChar(e.key);
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [view, showComplete, typing, goToMap, skipExercise, prevExercise, nextExercise, nextChapter, startChapter, nav]);

  // 面包屑
  const crumb =
    view === 'workspace' && world && chapter
      ? `<span>${escapeHtml(cont.title)}</span><span style="color:var(--ink-faint);">/</span><span>${escapeHtml(world.title)}</span><span style="color:var(--ink-faint);">/</span><span style="color:var(--ink-primary);">${escapeHtml(chapter.title)}</span>`
      : '';

  // 状态栏数据
  const statusClass = typing.isCompleted ? 'complete' : typing.startTime ? 'typing' : 'ready';
  const statusText = typing.isCompleted ? 'Complete' : typing.startTime ? 'Typing' : 'Ready';
  const context =
    view === 'workspace' && chapter
      ? `<strong>${chapter.id.toUpperCase()}</strong> · ${escapeHtml(chapter.title)} · ${nav.exIdx + 1}/${chapter.exercises.length}`
      : '';

  // 判断是否有下一章
  const hasNext = (() => {
    if (!world || !chapter) return false;
    if (nav.chapterIdx < world.chapters.length - 1) return true;
    if (nav.worldIdx < cont.worlds.length - 1) return true;
    return false;
  })();

  return (
    <div
      className="grid"
      style={{
        gridTemplateRows: 'var(--header-height) 1fr var(--footer-height)',
        height: '100vh',
      }}
    >
      <Header
        crumb={crumb}
        onGoHome={goToMap}
        onToggleLeft={() => setLeftOpen((v) => !v)}
        onToggleRight={() => setRightOpen((v) => !v)}
        showControls={view === 'workspace'}
      />

      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait">
          {view === 'map' ? (
            <motion.div
              key="map"
              className="h-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <MapView progress={progress} onStartChapter={startChapter} />
            </motion.div>
          ) : chapter && world ? (
            <motion.div
              key="workspace"
              className="h-full"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <Workspace
                chapter={chapter}
                world={world}
                continentTitle={cont.title}
                exIdx={nav.exIdx}
                typed={typing.typed}
                isCompleted={typing.isCompleted}
                leftOpen={leftOpen}
                rightOpen={rightOpen}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <Footer
        statusClass={statusClass}
        statusText={statusText}
        cpm={typing.cpm}
        accuracy={typing.accuracy}
        time={fmtTime(typing.elapsed)}
        context={context}
        showActions={view === 'workspace'}
        onPrev={prevExercise}
        onReset={() => typing.reset()}
        onNext={typing.isCompleted ? nextExercise : skipExercise}
      />

      {/* 闪现通知 */}
      <FlashStatus message={flashMsg} visible={flashVisible} />

      {/* 章节完成弹窗 */}
      {chapter && (
        <ChapterComplete
          open={showComplete}
          chapterTitle={chapter.title}
          targetCPM={chapter.targetCPM}
          scores={chapterScores}
          hasNext={hasNext}
          onRetry={() => startChapter(nav.continentIdx, nav.worldIdx, nav.chapterIdx)}
          onMap={goToMap}
          onNext={nextChapter}
        />
      )}
    </div>
  );
}
