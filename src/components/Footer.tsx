import { ArrowUp } from 'lucide-react';
import { personalInfo } from '@/data/portfolio';
import { SocialIcon } from './SocialIcons';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-slate-500 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {personalInfo.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={social.label}
                className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-800/80 hover:text-slate-100"
              >
                <SocialIcon name={social.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>

          <span className="text-slate-800">|</span>

          <a
            href="#"
            className="inline-flex items-center gap-1.5 text-slate-400 transition hover:text-indigo-300"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
