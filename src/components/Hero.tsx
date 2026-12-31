import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import DevScene from '@/components/three/DevScene';
import CharacterPortrait from '@/components/CharacterPortrait';

function LazyDevScene() {
  return (
    <div className="h-full w-full">
      <Suspense
        fallback={
          <div className="flex h-full items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-2 border-violet-500/30 border-t-violet-400" />
          </div>
        }
      >
        <Canvas
          shadows
          camera={{ position: [0, 3.2, 8.5], fov: 45 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <fog attach="fog" args={['#05010f', 16, 34]} />
          <Suspense fallback={null}>
            <DevScene />
            <ContactShadows position={[0, 0.01, 0]} opacity={0.6} scale={14} blur={2.4} far={4} color="#1e1040" />
          </Suspense>
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            minPolarAngle={Math.PI / 3.4}
            maxPolarAngle={Math.PI / 2.05}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Canvas>
      </Suspense>
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const characterY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const characterRotate = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const characterScale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const [waving, setWaving] = useState(false);

  return (
    <section id="home" ref={ref} className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-10">
      {/* cyber grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(139,92,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.5) 1px, transparent 1px)',
          backgroundSize: '52px 52px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 40%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 40%, black, transparent)',
        }}
      />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-violet-700/20 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[300px] w-[420px] rounded-full bg-cyan-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-4">
        <div className="text-center lg:text-left">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium tracking-wide text-violet-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to opportunities
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="font-display text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl xl:text-6xl"
          >
            Sanjana Mengaji
            <span className="mt-3 block text-2xl font-semibold sm:text-3xl xl:text-4xl">
              <span className="gradient-text text-glow">Full Stack Python Developer</span>
              <span className="text-slate-400"> &amp; </span>
              <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Cybersecurity Enthusiast
              </span>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 lg:mx-0 sm:text-lg"
          >
            I craft full stack web applications with Python and Django, and I dig into
            networks and security to keep them safe.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/40"
            >
              <span className="relative z-10">Explore My Work</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-xl border border-violet-400/40 bg-violet-500/10 px-7 py-3.5 text-sm font-semibold text-violet-200 transition-colors hover:border-violet-300 hover:bg-violet-500/25 hover:text-white"
            >
              Contact Me
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          style={{ y: characterY, rotate: characterRotate, scale: characterScale }}
          className="relative h-[420px] sm:h-[500px] lg:h-[620px]"
        >
          <LazyDevScene />
          {/* chibi developer seated behind the desk */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: 'easeOut' }}
            className="pointer-events-none absolute left-1/2 top-[16%] -translate-x-1/2 sm:top-[15%]"
          >
            <div className="pointer-events-auto">
              <CharacterPortrait
                className="w-36 sm:w-44 lg:w-52"
                onClick={() => setWaving((w) => !w)}
                title={waving ? 'she says hi!' : 'click me!'}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="flex h-9 w-6 items-start justify-center rounded-full border-2 border-violet-400/50 p-1.5"
        >
          <div className="h-2 w-1 rounded-full bg-violet-300" />
        </motion.div>
      </motion.div>
    </section>
  );
}
