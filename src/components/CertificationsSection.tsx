import { useState } from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/portfolioData';

const CATEGORIES: { id: 'all' | CertificationItem['category']; label: string }[] = [
  { id: 'all', label: 'All Credentials' },
  { id: 'marketing', label: 'Paid Media & CRM' },
  { id: 'seo', label: 'SEO & AI Search' },
  { id: 'strategy', label: 'Consulting & Strategy' },
  { id: 'data', label: 'Data & Databases' },
];

export function CertificationsSection() {
  const [category, setCategory] = useState<'all' | CertificationItem['category']>('all');

  const filtered = CERTIFICATIONS.filter((c) =>
    category === 'all' ? true : c.category === category
  );

  return (
    <section id="certifications" className="py-16 sm:py-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6D28D9]">
            Verified Credentials
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17153B]">
            18 Industry Certifications
          </h2>
          <p className="text-sm sm:text-base text-[#575384] max-w-2xl">
            Authentic credentials from Google Skillshop, Meta Blueprint, HubSpot Academy, Semrush
            Academy, IBM SkillsBuild, Deloitte, BCG, Siemens Mobility, and MongoDB University.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl sm:rounded-full glass-panel self-start">
          {CATEGORIES.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                category === tab.id
                  ? 'bg-[#17153B] text-white shadow'
                  : 'text-[#312E59] hover:text-[#17153B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
            className="glass-panel rounded-2xl p-5 flex flex-col justify-between hover:-translate-y-1 transition-transform"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2.5">
                <span className="px-2.5 py-1 rounded-full bg-[#7C3AED]/12 text-[#4C1D95] text-[11px] font-bold">
                  {cert.issuer}
                </span>
                <BadgeCheck className="w-4 h-4 text-[#06B6D4] shrink-0" />
              </div>
              <h3 className="font-display font-bold text-base text-[#17153B] leading-snug">
                {cert.title}
              </h3>
            </div>
            <p className="text-xs font-medium text-[#575384] mt-3 pt-2.5 border-t border-white/60">
              Focus: {cert.focus}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
