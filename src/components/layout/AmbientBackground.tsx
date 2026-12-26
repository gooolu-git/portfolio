/**
 * Solid minimalist canvas (gradient mesh orbs temporarily removed for preview).
 * To restore the blurred gradient orbs, uncomment the orb divs below.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F5F6F9]"
    >
      {/* Whisper-quiet dot grid */}
      <div className="dot-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black_0%,black_30%,transparent_75%)]" />
      {/*
      <div className="animate-orb-slow absolute -top-40 -left-24 h-[580px] w-[580px] rounded-full bg-[#92c4fd]/45 blur-[130px]" />
      <div className="animate-orb-reverse absolute -top-24 -right-20 h-[560px] w-[560px] rounded-full bg-[#c2adfb]/45 blur-[130px]" />
      <div className="absolute top-[22%] left-1/2 h-[420px] w-[520px] -translate-x-1/2 rounded-full bg-[#fdc2b6]/38 blur-[140px]" />
      <div className="animate-orb-reverse absolute top-[46%] -left-28 h-[500px] w-[500px] rounded-full bg-[#9de5d7]/38 blur-[140px]" />
      <div className="animate-orb-slow absolute top-[62%] -right-28 h-[540px] w-[540px] rounded-full bg-[#99c5fd]/38 blur-[140px]" />
      <div className="absolute -bottom-32 left-[18%] h-[500px] w-[500px] rounded-full bg-[#c5b0fb]/42 blur-[140px]" />
      <div className="absolute -right-12 -bottom-24 h-[460px] w-[460px] rounded-full bg-[#fabfc2]/38 blur-[140px]" />
      */}
    </div>
  );
}
