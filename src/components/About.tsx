import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, Sparkles, ShieldCheck } from 'lucide-react';
import Section3DBackground from '@/components/three/Section3DBackground';

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id="about" ref={ref} className="section-glow relative overflow-hidden py-24 sm:py-28">
      <Section3DBackground />
      <motion.div style={{ y }} className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">About Me</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Turning code into <span className="gradient-text">working products</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="glass rounded-2xl p-7 lg:col-span-3"
          >
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 p-3 shadow-lg shadow-violet-600/30">
                <Sparkles size={22} className="text-white" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">Hi, I&apos;m Sanjana</h3>
                <p className="mt-3 text-lg font-medium leading-snug text-slate-200">
                  BCA graduate (8.61 CGPA, Sharnbasva University) building full stack apps with
                  Python, Django and modern web tech.
                </p>
                <p className="mt-3 text-lg font-medium leading-snug text-slate-200">
                  I break things before attackers do — security is baked into everything I ship.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="flex flex-col gap-6 lg:col-span-2"
          >
            <div className="glass group relative overflow-hidden rounded-2xl p-7 transition-transform duration-300 hover:-translate-y-1.5">
              <GraduationCap size={26} className="text-violet-300" />
              <h3 className="mt-4 font-display font-semibold text-white">BCA — Computer Applications</h3>
              <p className="mt-1 text-sm text-slate-400">Sharnbasva University</p>
              <div className="mt-5 flex items-end justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500">CGPA</p>
                  <p className="font-display text-3xl font-bold gradient-text">8.61</p>
                </div>
                <div className="h-2 w-28 overflow-hidden rounded-full bg-night-800">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '86.1%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                  />
                </div>
              </div>
            </div>

            <div className="glass group relative overflow-hidden rounded-2xl p-7 transition-transform duration-300 hover:-translate-y-1.5">
              <ShieldCheck size={26} className="text-emerald-300" />
              <h3 className="mt-4 font-display font-semibold text-white">Security-First Mindset</h3>
              <p className="mt-1 text-sm text-slate-400">
                Cisco CyberOps trained — I think about threats while I build, not after.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
