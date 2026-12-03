import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Menu, X } from 'lucide-react';
import { useEffect, useState, type MouseEvent } from 'react';
import { navItems, profile } from '../data/portfolio';
import { useScrollState } from '../hooks/useActiveSection';

const ids = navItems.map((n) => n.toLowerCase());

export default function Navbar() {
  const { active, scrollY } = useScrollState(ids);
  const [open, setOpen] = useState(false);

  // Close first, then scroll: collapsing the menu mid-scroll can cancel the browser's smooth scroll.
  const go = (e: MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => {
      history.pushState(null, '', `#${id}`);
      document.getElementById(id)?.scrollIntoView();
    }, 350);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${scrollY > 20 || open ? 'border-white/10 bg-ink/75 backdrop-blur-xl' : 'border-transparent'}`}>
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#home" className="font-display text-lg font-semibold" onClick={() => setOpen(false)}>
            {profile.firstName}<span className="text-electric">.</span>
          </a>
          <ul className="hidden gap-1 lg:flex">
            {navItems.map((item) => {
              const id = item.toLowerCase();
              return (
                <li key={id}>
                  <a href={`#${id}`} aria-current={active === id ? 'location' : undefined} className={`relative block px-3 py-2 text-sm transition-colors ${active === id ? 'text-white' : 'text-muted hover:text-white'}`}>
                    {item}
                    {active === id && <motion.span layoutId="nav-line" className="absolute inset-x-3 bottom-0 h-px bg-gradient-to-r from-electric to-cyan" />}
                  </a>
                </li>
              );
            })}
          </ul>
          <button type="button" className="grid size-10 place-items-center lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </nav>
        <AnimatePresence>
          {open && (
            <motion.ul id="mobile-menu" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="max-h-[calc(100svh-4rem)] overflow-y-auto px-5 lg:hidden">
              {navItems.map((item) => {
                const id = item.toLowerCase();
                return (
                  <li key={id} className="border-t border-white/5">
                    <a href={`#${id}`} onClick={(e) => go(e, id)} className={`block py-3 ${active === id ? 'text-cyan' : 'text-muted'}`}>{item}</a>
                  </li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {scrollY > 600 && (
          <motion.a href="#home" aria-label="Back to top" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} className="fixed right-4 bottom-4 z-30 grid size-11 place-items-center rounded-full border border-white/15 bg-panel/90 hover:border-electric">
            <ArrowUp className="size-4.5" aria-hidden />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
