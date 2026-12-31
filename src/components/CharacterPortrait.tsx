import { motion } from 'framer-motion';

export const CHARACTER_IMAGE =
  'https://img.freepik.com/premium-photo/anime-girl-with-ponytails-red-sweater-standing-front-white-background-generative-ai_1028723-19020.jpg';

export default function CharacterPortrait({
  className = 'w-44',
  onClick,
  title,
}: {
  className?: string;
  onClick?: () => void;
  title?: string;
}) {
  return (
    <motion.div
      className={`select-none ${className}`}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={{ scale: 1.06 }}
      whileTap={onClick ? { scale: 0.96 } : undefined}
      onClick={onClick}
      style={{ filter: 'drop-shadow(0 20px 28px rgba(124, 58, 237, 0.45))' }}
      title={title}
    >
      <div className="relative rounded-full p-[3px] bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 shadow-lg shadow-violet-600/40">
        <img
          src={CHARACTER_IMAGE}
          alt="Sanjana's developer avatar"
          draggable={false}
          className="h-full w-full rounded-full object-cover"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-violet-300/40"
        />
      </div>
    </motion.div>
  );
}
