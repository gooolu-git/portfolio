interface GlassTagProps {
  label: string;
  className?: string;
}

export function GlassTag({ label, className = '' }: GlassTagProps) {
  return (
    <span
      className={`glass-pill inline-flex items-center rounded-full px-3 py-1 text-xs font-medium tracking-[-0.01em] text-[#4c5463] ${className}`}
    >
      {label}
    </span>
  );
}
