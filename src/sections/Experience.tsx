import { motion, useScroll } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useRef, useState } from 'react';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import { experience } from '../data/portfolio';

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const [open, setOpen] = useState(() => experience.map(() => true));

  return (
    <Section id="experience" eyebrow="Experience" title="Where I've contributed.">
      <ol ref={ref} className="relative space-y-12 pl-8 sm:pl-12">
        <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-white/10" />
        <motion.span aria-hidden style={{ scaleY: scrollYProgress }} className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-gradient-to-b from-electric via-violet to-cyan" />
        {experience.map((job, i) => (
          <li key={job.org} className="relative">
            <span aria-hidden className="absolute top-2 -left-8 size-[15px] rounded-full border-2 border-electric bg-ink shadow-[0_0_16px_#4f7cff] sm:-left-12" />
            <Reveal>
              <p className="text-sm text-cyan">{job.period}</p>
              <h3 className="mt-1 text-2xl font-semibold">{job.org}</h3>
              <p className="mt-1 text-muted">{job.role} · {job.place}</p>
              <button type="button" aria-expanded={open[i]} aria-controls={`job-${i}`} onClick={() => setOpen(open.map((v, j) => (j === i ? !v : v)))} className="mt-3 inline-flex items-center gap-1.5 py-1 text-sm text-electric hover:text-white">
                {open[i] ? 'Hide details' : 'Show details'}
                <ChevronDown className={`size-4 transition-transform ${open[i] ? 'rotate-180' : ''}`} aria-hidden />
              </button>
              <ul id={`job-${i}`} hidden={!open[i]} className="mt-3 max-w-3xl list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-violet">
                {job.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
