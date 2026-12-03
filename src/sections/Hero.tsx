import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import Particles from '../components/Particles';
import Socials from '../components/Socials';
import { profile } from '../data/portfolio';

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.7 + delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  const [role, setRole] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => setRole((r) => (r + 1) % profile.roles.length), 2800);
    return () => clearInterval(timer);
  }, [reduced]);

  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex min-h-svh items-center justify-center overflow-hidden px-5 pt-20 pb-28 text-center">
      <div aria-hidden className="grid-bg absolute inset-0" />
      <div aria-hidden className="glow top-[12%] left-[8%] size-80 bg-electric/25" />
      <div aria-hidden className="glow right-[6%] bottom-[10%] size-96 bg-violet/20" />
      <Particles />
      <div className="relative z-10 flex max-w-4xl flex-col items-center">
        <motion.p {...rise(0)} className="glass mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-muted">
          <MapPin className="size-3.5 text-cyan" aria-hidden /> {profile.location}
        </motion.p>
        <motion.h1 {...rise(0.1)} id="hero-title" className="text-5xl leading-[1.05] font-semibold sm:text-7xl md:text-8xl">
          Hi, I'm <span className="grad-text">{profile.firstName}.</span>
        </motion.h1>
        <motion.div {...rise(0.2)} className="mt-5 flex min-h-16 items-center justify-center font-display text-xl text-cyan sm:text-2xl">
          <span className="sr-only">{profile.roles.join(', ')}</span>
          <AnimatePresence mode="wait">
            <motion.span key={role} aria-hidden initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.3 }}>
              {profile.roles[role]}
            </motion.span>
          </AnimatePresence>
        </motion.div>
        <motion.p {...rise(0.3)} className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.tagline}</motion.p>
        <motion.div {...rise(0.4)} className="mt-9 flex w-full flex-col justify-center gap-3 sm:flex-row">
          <a href="#projects" className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-electric to-violet px-7 py-3.5 font-medium shadow-[0_0_36px_-8px_#4f7cff] transition hover:brightness-110">
            Explore My Work <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </a>
          <a href="#contact" className="glass inline-flex items-center justify-center rounded-full px-7 py-3.5 font-medium transition hover:border-cyan/50">Let's Connect</a>
        </motion.div>
        <motion.div {...rise(0.5)} className="mt-9"><Socials /></motion.div>
      </div>
      <a href="#about" aria-label="Scroll to About" className="absolute bottom-6 left-1/2 flex h-10 w-6 -translate-x-1/2 justify-center rounded-full border border-white/25 pt-2">
        <motion.span aria-hidden className="block h-2 w-1 rounded-full bg-cyan" animate={reduced ? undefined : { y: [0, 12, 0], opacity: [1, 0.2, 1] }} transition={{ duration: 1.8, repeat: Infinity }} />
      </a>
    </section>
  );
}
