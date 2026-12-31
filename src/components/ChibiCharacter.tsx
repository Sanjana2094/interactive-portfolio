import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { MouseEvent as ReactMouseEvent } from 'react';

type Props = {
  className?: string;
  waving?: boolean;
  onToggleWave?: () => void;
};

export default function ChibiCharacter({ className = 'w-44', waving, onToggleWave }: Props) {
  const [internalWave, setInternalWave] = useState(false);
  const isWaving = waving ?? internalWave;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 14 });
  const sy = useSpring(my, { stiffness: 55, damping: 14 });
  const headX = useTransform(sx, (v) => v * 5);
  const headY = useTransform(sy, (v) => v * 3.5);
  const pupilX = useTransform(sx, (v) => v * 1.8);
  const pupilY = useTransform(sy, (v) => v * 1.2);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 2);
      my.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [mx, my]);

  const handleClick = (_e: ReactMouseEvent) => {
    if (onToggleWave) onToggleWave();
    else setInternalWave((w) => !w);
  };

  return (
    <motion.div
      className={`select-none ${className}`}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      style={{ filter: 'drop-shadow(0 20px 28px rgba(124, 58, 237, 0.4))' }}
    >
      <svg
        viewBox="0 0 220 250"
        onClick={handleClick}
        className="h-auto w-full cursor-pointer"
        role="img"
        aria-label="Chibi developer character"
      >
        {/* ponytail */}
        <path
          d="M60 82 C 32 94, 26 134, 42 164 C 50 176, 64 170, 62 152 C 58 132, 60 106, 70 90 Z"
          fill="#6b4226"
        />
        <ellipse cx="60" cy="90" rx="7" ry="5" fill="#fbbf24" />

        {/* head group follows cursor */}
        <motion.g style={{ x: headX, y: headY }}>
          {/* back hair */}
          <circle cx="110" cy="96" r="58" fill="#6b4226" />
          {/* ears */}
          <circle cx="66" cy="106" r="7" fill="#f0c39a" />
          <circle cx="154" cy="106" r="7" fill="#f0c39a" />
          {/* face */}
          <ellipse cx="110" cy="104" rx="45" ry="42" fill="#f7d0b0" />
          {/* bangs */}
          <path
            d="M65 96 C 68 56, 152 56, 155 96 C 147 76, 130 70, 110 70 C 90 70, 73 76, 65 96 Z"
            fill="#6b4226"
          />
          <path d="M96 70 C 98 78, 100 84, 100 90" stroke="#5a3a22" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M124 70 C 122 78, 120 84, 120 90" stroke="#5a3a22" strokeWidth="2" fill="none" strokeLinecap="round" />

          {/* eyes (blink) */}
          <motion.g
            animate={{ scaleY: [1, 1, 0.08, 1] }}
            transition={{ duration: 4.2, times: [0, 0.9, 0.94, 1], repeat: Infinity }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          >
            <ellipse cx="92" cy="108" rx="9.5" ry="11.5" fill="#ffffff" stroke="#2d1b12" strokeWidth="1.4" />
            <ellipse cx="128" cy="108" rx="9.5" ry="11.5" fill="#ffffff" stroke="#2d1b12" strokeWidth="1.4" />
            <motion.g style={{ x: pupilX, y: pupilY }}>
              <circle cx="92" cy="110" r="5.6" fill="#3b2314" />
              <circle cx="128" cy="110" r="5.6" fill="#3b2314" />
              <circle cx="94.2" cy="107.5" r="2" fill="#ffffff" />
              <circle cx="130.2" cy="107.5" r="2" fill="#ffffff" />
              <circle cx="90" cy="113" r="1.1" fill="#ffffff" opacity="0.9" />
              <circle cx="126" cy="113" r="1.1" fill="#ffffff" opacity="0.9" />
            </motion.g>
          </motion.g>

          {/* brows */}
          <path d="M82 92 Q 92 87 101 91" stroke="#5a3a22" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M119 91 Q 128 87 138 92" stroke="#5a3a22" strokeWidth="2.4" fill="none" strokeLinecap="round" />

          {/* blush */}
          <ellipse cx="78" cy="122" rx="8" ry="4.5" fill="#f4979e" opacity="0.75" />
          <ellipse cx="142" cy="122" rx="8" ry="4.5" fill="#f4979e" opacity="0.75" />

          {/* mouth */}
          <path d="M103 126 Q 110 133 117 126" stroke="#a05a4a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </motion.g>

        {/* body: white hoodie */}
        <rect x="74" y="142" width="72" height="62" rx="24" fill="#ffffff" stroke="#e2dcf0" strokeWidth="1.5" />
        <path d="M84 148 Q 110 130 136 148 Q 124 140 110 140 Q 96 140 84 148 Z" fill="#ece7f8" />
        <line x1="100" y1="152" x2="98" y2="168" stroke="#c9c2dd" strokeWidth="2" strokeLinecap="round" />
        <line x1="120" y1="152" x2="122" y2="168" stroke="#c9c2dd" strokeWidth="2" strokeLinecap="round" />
        <circle cx="98" cy="169" r="2.2" fill="#c9c2dd" />
        <circle cx="122" cy="169" r="2.2" fill="#c9c2dd" />
        <path d="M92 182 Q 110 176 128 182 L 128 198 Q 110 203 92 198 Z" fill="#f1edf9" />

        {/* left arm resting */}
        <rect x="62" y="150" width="15" height="44" rx="7.5" fill="#ffffff" stroke="#e2dcf0" strokeWidth="1.5" transform="rotate(14 70 152)" />
        <circle cx="66" cy="196" r="6.5" fill="#f7d0b0" />

        {/* right arm waving */}
        <motion.g
          animate={{ rotate: isWaving ? [-16, 24, -16] : [-7, -3, -7] }}
          transition={{ repeat: Infinity, duration: isWaving ? 0.7 : 3.4, ease: 'easeInOut' }}
          style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
        >
          <rect x="142" y="112" width="15" height="48" rx="7.5" fill="#ffffff" stroke="#e2dcf0" strokeWidth="1.5" />
          <circle cx="149.5" cy="112" r="7" fill="#f7d0b0" />
        </motion.g>

        {/* legs: dark maroon pants */}
        <rect x="90" y="202" width="14" height="20" rx="4" fill="#4a1d24" />
        <rect x="116" y="202" width="14" height="20" rx="4" fill="#4a1d24" />

        {/* yellow sneakers */}
        <g>
          <rect x="82" y="220" width="27" height="13" rx="6.5" fill="#facc15" />
          <rect x="82" y="228" width="27" height="5" rx="2.5" fill="#ffffff" />
          <rect x="111" y="220" width="27" height="13" rx="6.5" fill="#facc15" />
          <rect x="111" y="228" width="27" height="5" rx="2.5" fill="#ffffff" />
        </g>
      </svg>
    </motion.div>
  );
}
