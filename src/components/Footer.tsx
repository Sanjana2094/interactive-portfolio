import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { NAV_LINKS, SOCIALS } from '@/data/portfolio';

export default function Footer() {
  return (
    <footer className="relative border-t border-violet-400/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 sm:px-8">
        <div className="flex items-center gap-4">
          {[
            { icon: Github, href: SOCIALS.github, label: 'GitHub' },
            { icon: Linkedin, href: SOCIALS.linkedin, label: 'LinkedIn' },
            { icon: Mail, href: SOCIALS.mailto, label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noreferrer"
              aria-label={label}
              className="rounded-xl border border-violet-400/20 bg-violet-500/10 p-2.5 text-slate-300 transition-all hover:-translate-y-1 hover:border-violet-400/60 hover:bg-violet-500/25 hover:text-white"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-xs text-slate-500 transition-colors hover:text-violet-300">
              {l.label}
            </a>
          ))}
        </nav>

        <p className="flex items-center gap-1.5 text-xs text-slate-600">
          Designed &amp; built with <Heart size={12} className="text-pink-500" /> by Sanjana Mengaji · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
