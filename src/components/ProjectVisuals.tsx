import { AudioLines, BrainCircuit, Check, FileText, MessageSquareText, ScanFace, ScanSearch, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Project } from '../data/portfolio';

/* Decorative diagrams of each project's idea. They are not screenshots. */

function Ats() {
  return (
    <div className="relative mx-auto w-52 rounded-xl border border-white/10 bg-ink/80 p-5">
      <div className="mb-4 flex items-center gap-2 text-sm"><FileText className="size-4 text-cyan" /> resume.pdf</div>
      {[90, 70, 82, 55, 76, 64].map((w, i) => <div key={i} className="mb-2.5 h-2 rounded bg-white/10" style={{ width: `${w}%` }} />)}
      <motion.div className="absolute inset-x-0 h-px bg-cyan shadow-[0_0_18px_3px_#67e8f9]" initial={{ top: '20%' }} whileInView={{ top: ['20%', '90%', '20%'] }} transition={{ duration: 4, repeat: Infinity }} />
      <ScanSearch className="absolute -right-4 -bottom-4 size-11 rounded-full bg-electric p-2.5" />
    </div>
  );
}

function Stress() {
  const inputs = [[AudioLines, 'Audio'], [MessageSquareText, 'Text'], [ScanFace, 'Face']] as const;
  return (
    <div className="mx-auto flex w-full max-w-xs items-center justify-between">
      <div className="space-y-4">
        {inputs.map(([Icon, label]) => <div key={label} className="glass flex w-28 items-center gap-2 rounded-lg px-3 py-2.5 text-sm"><Icon className="size-4 text-cyan" /> {label}</div>)}
      </div>
      <svg viewBox="0 0 60 120" className="h-32 w-16" fill="none" stroke="#8b5cf6">
        {[18, 60, 102].map((y) => <motion.path key={y} d={`M0 ${y} C30 ${y} 30 60 60 60`} strokeDasharray="4 5" whileInView={{ strokeDashoffset: [18, 0] }} transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }} />)}
      </svg>
      <div className="grid size-20 place-items-center rounded-full border border-violet/50 bg-violet/15 shadow-[0_0_40px_-5px_#8b5cf6]"><BrainCircuit className="size-9" /></div>
    </div>
  );
}

function Reviewer() {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl border border-white/10 bg-ink/90 font-mono text-xs leading-6">
      <div className="flex gap-1.5 border-b border-white/10 p-3">{[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-white/15" />)}</div>
      <pre className="overflow-x-auto p-4 text-muted"><span className="text-violet">function</span> total(items) {'{'}{'\n'}  <span className="text-violet">let</span> sum = <span className="text-cyan">0</span>;{'\n'}  items.forEach(i =&gt; sum += i);{'\n'}  <span className="text-violet">return</span> sum;{'\n'}{'}'}</pre>
      <div className="m-3 flex gap-2 rounded-lg border border-electric/40 bg-electric/10 p-3 font-sans"><Sparkles className="mt-1 size-4 shrink-0 text-cyan" /> Suggestion: use reduce() to express the sum directly.</div>
    </div>
  );
}

function Api() {
  return (
    <ol className="w-full max-w-xs space-y-2 font-mono text-xs">
      {['Load JSON test data', 'Authenticate', 'Send request with Axios', 'Validate response'].map((step, i) => (
        <motion.li key={step} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2 }} className="flex items-center gap-3 rounded-lg border border-white/10 bg-ink/80 px-4 py-3">
          <Check className="size-4 text-cyan" /> {step}
        </motion.li>
      ))}
    </ol>
  );
}

const visuals = { ats: Ats, stress: Stress, reviewer: Reviewer, api: Api };

export default function ProjectVisual({ id }: { id: Project['id'] }) {
  const Visual = visuals[id];
  return <div aria-hidden className="flex w-full justify-center"><Visual /></div>;
}
