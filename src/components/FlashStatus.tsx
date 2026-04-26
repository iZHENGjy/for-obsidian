'use client';
import { motion, AnimatePresence } from 'framer-motion';

interface FlashStatusProps {
  message: string;
  visible: boolean;
}

export default function FlashStatus({ message, visible }: FlashStatusProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed left-1/2 z-[100] pointer-events-none"
          style={{
            bottom: '68px',
            background: 'var(--ink-primary)',
            color: '#fff',
            padding: '8px 20px',
            borderRadius: '999px',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.06em',
            boxShadow: '0 8px 32px rgba(0,0,0,0.24)',
          }}
          initial={{ opacity: 0, x: '-50%', y: 8 }}
          animate={{ opacity: 1, x: '-50%', y: -8 }}
          exit={{ opacity: 0, x: '-50%', y: 8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
