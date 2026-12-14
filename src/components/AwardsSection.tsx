import { motion } from 'framer-motion';
import { Sparkles, Trophy } from 'lucide-react';
import { AWARDS, INTERESTS } from '../data/portfolioData';

export function AwardsSection() {
  return (
    <section id="awards" className="py-16 sm:py-20 space-y-16">
      {/* Awards & Hackathons */}
      <div>
        <div className="space-y-2 mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6D28D9]">
            Recognition &amp; Competitions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17153B]">
            Awards, Honors &amp; Hackathons
          </h2>
          <p className="text-sm sm:text-base text-[#575384] max-w-2xl">
            Recognized across PALS IIT Madras, Innoventia 2K26, Ideathon AVIT, and national
            engineering hackathons.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {AWARDS.map((award, idx) => (
            <motion.article
              key={award.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
              className="glass-panel rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-[#F97316]/15 to-[#EC4899]/15 text-[#9A3412] text-[11px] font-bold">
                    {award.badge}
                  </span>
                  <Trophy className="w-4 h-4 text-[#F97316]" />
                </div>
                <h3 className="font-display font-bold text-base text-[#17153B] leading-snug">
                  {award.title}
                </h3>
                <p className="text-xs font-semibold text-[#6D28D9] mt-1">{award.event}</p>
              </div>
              <p className="text-xs text-[#312E59] leading-relaxed mt-3 pt-3 border-t border-white/60">
                {award.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Creative Passions & Interests */}
      <div className="glass-shell rounded-[28px] p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-[#EC4899]" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6D28D9]">
            Beyond The Metrics
          </p>
        </div>
        <h3 className="font-display text-2xl font-extrabold text-[#17153B] mb-6">
          Interests &amp; Creative Passions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {INTERESTS.map((item) => (
            <div
              key={item.title}
              className="glass-panel-subtle rounded-2xl p-4"
            >
              <p className="font-display font-bold text-sm text-[#17153B]">{item.title}</p>
              <p className="text-xs text-[#575384] mt-1">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
