interface StatusBadgeProps {
  label: string;
}

export function StatusBadge({ label }: StatusBadgeProps) {
  return (
    <div className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#4c5463]">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#16b06b] opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#16b06b]" />
      </span>
      <span>{label}</span>
    </div>
  );
}
