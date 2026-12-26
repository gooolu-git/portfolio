import { NAV_LINKS, PROFILE } from '../../data/portfolio';
import { InteractiveWordmark } from '../ui/InteractiveWordmark';

export function Footer() {
  return (
    <footer className="relative z-10 overflow-x-clip px-4 pt-8 pb-10 sm:px-6 sm:pb-14">
      <div className="mx-auto max-w-6xl border-t border-[#111318]/10 pt-8">
        {/* Top row: Copyright, domain & navigation links */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6a7280]">
            <a href="#top" className="inline-flex items-center gap-2 text-[#111318] transition-opacity hover:opacity-80">
              <img
                src="/logo.png"
                alt={`${PROFILE.brandName} logo`}
                className="h-6 w-6 shrink-0 object-contain"
              />
              <span className="font-medium">© {new Date().getFullYear()} {PROFILE.brandName}</span>
            </a>
            <span className="text-[#111318]/20">·</span>
            <a
              href={`https://${PROFILE.domain}`}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#111318]"
            >
              {PROFILE.domain}
            </a>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#6a7280]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[#111318]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#111318]"
            >
              GitHub
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="transition-colors hover:text-[#111318]"
            >
              Email
            </a>
          </nav>
        </div>

        {/* Interactive oversized wordmark with generous bottom breathing room */}
        <div className="mt-10 flex justify-center sm:mt-14">
          <InteractiveWordmark text={PROFILE.brandName} size="footer" />
        </div>
      </div>
    </footer>
  );
}
