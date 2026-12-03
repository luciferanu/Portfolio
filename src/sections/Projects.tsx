import { ExternalLink, Link2Off } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import ProjectVisual from '../components/ProjectVisuals';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import { trackPointer } from '../components/spotlight';
import { projects } from '../data/portfolio';

// A different layout and tint per project, in the order they appear in the data file.
const styles = [
  { span: 'lg:col-span-2 lg:flex-row', tint: 'from-electric/20' },
  { span: 'lg:col-span-1', tint: 'from-violet/25' },
  { span: 'lg:col-span-1', tint: 'from-cyan/15' },
  { span: 'lg:col-span-2 lg:flex-row-reverse', tint: 'from-electric/15' },
];

const button = 'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition';

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Things I've been building.">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {projects.map((p, i) => {
          const style = styles[i % styles.length];
          const wide = style.span.includes('col-span-2');
          return (
            <Reveal key={p.id} delay={(i % 2) * 0.12} className={`flex min-w-0 ${wide ? 'lg:col-span-2' : ''}`}>
              <article onPointerMove={trackPointer} className={`spotlight flex w-full min-w-0 flex-col rounded-3xl border border-white/10 bg-panel ${style.span}`}>
                <div className={`flex min-h-64 items-center justify-center bg-gradient-to-br ${style.tint} to-transparent p-7 ${wide ? 'lg:w-1/2' : ''}`}>
                  <ProjectVisual id={p.id} />
                </div>
                <div className={`flex flex-1 flex-col p-6 sm:p-8 ${wide ? 'lg:w-1/2' : ''}`}>
                  {p.ongoing && (
                    <p className="mb-3 inline-flex items-center gap-2 self-start rounded-full border border-amber-300/40 px-3 py-1 text-xs text-amber-200">
                      <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-amber-300" /> Ongoing project
                    </p>
                  )}
                  <h3 className="text-2xl font-semibold">{p.name}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>
                  <ul className="mt-4 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted marker:text-electric">
                    {p.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                  <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
                    {p.tech.map((t) => <li key={t} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-cyan">{t}</li>)}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-7">
                    {p.repo ? (
                      <a href={p.repo} target="_blank" rel="noreferrer" className={`${button} border-white/20 hover:border-electric hover:bg-electric/10`}>
                        <FaGithub aria-hidden /> Repository
                      </a>
                    ) : (
                      <span className={`${button} border-dashed border-white/20 text-muted`}>
                        <Link2Off className="size-4" aria-hidden /> Repository link coming soon
                      </span>
                    )}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer" className={`${button} border-electric bg-electric/20 hover:bg-electric/35`}>
                        <ExternalLink className="size-4" aria-hidden /> Live demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
