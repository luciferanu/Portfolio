import { motion } from 'framer-motion';
import { Bot, Code2, FlaskConical, Layers } from 'lucide-react';
import Section from '../components/Section';
import { skills } from '../data/portfolio';

const icons = [Code2, FlaskConical, Bot, Layers];

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="My toolkit.">
      <div className="border-t border-white/10">
        {skills.map((group, i) => {
          const Icon = icons[i];
          return (
            <div key={group.title} className="grid gap-4 border-b border-white/10 py-8 md:grid-cols-[18rem_1fr] md:items-center">
              <h3 className="flex items-center gap-3 text-lg font-medium">
                <Icon className="size-5 text-electric" aria-hidden /> {group.title}
              </h3>
              <motion.ul className="flex flex-wrap gap-2.5" initial="hidden" whileInView="show" viewport={{ once: true }} variants={{ show: { transition: { staggerChildren: 0.05 } } }}>
                {group.items.map((item) => (
                  <motion.li key={item} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }} whileHover={{ y: -3 }} className="glass rounded-full px-4 py-2 text-sm transition-colors hover:border-cyan/50 hover:text-cyan">
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
