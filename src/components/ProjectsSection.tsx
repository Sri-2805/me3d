import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Target,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  // Bespoke interactive visual mockup per project type
  if (project.auditFindings) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl bg-[#17153B] text-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#2DD4BF]">
              Crawler Diagnostic • Solmart India
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#EC4899]/25 text-[#F9A8D4] text-[11px] font-bold">
              74 Bytes Visible Text
            </span>
          </div>
          <p className="text-xs text-white/80 leading-relaxed">
            Root cause isolated: robots.txt &amp; sitemap.xml were valid, but JS-rendering/SSR gap
            exposed only 74 bytes to crawlers — resulting in 0 indexed pages.
          </p>
        </div>

        {/* Severity-Tagged Findings Table */}
        <div className="rounded-2xl bg-white/75 border border-white overflow-hidden">
          <div className="px-4 py-2.5 bg-white/80 border-b border-[#17153B]/10 text-xs font-bold text-[#17153B]">
            Severity-Tagged Audit Findings
          </div>
          <div className="divide-y divide-[#17153B]/10">
            {project.auditFindings.map((row) => (
              <div key={row.area} className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-bold text-[#17153B]">{row.area}: </span>
                  <span className="text-[#312E59]">{row.finding}</span>
                </div>
                <span
                  className={`shrink-0 self-start sm:self-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    row.severity === 'Critical'
                      ? 'bg-rose-500/15 text-rose-700'
                      : row.severity === 'Needs Work'
                      ? 'bg-amber-500/15 text-amber-800'
                      : 'bg-cyan-500/15 text-cyan-800'
                  }`}
                >
                  {row.severity}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 5-Point Roadmap & Keywords */}
        {project.auditRoadmap && (
          <div className="rounded-2xl bg-white/65 border border-white p-4 space-y-2.5">
            <p className="text-xs font-bold text-[#17153B] flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-[#F97316]" />
              5-Point Prioritized Remediation Roadmap
            </p>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#312E59]">
              {project.auditRoadmap.map((step, i) => (
                <span key={step} className="inline-flex items-center gap-1 bg-white/85 px-2.5 py-1 rounded-lg border border-white">
                  <strong className="text-[#7C3AED]">{i + 1}.</strong> {step}
                </span>
              ))}
            </div>
            {project.auditKeywords && (
              <div className="pt-1 flex flex-wrap gap-1.5">
                {project.auditKeywords.map((kw) => (
                  <span key={kw} className="px-2.5 py-0.5 rounded-full bg-[#06B6D4]/15 text-[#0E7490] text-[10px] font-semibold">
                    {kw}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  if (project.funnelStages) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {project.funnelStages.map((stage, i) => (
            <div
              key={stage.stage}
              className="rounded-2xl bg-white/75 border border-white p-4 relative"
            >
              <span className="font-mono-tech text-[10px] font-bold text-[#7C3AED] uppercase">
                Stage 0{i + 1}
              </span>
              <h4 className="font-display font-bold text-sm text-[#17153B] mt-0.5">
                {stage.stage}
              </h4>
              <p className="text-[11px] font-semibold text-[#EC4899] mt-0.5">{stage.channel}</p>
              <p className="text-xs text-[#312E59] mt-2 leading-relaxed">{stage.detail}</p>
            </div>
          ))}
        </div>
        {project.projectedMetrics && (
          <div className="rounded-2xl bg-[#17153B] text-white p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A78BFA] mb-2.5">
              {project.metricsLabel}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {project.projectedMetrics.map((m) => (
                <div key={m.label} className="bg-white/10 rounded-xl p-2.5">
                  <p className="font-display font-bold text-base text-white">{m.value}</p>
                  <p className="text-[10px] text-white/75">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (project.projectedMetrics) {
    return (
      <div className="rounded-2xl bg-[#17153B] text-white p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#F472B6]">
            {project.metricsLabel}
          </span>
          <Target className="w-4 h-4 text-[#2DD4BF]" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {project.projectedMetrics.map((m) => (
            <div key={m.label} className="bg-white/10 rounded-xl p-3">
              <p className="font-display font-bold text-lg text-white">{m.value}</p>
              <p className="text-[11px] text-white/75">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#17153B] via-[#3B0764] to-[#6D28D9] text-white p-5 flex flex-col justify-between min-h-[160px]">
      <div className="flex items-center justify-between">
        <span className="px-3 py-1 rounded-full bg-white/15 text-[11px] font-semibold">
          {project.category}
        </span>
        <Layers className="w-5 h-5 text-[#2DD4BF]" />
      </div>
      <div className="mt-6">
        <p className="font-display font-bold text-xl">{project.title}</p>
        <p className="text-xs text-white/80 mt-1">{project.subtitle}</p>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const activeProject = PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0];

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="space-y-2 mb-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6D28D9]">
          Featured Projects &amp; Case Studies
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17153B]">
          Strategy, Audits &amp; Live Builds
        </h2>
        <p className="text-sm sm:text-base text-[#575384] max-w-2xl">
          Interactive showcase of technical SEO audits, performance marketing architectures,
          full-funnel blueprints, and live web deployments.
        </p>
      </div>

      {/* Selector Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-7">
        {PROJECTS.map((project) => {
          const isSelected = project.id === activeId;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => setActiveId(project.id)}
              className={`text-left p-4 rounded-2xl transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#17153B] text-white shadow-xl -translate-y-0.5'
                  : 'glass-panel text-[#17153B] hover:bg-white/80'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono-tech opacity-75 mb-1">
                <span>{project.number}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
              <p className="font-display font-bold text-sm leading-snug line-clamp-2">
                {project.title}
              </p>
              <p className={`text-[11px] mt-1 ${isSelected ? 'text-white/75' : 'text-[#575384]'}`}>
                {project.category}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active 3D Tilt Project Showcase */}
      <motion.div
        key={activeProject.id}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <TiltCard className="glass-shell rounded-[32px] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Narrative & Case Study Breakdown */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#7C3AED]/15 text-[#4C1D95] text-xs font-bold mb-2">
                  Project {activeProject.number} • {activeProject.category}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#17153B]">
                  {activeProject.title}
                </h3>
                <p className="text-sm font-medium text-[#575384] mt-1">
                  {activeProject.subtitle}
                </p>
              </div>

              <div className="space-y-3 text-sm text-[#312E59] leading-relaxed">
                <p>
                  <strong className="text-[#17153B]">Overview: </strong>
                  {activeProject.overview}
                </p>
                <p>
                  <strong className="text-[#17153B]">Objective: </strong>
                  {activeProject.objective}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] mb-2">
                  Strategy &amp; Execution
                </p>
                <ul className="space-y-1.5 text-sm text-[#312E59]">
                  {activeProject.strategy.map((step, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="glass-panel-subtle rounded-2xl p-3.5 text-xs leading-relaxed">
                  <p className="font-bold text-[#17153B] mb-1">My Contribution</p>
                  <p className="text-[#312E59]">{activeProject.contribution}</p>
                </div>
                <div className="glass-panel-subtle rounded-2xl p-3.5 text-xs leading-relaxed">
                  <p className="font-bold text-[#17153B] mb-1">Outcome / Learning</p>
                  <p className="text-[#312E59]">{activeProject.outcome}</p>
                </div>
              </div>

              {/* Tools & Links */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/60">
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded-full bg-white/75 text-[11px] font-semibold text-[#17153B]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#17153B] text-white text-xs font-semibold hover:bg-[#4C1D95] transition-colors"
                    >
                      <span>Live Project</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-panel text-xs font-semibold text-[#17153B] hover:bg-white transition-colors"
                    >
                      <GitHubIcon className="w-3.5 h-3.5" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Custom Interactive Visual Mockup */}
            <div className="lg:col-span-6">
              <ProjectVisualPreview project={activeProject} />
            </div>
          </div>
        </TiltCard>
      </motion.div>
    </section>
  );
}
