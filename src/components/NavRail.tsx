import {
  Award,
  BadgeCheck,
  Briefcase,
  Cpu,
  FolderKanban,
  Home,
  Mail,
  User,
} from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  icon: typeof Home;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'certifications', label: 'Certifications', icon: BadgeCheck },
  { id: 'awards', label: 'Awards', icon: Award },
  { id: 'contact', label: 'Contact', icon: Mail },
];

interface NavRailProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function NavRail({ activeSection, onNavigate }: NavRailProps) {
  return (
    <>
      {/* Desktop Floating Vertical Glass Rail */}
      <nav
        aria-label="Primary section navigation"
        className="hidden lg:flex fixed left-5 top-1/2 -translate-y-1/2 z-50 flex-col items-center gap-2 p-2.5 rounded-full glass-rail"
      >
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="w-10 h-10 rounded-full bg-gradient-to-br from-[#17153B] via-[#6D28D9] to-[#EC4899] text-white font-display font-extrabold text-xs tracking-tight flex items-center justify-center shadow-md mb-1 hover:scale-105 transition-transform cursor-pointer"
          aria-label="Sri Vatsa G. Home"
        >
          SV
        </button>

        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <div key={item.id} className="relative group">
              <button
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-label={item.label}
                aria-current={isActive ? 'location' : undefined}
                className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#6D28D9] shadow-[0_8px_20px_-4px_rgba(124,58,237,0.45)] scale-110'
                    : 'text-[#312E59]/80 hover:text-[#17153B] hover:bg-white/60'
                }`}
              >
                <Icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2.4 : 1.9} />
              </button>

              {/* Glassmorphism Tooltip */}
              <span
                role="tooltip"
                className="pointer-events-none absolute left-14 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl glass-panel text-xs font-semibold text-[#17153B] whitespace-nowrap opacity-0 translate-x-[-6px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-lg"
              >
                {item.label}
              </span>
            </div>
          );
        })}
      </nav>

      {/* Mobile & Tablet Floating Bottom Glass Bar */}
      <nav
        aria-label="Mobile section navigation"
        className="lg:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 px-2.5 py-2 rounded-full glass-rail max-w-[95vw] overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-label={item.label}
              className={`shrink-0 flex items-center gap-1.5 px-2.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#17153B] text-white shadow-md'
                  : 'text-[#312E59] hover:bg-white/60'
              }`}
            >
              <Icon className="w-4 h-4" />
              {isActive && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>
    </>
  );
}
