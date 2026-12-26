import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { ActionButton } from '../ui/ActionButton';
import { GlassCard } from '../ui/GlassCard';
import { ResumeDownloadButton } from '../ui/ResumeDownloadButton';

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 px-4 pt-10 pb-16 sm:px-6 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlassCard
            variant="heavy"
            className="flex flex-col items-center px-6 py-16 text-center sm:px-14 sm:py-20"
          >
            <p className="text-[11px] font-medium tracking-[0.14em] text-[#858d9b] uppercase">
              Get in Touch
            </p>

            <h2 className="mt-4 max-w-2xl text-[clamp(2.2rem,4.5vw,3.25rem)] leading-[1.08] font-light tracking-[-0.03em] text-[#111318]">
              Let’s build something{' '}
              <span className="font-serif-accent text-[1.12em] tracking-[-0.01em]">
                meaningful.
              </span>
            </h2>

            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#58606e] sm:text-[16px]">
              Available for Software, Data Science & Robotics internships.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <ActionButton href={`mailto:${PROFILE.email}`} variant="primary">
                <Mail className="h-4 w-4" />
                <span>Send an Email</span>
              </ActionButton>

              <ActionButton variant="glass" onClick={handleCopyEmail}>
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#16b06b]" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </ActionButton>

              <ResumeDownloadButton
                resumes={PROFILE.resumes}
                label="Download Resume"
                align="center"
              />
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[13px] font-medium text-[#6a7280]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#111318]"
              >
                <Github className="h-4 w-4" />
                <span>github.com/{PROFILE.handle}</span>
              </a>

              {PROFILE.linkedinUrl && (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#111318]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              )}

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#111318]"
              >
                <Phone className="h-4 w-4" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
