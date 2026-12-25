import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const CURTAIN_EASE = [0.76, 0, 0.24, 1];
const SMOOTH_EASE = [0.22, 1, 0.36, 1];

export default function SplashScreen({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !reduced;
  });

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 2350);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="splash"
          aria-hidden="true"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: CURTAIN_EASE }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0E1111] border-b-2 border-[#B4F000]"
        >
          {/* Subtle architectural corner grids */}
          <div className="corner-grid pointer-events-none absolute left-0 top-0 h-56 w-56 opacity-50 [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_75%)]" />
          <div className="corner-grid pointer-events-none absolute bottom-0 right-0 h-56 w-56 opacity-50 [mask-image:radial-gradient(ellipse_at_bottom_right,black_30%,transparent_75%)]" />

          {/* Center Emblem + Animated Lime Ring */}
          <div className="relative flex flex-col items-center">
            <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
              <svg
                viewBox="0 0 120 120"
                className="absolute inset-0 h-full w-full -rotate-90"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="56"
                  fill="none"
                  stroke="#262E2E"
                  strokeWidth="2.5"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="56"
                  fill="none"
                  stroke="#B4F000"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.1, ease: SMOOTH_EASE }}
                />
              </svg>

              <motion.img
                src="./images/logo.png"
                alt="Delor Christ"
                width={96}
                height={96}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, ease: SMOOTH_EASE }}
                className="h-[82%] w-[82%] rounded-full object-cover"
              />
            </div>

            {/* Brand Name Masked Reveal */}
            <div className="mt-6 overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.2, ease: SMOOTH_EASE }}
                className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
              >
                Delor Christ
              </motion.p>
            </div>

            <div className="mt-1.5 overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.34, ease: SMOOTH_EASE }}
                className="font-mono text-xs uppercase tracking-[0.2em] text-[#B4F000]"
              >
                Full-Stack &amp; Data / IA
              </motion.p>
            </div>

            {/* Thin Electric Lime Progress Bar */}
            <div className="mt-7 h-[2px] w-44 overflow-hidden rounded-full bg-[#262E2E]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.05, delay: 0.2, ease: SMOOTH_EASE }}
                className="h-full w-full origin-left bg-[#B4F000]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
