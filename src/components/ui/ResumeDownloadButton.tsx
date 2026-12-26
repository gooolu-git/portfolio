import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Download, FileText } from 'lucide-react';
import type { ResumeOption } from '../../types/portfolio';

interface ResumeDownloadButtonProps {
  resumes: ResumeOption[];
  label?: string;
  size?: 'sm' | 'md';
  align?: 'left' | 'center' | 'right';
}

export function ResumeDownloadButton({
  resumes,
  label = 'Download Resume',
  size = 'md',
  align = 'center',
}: ResumeDownloadButtonProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (resumes.length === 1) {
    const resume = resumes[0];
    return (
      <a
        href={resume.href}
        download={resume.filename}
        className={`glass-pill inline-flex items-center justify-center gap-2 rounded-full font-medium text-[#111318] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/80 ${
          size === 'sm' ? 'px-4 py-2 text-[13px]' : 'px-6 py-3.5 text-sm'
        }`}
      >
        <Download className="h-4 w-4" />
        <span>{label}</span>
      </a>
    );
  }

  const alignClass =
    align === 'left'
      ? 'left-0'
      : align === 'right'
        ? 'right-0'
        : 'left-1/2 -translate-x-1/2';

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`glass-pill inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] text-[#111318] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/85 ${
          size === 'sm' ? 'px-4 py-2 text-[13px]' : 'px-6 py-3.5 text-sm'
        }`}
      >
        <Download className="h-4 w-4" />
        <span>{label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#58606e] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={`glass-heavy absolute top-full z-40 mt-2.5 w-72 rounded-2xl p-2 ${alignClass}`}
          >
            <p className="px-3 pt-1.5 pb-2 text-[10px] font-medium tracking-[0.12em] text-[#858d9b] uppercase">
              Choose Resume Version
            </p>
            <div className="flex flex-col gap-1">
              {resumes.map((resume) => (
                <a
                  key={resume.id}
                  href={resume.href}
                  download={resume.filename}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="group flex items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/75"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#111318]/6 text-[#111318] transition-colors group-hover:bg-[#111318] group-hover:text-white">
                    <FileText className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between text-[13px] font-medium text-[#111318]">
                      {resume.label}
                      <Download className="h-3.5 w-3.5 opacity-40 transition-opacity group-hover:opacity-100" />
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-[#6a7280]">
                      {resume.subtitle}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
