import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/portfolio';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-4 pt-5 sm:px-6">
      <div className="mx-auto flex max-w-4xl items-center justify-center">
        <nav
          aria-label="Primary Navigation"
          className="glass-nav flex w-full items-center justify-between gap-4 rounded-full py-2 pr-2 pl-4 sm:w-auto sm:gap-8"
        >
          {/* Brand */}
          <a href="#top" className="flex items-center gap-2.5 text-[#111318]">
            <img
              src="/logo.png"
              alt={`${PROFILE.brandName} logo`}
              className="h-7 w-7 shrink-0 object-contain"
            />
            <span className="text-[13px] font-medium tracking-[-0.01em]">
              {PROFILE.brandName}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-6 sm:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[13px] font-medium text-[#58606e] transition-colors hover:text-[#111318]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="hidden h-8 w-8 items-center justify-center rounded-full text-[#58606e] transition-colors hover:bg-white/70 hover:text-[#111318] sm:flex"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="glass-btn-primary hidden items-center gap-1 rounded-full px-4 py-2 text-[13px] font-medium sm:inline-flex"
            >
              <span>Let’s talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/70 text-[#111318] sm:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile glass drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="glass-heavy mx-auto mt-3 max-w-md rounded-3xl p-4 sm:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-2xl px-4 py-2.5 text-sm font-medium text-[#111318] transition-colors hover:bg-white/70"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex items-center gap-2 border-t border-[#111318]/8 pt-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="glass-btn-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium"
              >
                Email me
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-pill inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-[#111318]"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
