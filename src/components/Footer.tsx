'use client';
import { motion, AnimatePresence } from 'framer-motion';

interface FooterProps {
  statusClass: string;
  statusText: string;
  cpm: number;
  accuracy: number;
  time: string;
  context: string;
  showActions: boolean;
  onPrev: () => void;
  onReset: () => void;
  onNext: () => void;
}

export default function Footer({
  statusClass,
  statusText,
  cpm,
  accuracy,
  time,
  context,
  showActions,
  onPrev,
  onReset,
  onNext,
}: FooterProps) {
  return (
    <footer
      className="flex items-center justify-between px-6 relative z-20"
      style={{
        height: 'var(--footer-height)',
        background: 'var(--bg-glass-heavy)',
        backdropFilter: 'saturate(180%) blur(20px)',
        WebkitBackdropFilter: 'saturate(180%) blur(20px)',
        borderTop: '1px solid var(--border-hair)',
      }}
    >
      <div className="flex items-center gap-5">
        {/* 状态指示器 */}
        <div className="flex items-center gap-2" style={{ color: 'var(--ink-muted)' }}>
          <StatusDot className={statusClass} />
          <span style={{ fontSize: '12px', fontWeight: 500 }}>{statusText}</span>
        </div>

        <div className="flex items-center gap-4">
          <CpmRing cpm={cpm} />
          <StatPill label="ACC" value={`${accuracy}%`} />
          <StatPill label="TIME" value={time} />
        </div>

        {context && (
          <div
            className="hidden lg:flex items-center gap-2 pl-4"
            style={{
              borderLeft: '1px solid var(--border-hair)',
              color: 'var(--ink-muted)',
              fontSize: '11px',
              fontFamily: 'var(--font-mono)',
            }}
            dangerouslySetInnerHTML={{ __html: context }}
          />
        )}
      </div>

      <AnimatePresence>
        {showActions && (
          <motion.div
            className="flex items-center gap-1.5"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <FooterBtn onClick={onPrev}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 12, height: 12 }}>
                <polyline points="15 18 9 12 15 6" />
              </svg>
              Prev
            </FooterBtn>
            <FooterBtn onClick={onReset}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 12, height: 12 }}>
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <polyline points="3 3 3 8 8 8" />
              </svg>
              Reset
            </FooterBtn>
            <FooterBtn onClick={onNext} primary>
              Next
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 12, height: 12 }}>
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </FooterBtn>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}

function CpmRing({ cpm, max = 200 }: { cpm: number; max?: number }) {
  const r = 12;
  const circumference = 2 * Math.PI * r;
  const pct = Math.min(cpm / max, 1);
  const offset = circumference * (1 - pct);

  return (
    <div className="flex items-center gap-1.5 px-2 py-1 rounded-full" style={{ background: 'var(--bg-soft)' }}>
      <svg width="28" height="28" viewBox="0 0 28 28" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="14" cy="14" r={r} fill="none" stroke="var(--border-line)" strokeWidth="2.5" />
        <circle
          cx="14" cy="14" r={r}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.3s var(--ease-spring)' }}
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span style={{ fontSize: '9px', letterSpacing: '0.1em', color: 'var(--ink-faint)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>CPM</span>
        <span style={{ color: 'var(--ink-primary)', fontWeight: 600, fontSize: '12px', fontFamily: 'var(--font-mono)' }}>{cpm}</span>
      </div>
    </div>
  );
}

function StatusDot({ className }: { className: string }) {
  const colors: Record<string, string> = {
    ready: 'var(--accent)',
    typing: 'var(--accent)',
    complete: 'var(--semantic-success)',
  };
  const bg = colors[className] || 'var(--ink-faint)';
  return (
    <div className="relative" style={{ width: 8, height: 8 }}>
      <div
        className="absolute inset-0 rounded-full"
        style={{ background: bg }}
      />
      {(className === 'ready' || className === 'typing') && (
        <div
          className="absolute rounded-full"
          style={{
            inset: '-4px',
            background: bg,
            opacity: 0.25,
            animation: `pulse ${className === 'typing' ? '1.2s' : '2.4s'} ease-in-out infinite`,
          }}
        />
      )}
    </div>
  );
}

function StatPill({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
      style={{
        background: 'var(--bg-soft)',
        fontSize: '11px',
        fontFamily: 'var(--font-mono)',
      }}
    >
      <span style={{ color: 'var(--ink-faint)', fontSize: '9px', letterSpacing: '0.1em', fontWeight: 600 }}>
        {label}
      </span>
      <span style={{ color: 'var(--ink-primary)', fontWeight: 600, fontSize: '12px' }}>
        {value}
      </span>
    </div>
  );
}

function FooterBtn({
  children,
  onClick,
  primary,
}: {
  children: React.ReactNode;
  onClick: () => void;
  primary?: boolean;
}) {
  return (
    <motion.button
      className="inline-flex items-center gap-1.5 cursor-pointer select-none"
      style={{
        padding: '5px 12px',
        border: primary ? 'none' : '1px solid var(--border-line)',
        background: primary ? 'var(--ink-primary)' : 'var(--bg-card)',
        color: primary ? '#fff' : 'var(--ink-muted)',
        borderRadius: '8px',
        fontFamily: 'var(--font-mono)',
        fontSize: '10px',
        letterSpacing: '0.08em',
        textTransform: 'uppercase' as const,
        fontWeight: 500,
      }}
      onClick={onClick}
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.15 }}
    >
      {children}
    </motion.button>
  );
}
