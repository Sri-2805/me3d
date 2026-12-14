import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Phone, Sparkles } from 'lucide-react';
import { LinkedInIcon } from './BrandIcons';
import { HERO_SPECIALTIES, PROFILE } from '../data/portfolioData';

const HeroScene3D = lazy(() =>
  import('./HeroScene3D').then((m) => ({ default: m.HeroScene3D }))
);

interface HeroSectionProps {
  onNavigate: (id: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section id="home" className="relative pt-4 sm:pt-8 pb-10">
      {/* Main Frosted Glass Shell echoing reference composition */}
      <div className="relative">
        {/* Ambient 3D-inspired glowing spheres peeking behind the glass panel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-6 sm:right-16 w-44 h-44 sm:w-64 sm:h-64 rounded-full bg-gradient-to-br from-[#6D28D9] to-[#4C1D95] opacity-85 blur-[1px] shadow-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 -right-8 w-32 h-32 sm:w-44 sm:h-44 rounded-full bg-gradient-to-tr from-[#06B6D4] to-[#2DD4BF] opacity-85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-8 w-44 h-44 sm:w-64 sm:h-64 rounded-full bg-gradient-to-tr from-[#EC4899] via-[#F43F5E] to-[#FB7185] opacity-85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 right-8 sm:right-20 w-48 h-48 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-[#F97316] via-[#FB923C] to-[#FACC15] opacity-85"
        />

        {/* Glassmorphism Main Container */}
        <div className="relative z-10 glass-shell rounded-[32px] p-5 sm:p-8 lg:p-11 overflow-hidden">
          {/* Top Bar inside glass shell */}
          <header className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#17153B] via-[#6D28D9] to-[#EC4899] text-white font-display font-extrabold text-sm flex items-center justify-center shadow-md">
                SV
              </div>
              <div>
                <p className="font-display font-bold text-sm sm:text-base text-[#17153B] leading-tight">
                  {PROFILE.name}
                </p>
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6D28D9]">
                  {PROFILE.brand}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.resumeUrl}
                download="Sri-Vatsa-G-Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-xs sm:text-sm font-semibold text-[#17153B] hover:bg-white/80 transition-all"
              >
                <Download className="w-3.5 h-3.5 text-[#7C3AED]" />
                <span>Resume</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#17153B] text-white text-xs sm:text-sm font-semibold hover:bg-[#2E1065] transition-all shadow-md cursor-pointer"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </header>

          {/* Hero Split Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center pt-7 sm:pt-10">
            {/* Left Column: Editorial Headline & Positioning */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel-subtle text-xs font-semibold text-[#312E59]">
                <Sparkles className="w-3.5 h-3.5 text-[#EC4899]" />
                <span>Google Student Ambassador • Performance &amp; Growth</span>
              </div>

              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#6D28D9]">
                  Performance Marketing | Digital Marketing | Growth Strategy
                </p>
                <h1 className="font-display text-4xl sm:text-5xl xl:text-[56px] font-extrabold text-[#17153B] leading-[1.06]">
                  Turning Ideas Into{' '}
                  <span className="bg-gradient-to-r from-[#6D28D9] via-[#EC4899] to-[#F97316] bg-clip-text text-transparent">
                    Digital Growth.
                  </span>
                </h1>
              </div>

              <p className="text-base sm:text-lg text-[#312E59] leading-relaxed max-w-xl">
                I&apos;m <strong className="font-bold text-[#17153B]">Sri Vatsa G</strong> — a
                performance-focused digital marketer combining creativity, data and technology to
                build meaningful digital experiences and growth strategies.
              </p>

              {/* Specialty Pills */}
              <div className="flex flex-wrap gap-2">
                {HERO_SPECIALTIES.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-full glass-panel-subtle text-xs font-semibold text-[#17153B]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#17153B] text-white text-sm font-semibold hover:bg-[#4C1D95] transition-all shadow-[0_14px_28px_-10px_rgba(23,21,59,0.65)] hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full glass-panel text-sm font-semibold text-[#17153B] hover:bg-white/85 transition-all cursor-pointer"
                >
                  <span>Let&apos;s Connect</span>
                </button>

                <a
                  href={PROFILE.resumeUrl}
                  download="Sri-Vatsa-G-Resume.pdf"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#7C3AED]/30 bg-white/40 text-sm font-semibold text-[#4C1D95] hover:bg-white/75 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>
              </div>

              {/* Quick Socials & Verified Metrics Strip */}
              <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-white/50">
                <div className="flex items-center gap-2.5">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn Profile"
                    className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-[#17153B] hover:text-[#7C3AED] hover:scale-105 transition-all"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label="Email Sri Vatsa"
                    className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-[#17153B] hover:text-[#EC4899] hover:scale-105 transition-all"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <a
                    href={`tel:${PROFILE.phoneRaw}`}
                    aria-label="Call Sri Vatsa"
                    className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-[#17153B] hover:text-[#06B6D4] hover:scale-105 transition-all"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                </div>

                <div className="flex items-center gap-5 text-xs">
                  <div>
                    <span className="font-display font-extrabold text-base text-[#17153B]">9.5</span>
                    <span className="ml-1 text-[#575384] font-medium">CGPA (CSE)</span>
                  </div>
                  <div>
                    <span className="font-display font-extrabold text-base text-[#17153B]">18</span>
                    <span className="ml-1 text-[#575384] font-medium">Certifications</span>
                  </div>
                  <div>
                    <span className="font-display font-extrabold text-base text-[#17153B]">9</span>
                    <span className="ml-1 text-[#575384] font-medium">Awards &amp; Hackathons</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Interactive 3D Marketing Workspace */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="lg:col-span-6 relative"
            >
              <Suspense
                fallback={
                  <div className="h-[380px] sm:h-[440px] lg:h-[520px] flex items-center justify-center">
                    <div className="glass-panel rounded-3xl px-6 py-4 text-sm font-semibold text-[#4C1D95]">
                      Loading 3D Growth Workspace...
                    </div>
                  </div>
                }
              >
                <HeroScene3D />
              </Suspense>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
