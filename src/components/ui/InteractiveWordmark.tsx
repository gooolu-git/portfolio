import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface InteractiveWordmarkProps {
  text: string;
  as?: 'h1' | 'span';
  size?: 'hero' | 'footer';
}

/**
 * Tactile, cursor-reactive typographic wordmark:
 * - Soft radial spotlight glides across the letterforms under your cursor
 * - Each letter responds with a subtle spring lift on hover
 * - Zero heavy rainbow gradients — stays purely minimalist silver-slate
 */
export function InteractiveWordmark({
  text,
  as = 'span',
  size = 'hero',
}: InteractiveWordmarkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y, active: true });
  }

  function handleMouseLeave() {
    setPointer((prev) => ({ ...prev, active: false }));
  }

  const sizeClasses =
    size === 'hero'
      ? 'text-[clamp(4.6rem,21vw,15.5rem)] leading-[0.88] tracking-[-0.06em]'
      : 'text-[clamp(4.5rem,19vw,14.5rem)] leading-[0.9] tracking-[-0.055em]';

  const letters = Array.from(text);

  const innerContent = (
    <span className="inline-flex items-baseline justify-center">
      {letters.map((char, index) => {
        const proximity = pointer.active
          ? Math.max(0, 1 - Math.abs(pointer.x - ((index + 0.5) / letters.length) * 100) / 30)
          : 0;

        // Smoothly darken each letter's top/mid ink as the cursor glides across it
        const topAlpha = (0.72 + proximity * 0.28).toFixed(2);
        const midAlpha = (0.46 + proximity * 0.34).toFixed(2);
        const botAlpha = (0.16 + proximity * 0.22).toFixed(2);
        const lift = -proximity * 10;

        return (
          <motion.span
            key={`${char}-${index}`}
            whileHover={{ y: -14, scale: 1.05 }}
            animate={{
              y: lift,
              scale: pointer.active ? 1 + proximity * 0.035 : 1,
            }}
            transition={{
              type: 'spring',
              stiffness: 420,
              damping: 22,
              mass: 0.55,
            }}
            className="inline-block will-change-transform"
            style={{
              backgroundImage: `linear-gradient(to bottom, rgba(17,19,24,${topAlpha}), rgba(78,86,100,${midAlpha}), rgba(152,160,174,${botAlpha}))`,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            {char}
          </motion.span>
        );
      })}
    </span>
  );

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative inline-flex cursor-default items-center justify-center px-4 py-2 select-none"
    >
      {/* Subtle monochrome cursor halo behind letters */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-full transition-opacity duration-500"
        style={{
          opacity: pointer.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${pointer.x}% ${pointer.y}%, rgba(17,19,24,0.065), transparent 68%)`,
        }}
      />

      {as === 'h1' ? (
        <h1 className={`${sizeClasses} font-medium`}>{innerContent}</h1>
      ) : (
        <span className={`${sizeClasses} font-medium`}>{innerContent}</span>
      )}
    </div>
  );
}
