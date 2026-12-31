import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ChibiCharacter from '@/components/ChibiCharacter';

export default function ScrollGuide() {
  const [visible, setVisible] = useState(false);
  const [waving, setWaving] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 60, scale: 0.6 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 60, scale: 0.6 }}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.94 }}
          onMouseEnter={() => setWaving(true)}
          onMouseLeave={() => setWaving(false)}
          onClick={() => {
            setWaving(true);
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            window.setTimeout(() => setWaving(false), 1800);
          }}
          aria-label="Jump to contact section"
          className="fixed bottom-5 right-5 z-40 hidden sm:block"
          title="Sanjana is waving — say hi back!"
        >
          <ChibiCharacter className="w-20" waving={waving} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
