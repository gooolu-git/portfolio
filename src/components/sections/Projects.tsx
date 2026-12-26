import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../../data/portfolio';
import type { ProjectCategory } from '../../types/portfolio';
import { GlassCard } from '../ui/GlassCard';
import { GlassTag } from '../ui/GlassTag';
import { ProjectPreview } from '../ui/ProjectPreview';

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="work" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Header + Glass Filter Tabs */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-medium tracking-[0.14em] text-[#858d9b] uppercase">
              Selected Work
            </p>
            <h2 className="mt-2.5 text-[clamp(2.1rem,4vw,2.9rem)] leading-[1.08] font-light tracking-[-0.03em] text-[#111318]">
              Curated{' '}
              <span className="font-serif-accent text-[1.12em] tracking-[-0.01em]">
                projects
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="glass-pill inline-flex flex-wrap items-center gap-1 rounded-full p-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-[#58606e] hover:text-[#111318]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#111318]"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 12-Column Glass Bento Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const colSpanClass =
                activeCategory === 'All' && project.featuredSpan === 'wide'
                  ? 'md:col-span-7'
                  : activeCategory === 'All' && project.featuredSpan === 'narrow'
                    ? 'md:col-span-5'
                    : 'md:col-span-6';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={colSpanClass}
                >
                  <GlassCard
                    interactive
                    className="flex h-full flex-col p-4 sm:p-5"
                  >
                    <ProjectPreview type={project.previewType} badge={project.badge} />

                    <div className="mt-5 flex flex-1 flex-col px-1 pb-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                          <h3 className="text-[20px] font-medium tracking-[-0.02em] text-[#111318]">
                            {project.title}
                          </h3>
                          <span className="text-xs text-[#858d9b]">{project.year}</span>
                        </div>

                        {(project.liveUrl || project.githubUrl) && (
                          <a
                            href={project.liveUrl || project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open ${project.title}`}
                            className="glass-pill flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#111318] transition-all hover:bg-[#111318] hover:text-white"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                      </div>

                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#58606e]">
                        {project.summary}
                      </p>

                      {/* Stack pills + Action links anchored to bottom */}
                      <div className="mt-auto pt-5">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 4).map((tag) => (
                            <GlassTag key={tag} label={tag} />
                          ))}
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#111318]/7 pt-3.5">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111318] transition-opacity hover:opacity-70"
                            >
                              <Github className="h-3.5 w-3.5" />
                              <span>Source Code</span>
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0c7a49] transition-opacity hover:opacity-70"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              <span>{project.liveLabel ?? 'Live Demo'}</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
