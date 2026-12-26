import { motion } from 'framer-motion';
import { Award, Sparkles } from 'lucide-react';
import { CERTIFICATIONS, LEADERSHIP, SKILL_GROUPS } from '../../data/portfolio';
import { GlassCard } from '../ui/GlassCard';
import { GlassTag } from '../ui/GlassTag';

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-medium tracking-[0.14em] text-[#858d9b] uppercase">
              Capabilities
            </p>
            <h2 className="mt-2 text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.08] font-light tracking-[-0.03em] text-[#111318]">
              Stack &{' '}
              <span className="font-serif-accent text-[1.12em] tracking-[-0.01em]">
                craft
              </span>
            </h2>
          </div>
        </div>

        {/* Categorized Skills Glass Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <GlassCard interactive className="h-full p-7">
                <h3 className="text-[16px] font-medium tracking-[-0.01em] text-[#111318]">
                  {group.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <GlassTag key={skill} label={skill} />
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Leadership & Certifications Row */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-12">
          <GlassCard className="p-7 md:col-span-7">
            <div className="flex items-center gap-2 text-[10px] font-medium tracking-[0.14em] text-[#858d9b] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Leadership</span>
            </div>
            {LEADERSHIP.map((item) => (
              <div key={item.role} className="mt-4">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-[15px] font-medium text-[#111318]">
                    {item.role}
                  </h3>
                  <span className="text-xs text-[#858d9b]">{item.period}</span>
                </div>
                <p className="text-[13px] text-[#58606e]">{item.organization}</p>
                <p className="mt-2 text-[13px] leading-relaxed text-[#58606e]">
                  {item.description}
                </p>
              </div>
            ))}
          </GlassCard>

          <GlassCard className="p-7 md:col-span-5">
            <div className="flex items-center gap-2 text-[10px] font-medium tracking-[0.14em] text-[#858d9b] uppercase">
              <Award className="h-3.5 w-3.5" />
              <span>Certifications</span>
            </div>
            <ul className="mt-4 space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.title}
                  className="flex items-start justify-between gap-3 border-b border-[#111318]/7 pb-3 last:border-none last:pb-0"
                >
                  <div>
                    <p className="text-[13px] font-medium text-[#111318]">
                      {cert.title}
                    </p>
                    <p className="text-[11px] text-[#858d9b]">{cert.issuer}</p>
                  </div>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
