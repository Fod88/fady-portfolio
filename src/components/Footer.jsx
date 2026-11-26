import { Github, Linkedin, Mail } from 'lucide-react';
import { profileConfig } from '../data/profile.js';

export default function Footer() {
  const { contact } = profileConfig;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#090d14]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-base font-bold text-slate-100">
            {profileConfig.fullName}
          </p>
          <p className="mt-1 text-sm text-slate-400">
            {profileConfig.title}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm text-slate-400">
          {contact.email && (
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-1.5 hover:text-blue-400 transition-colors"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
            </a>
          )}

          {contact.githubUrl && (
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-blue-400 transition-colors"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          )}

          {contact.linkedinUrl && (
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-blue-400 transition-colors"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-slate-800/60">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p className="tabular-nums">
            &copy; {currentYear} {profileConfig.fullName}. All rights reserved.
          </p>
          <p>Beni-Suef University · Egypt</p>
        </div>
      </div>
    </footer>
  );
}
