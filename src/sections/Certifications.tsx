import { Award, BrainCircuit, Cloud, Database, Landmark, ShieldCheck } from 'lucide-react';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import { certifications } from '../data/portfolio';

// Icons follow the order of the certifications in the data file.
const icons = [BrainCircuit, ShieldCheck, Database, Landmark, Cloud];

export default function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="Training & courses.">
      <ul className="grid gap-x-12 md:grid-cols-2">
        {certifications.map((c, i) => {
          const Icon = icons[i] ?? Award;
          return (
            <li key={c.name} className="border-t border-white/10">
              <Reveal delay={(i % 2) * 0.1} className="group flex gap-5 py-6">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/5 text-cyan transition group-hover:scale-110 group-hover:bg-electric/20">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-medium">{c.name}</h3>
                  <p className="text-sm text-muted">{c.issuer}</p>
                  <p className="mt-1 text-xs text-violet">{c.date}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
