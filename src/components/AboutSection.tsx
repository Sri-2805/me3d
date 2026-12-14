import { motion } from 'framer-motion';
import { Award, Code2, GraduationCap, MapPin, TrendingUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
      >
        {/* Left: Portrait + Floating Glass Highlights */}
        <div className="lg:col-span-5 relative">
          <TiltCard className="glass-panel rounded-[30px] p-3.5 sm:p-4">
            <div className="relative rounded-[22px] overflow-hidden aspect-[4/4.6] bg-[#1E1B4B]">
              <img
                src={PROFILE.portraitUrl}
                alt="Sri Vatsa G. — Digital Marketing & Performance Marketing Executive"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17153B]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-white">
                <div>
                  <p className="font-display font-bold text-lg leading-tight">{PROFILE.name}</p>
                  <p className="text-xs text-white/85 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#2DD4BF]" />
                    <span>{PROFILE.location}</span>
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-[11px] font-semibold">
                  2023 – 2027
                </span>
              </div>
            </div>
          </TiltCard>

          {/* Floating Glass Academic Badge */}
          <div className="hidden sm:flex items-center gap-3 glass-panel rounded-2xl px-4 py-3 absolute -bottom-5 -right-4 shadow-xl">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#EC4899] text-white flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#17153B]">CGPA 9.5 / 10</p>
              <p className="text-[11px] text-[#575384]">B.E. Computer Science • AVIT</p>
            </div>
          </div>

          {/* Floating Glass Ambassador Badge */}
          <div className="hidden sm:flex items-center gap-2.5 glass-panel rounded-2xl px-3.5 py-2.5 absolute -top-4 -left-4 shadow-xl">
            <Award className="w-4 h-4 text-[#06B6D4]" />
            <span className="text-xs font-bold text-[#17153B]">Google Student Ambassador</span>
          </div>
        </div>

        {/* Right: Editorial Personal Story */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6D28D9]">
              About Me • Personal Story
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17153B] leading-tight">
              Where Computer Science Rigor Meets Performance Marketing.
            </h2>
          </div>

          <div className="space-y-4 text-[#312E59] text-base leading-relaxed">
            <p>
              Most marketers look at campaigns purely through creative intuition. Pursuing my{' '}
              <strong className="font-semibold text-[#17153B]">
                B.E. in Computer Science &amp; Engineering at Aarupadai Veedu Institute of Technology
                (AVIT)
              </strong>{' '}
              with a <strong className="font-semibold text-[#17153B]">9.5/10 CGPA</strong> taught
              me to treat growth like an engineering system — diagnosing why crawlers miss a page,
              where funnel drop-offs happen, and how data flows from ad click to CRM conversion.
            </p>
            <p>
              Through two hands-on digital marketing internships in 2026 — at{' '}
              <strong className="font-semibold text-[#17153B]">Blue Silicon Info Tech Pvt Ltd</strong>{' '}
              and <strong className="font-semibold text-[#17153B]">Annular Technologies</strong> —
              I moved from theory to live campaign execution: tracking CTR, CPC, and CPL, optimizing
              on-page SEO, producing short-form and AI-assisted video creatives, and refining
              multi-channel content strategies.
            </p>
            <p>
              Alongside serving as a{' '}
              <strong className="font-semibold text-[#17153B]">Google Student Ambassador</strong>{' '}
              and leading campus organizations, I focus on{' '}
              <strong className="font-semibold text-[#17153B]">
                performance marketing, growth strategy, and business development
              </strong>{' '}
              — connecting paid acquisition, technical SEO, and automated CRM workflows to measurable
              business expansion.
            </p>
          </div>

          {/* 3 Highlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
            <div className="glass-panel rounded-2xl p-4">
              <Code2 className="w-5 h-5 text-[#7C3AED] mb-2" />
              <p className="font-display font-bold text-sm text-[#17153B]">CSE Foundation</p>
              <p className="text-xs text-[#575384] mt-1">
                SQL, MongoDB, JS &amp; technical debugging for cleaner tracking &amp; SEO.
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-4">
              <TrendingUp className="w-5 h-5 text-[#EC4899] mb-2" />
              <p className="font-display font-bold text-sm text-[#17153B]">Paid &amp; Funnel CRO</p>
              <p className="text-xs text-[#575384] mt-1">
                Google Ads, Meta Ads, LinkedIn, A/B creative testing &amp; HubSpot CRM.
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-4">
              <GraduationCap className="w-5 h-5 text-[#06B6D4] mb-2" />
              <p className="font-display font-bold text-sm text-[#17153B]">Campus Leadership</p>
              <p className="text-xs text-[#575384] mt-1">
                Google Ambassador, Rotaract VP, NSS Coordinator &amp; Fine Arts Secretary.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
