import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import { profile } from './data/portfolio';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Certifications from './sections/Certifications';
import Contact from './sections/Contact';

export default function App() {
  const reduced = useReducedMotion();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && !reduced && (
          <motion.div aria-hidden exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="pointer-events-none fixed inset-0 z-50 grid place-items-center bg-ink">
            <motion.span initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="grad-text font-display text-4xl font-semibold">AN</motion.span>
          </motion.div>
        )}
      </AnimatePresence>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-electric focus:px-4 focus:py-2">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <footer className="border-t border-white/10 px-5 py-8 pb-20 text-center text-sm text-muted sm:pb-8">
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </footer>
    </MotionConfig>
  );
}
