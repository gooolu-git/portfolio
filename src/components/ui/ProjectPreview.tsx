import type { ProjectPreviewType } from '../../types/portfolio';

interface ProjectPreviewProps {
  type: ProjectPreviewType;
  badge?: string;
}

/**
 * Minimalist glassmorphic UI previews crafted directly in JSX/Tailwind
 * to echo the Figma design system without heavy raster screenshots.
 */
export function ProjectPreview({ type, badge }: ProjectPreviewProps) {
  return (
    <div className="relative h-60 w-full overflow-hidden rounded-[20px] sm:h-64">
      {type === 'placement' && (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#dce8fc] via-[#eae3fc] to-[#f7e7e4] p-6">
          <div className="pointer-events-none absolute top-4 left-8 h-36 w-36 rounded-full bg-[#77abfc]/50 blur-3xl" />
          <div className="pointer-events-none absolute right-6 bottom-2 h-32 w-32 rounded-full bg-[#b590fa]/45 blur-3xl" />
          <div className="glass-nav relative w-full max-w-md rounded-2xl p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#111318]/20" />
                <span className="h-2 w-2 rounded-full bg-[#111318]/15" />
                <span className="h-2 w-2 rounded-full bg-[#111318]/10" />
              </div>
              <span className="rounded-full bg-[#16b06b]/15 px-2.5 py-0.5 text-[10px] font-medium text-[#0c7a49]">
                Celery + Redis Live
              </span>
            </div>
            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-3 space-y-2 rounded-xl bg-white/45 p-2.5">
                <div className="h-2 w-10 rounded-full bg-[#111318]/18" />
                <div className="h-2 w-12 rounded-full bg-[#111318]/10" />
                <div className="h-2 w-8 rounded-full bg-[#111318]/10" />
                <div className="h-2 w-11 rounded-full bg-[#111318]/10" />
              </div>
              <div className="col-span-9 space-y-2.5">
                <div className="rounded-xl bg-white/70 p-3">
                  <p className="text-[11px] font-medium text-[#111318]">
                    Placement Drive Portal
                  </p>
                  <p className="text-[10px] text-[#6a7280]">
                    RBAC · Student · Recruiter · Admin
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-white/55 p-3">
                    <p className="text-[9px] tracking-[0.1em] text-[#858d9b] uppercase">
                      Scheduled
                    </p>
                    <p className="mt-1 text-base font-light text-[#111318]">Daily</p>
                  </div>
                  <div className="rounded-xl bg-[#111318]/90 p-3 text-white">
                    <p className="text-[9px] tracking-[0.1em] text-white/60 uppercase">
                      MAD-2 Score
                    </p>
                    <p className="mt-1 text-base font-light">10 / 10 (S)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {type === 'shagun' && (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#ddf2ed] via-[#dce8fb] to-[#e9e6fc] p-6">
          <div className="pointer-events-none absolute top-0 right-4 h-36 w-36 rounded-full bg-[#59d1b8]/45 blur-3xl" />
          <div className="glass-nav relative w-full max-w-sm rounded-2xl p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[9px] font-medium tracking-[0.12em] text-[#858d9b] uppercase">
                  Retail Analytics
                </p>
                <p className="mt-1 text-xl font-light tracking-tight text-[#111318]">
                  Shagun Billing
                </p>
              </div>
              <span className="rounded-full bg-[#16b06b]/15 px-2 py-0.5 text-[10px] font-medium text-[#0c7a49]">
                jsPDF · Live
              </span>
            </div>
            <div className="mt-5 flex h-24 items-end gap-1.5">
              {[38, 52, 42, 66, 56, 78, 70, 92, 84, 100].map((h, idx) => (
                <div
                  key={idx}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-md transition-all ${
                    idx >= 8 ? 'bg-[#111318]/88' : 'bg-[#111318]/14'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {type === 'steering' && (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#e7e8fc] via-[#eef0f9] to-[#dcecfc] p-6">
          <div className="pointer-events-none absolute bottom-2 left-8 h-36 w-36 rounded-full bg-[#8f9eff]/40 blur-3xl" />
          <div className="glass-nav relative w-full max-w-sm rounded-2xl p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[10px] font-medium tracking-[0.1em] text-[#858d9b] uppercase">
                Ackermann PID Loop
              </span>
              <span className="text-[10px] font-medium text-[#111318]">e-Yantra · IITB</span>
            </div>
            <svg viewBox="0 0 260 110" className="h-24 w-full">
              <path
                d="M 10 88 C 60 88, 75 26, 130 44 C 185 62, 200 18, 250 28"
                fill="none"
                stroke="#111318"
                strokeOpacity="0.16"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <path
                d="M 10 88 C 52 78, 80 30, 130 46 C 180 62, 196 22, 250 28"
                fill="none"
                stroke="#111318"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="130" cy="46" r="5" fill="#111318" />
              <circle cx="250" cy="28" r="4" fill="#16b06b" />
            </svg>
            <div className="flex items-center justify-between text-[10px] text-[#6a7280]">
              <span>Kp · Ki · Kd Tuned</span>
              <span>Trajectory Lock</span>
            </div>
          </div>
        </div>
      )}

      {type === 'irrigation' && (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#dff5ec] via-[#e2effa] to-[#f1ebfc] p-6">
          <div className="pointer-events-none absolute top-4 left-12 h-36 w-36 rounded-full bg-[#64d6a8]/45 blur-3xl" />
          <div className="pointer-events-none absolute right-8 bottom-2 h-32 w-32 rounded-full bg-[#7db5fb]/45 blur-3xl" />
          <div className="glass-nav relative grid w-full max-w-md grid-cols-3 gap-2.5 rounded-2xl p-4">
            <div className="col-span-2 rounded-xl bg-white/70 p-3">
              <p className="text-[9px] tracking-[0.12em] text-[#858d9b] uppercase">
                ESP32 Telemetry
              </p>
              <p className="mt-1 text-lg font-light text-[#111318]">Firebase Sync</p>
              <div className="mt-3 flex items-center gap-1.5 text-[10px] text-[#0c7a49]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#16b06b]" />
                Bidirectional Wi-Fi
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-xl bg-[#111318]/90 p-3 text-white">
              <span className="text-[9px] tracking-[0.1em] text-white/60 uppercase">
                Valve
              </span>
              <span className="text-sm font-medium">AUTO</span>
            </div>
            {['Soil', 'Temp', 'Humidity'].map((metric) => (
              <div key={metric} className="rounded-xl bg-white/55 px-3 py-2">
                <p className="text-[9px] text-[#858d9b] uppercase">{metric}</p>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#111318]/10">
                  <div className="h-full w-3/4 rounded-full bg-[#111318]/75" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {type === 'beu' && (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#f6e8e1] via-[#efe8f6] to-[#e2ebfc] p-6">
          <div className="pointer-events-none absolute bottom-0 left-8 h-36 w-36 rounded-full bg-[#fcb89b]/45 blur-3xl" />
          <div className="glass-nav relative flex w-full max-w-md items-center justify-between gap-3 rounded-2xl p-5">
            {['Playwright', 'Batch PDFs', 'PyPDF2 Merge'].map((step, idx) => (
              <div key={step} className="flex flex-1 flex-col items-center text-center">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl text-xs font-medium ${
                    idx === 2
                      ? 'bg-[#111318] text-white'
                      : 'border border-white/90 bg-white/75 text-[#111318]'
                  }`}
                >
                  0{idx + 1}
                </div>
                <span className="mt-2 text-[11px] font-medium text-[#111318]">{step}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {type === 'answerhub' && (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#ebe7fd] via-[#e4eefc] to-[#f4e8f0] p-6">
          <div className="pointer-events-none absolute top-0 left-1/2 h-32 w-48 -translate-x-1/2 rounded-full bg-[#a692fa]/45 blur-3xl" />
          <div className="glass-nav relative w-full max-w-sm rounded-2xl p-4">
            <p className="text-[10px] font-medium tracking-[0.1em] text-[#858d9b] uppercase">
              VLED Labs · IIT Ropar
            </p>
            <p className="mt-1 text-base font-medium text-[#111318]">
              Admin User Management
            </p>
            <div className="mt-3 space-y-2">
              {['Moderators', 'Contributors', 'Reviewers'].map((role) => (
                <div
                  key={role}
                  className="flex items-center justify-between rounded-xl bg-white/65 px-3 py-2 text-[11px]"
                >
                  <span className="font-medium text-[#111318]">{role}</span>
                  <span className="rounded-full bg-[#111318]/8 px-2 py-0.5 text-[10px] text-[#58606e]">
                    React.js
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {type === 'parkmatrix' && (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#e2edfb] via-[#eef2f7] to-[#e0f2ef] p-6">
          <div className="glass-nav relative w-full max-w-sm rounded-2xl p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium text-[#111318]">ParkMatrix Grid</span>
              <span className="text-[10px] text-[#858d9b]">Flask MVC</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className={`flex h-11 items-center justify-center rounded-xl text-[11px] font-medium ${
                    i === 1 || i === 5 || i === 6
                      ? 'bg-[#111318] text-white'
                      : 'border border-white/80 bg-white/60 text-[#58606e]'
                  }`}
                >
                  P{i + 1}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {type === 'printdoc' && (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#f5ece7] via-[#f2edf9] to-[#e6f0fc] p-6">
          <div className="pointer-events-none absolute right-10 bottom-2 h-32 w-32 rounded-full bg-[#f7b9a1]/40 blur-3xl" />
          <div className="glass-nav relative w-full max-w-md rounded-2xl p-5">
            <p className="font-serif-accent text-2xl text-[#111318]">Print the Doc</p>
            <div className="mt-3 space-y-2">
              <div className="h-2 w-11/12 rounded-full bg-[#111318]/12" />
              <div className="h-2 w-4/5 rounded-full bg-[#111318]/10" />
              <div className="h-2 w-3/5 rounded-full bg-[#111318]/8" />
            </div>
            <div className="mt-4 inline-flex items-center rounded-full bg-[#111318] px-4 py-1.5 text-[11px] font-medium text-white">
              Export PDF · WeasyPrint
            </div>
          </div>
        </div>
      )}

      {badge && (
        <span className="glass-pill absolute top-3.5 left-3.5 rounded-full px-3 py-1 text-[10px] font-medium text-[#111318]">
          {badge}
        </span>
      )}
    </div>
  );
}
