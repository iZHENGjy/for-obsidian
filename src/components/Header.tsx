'use client';
import { motion } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';

interface HeaderProps {
  crumb: string;
  onGoHome: () => void;
  onToggleLeft: () => void;
  onToggleRight: () => void;
  showControls: boolean;
}

export default function Header({
  crumb,
  onGoHome,
  onToggleLeft,
  onToggleRight,
  showControls,
}: HeaderProps) {
  return (
    <header
      className="flex items-center justify-between px-6 relative z-20"
      style={{
        height: 'var(--header-height)',
        background: 'var(--bg-glass-heavy)',
        backdropFilter: 'saturate(180%) blur(20px)',
        WebkitBackdropFilter: 'saturate(180%) blur(20px)',
        borderBottom: '1px solid var(--border-hair)',
      }}
    >
      {/* 品牌 */}
      <motion.div
        className="flex items-center gap-3 cursor-pointer select-none"
        onClick={onGoHome}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
      >
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: '18px',
            fontVariationSettings: '"opsz" 48',
            letterSpacing: '-0.02em',
            color: 'var(--ink-primary)',
          }}
        >
          <em className="font-normal italic" style={{ fontWeight: 400 }}>For</em>{' '}
          Obsidian
        </div>
        <div
          className="hidden sm:flex items-center gap-2.5"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--ink-faint)',
          }}
        >
          <span
            className="w-4 h-px"
            style={{ background: 'var(--ink-ghost)' }}
          />
          Typing Trainer
        </div>
      </motion.div>

      {/* 右侧 */}
      <div className="flex items-center gap-1">
        {/* 面包屑 */}
        {crumb && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:flex items-center gap-2 mr-3"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              letterSpacing: '0.04em',
              color: 'var(--ink-muted)',
            }}
            dangerouslySetInnerHTML={{ __html: crumb }}
          />
        )}

        {showControls && (
          <motion.div
            className="flex items-center gap-0.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <IconBtn
              title="Symbols (Ctrl+B)"
              onClick={onToggleLeft}
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <line x1="9" y1="3" x2="9" y2="21" />
                </svg>
              }
            />
            <IconBtn
              title="Shortcuts (Ctrl+L)"
              onClick={onToggleRight}
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <line x1="15" y1="3" x2="15" y2="21" />
                </svg>
              }
            />
          </motion.div>
        )}

        <div className="w-px h-5 mx-1.5" style={{ background: 'var(--border-line)' }} />

        <ThemeToggle />

        <IconBtn
          title="Map"
          onClick={onGoHome}
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 10l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            </svg>
          }
        />
      </div>
    </header>
  );
}

function IconBtn({
  title,
  onClick,
  icon,
}: {
  title: string;
  onClick: () => void;
  icon: React.ReactNode;
}) {
  return (
    <motion.button
      className="inline-flex items-center justify-center rounded-lg cursor-pointer"
      style={{
        width: '32px',
        height: '32px',
        border: 'none',
        background: 'transparent',
        color: 'var(--ink-muted)',
      }}
      title={title}
      onClick={onClick}
      whileHover={{
        background: 'var(--bg-soft)',
        color: 'var(--ink-primary)',
        scale: 1.05,
      }}
      whileTap={{ scale: 0.92 }}
      transition={{ duration: 0.15 }}
    >
      <span style={{ width: '16px', height: '16px', display: 'flex' }}>
        {icon}
      </span>
    </motion.button>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <motion.button
      className="inline-flex items-center justify-center rounded-lg cursor-pointer"
      style={{
        width: '32px',
        height: '32px',
        border: 'none',
        background: 'transparent',
        color: 'var(--ink-muted)',
      }}
      title={theme === 'light' ? 'Dark mode' : 'Light mode'}
      onClick={toggleTheme}
      whileHover={{ background: 'var(--bg-soft)', color: 'var(--ink-primary)', scale: 1.05 }}
      whileTap={{ scale: 0.92 }}
      transition={{ duration: 0.15 }}
    >
      <motion.span
        style={{ width: '16px', height: '16px', display: 'flex' }}
        initial={false}
        animate={{ rotate: theme === 'dark' ? 180 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {theme === 'light' ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
        )}
      </motion.span>
    </motion.button>
  );
}
