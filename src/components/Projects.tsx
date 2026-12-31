import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS, type Project } from '@/data/portfolio';
import Section3DBackground from '@/components/three/Section3DBackground';

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const Icon = project.icon;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.92, y: 20, opacity: 0 }}
        transition={{ type: 'spring', damping: 26, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="glass relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-8"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          <X size={20} />
        </button>

        <div className={`inline-flex rounded-2xl bg-gradient-to-br ${project.gradient} p-3.5 shadow-lg`}>
          <Icon size={26} className="text-white" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-white">{project.title}</h3>
        <p className="text-sm font-medium text-violet-300">{project.subtitle}</p>

        <p className="mt-5 leading-relaxed text-slate-400">{project.details}</p>

        <h4 className="mt-6 text-xs font-semibold uppercase tracking-widest text-slate-500">Highlights</h4>
        <ul className="mt-3 flex flex-col gap-2.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-sm text-slate-300">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="rounded-lg border border-violet-400/25 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200">
              {t}
            </span>
          ))}
        </div>

        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-transform hover:scale-[1.03]"
          >
            <Github size={17} /> View on GitHub
          </a>
        )}
      </motion.div>
    </motion.div>
  );
}

function TiltCard({ project, onOpen, index }: { project: Project; onOpen: () => void; index: number }) {
  const [tilt, setTilt] = useState('');
  const Icon = project.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      style={{ transform: tilt, transition: 'transform 0.12s ease-out' }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt(`perspective(900px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateZ(10px)`);
      }}
      onMouseLeave={() => setTilt('')}
      onClick={onOpen}
      className="group glass relative cursor-pointer overflow-hidden rounded-3xl p-8 hover:shadow-2xl hover:shadow-violet-700/25"
    >
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${project.gradient} opacity-70`} />
      <div
        className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${project.gradient} opacity-10 blur-3xl transition-opacity duration-500 group-hover:opacity-25`}
      />

      <div className={`inline-flex rounded-2xl bg-gradient-to-br ${project.gradient} p-3.5 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
        <Icon size={24} className="text-white" />
      </div>

      <h3 className="mt-6 font-display text-xl font-bold text-white">{project.title}</h3>
      <p className="text-sm font-medium text-violet-300">{project.subtitle}</p>
      <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.blurb}</p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.tech.slice(0, 4).map((t) => (
          <span key={t} className="rounded-md bg-night-700/80 px-2.5 py-0.5 text-[11px] text-slate-300">
            {t}
          </span>
        ))}
      </div>

      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-violet-300 transition-colors group-hover:text-violet-200">
        View details <ExternalLink size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </motion.div>
  );
}

export default function Projects() {
  const [openProject, setOpenProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="section-glow relative overflow-hidden py-24 sm:py-28">
      <Section3DBackground />
      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">Projects</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Things I&apos;ve <span className="gradient-text">built</span>
          </h2>
          <p className="mt-3 text-sm text-slate-500">Click a project to open its story</p>
        </motion.div>

        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <TiltCard key={p.id} project={p} index={i} onOpen={() => setOpenProject(p)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {openProject && <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />}
      </AnimatePresence>
    </section>
  );
}
