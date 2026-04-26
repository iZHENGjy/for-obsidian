'use client';
import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CAMPAIGN, type Continent } from '@/data/campaign';
import type { World, Chapter } from '@/data/foundations';
import type { ChapterProgress } from '@/hooks/use-progress';
import { ROMAN } from '@/lib/utils';

interface MapViewProps {
  progress: Record<string, ChapterProgress>;
  onStartChapter: (ci: number, wi: number, chi: number) => void;
}

// 滚动渐显动画
const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

export default function MapView({ progress, onStartChapter }: MapViewProps) {
  return (
    <div
      className="overflow-y-auto h-full"
      style={{ background: 'transparent' }}
    >
      {/* Hero 全屏区域 */}
      <div
        className="hero-mesh relative flex flex-col items-center justify-center text-center"
        style={{ minHeight: '65vh', padding: '80px 24px 60px' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="inline-flex items-center gap-3 mb-6"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'var(--ink-faint)',
              fontWeight: 600,
            }}
          >
            <span className="w-8 h-px" style={{ background: 'var(--ink-ghost)' }} />
            Campaign
            <span className="w-8 h-px" style={{ background: 'var(--ink-ghost)' }} />
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontStyle: 'italic',
              fontSize: 'clamp(44px, 7vw, 72px)',
              fontVariationSettings: '"opsz" 96',
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              marginBottom: '24px',
              background: 'linear-gradient(135deg, var(--ink-primary) 0%, var(--accent) 60%, #AF52DE 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Chart Your Journey
          </h1>

          <motion.p
            className="max-w-[520px] mx-auto"
            style={{
              color: 'var(--ink-muted)',
              fontSize: '17px',
              lineHeight: 1.7,
              fontWeight: 400,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Master LaTeX and Mermaid through curated exercises.
            Each chapter builds progressively — earn stars by typing precisely.
          </motion.p>
        </motion.div>
      </div>

      <div className="max-w-[1100px] mx-auto px-8 pb-24">

        {/* 大陆列表 */}
        <div className="flex flex-col gap-8">
          {CAMPAIGN.continents.map((cont, ci) => (
            <motion.div key={cont.id} {...fadeUp} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const, delay: ci * 0.1 }}>
              <ContinentCard
                continent={cont}
                ci={ci}
                progress={progress}
                onStartChapter={onStartChapter}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ContinentCard({
  continent: cont,
  ci,
  progress,
  onStartChapter,
}: {
  continent: Continent;
  ci: number;
  progress: Record<string, ChapterProgress>;
  onStartChapter: (ci: number, wi: number, chi: number) => void;
}) {
  const isLocked = !cont.unlocked;
  const tiltRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});

  useEffect(() => {
    const el = tiltRef.current;
    if (!el || isLocked) return;
    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setTiltStyle({
        transform: `perspective(800px) rotateY(${x * 3}deg) rotateX(${-y * 3}deg)`,
        transition: 'transform 0.1s ease-out',
      });
    };
    const handleLeave = () => {
      setTiltStyle({
        transform: 'perspective(800px) rotateY(0deg) rotateX(0deg)',
        transition: 'transform 0.5s var(--ease-spring)',
      });
    };
    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => { el.removeEventListener('mousemove', handleMove); el.removeEventListener('mouseleave', handleLeave); };
  }, [isLocked]);

  return (
    <div
      ref={tiltRef}
      className="relative overflow-hidden"
      style={{
        padding: '32px 36px 36px',
        background: 'var(--bg-glass)',
        border: '1px solid var(--border-hair)',
        borderRadius: 'var(--radius-xl)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        boxShadow: 'var(--shadow-glow)',
        opacity: isLocked ? 0.65 : 1,
        ...tiltStyle,
        transition: 'all 0.4s var(--ease-spring)',
      }}
    >
      {/* 顶部微光条 */}
      <div
        className="absolute top-0 left-8 right-8 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.8) 30%, rgba(255,255,255,0.8) 70%, transparent)',
        }}
      />

      {/* 头部 */}
      <div className="flex items-start justify-between mb-8 gap-6">
        <div className="flex flex-col gap-1.5">
          <div
            className="flex items-center gap-2"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--ink-faint)',
              fontWeight: 500,
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontWeight: 500,
                color: 'var(--ink-primary)',
                fontSize: '15px',
                letterSpacing: 0,
              }}
            >
              {ROMAN[ci]}
            </span>
            Continent
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: '28px',
              fontVariationSettings: '"opsz" 72',
              letterSpacing: '-0.02em',
              color: 'var(--ink-primary)',
              lineHeight: 1.15,
            }}
          >
            {cont.title}
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--ink-muted)', marginTop: '2px' }}>
            {cont.subtitle}
          </p>
        </div>

        {isLocked ? (
          <LockBadge comingIn={cont.comingIn} />
        ) : (
          <ContinentStats continent={cont} progress={progress} />
        )}
      </div>

      {/* 内容 */}
      {isLocked ? (
        <PreviewWorlds worlds={cont.worlds} ci={ci} />
      ) : (
        <div className="flex flex-col gap-8">
          {(cont.worlds as World[]).map((w, wi) => (
            <WorldRow
              key={w.id}
              world={w}
              ci={ci}
              wi={wi}
              progress={progress}
              allWorlds={cont.worlds as World[]}
              onStartChapter={onStartChapter}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function LockBadge({ comingIn }: { comingIn?: string }) {
  return (
    <div
      className="flex items-center gap-2 shrink-0"
      style={{
        padding: '6px 14px',
        borderRadius: '999px',
        background: 'var(--bg-soft)',
        fontFamily: 'var(--font-mono)',
        fontSize: '10px',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: 'var(--ink-muted)',
        fontWeight: 500,
      }}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: 12, height: 12 }}>
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
      Coming {comingIn || 'later'}
    </div>
  );
}

function ContinentStats({
  continent: cont,
  progress,
}: {
  continent: Continent;
  progress: Record<string, ChapterProgress>;
}) {
  const allChapters = (cont.worlds as World[]).flatMap((w) => w.chapters || []);
  const completedCount = allChapters.filter((c) => progress[c.id]?.completed).length;
  const totalStars = allChapters.reduce((sum, c) => sum + (progress[c.id]?.stars || 0), 0);
  const maxStars = allChapters.length * 3;

  return (
    <div className="flex gap-5 shrink-0">
      <StatBadge label="Chapters" value={`${completedCount}/${allChapters.length}`} />
      <StatBadge label="Stars" value={`${totalStars}/${maxStars}`} />
    </div>
  );
}

function StatBadge({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="flex flex-col items-end gap-0.5 px-3 py-2 rounded-xl"
      style={{ background: 'var(--bg-soft)' }}
    >
      <span style={{ fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--ink-faint)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
        {label}
      </span>
      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '17px', color: 'var(--ink-primary)' }}>
        {value}
      </span>
    </div>
  );
}

function PreviewWorlds({ worlds, ci }: { worlds: Continent['worlds']; ci: number }) {
  return (
    <div className="grid grid-cols-3 gap-4 max-[900px]:grid-cols-1">
      {worlds.map((w, wi) => (
        <div
          key={w.id}
          className="rounded-xl"
          style={{
            padding: '18px 20px',
            background: 'var(--bg-card)',
            border: '1px dashed var(--border-line)',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.15em', color: 'var(--ink-faint)', marginBottom: '4px', fontWeight: 500 }}>
            World {ci + 1}.{wi + 1}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '15px', color: 'var(--ink-primary)', marginBottom: '3px' }}>
            {w.title}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
            {w.subtitle}
          </div>
        </div>
      ))}
    </div>
  );
}

function WorldRow({
  world: w,
  ci,
  wi,
  progress,
  allWorlds,
  onStartChapter,
}: {
  world: World;
  ci: number;
  wi: number;
  progress: Record<string, ChapterProgress>;
  allWorlds: World[];
  onStartChapter: (ci: number, wi: number, chi: number) => void;
}) {
  return (
    <div
      className="grid gap-6 items-start max-[900px]:grid-cols-1"
      style={{ gridTemplateColumns: '180px 1fr' }}
    >
      {/* 世界信息 */}
      <div className="pt-1">
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginBottom: '4px', fontWeight: 500 }}>
          World {ci + 1}.{wi + 1}
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '17px', color: 'var(--ink-primary)', lineHeight: 1.25 }}>
          {w.title}
        </div>
        <div style={{ fontSize: '12px', color: 'var(--ink-faint)', marginTop: '3px' }}>
          {w.subtitle}
        </div>
        <span
          className="inline-block mt-2"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '9px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--accent)',
            padding: '2px 8px',
            borderRadius: '6px',
            background: 'var(--accent-soft)',
            fontWeight: 600,
          }}
        >
          {w.mode === 'latex' ? 'LaTeX' : 'Mermaid'}
        </span>
      </div>

      {/* 章节节点 */}
      <div className="flex items-stretch relative max-[900px]:flex-wrap gap-1">
        {w.chapters.map((ch, chi) => {
          let unlocked = true;
          if (chi === 0 && wi > 0) {
            const prevWorld = allWorlds[wi - 1];
            const lastPrev = prevWorld.chapters[prevWorld.chapters.length - 1];
            unlocked = !!progress[lastPrev.id]?.completed;
          } else if (chi > 0) {
            unlocked = !!progress[w.chapters[chi - 1].id]?.completed;
          }

          const done = !!progress[ch.id]?.completed;
          const current = !done && unlocked;
          const stars = progress[ch.id]?.stars || 0;

          return (
            <ChapterNode
              key={ch.id}
              ch={ch}
              chi={chi}
              done={done}
              current={current}
              locked={!unlocked}
              stars={stars}
              isLast={chi === w.chapters.length - 1}
              onClick={() => { if (unlocked) onStartChapter(ci, wi, chi); }}
            />
          );
        })}
      </div>
    </div>
  );
}

function ChapterNode({
  ch,
  chi,
  done,
  current,
  locked,
  stars,
  isLast,
  onClick,
}: {
  ch: Chapter;
  chi: number;
  done: boolean;
  current: boolean;
  locked: boolean;
  stars: number;
  isLast: boolean;
  onClick: () => void;
}) {
  const size = ch.boss ? 72 : 56;

  // 圆圈样式
  let circleStyle: React.CSSProperties = {
    width: size,
    height: size,
    borderRadius: '50%',
    background: 'var(--bg-card)',
    border: '2px solid var(--border-line)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-display)',
    fontWeight: 600,
    fontSize: ch.boss ? 20 : 16,
    color: 'var(--ink-muted)',
    marginBottom: '10px',
    position: 'relative',
    boxShadow: 'var(--shadow-sm)',
  };

  if (done) {
    circleStyle = {
      ...circleStyle,
      background: 'var(--ink-primary)',
      borderColor: 'var(--ink-primary)',
      color: '#fff',
      boxShadow: '0 2px 12px rgba(29,29,31,0.25)',
    };
  }

  if (current) {
    circleStyle = {
      ...circleStyle,
      background: 'var(--bg-card)',
      borderColor: 'var(--accent)',
      color: 'var(--accent)',
      boxShadow: '0 0 0 4px var(--accent-soft), var(--shadow-sm)',
      animation: 'ringPulse 2.5s ease-in-out infinite',
    };
  }

  return (
    <motion.div
      className="flex-1 min-w-0 flex flex-col items-center relative"
      style={{
        cursor: locked ? 'not-allowed' : 'pointer',
        opacity: locked ? 0.35 : 1,
        padding: '8px 4px',
        borderRadius: 'var(--radius-md)',
      }}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: locked ? 0.35 : 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={!locked ? { y: -3 } : {}}
      whileTap={!locked ? { scale: 0.97 } : {}}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* 连接线 */}
      {!isLast && (
        <div
          className="absolute hidden sm:block"
          style={{
            top: size / 2 + 8,
            right: '-2px',
            width: '8px',
            height: '2px',
            borderRadius: '1px',
            background: done ? 'var(--ink-primary)' : 'var(--border-line)',
          }}
        />
      )}

      {/* Boss 徽章 */}
      {ch.boss && (
        <div
          className="absolute"
          style={{
            top: 0,
            right: '50%',
            transform: 'translateX(24px)',
            fontFamily: 'var(--font-mono)',
            fontSize: '8px',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            padding: '2px 7px',
            borderRadius: '6px',
            background: done ? 'var(--ink-primary)' : 'var(--accent)',
            color: '#fff',
            fontWeight: 600,
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          }}
        >
          Boss
        </div>
      )}

      {/* 圆圈 */}
      <div style={circleStyle}>
        {locked ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: 16, height: 16 }}>
            <rect x="5" y="11" width="14" height="10" rx="1" />
            <path d="M8 11V7a4 4 0 118 0v4" />
          </svg>
        ) : (
          chi + 1
        )}
      </div>

      {/* 星星 */}
      <div className="flex gap-0.5 mb-1.5">
        {[0, 1, 2].map((s) => (
          <svg
            key={s}
            viewBox="0 0 24 24"
            fill="currentColor"
            style={{
              width: 11,
              height: 11,
              color: s < stars ? '#FFB800' : 'var(--ink-ghost)',
            }}
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        ))}
      </div>

      {/* 章节名 */}
      <div className="text-center" style={{ maxWidth: '110px' }}>
        <div style={{ fontSize: '11px', fontWeight: 600, color: locked ? 'var(--ink-muted)' : 'var(--ink-primary)', lineHeight: 1.25 }}>
          {ch.title}
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'var(--ink-faint)', marginTop: '2px' }}>
          {ch.exercises.length} exercises
        </div>
      </div>
    </motion.div>
  );
}
