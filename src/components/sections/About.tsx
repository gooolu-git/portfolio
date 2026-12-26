import { motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../../data/portfolio';
import { GlassCard } from '../ui/GlassCard';
import { GlassTag } from '../ui/GlassTag';

export function About() {
  return (
    <section id="about" className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-[11px] font-medium tracking-[0.14em] text-[#858d9b] uppercase">
          Experience & Education
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Internship Experience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <GlassCard className="h-full p-7 sm:p-8">
              <p className="text-[10px] font-medium tracking-[0.14em] text-[#858d9b] uppercase">
                Internship Experience
              </p>

              <div className="mt-5 divide-y divide-[#111318]/8">
                {EXPERIENCE.map((item) => (
                  <div
                    key={`${item.role}-${item.organization}`}
                    className="py-5 first:pt-0 last:pb-0"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <div>
                        <h3 className="text-[15px] font-medium text-[#111318]">
                          {item.role}
                        </h3>
                        <p className="text-[13px] text-[#58606e]">
                          {item.organization}
                          {item.location ? ` · ${item.location}` : ''}
                        </p>
                      </div>
                      <span className="text-xs whitespace-nowrap text-[#858d9b]">
                        {item.period}
                      </span>
                    </div>

                    <ul className="mt-3 space-y-1.5 text-[13px] leading-relaxed text-[#58606e]">
                      {item.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#111318]/35" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {item.tech.map((t) => (
                        <GlassTag key={t} label={t} className="px-2.5 py-0.5 text-[11px]" />
                      ))}
                      {item.repoUrl && (
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="ml-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#111318] hover:opacity-70"
                        >
                          {item.repoLabel ?? 'Repository'}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <GlassCard className="h-full p-7 sm:p-8">
              <div className="flex items-center gap-2 text-[10px] font-medium tracking-[0.14em] text-[#858d9b] uppercase">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Education</span>
              </div>

              <div className="mt-5 divide-y divide-[#111318]/8">
                {EDUCATION.map((edu) => (
                  <div key={edu.institution} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="text-[14px] font-medium text-[#111318]">
                        {edu.institution}
                      </h3>
                      <span className="text-xs whitespace-nowrap text-[#858d9b]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] text-[#58606e]">{edu.degree}</p>
                    <p className="mt-0.5 text-[11px] text-[#858d9b]">{edu.location}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
