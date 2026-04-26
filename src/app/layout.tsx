import type { Metadata } from "next";
import { ThemeProvider } from '@/contexts/ThemeContext';
import 'katex/dist/katex.min.css';
import "./globals.css";

export const metadata: Metadata = {
  title: "For Obsidian — A LaTeX & Mermaid Typing Trainer",
  description:
    "Monkeytype's flow applied to LaTeX and Mermaid. 220 curated exercises, from fractions to architecture diagrams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* 防闪烁：在 HTML 解析时立即设置主题 */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function(){
            var t=localStorage.getItem('fo-theme');
            if(t)document.documentElement.setAttribute('data-theme',t);
            else if(window.matchMedia('(prefers-color-scheme:dark)').matches)
              document.documentElement.setAttribute('data-theme','dark');
          })();
        `}} />
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,400;1,9..144,500&family=JetBrains+Mono:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
