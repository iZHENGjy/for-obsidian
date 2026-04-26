'use client';
import { motion, AnimatePresence } from 'framer-motion';
import type { ExerciseScore } from '@/lib/scoring';
import { fmtTime, computeStats, calculateStars } from '@/lib/scoring';

interface ChapterCompleteProps {
  open: boolean;
  chapterTitle: string;
  targetCPM: number;
  scores: ExerciseScore[];
  hasNext: boolean;
  onRetry: () => void;
  onMap: () => void;
  onNext: () => void;
}

export default function ChapterComplete({
  open, chapterTitle, targetCPM, scores, hasNext, onRetry, onMap, onNext,
}: ChapterCompleteProps) {
  if (!open) return null;

  const { avgCpm, avgAcc, totalTime } = computeStats(scores);
  const stars = calculateStars(scores, targetCPM);
  const validScores = scores.filter((s) => !s.skipped);
  const maxCpm = Math.max(...validScores.map((s) => s.cpm), 1);

  const titles = ['Keep going.', 'Well done.', 'Impressive.', 'Flawless.'];

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[150] flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          background: 'rgba(0, 0, 0, 0.3)',
          backdropFilter: 'blur(24px) saturate(180%)',
          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
        }}
      >
        <motion.div
          className="overflow-y-auto"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            width: '520px',
            maxWidth: '92vw',
            maxHeight: '90vh',
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-2xl)',
            padding: '40px 40px 32px',
            boxShadow: 'var(--shadow-xl)',
            border: '1px solid var(--border-hair)',
          }}
        >
          {/* 标题 */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
                fontWeight: 600,
                marginBottom: '12px',
              }}
            >
              Chapter Complete
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: '28px',
                letterSpacing: '-0.02em',
                lineHeight: 1.2,
                color: 'var(--ink-primary)',
              }}
            >
              {chapterTitle}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              style={{ color: 'var(--ink-muted)', fontSize: '15px', marginTop: '6px' }}
            >
              {titles[stars]}
            </motion.p>

            {/* 星星 — 逐个弹入 */}
            <div className="flex justify-center gap-4 mt-6">
              {[1, 2, 3].map((s) => (
                <motion.svg
                  key={s}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{
                    width: 40,
                    height: 40,
                    color: s <= stars ? '#FFB800' : 'var(--ink-ghost)',
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: s <= stars ? 1 : 0.7, opacity: s <= stars ? 1 : 0.4 }}
                  transition={{
                    delay: 0.5 + s * 0.2,
                    duration: 0.5,
                    type: 'spring',
                    stiffness: 300,
                    damping: 15,
                  }}
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </motion.svg>
              ))}
            </div>
          </div>

          {/* 统计面板 */}
          <motion.div
            className="grid grid-cols-3 gap-3 mb-7"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            style={{
              padding: '20px',
              background: 'var(--bg-soft)',
              borderRadius: 'var(--radius-lg)',
            }}
          >
            <StatCell label="Avg CPM" value={String(avgCpm)} />
            <StatCell label="Accuracy" value={`${avgAcc}%`} />
            <StatCell label="Time" value={fmtTime(totalTime)} />
          </motion.div>

          {/* 逐题明细 */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginBottom: '10px', fontWeight: 600 }}>
              Breakdown
            </div>
            <div className="max-h-[180px] overflow-y-auto pr-1">
              {scores.map((s, i) => {
                const pct = s.skipped ? 0 : (s.cpm / maxCpm) * 100;
                return (
                  <div key={i} className="flex items-center gap-3" style={{ padding: '5px 0', fontSize: '11px', borderBottom: i < scores.length - 1 ? '1px solid var(--border-hair)' : 'none' }}>
                    <span style={{ color: 'var(--ink-faint)', width: '18px', fontFamily: 'var(--font-mono)', fontSize: '10px' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 truncate" style={{ color: 'var(--ink-primary)', fontSize: '12px' }}>
                      {s.title}
                      {s.passage && (
                        <span className="ml-1" style={{ fontSize: '8px', padding: '1px 5px', borderRadius: '4px', background: 'var(--accent-soft)', color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                          P
                        </span>
                      )}
                    </span>
                    <div style={{ flex: '0 0 90px', height: '3px', background: 'var(--border-hair)', borderRadius: '2px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${pct}%`, background: s.skipped ? 'var(--semantic-error)' : 'var(--accent)', borderRadius: '2px', transition: 'width 0.8s var(--ease-spring)' }} />
                    </div>
                    <span style={{ color: 'var(--ink-faint)', fontSize: '10px', width: '36px', textAlign: 'right', fontFamily: 'var(--font-mono)' }}>
                      {s.skipped ? 'skip' : s.cpm}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* 按钮 */}
          <motion.div
            className="flex gap-2.5"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <ResultBtn onClick={onRetry}>Retry</ResultBtn>
            <ResultBtn onClick={onMap}>Map</ResultBtn>
            {hasNext && <ResultBtn onClick={onNext} primary>Next Chapter</ResultBtn>}
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function StatCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginBottom: '4px', fontWeight: 600 }}>{label}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '24px', color: 'var(--ink-primary)' }}>{value}</div>
    </div>
  );
}

function ResultBtn({ children, onClick, primary }: { children: React.ReactNode; onClick: () => void; primary?: boolean }) {
  return (
    <motion.button
      className="flex-1 cursor-pointer select-none"
      style={{
        padding: '12px',
        border: primary ? 'none' : '1px solid var(--border-line)',
        background: primary ? 'var(--accent)' : 'var(--bg-card)',
        color: primary ? '#fff' : 'var(--ink-primary)',
        borderRadius: 'var(--radius-md)',
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
        letterSpacing: '0.08em',
        textTransform: 'uppercase' as const,
        fontWeight: 600,
      }}
      onClick={onClick}
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.15 }}
    >
      {children}
    </motion.button>
  );
}
