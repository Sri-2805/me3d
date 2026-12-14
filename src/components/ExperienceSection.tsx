import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Users } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export function ExperienceSection() {
  const [filter, setFilter] = useState<'all' | 'internship' | 'leadership'>('all');

  const visible = EXPERIENCES.filter((item) =>
    filter === 'all' ? true : item.type === filter
  );

  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6D28D9]">
            Experience &amp; Leadership
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17153B]">
            Internships &amp; Impact Timeline
          </h2>
          <p className="text-sm sm:text-base text-[#575384] max-w-2xl">
            Verified marketing internships and campus leadership roles combining campaign execution,
            SEO, budgeting, and community building.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="inline-flex p-1.5 rounded-full glass-panel self-start">
          {[
            { id: 'all', label: 'All Roles' },
            { id: 'internship', label: 'Internships' },
            { id: 'leadership', label: 'Leadership' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as typeof filter)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                filter === tab.id
                  ? 'bg-[#17153B] text-white shadow'
                  : 'text-[#312E59] hover:text-[#17153B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Timeline */}
      <div className="relative pl-6 sm:pl-9 space-y-6 before:content-[''] before:absolute before:left-2.5 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#7C3AED] before:via-[#EC4899] before:to-[#06B6D4]">
        {visible.map((exp, idx) => {
          const isInternship = exp.type === 'internship';
          return (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="relative glass-panel rounded-3xl p-5 sm:p-7 hover:shadow-xl transition-shadow"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className={`absolute -left-[22px] sm:-left-[29px] top-7 w-4 h-4 rounded-full border-2 border-white shadow-md ${
                  isInternship ? 'bg-[#7C3AED]' : 'bg-[#06B6D4]'
                }`}
              />

              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold ${
                        isInternship
                          ? 'bg-[#7C3AED]/15 text-[#4C1D95]'
                          : 'bg-[#06B6D4]/15 text-[#0E7490]'
                      }`}
                    >
                      {isInternship ? (
                        <Briefcase className="w-3 h-3" />
                      ) : (
                        <Users className="w-3 h-3" />
                      )}
                      {exp.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#575384]">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.dates}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#17153B]">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-semibold text-[#6D28D9] flex flex-wrap items-center gap-2 mt-0.5">
                    <span>{exp.organization}</span>
                    <span className="text-[#575384] font-normal inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </p>
                </div>
              </div>

              <ul className="space-y-2 text-sm text-[#312E59] leading-relaxed mb-4">
                {exp.responsibilities.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#EC4899] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-white/50">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-white/60 border border-white/80 text-xs font-semibold text-[#17153B]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
