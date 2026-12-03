import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { profile } from '../data/portfolio';

const links = [
  { label: 'GitHub', href: profile.github, Icon: FaGithub },
  { label: 'LinkedIn', href: profile.linkedin, Icon: FaLinkedinIn },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
];

export default function Socials() {
  return (
    <ul className="flex gap-3">
      {links.filter((l) => l.href).map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
            className="glass grid size-11 place-items-center rounded-full text-muted transition hover:-translate-y-1 hover:border-electric/60 hover:text-white"
          >
            <Icon className="size-4.5" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
