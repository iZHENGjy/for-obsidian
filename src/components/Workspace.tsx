'use client';
import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Chapter, World } from '@/data/foundations';
import { SYMBOLS } from '@/data/symbols';
import { SHORTCUTS } from '@/data/shortcuts';
import { KEY_HINTS } from '@/data/key-hints';
import { renderPreview } from '@/lib/renderer';
import { escapeHtml, getLevelLabel } from '@/lib/utils';

interface WorkspaceProps {
  chapter: Chapter;
  world: World;
  continentTitle: string;
  exIdx: number;
  typed: string;
  isCompleted: boolean;
  leftOpen: boolean;
  rightOpen: boolean;
}

export default function Workspace({
  chapter, world, continentTitle, exIdx, typed, isCompleted, leftOpen, rightOpen,
}: WorkspaceProps) {
  const exercise = chapter.exercises[exIdx];
  const target = exercise.content;
  const mode = world.mode;
  const level = getLevelLabel(exIdx);
  const isPassage = !!exercise.passage;

  const targetRenderedRef = useRef<HTMLDivElement>(null);
  const inputRenderedRef = useRef<HTMLDivElement>(null);
  const keyBubbleRef = useRef<HTMLDivElement>(null);
  const kbCharRef = useRef<HTMLSpanElement>(null);
  const kbKeysRef = useRef<HTMLSpanElement>(null);
  const targetCodeRef = useRef<HTMLDivElement>(null);

  // 渲染目标预览
  useEffect(() => {
    if (targetRenderedRef.current) renderPreview(targetRenderedRef.current, target, mode, false, isPassage);
  }, [target, mode, isPassage]);

  // 渲染输入预览
  useEffect(() => {
    const el = inputRenderedRef.current;
    if (!el) return;
    if (!typed.trim()) {
      el.innerHTML = '';
      el.style.display = 'flex';
      el.style.alignItems = 'center';
      el.style.justifyContent = 'center';
      el.style.color = 'var(--ink-ghost)';
      el.style.fontFamily = 'var(--font-mono)';
      el.style.fontSize = '12px';
      el.style.animation = 'breathe 2.4s ease-in-out infinite';
      el.textContent = 'Start typing…';
      return;
    }
    el.style.display = '';
    el.style.animation = '';
    renderPreview(el, typed, mode, true, isPassage);
  }, [typed, mode, isPassage]);

  // 按键提示气泡
  useEffect(() => {
    const bubble = keyBubbleRef.current;
    if (!bubble || !kbCharRef.current || !kbKeysRef.current) return;
    const pos = typed.length;
    if (pos >= target.length || isCompleted) { bubble.style.opacity = '0'; return; }
    const ch = target[pos];
    const hint = KEY_HINTS[ch];
    if (!hint) { bubble.style.opacity = '0'; return; }
    const charEl = targetCodeRef.current?.querySelector(`[data-char-idx="${pos}"]`);
    if (!charEl) { bubble.style.opacity = '0'; return; }
    const rect = charEl.getBoundingClientRect();
    kbCharRef.current.textContent = ch === ' ' ? '␣' : ch;
    kbKeysRef.current.textContent = hint.keys;
    bubble.style.left = (rect.left + rect.width / 2) + 'px';
    bubble.style.top = (rect.top - 4) + 'px';
    bubble.style.opacity = '1';
  }, [typed, target, isCompleted]);

  const targetCodeHtml = buildTargetCodeHtml(target, typed);
  const inputCodeHtml = buildInputCodeHtml(target, typed);

  let gridCols = '0 1fr 0';
  if (leftOpen && rightOpen) gridCols = 'var(--left-width) 1fr var(--right-width)';
  else if (leftOpen) gridCols = 'var(--left-width) 1fr 0';
  else if (rightOpen) gridCols = '0 1fr var(--right-width)';

  return (
    <>
      <div className="h-full" style={{ display: 'grid', gridTemplateColumns: gridCols, transition: 'grid-template-columns 0.35s var(--ease-spring)' }}>
        {/* 左侧边栏 */}
        <aside
          className="flex flex-col overflow-hidden"
          style={{
            background: 'var(--bg-glass-heavy)',
            backdropFilter: 'blur(16px)',
            borderRight: '1px solid var(--border-hair)',
            minWidth: 0,
            visibility: leftOpen ? 'visible' : 'hidden',
          }}
        >
          <SidebarHeader number="01" title="Symbols" />
          <div className="flex-1 overflow-y-auto px-5 py-3 pb-6">
            <SymbolsPanel mode={mode} />
          </div>
        </aside>

        {/* 主内容区 */}
        <main className="flex flex-col overflow-y-auto min-w-0" style={{ padding: '32px 48px 48px' }}>
          {/* 练习头部 */}
          <motion.div
            className="max-w-[840px] mx-auto mb-6 w-full flex items-end justify-between gap-6"
            key={`${chapter.id}-${exIdx}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col gap-1 min-w-0 flex-1">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.15em', color: 'var(--ink-faint)', fontWeight: 500 }}>
                <strong style={{ color: 'var(--ink-primary)' }}>{chapter.id.toUpperCase()}</strong>
                {' · '}Exercise {exIdx + 1} of {chapter.exercises.length}
              </div>
              <h1 className="flex items-center gap-3" style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '26px', letterSpacing: '-0.02em', color: 'var(--ink-primary)', lineHeight: 1.2 }}>
                {exercise.title}
                {isPassage && <PassageBadge />}
              </h1>
              <div style={{ fontSize: '12px', color: 'var(--ink-faint)', marginTop: '2px' }}>
                {world.title} · {chapter.title}
              </div>
            </div>
            <div className="flex gap-4 items-center" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
              <ProgressDots total={chapter.exercises.length} current={exIdx} exercises={chapter.exercises} />
              <MetaPill label="Level" value={level} />
              <MetaPill label="Chars" value={String(target.length)} />
            </div>
          </motion.div>

          {/* 目标卡片 */}
          <motion.div
            className={`max-w-[840px] mx-auto mb-4 w-full relative ${isCompleted ? 'confetti-burst' : ''}`}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-hair)',
              borderRadius: 'var(--radius-xl)',
              padding: '24px 30px 20px',
              boxShadow: isCompleted ? undefined : 'var(--shadow-glow)',
              animation: isCompleted ? 'completeFlash 0.7s var(--ease-spring)' : undefined,
            }}
            key={`target-${chapter.id}-${exIdx}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <CardLabel text="Target" accent />
            <SectionLabel text="Code" />
            <div
              ref={targetCodeRef}
              style={{ fontFamily: 'var(--font-mono)', fontSize: isPassage ? '13px' : '14.5px', lineHeight: isPassage ? 1.8 : 1.75, wordBreak: 'break-word', whiteSpace: 'pre-wrap', minHeight: '24px' }}
              dangerouslySetInnerHTML={{ __html: targetCodeHtml }}
            />
            <Divider />
            <SectionLabel text="Preview" />
            <div ref={targetRenderedRef} style={{ textAlign: isPassage ? 'left' : 'center', minHeight: '56px', fontSize: isPassage ? '16px' : '18px', color: 'var(--ink-primary)', overflowX: 'auto', padding: '6px 0' }} />
          </motion.div>

          {/* 输入卡片 */}
          <motion.div
            className="max-w-[840px] mx-auto mb-4 w-full relative"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-hair)',
              borderRadius: 'var(--radius-xl)',
              padding: '24px 30px 20px',
              boxShadow: 'var(--shadow-sm)',
            }}
            key={`input-${chapter.id}-${exIdx}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <CardLabel text="Your Input" />
            <SectionLabel text="Code" />
            <div
              style={{ fontFamily: 'var(--font-mono)', fontSize: isPassage ? '13px' : '14.5px', lineHeight: isPassage ? 1.8 : 1.75, wordBreak: 'break-word', whiteSpace: 'pre-wrap', minHeight: '24px' }}
              dangerouslySetInnerHTML={{ __html: inputCodeHtml }}
            />
            <Divider />
            <SectionLabel text="Preview" />
            <div ref={inputRenderedRef} style={{ textAlign: isPassage ? 'left' : 'center', minHeight: '56px', overflowX: 'auto', padding: '6px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-ghost)', fontFamily: 'var(--font-mono)', fontSize: '12px', animation: 'breathe 2.4s ease-in-out infinite' }}>
              Start typing…
            </div>
          </motion.div>
        </main>

        {/* 右侧边栏 */}
        <aside
          className="flex flex-col overflow-hidden"
          style={{
            background: 'var(--bg-glass-heavy)',
            backdropFilter: 'blur(16px)',
            borderLeft: '1px solid var(--border-hair)',
            minWidth: 0,
            visibility: rightOpen ? 'visible' : 'hidden',
          }}
        >
          <SidebarHeader number="02" title="Shortcuts" />
          <div className="flex-1 overflow-y-auto px-5 py-3 pb-6">
            <ShortcutsPanel />
          </div>
        </aside>
      </div>

      {/* 按键提示气泡 */}
      <div
        ref={keyBubbleRef}
        className="fixed pointer-events-none z-[200] flex items-center gap-2"
        style={{
          background: 'var(--ink-primary)',
          color: '#fff',
          padding: '6px 12px',
          borderRadius: '10px',
          fontFamily: 'var(--font-mono)',
          fontSize: '11px',
          opacity: 0,
          transform: 'translate(-50%, -100%) translateY(-10px)',
          transition: 'opacity 0.15s, top 0.12s, left 0.12s',
          whiteSpace: 'nowrap',
          boxShadow: '0 8px 24px rgba(0,0,0,0.28)',
        }}
      >
        <span ref={kbCharRef} style={{ fontWeight: 700, fontSize: '13px' }} />
        <span ref={kbKeysRef} style={{ opacity: 0.75 }} />
        <div className="absolute" style={{ bottom: '-4px', left: '50%', transform: 'translateX(-50%) rotate(45deg)', width: '8px', height: '8px', background: 'var(--ink-primary)' }} />
      </div>
    </>
  );
}

// ===== 子组件 =====

function SidebarHeader({ number, title }: { number: string; title: string }) {
  return (
    <div className="px-5 pt-5 pb-3 shrink-0">
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.15em', color: 'var(--ink-faint)', fontWeight: 600, marginBottom: '2px' }}>
        {number}
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '17px', color: 'var(--ink-primary)' }}>
        {title}
      </div>
      <div className="mt-3 h-px" style={{ background: 'linear-gradient(90deg, var(--accent), var(--border-hair) 60%, transparent)' }} />
    </div>
  );
}

function SymbolsPanel({ mode }: { mode: 'latex' | 'mermaid' }) {
  const symbols = SYMBOLS[mode] || [];
  return (
    <>
      {symbols.map((group) => (
        <div key={group.category} className="mt-4 first:mt-0">
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginBottom: '8px', fontWeight: 600 }}>
            {group.category}
          </div>
          {group.items.map((item) => (
            <motion.div
              key={item.syntax}
              className="flex flex-col gap-0.5 mb-1.5 cursor-pointer"
              style={{
                padding: '8px 10px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-hair)',
                boxShadow: 'var(--shadow-xs)',
              }}
              whileHover={{ y: -1, boxShadow: 'var(--shadow-sm)', borderColor: 'var(--border-strong)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigator.clipboard.writeText(item.syntax)}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--ink-primary)', fontWeight: 500 }}>
                {item.syntax}
              </div>
              <div style={{ fontSize: '10px', color: 'var(--ink-faint)' }}>{item.name}</div>
            </motion.div>
          ))}
        </div>
      ))}
    </>
  );
}

function ShortcutsPanel() {
  return (
    <>
      {SHORTCUTS.map((g) => (
        <div key={g.group} className="mb-5">
          <div className="flex items-center gap-1.5 mb-2" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--ink-faint)', fontWeight: 600 }}>
            <span className="rounded-full" style={{ width: '4px', height: '4px', background: 'var(--accent)' }} />
            {g.group}
          </div>
          {g.items.map((item) => (
            <div key={item.label} className="flex items-center justify-between" style={{ padding: '6px 0', fontSize: '12px', borderBottom: '1px solid var(--border-hair)' }}>
              <span style={{ color: 'var(--ink-muted)', fontSize: '11px' }}>{item.label}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', padding: '2px 7px', borderRadius: '6px', background: 'var(--bg-soft)', color: 'var(--ink-primary)', fontWeight: 500 }}>
                {item.key}
              </span>
            </div>
          ))}
        </div>
      ))}
    </>
  );
}

function PassageBadge() {
  return (
    <span className="inline-flex items-center gap-1" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)', padding: '3px 8px', borderRadius: '6px', background: 'var(--accent-soft)', fontWeight: 600 }}>
      Passage
    </span>
  );
}

function ProgressDots({ total, current, exercises }: { total: number; current: number; exercises: { passage?: boolean }[] }) {
  return (
    <div className="flex gap-0.5 items-center">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className="relative"
          style={{
            width: i === current ? '16px' : '10px',
            height: '3px',
            borderRadius: '2px',
            background: i < current ? 'var(--ink-primary)' : i === current ? 'var(--accent)' : 'var(--border-line)',
            transition: 'all 0.3s var(--ease-spring)',
          }}
        />
      ))}
    </div>
  );
}

function MetaPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-1 px-2 py-1 rounded-md" style={{ background: 'var(--bg-soft)' }}>
      <span style={{ fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{label}</span>
      <span style={{ fontSize: '11px', color: 'var(--ink-primary)', fontWeight: 600 }}>{value}</span>
    </div>
  );
}

function CardLabel({ text, accent }: { text: string; accent?: boolean }) {
  return (
    <div className="absolute" style={{
      top: '-9px', left: '22px',
      background: 'var(--bg-page)',
      padding: '0 10px',
      fontFamily: 'var(--font-mono)',
      fontSize: '10px',
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: accent ? 'var(--accent)' : 'var(--ink-faint)',
      fontWeight: 600,
    }}>
      {text}
    </div>
  );
}

function SectionLabel({ text }: { text: string }) {
  return (
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginBottom: '8px', fontWeight: 600 }}>
      {text}
    </div>
  );
}

function Divider() {
  return (
    <div className="relative" style={{ height: '1px', background: 'var(--border-hair)', margin: '16px -30px 12px' }}>
      <div className="absolute" style={{ top: 0, left: '50%', transform: 'translateX(-50%)', width: '32px', height: '1px', background: 'var(--accent)', opacity: 0.3 }} />
    </div>
  );
}

// ===== 字符渲染 =====
function buildTargetCodeHtml(target: string, typed: string): string {
  let html = '';
  for (let i = 0; i < target.length; i++) {
    const tc = target[i];
    let cls = 'pending';
    if (i < typed.length) cls = typed[i] === tc ? 'correct' : 'incorrect';
    else if (i === typed.length) cls = 'current';
    // 刚正确输入的字符加弹跳动画
    const justTyped = i === typed.length - 1 && cls === 'correct';
    const extra = justTyped ? 'animation:charPop 0.15s ease-out;' : '';
    if (tc === '\n') { html += `<span style="${charStyles(cls)}${extra}" data-char-idx="${i}">↵</span><br>`; continue; }
    html += `<span style="${charStyles(cls)}${extra}" data-char-idx="${i}">${tc === ' ' ? '·' : escapeHtml(tc)}</span>`;
  }
  return html;
}

function buildInputCodeHtml(target: string, typed: string): string {
  if (!typed.length) return '<span style="opacity:0.3; color: var(--ink-faint);">type here…</span>';
  let html = '';
  for (let i = 0; i < typed.length; i++) {
    const uc = typed[i], tc = target[i], ok = uc === tc;
    let cls = ok ? 'correct' : 'incorrect';
    if (uc === '\n' || (tc === '\n' && !ok)) { html += `<span style="${charStyles(cls)}">↵</span><br>`; continue; }
    if (uc === ' ' && !ok) cls = 'space-incorrect';
    html += `<span style="${charStyles(cls)}">${(uc === ' ' ? '·' : escapeHtml(uc))}</span>`;
  }
  if (typed.length < target.length) html += '<span style="opacity:0.5; color: var(--accent);">|</span>';
  return html;
}

function charStyles(cls: string): string {
  const base = 'position:relative;transition:color 0.1s,background 0.1s;';
  switch (cls) {
    case 'correct':   return base + 'color:var(--ink-primary);opacity:0.35;';
    case 'incorrect': return base + 'color:var(--semantic-error);background:var(--semantic-error-soft);border-bottom:1.5px wavy var(--semantic-error);border-radius:2px 2px 0 0;';
    case 'current':   return base + 'color:#fff;background:var(--accent);border-radius:3px;box-shadow:0 0 0 2px var(--accent);animation:cursorBlink 1s step-end infinite;';
    case 'space-incorrect': return base + 'background:var(--semantic-error-soft);border-radius:2px;';
    default:          return base + 'color:var(--ink-primary);opacity:0.2;';
  }
}
