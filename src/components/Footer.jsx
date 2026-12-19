import React from 'react';
import { CheckCircle2, Linkedin, Github, Mail } from 'lucide-react';
import { useCampaign } from '../context/CampaignContext';


const CONTACT_LINKS = {
  linkedin: 'https://www.linkedin.com/in/rohit1902/',
  github: 'https://github.com/im-rohit87',
  email: 'mailto:kumarguptarohit066@gmail.com',
};

export function Footer() {
  const { campaign } = useCampaign();
  const questionCount = campaign.content.questions.length;

  return (
    <footer className="shrink-0 border-t border-slate-200 bg-white px-4 py-2 text-xs text-slate-500 lg:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-medium text-slate-700">Survey Builder</span>
          <span className="text-slate-300">•</span>
          <span>
            {questionCount} {questionCount === 1 ? 'question' : 'questions'} configured
          </span>
          <span className="hidden sm:inline text-slate-300">•</span>
          <span className="hidden sm:inline-flex items-center gap-1 text-emerald-700">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Saved locally
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-slate-400">Contact me:</span>
          <a
            href={CONTACT_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact via LinkedIn"
            className="inline-flex items-center gap-1 font-medium text-slate-600 transition-colors hover:text-indigo-600"
          >
            <Linkedin className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
          <a
            href={CONTACT_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact via GitHub"
            className="inline-flex items-center gap-1 font-medium text-slate-600 transition-colors hover:text-slate-900"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href={CONTACT_LINKS.email}
            aria-label="Contact via Email"
            className="inline-flex items-center gap-1 font-medium text-slate-600 transition-colors hover:text-indigo-600"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Email</span>
          </a>
          <span className="hidden md:inline text-slate-300">|</span>
          <span className="hidden md:inline">
            © {new Date().getFullYear()} Survey Campaign Builder
          </span>
        </div>
      </div>
    </footer>
  );
}
