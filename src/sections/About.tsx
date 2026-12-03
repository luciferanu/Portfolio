import { Code2, GraduationCap, ShieldCheck, TestTube2 } from 'lucide-react';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import { education, profile } from '../data/portfolio';

const facts = [
  { Icon: TestTube2, title: 'Internship at InstaSafe', text: 'Automation Developer Intern (May – July 2026), testing Zero Trust Network Access applications.' },
  { Icon: ShieldCheck, title: 'Cybervault, KIIT', text: "Core team member of KIIT's official cybersecurity society since 2024." },
  { Icon: Code2, title: 'Learning by building', text: 'I like picking up new technologies by turning them into practical projects, especially in software and AI.' },
];

export default function About() {
  return (
    <Section id="about" eyebrow="About me" title="Curious, practical, hands-on.">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <Reveal><p className="text-lg leading-relaxed text-muted">{profile.intro}</p></Reveal>
          <ul className="mt-10 space-y-7">
            {facts.map(({ Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={i * 0.1} className="flex gap-4">
                  <Icon className="mt-1 size-5 shrink-0 text-cyan" aria-hidden />
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
        <Reveal delay={0.15} className="glass relative self-start overflow-hidden rounded-3xl p-7 sm:p-9">
          <div aria-hidden className="glow -top-20 -right-20 size-60 bg-violet/30" />
          <GraduationCap className="size-8 text-electric" aria-hidden />
          <h3 className="mt-5 text-xl font-semibold">{education.school}</h3>
          <p className="mt-2 text-muted">{education.degree}</p>
          <p className="text-sm text-muted">{education.period}</p>
          <p className="mt-10 flex items-baseline gap-2">
            <span className="grad-text font-display text-7xl font-semibold">{education.cgpa}</span>
            <span className="text-muted">/ 10 CGPA</span>
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
