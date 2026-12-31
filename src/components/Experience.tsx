import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ChevronDown } from 'lucide-react';
import { EXPERIENCES } from '@/data/portfolio';
import Section3DBackground from '@/components/three/Section3DBackground';

export default function Experience() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="experience" className="section-glow relative overflow-hidden py-24 sm:py-28">
      <Section3DBackground />
      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">Experience</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Where I&apos;ve <span className="gradient-text">worked &amp; learned</span>
          </h2>
        </motion.div>

        <div className="relative mt-16">
          {/* timeline line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute left-[19px] top-2 h-[calc(100%-16px)] w-0.5 origin-top bg-gradient-to-b from-violet-500 via-indigo-500 to-cyan-500 sm:left-1/2 sm:-translate-x-1/2"
          />

          <div className="flex flex-col gap-10">
            {EXPERIENCES.map((exp, i) => {
              const left = i % 2 === 0;
              const open = openIdx === i;
              return (
                <motion.div
                  key={exp.role}
                  initial={{ opacity: 0, y: 40, x: left ? -30 : 30 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.65, delay: i * 0.1 }}
                  className={`relative flex sm:w-1/2 ${left ? 'sm:pr-12' : 'sm:ml-auto sm:pl-12'} pl-14 sm:pl-0 ${left ? '' : 'sm:pl-12'}`}
                >
                  {/* node */}
                  <div
                    className={`absolute top-6 left-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-violet-400/50 bg-night-800 shadow-lg shadow-violet-600/30 sm:left-auto ${
                      left ? 'sm:-right-5' : 'sm:-left-5'
                    }`}
                  >
                    <Briefcase size={16} className="text-violet-300" />
                  </div>

                  <motion.div
                    whileHover={{ y: -5, rotateX: 2 }}
                    className="glass w-full cursor-pointer rounded-2xl p-6 transition-shadow duration-300 hover:shadow-xl hover:shadow-violet-700/20"
                    onClick={() => setOpenIdx(open ? null : i)}
                  >
                    <span className="inline-block rounded-full bg-violet-500/15 px-3 py-1 text-[11px] font-medium text-violet-300">
                      {exp.duration}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-semibold text-white">{exp.role}</h3>
                    <p className="text-sm text-indigo-300">{exp.org}</p>

                    <motion.ul
                      initial={false}
                      animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4">
                        {exp.points.map((pt) => (
                          <li key={pt} className="flex gap-2.5 text-sm leading-relaxed text-slate-400">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400" />
                            {pt}
                          </li>
                        ))}
                      </div>
                    </motion.ul>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {exp.tags.map((t) => (
                          <span key={t} className="rounded-md bg-night-700/80 px-2 py-0.5 text-[11px] text-slate-300">
                            {t}
                          </span>
                        ))}
                      </div>
                      <ChevronDown
                        size={17}
                        className={`text-slate-500 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                      />
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
