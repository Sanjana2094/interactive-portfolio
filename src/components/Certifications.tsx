import { motion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';
import { CERTIFICATIONS } from '@/data/portfolio';
import Section3DBackground from '@/components/three/Section3DBackground';

export default function Certifications() {
  return (
    <section id="certifications" className="section-glow relative overflow-hidden py-24 sm:py-28">
      <Section3DBackground />
      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">Certifications</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Credentials &amp; <span className="gradient-text">achievements</span>
          </h2>
        </motion.div>

        <div className="mt-14 flex flex-wrap items-stretch justify-center gap-5">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.button
              key={cert.name}
              type="button"
              initial={{ opacity: 0, scale: 0.85, y: 24 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6, scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className={`glass group relative flex items-center gap-3 overflow-hidden rounded-2xl px-6 py-4 text-left transition-shadow duration-300 hover:shadow-xl hover:shadow-violet-700/25`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 transition-opacity duration-300 group-hover:opacity-[0.13]`} />
              <div className={`relative rounded-xl bg-gradient-to-br ${cert.color} p-2.5 shadow-md transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}>
                <BadgeCheck size={18} className="text-white" />
              </div>
              <div className="relative">
                <p className="font-display text-sm font-semibold text-white">{cert.name}</p>
                <p className="text-xs text-slate-400">{cert.issuer}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
