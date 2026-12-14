import { motion } from 'framer-motion';
import { Globe2 } from 'lucide-react';
import { PROFILE, SKILL_GROUPS } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="space-y-2 mb-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6D28D9]">
          Marketing &amp; Tech Ecosystem
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17153B]">
          Skills &amp; Growth Stack
        </h2>
        <p className="text-sm sm:text-base text-[#575384] max-w-2xl">
          An integrated toolkit spanning paid acquisition, technical SEO, analytics, CRM automation,
          creative direction, and engineering fundamentals.
        </p>
      </div>

      {/* Bento Grid with 3D Tilt Glass Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {SKILL_GROUPS.map((group, idx) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            className={idx === 0 ? 'xl:col-span-2' : ''}
          >
            <TiltCard className="h-full glass-panel rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-3 h-3 rounded-full shadow-sm"
                      style={{ backgroundColor: group.accent }}
                    />
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#17153B]">
                      {group.title}
                    </h3>
                  </div>
                  <span className="font-mono-tech text-[11px] font-semibold text-[#575384]">
                    0{idx + 1}
                  </span>
                </div>

                <p className="text-sm text-[#312E59] leading-relaxed mb-5">
                  {group.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 rounded-full bg-white/70 border border-white/90 text-xs font-semibold text-[#17153B] shadow-xs hover:bg-white transition-colors"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </TiltCard>
          </motion.div>
        ))}

        {/* Languages & Communication Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.35 }}
        >
          <TiltCard className="h-full glass-panel rounded-3xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <Globe2 className="w-4 h-4 text-[#06B6D4]" />
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#17153B]">
                  Languages
                </h3>
              </div>
              <p className="text-sm text-[#312E59] mb-4">
                Multilingual communication for regional and national client engagement.
              </p>
            </div>
            <div className="space-y-2.5">
              {PROFILE.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between px-3.5 py-2 rounded-2xl bg-white/60 border border-white/80 text-xs"
                >
                  <span className="font-bold text-[#17153B]">{lang.name}</span>
                  <span className="text-[#575384] font-medium">{lang.level}</span>
                </div>
              ))}
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
