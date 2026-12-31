import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { MouseEvent } from 'react';
import BrandLogo from '@/components/BrandLogo';
import { ShieldCheck, Database, Code2 } from 'lucide-react';
import type { BrandIconKey } from '@/data/brandIcons';
import Section3DBackground from '@/components/three/Section3DBackground';

type Skill = { name: string; logo?: BrandIconKey; blurb: string; icon?: typeof Code2 };

const CATEGORIES: { id: string; title: string; accent: string; skills: Skill[] }[] = [
  {
    id: 'languages',
    title: 'Languages & Web',
    accent: 'from-violet-500 via-fuchsia-500 to-pink-500',
    skills: [
      { name: 'Python', logo: 'Python', blurb: 'Primary language — backend logic, scripting and automation' },
      { name: 'SQL', icon: Database, blurb: 'Query design, joins and relational data modelling' },
      { name: 'JavaScript', logo: 'JavaScript', blurb: 'Interactive frontends and dynamic web behaviour' },
      { name: 'HTML5', logo: 'HTML5', blurb: 'Semantic, accessible page structure' },
      { name: 'CSS3', logo: 'CSS3', blurb: 'Responsive layouts, animations and clean styling' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & DB',
    accent: 'from-indigo-500 via-blue-500 to-cyan-500',
    skills: [
      { name: 'Django', logo: 'Django', blurb: 'Full stack web apps — models, views, templates & admin' },
      { name: 'MySQL', logo: 'MySQL', blurb: 'Schema design, stored queries and data integrity' },
    ],
  },
  {
    id: 'security',
    title: 'Cybersecurity & Tools',
    accent: 'from-cyan-500 via-emerald-500 to-teal-500',
    skills: [
      { name: 'Network Security', icon: ShieldCheck, blurb: 'Traffic analysis, threats and defensive practices' },
      { name: 'Security Operations', icon: Code2, blurb: 'Monitoring, incident review and process compliance' },
      { name: 'VS Code', logo: 'VisualStudioCode', blurb: 'Daily driver for Python and web development' },
      { name: 'PyCharm', logo: 'PyCharm', blurb: 'Debugging and refactoring Python projects' },
    ],
  },
];

const FILTERS = ['All', ...CATEGORIES.map((c) => c.title)];

function TiltCard({
  skill,
  accent,
  highlighted,
  onSelect,
}: {
  skill: Skill;
  accent: string;
  highlighted: boolean;
  onSelect: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState('');
  const [hover, setHover] = useState(false);
  const Icon = skill.icon;

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt(`perspective(700px) rotateY(${px * 14}deg) rotateX(${-py * 14}deg) translateZ(16px)`);
  };

  const glowColor =
    accent.includes('violet') ? '239,68,128' : accent.includes('indigo') ? '59,130,246' : '16,185,129';

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setTilt('');
        setHover(false);
      }}
      onClick={onSelect}
      style={{
        transform: `${tilt} ${highlighted ? 'scale(1.04)' : ''}`,
        transition: 'transform 0.15s ease-out, border-color 0.3s, box-shadow 0.4s',
      }}
      className={`group relative w-full overflow-hidden rounded-2xl bg-night-800/80 p-[1.5px] text-left ${
        highlighted ? 'ring-2 ring-violet-400/60' : ''
      }`}
    >
      {/* neon animated gradient border */}
      <span
        aria-hidden
        className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${accent} transition-opacity duration-500 ${
          hover || highlighted ? 'opacity-100' : 'opacity-25'
        }`}
        style={hover ? { backgroundSize: '200% 200%', animation: 'neon-slide 2.2s linear infinite' } : undefined}
      />
      {/* glow */}
      <span
        aria-hidden
        className="absolute -inset-1 rounded-2xl blur-xl transition-opacity duration-500"
        style={{
          background: `radial-gradient(60% 60% at 50% 50%, rgba(${glowColor},0.35), transparent)`,
          opacity: hover || highlighted ? 1 : 0,
        }}
      />

      <span className="relative flex items-center gap-3.5 rounded-2xl bg-night-900/95 p-5">
        <motion.span
          animate={hover ? { y: [0, -4, 0] } : { y: 0 }}
          transition={hover ? { duration: 0.9, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${accent} p-2.5 shadow-lg ${
            hover ? 'shadow-violet-500/40' : ''
          }`}
        >
          {skill.logo ? (
            <BrandLogo name={skill.logo} className="h-full w-full drop-shadow" />
          ) : (
            Icon && <Icon size={22} className="text-white" />
          )}
        </motion.span>

        <span className="min-w-0">
          <span className="block font-display text-sm font-semibold text-white">{skill.name}</span>
          <motion.span
            initial={false}
            animate={{
              height: hover || highlighted ? 'auto' : 0,
              opacity: hover || highlighted ? 1 : 0,
            }}
            className="block overflow-hidden text-xs leading-relaxed text-slate-400"
          >
            <span className="block pt-1">{skill.blurb}</span>
          </motion.span>
        </span>
      </span>
    </motion.button>
  );
}

export default function Skills() {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState<string | null>(null);

  const visible = CATEGORIES.filter((c) => filter === 'All' || c.title === filter);

  return (
    <section id="skills" className="section-glow relative overflow-hidden py-24 sm:py-28">
      <Section3DBackground />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">Skills</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            My <span className="gradient-text">technical arsenal</span>
          </h2>
          <p className="mt-3 text-sm text-slate-500">Hover or tap a card to see how I use it</p>
        </motion.div>

        {/* filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-10 flex flex-wrap justify-center gap-2.5"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`relative rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all duration-300 ${
                filter === f
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/35'
                  : 'glass text-slate-300 hover:border-violet-400/50 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {visible.map((cat, ci) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: ci * 0.12 }}
              className="flex flex-col gap-4"
            >
              <div className="flex items-center gap-3 px-1">
                <span className={`h-8 w-1.5 rounded-full bg-gradient-to-b ${cat.accent}`} />
                <h3 className="font-display text-lg font-semibold text-white">{cat.title}</h3>
              </div>
              {cat.skills.map((skill, si) => {
                const key = `${cat.id}-${skill.name}`;
                return (
                  <motion.div
                    key={key}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.45, delay: si * 0.06 }}
                  >
                    <TiltCard
                      skill={skill}
                      accent={cat.accent}
                      highlighted={active === key}
                      onSelect={() => setActive(active === key ? null : key)}
                    />
                  </motion.div>
                );
              })}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
