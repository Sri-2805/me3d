import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (id: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="pb-24 lg:pb-12 pt-6 border-t border-white/60">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#575384]">
        <div className="text-center sm:text-left">
          <p className="font-display font-bold text-sm text-[#17153B]">{PROFILE.name}</p>
          <p className="mt-0.5">
            &copy; {new Date().getFullYear()} {PROFILE.name} • {PROFILE.brand}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 font-semibold text-[#312E59]">
          <a href={PROFILE.resumeUrl} download="Sri-Vatsa-G-Resume.pdf" className="hover:text-[#6D28D9]">
            Resume
          </a>
          <button type="button" onClick={() => onNavigate('projects')} className="hover:text-[#6D28D9] cursor-pointer">
            Projects
          </button>
          <button type="button" onClick={() => onNavigate('certifications')} className="hover:text-[#6D28D9] cursor-pointer">
            Certifications
          </button>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-[#6D28D9]">
            LinkedIn
          </a>
          <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="hover:text-[#6D28D9]">
            GitHub
          </a>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Back to top"
            className="w-8 h-8 rounded-full glass-panel flex items-center justify-center text-[#17153B] hover:bg-white transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
