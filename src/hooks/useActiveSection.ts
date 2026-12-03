import { useEffect, useState } from 'react';

/** Returns the id of the section currently in view, plus whether the page is scrolled. */
export function useScrollState(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const update = () => {
      setScrollY(window.scrollY);
      const line = window.innerHeight * 0.35;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atBottom ? ids[ids.length - 1] : current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [ids]);

  return { active, scrollY };
}
