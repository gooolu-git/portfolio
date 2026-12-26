import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Github, Mail } from 'lucide-react';
import { METRICS, PROFILE } from '../../data/portfolio';
import { ActionButton } from '../ui/ActionButton';
import { GlassCard } from '../ui/GlassCard';
import { GlassTag } from '../ui/GlassTag';
import { InteractiveWordmark } from '../ui/InteractiveWordmark';
import { ResumeDownloadButton } from '../ui/ResumeDownloadButton';
import { StatusBadge } from '../ui/StatusBadge';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // 60fps.design-style monumental hero wordmark that smoothly fades & glides away on scroll
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.48], [1, 0]);
  const wordmarkY = useTransform(scrollYProgress, [0, 0.55], [0, -96]);
  const wordmarkScale = useTransform(scrollYProgress, [0, 0.55], [1, 0.9]);
  const wordmarkBlur = useTransform(scrollYProgress, [0, 0.45], ['blur(0px)', 'blur(12px)']);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-x-clip px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <StatusBadge label={`${PROFILE.availability} · ${PROFILE.location}`} />
        </motion.div>

        {/* Monumental Gooolu Hero Wordmark — disappears smoothly on scroll */}
        <motion.div
          style={{
            opacity: wordmarkOpacity,
            y: wordmarkY,
            scale: wordmarkScale,
            filter: wordmarkBlur,
          }}
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 will-change-transform sm:mt-8"
        >
          <InteractiveWordmark text={PROFILE.brandName} as="h1" size="hero" />
        </motion.div>

        {/* Minimalist tagline directly below the wordmark */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-xl text-[15px] leading-[1.65] tracking-[-0.01em] text-[#58606e] sm:mt-6 sm:text-[17px]"
        >
          {PROFILE.heroSummary}
        </motion.p>

        {/* Primary Landing Page Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8"
        >
          <ActionButton href={`mailto:${PROFILE.email}`} variant="primary">
            <Mail className="h-4 w-4" />
            <span>Email me</span>
          </ActionButton>

          <ResumeDownloadButton
            resumes={PROFILE.resumes}
            label="Download Resume"
            align="center"
          />

          <ActionButton
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            variant="glass"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </ActionButton>

          <a
            href="#work"
            className="ml-1 inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#58606e] transition-colors hover:text-[#111318]"
          >
            <span>Selected Work</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>

        {/* Frosted Glass Metric Strip */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid w-full grid-cols-1 gap-4 text-left sm:mt-16 sm:grid-cols-2 lg:grid-cols-4"
        >
          {METRICS.map((item) => (
            <GlassCard key={item.label} interactive className="p-6">
              <p className="text-[40px] leading-none font-light tracking-[-0.03em] text-[#111318]">
                {item.value}
              </p>
              <p className="mt-3 text-[15px] font-medium tracking-[-0.01em] text-[#111318]">
                {item.label}
              </p>
              <p className="mt-1 text-xs text-[#858d9b]">{item.meta}</p>
            </GlassCard>
          ))}

          <GlassCard interactive className="flex flex-col justify-between p-6">
            <div>
              <p className="text-[10px] font-medium tracking-[0.14em] text-[#858d9b] uppercase">
                Current Focus
              </p>
              <p className="mt-2.5 text-[14px] leading-relaxed font-normal text-[#111318]">
                {PROFILE.currentFocus}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {PROFILE.currentFocusTags.map((tag) => (
                <GlassTag key={tag} label={tag} className="px-2.5 py-0.5 text-[11px]" />
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
