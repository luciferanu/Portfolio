import type { ReactNode } from 'react';
import Reveal from './Reveal';

export default function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <Reveal className="mb-12">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-cyan">{eyebrow}</p>
        <h2 id={`${id}-title`} className="text-3xl font-semibold sm:text-5xl">{title}</h2>
      </Reveal>
      {children}
    </section>
  );
}
