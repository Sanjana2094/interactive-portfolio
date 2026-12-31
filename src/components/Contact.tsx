import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { SOCIALS } from '@/data/portfolio';
import Section3DBackground from '@/components/three/Section3DBackground';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');

    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });

    if (error) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setForm({ name: '', email: '', message: '' });
  };

  const inputClasses =
    'w-full rounded-xl border border-violet-400/20 bg-night-800/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-200 focus:border-violet-400/70 focus:ring-2 focus:ring-violet-500/25';

  const links = [
    { icon: Github, label: 'GitHub', value: 'sanju-max5767', href: SOCIALS.github },
    { icon: Linkedin, label: 'LinkedIn', value: 'Sanjana Mengaji', href: SOCIALS.linkedin },
    { icon: Mail, label: 'Email', value: SOCIALS.email, href: SOCIALS.mailto },
  ];

  return (
    <section id="contact" className="section-glow relative overflow-hidden py-24 sm:py-28">
      <Section3DBackground />
      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">Contact</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Let&apos;s <span className="gradient-text">build something</span>
          </h2>
          <p className="mt-3 text-slate-400">Have an opportunity or just want to say hi? My inbox is open.</p>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-4 lg:col-span-2"
          >
            {links.map(({ icon: Icon, label, value, href }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer"
                whileHover={{ x: 6 }}
                className="glass group flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-violet-400/50"
              >
                <div className="rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 p-3 shadow-md shadow-violet-600/30 transition-transform duration-300 group-hover:scale-110">
                  <Icon size={19} className="text-white" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500">{label}</p>
                  <p className="text-sm font-medium text-white break-all">{value}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="glass flex flex-col gap-4 rounded-3xl p-7 lg:col-span-3"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-slate-400">Name</label>
                <input
                  id="name"
                  required
                  maxLength={120}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className={inputClasses}
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-slate-400">Email</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className={inputClasses}
                />
              </div>
            </div>
            <div className="flex-1">
              <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-slate-400">Message</label>
              <textarea
                id="message"
                required
                maxLength={5000}
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project or opportunity..."
                className={`${inputClasses} resize-none`}
              />
            </div>

            {status === 'success' && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
              >
                <CheckCircle2 size={17} /> Message sent! I&apos;ll get back to you soon.
              </motion.p>
            )}
            {status === 'error' && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
              >
                <AlertCircle size={17} /> Something went wrong — please try again or email me directly.
              </motion.p>
            )}

            <motion.button
              type="submit"
              disabled={status === 'sending'}
              whileHover={{ scale: status === 'sending' ? 1 : 1.02 }}
              whileTap={{ scale: status === 'sending' ? 1 : 0.98 }}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/35 disabled:opacity-60"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Sending...
                </>
              ) : (
                <>
                  Send Message <Send size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
