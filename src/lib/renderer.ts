// KaTeX 和 Mermaid 渲染工具 — npm 包方式
import katex from 'katex';
import mermaid from 'mermaid';

let mermaidReady = false;

// 初始化 mermaid（只调一次）
function ensureMermaid() {
  if (!mermaidReady) {
    mermaid.initialize({ startOnLoad: false, theme: 'neutral' });
    mermaidReady = true;
  }
}

// 渲染 Passage（混合 文本 + $...$ + $$...$$）
function renderPassage(el: HTMLElement, content: string) {
  el.innerHTML = '';
  const blocks = content.split(/(\$\$[\s\S]*?\$\$)/g);
  blocks.forEach((block) => {
    if (block.startsWith('$$') && block.endsWith('$$')) {
      const math = block.slice(2, -2);
      const displayEl = document.createElement('div');
      try {
        katex.render(math, displayEl, {
          throwOnError: false,
          displayMode: true,
          errorColor: 'transparent',
          strict: 'ignore',
        });
      } catch {}
      el.appendChild(displayEl);
    } else {
      const inlineParts = block.split(/(\$[^$\n]+\$)/g);
      const p = document.createElement('p');
      p.style.margin = '0.3em 0';
      inlineParts.forEach((part) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          const math = part.slice(1, -1);
          const span = document.createElement('span');
          try {
            katex.render(math, span, {
              throwOnError: false,
              displayMode: false,
              errorColor: 'transparent',
              strict: 'ignore',
            });
          } catch {
            span.textContent = part;
          }
          p.appendChild(span);
        } else {
          const text = part.replace(/\\\\/g, '\n').replace(/\\%/g, '%');
          p.appendChild(document.createTextNode(text));
        }
      });
      if (p.textContent?.trim() || p.childNodes.length > 0) el.appendChild(p);
    }
  });
}

// 统一渲染入口
export async function renderPreview(
  el: HTMLElement,
  content: string,
  mode: 'latex' | 'mermaid',
  isLiveInput: boolean,
  isPassage: boolean
) {
  content = content.trim();

  if (mode === 'latex') {
    try {
      el.className = isLiveInput ? 'input-rendered' : 'target-rendered';
      if (isPassage) {
        renderPassage(el, content);
      } else {
        katex.render(content, el, {
          throwOnError: false,
          displayMode: true,
          errorColor: 'transparent',
          strict: 'ignore',
        });
        if (el.querySelector('.katex-error') && isLiveInput) {
          el.className = 'input-rendered waiting';
          el.textContent = 'continue typing…';
        }
      }
    } catch {
      el.className = isLiveInput ? 'input-rendered waiting' : 'target-rendered empty-wait';
      el.textContent = isLiveInput ? 'continue typing…' : 'render error';
    }
  } else if (mode === 'mermaid') {
    ensureMermaid();
    try {
      el.className = isLiveInput ? 'input-rendered' : 'target-rendered';
      el.innerHTML = '';
      const id =
        'mmd-' +
        (isLiveInput ? 'i' : 't') +
        '-' +
        Date.now() +
        '-' +
        Math.floor(Math.random() * 9999);
      const { svg } = await mermaid.render(id, content);
      el.innerHTML = svg;
    } catch {
      el.className = isLiveInput ? 'input-rendered waiting' : 'target-rendered empty-wait';
      el.textContent = isLiveInput ? 'continue typing…' : 'render error';
    }
  }
}
