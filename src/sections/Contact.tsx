import { Mail, Phone, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import Reveal from '../components/Reveal';
import { profile } from '../data/portfolio';

const field = 'mt-1.5 w-full rounded-xl border border-white/10 bg-ink/70 px-4 py-3 text-base placeholder:text-white/30 focus:border-electric';

export default function Contact() {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const hasBackend = Boolean(profile.formEndpoint);

  const channels = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
    { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}`, Icon: Phone },
    { label: 'LinkedIn', value: 'Anubhav Nandi', href: profile.linkedin, Icon: FaLinkedinIn },
    { label: 'GitHub', value: 'luciferanu', href: profile.github, Icon: FaGithub },
  ].filter((c) => c.value && c.href);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!hasBackend) {
      const subject = `Portfolio enquiry from ${data.get('name')}`;
      const body = `${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus(`Your email app should open with a draft. Press send there. If nothing opens, write to ${profile.email}.`);
      return;
    }

    setSending(true);
    try {
      const res = await fetch(profile.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus('Message sent.');
    } catch {
      setStatus(`The message could not be sent. Please email ${profile.email}.`);
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-white/10">
      <div aria-hidden className="grid-bg absolute inset-0" />
      <div aria-hidden className="glow -bottom-32 left-1/4 size-[28rem] bg-electric/20" />
      <div aria-hidden className="glow top-10 right-0 size-72 bg-violet/20" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-cyan uppercase">Contact</p>
          <h2 id="contact-title" className="text-4xl leading-tight font-semibold sm:text-5xl">
            Have a project in mind? <span className="grad-text">Let's build something great.</span>
          </h2>
          <ul className="mt-10 space-y-4">
            {channels.map(({ label, value, href, Icon }) => (
              <li key={label}>
                <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} className="group flex items-center gap-4">
                  <span className="glass grid size-11 shrink-0 place-items-center rounded-full transition group-hover:border-cyan/60"><Icon className="size-4.5" aria-hidden /></span>
                  <span className="min-w-0">
                    <span className="block text-xs text-muted">{label}</span>
                    <span className="block break-all group-hover:text-cyan">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} className="glass space-y-5 rounded-3xl p-6 sm:p-8">
            <label className="block text-sm">Name<input className={field} name="name" required autoComplete="name" placeholder="Your name" /></label>
            <label className="block text-sm">Email<input className={field} name="email" type="email" required autoComplete="email" placeholder="you@example.com" /></label>
            <label className="block text-sm">Message<textarea className={field} name="message" required rows={5} placeholder="Tell me about your project" /></label>
            <button disabled={sending} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-electric to-violet px-6 py-3.5 font-medium transition hover:brightness-110 disabled:opacity-60">
              <Send className="size-4" aria-hidden /> {hasBackend ? (sending ? 'Sending…' : 'Send message') : 'Open in email app'}
            </button>
            <p role="status" className="text-sm text-muted">{status}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
