interface AdirePatternProps {
  variant: 1 | 2 | 3 | 4 | 5;
  idSuffix: string;
}

/**
 * Lightweight inline SVG geometric patterns inspired by Yoruba Adire & Aso-Oke
 * textile motifs — replaces irrelevant foreign stock photos with authentic
 * Nigerian craft and zero image download latency.
 */
export function AdirePattern({ variant, idSuffix }: AdirePatternProps) {
  const patternId = `adire-${variant}-${idSuffix}`;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {variant === 1 && (
          /* Diamond Adire weave */
          <pattern
            id={patternId}
            width="44"
            height="44"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M22 2 L42 22 L22 42 L2 22 Z"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="1.2"
            />
            <circle cx="22" cy="22" r="2.5" fill="#D4AF37" />
          </pattern>
        )}

        {variant === 2 && (
          /* Stepped Aso-Oke chevron bands */
          <pattern
            id={patternId}
            width="48"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 14 L12 4 L24 14 L36 4 L48 14 M0 26 L12 16 L24 26 L36 16 L48 26"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="1.2"
            />
          </pattern>
        )}

        {variant === 3 && (
          /* Woven cross-hatch & dot motif */
          <pattern
            id={patternId}
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 20 H40 M20 0 V40"
              stroke="#D4AF37"
              strokeWidth="0.9"
            />
            <path
              d="M10 10 L30 30 M30 10 L10 30"
              stroke="#F5F5DC"
              strokeWidth="0.7"
            />
          </pattern>
        )}

        {variant === 4 && (
          /* Interlocking lozenge chain */
          <pattern
            id={patternId}
            width="52"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 16 L13 4 L26 16 L13 28 Z M26 16 L39 4 L52 16 L39 28 Z"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="1.1"
            />
            <circle cx="13" cy="16" r="1.8" fill="#F5F5DC" />
            <circle cx="39" cy="16" r="1.8" fill="#F5F5DC" />
          </pattern>
        )}

        {variant === 5 && (
          /* Structured woven strip-loom grid */
          <pattern
            id={patternId}
            width="36"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            <rect
              x="4"
              y="4"
              width="28"
              height="28"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="1"
            />
            <rect
              x="12"
              y="12"
              width="12"
              height="12"
              fill="none"
              stroke="#F5F5DC"
              strokeWidth="0.9"
            />
          </pattern>
        )}
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

/**
 * Crisp horizontal Aso-Oke strip-weave accent band aligned to the Folugboji
 * gold, black, deep gold, and warm beige palette.
 */
export function AsoOkeStripe({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`h-1.5 w-full flex ${className}`}
    >
      <span className="flex-1 bg-gold" />
      <span className="w-6 bg-black" />
      <span className="w-8 bg-beige" />
      <span className="w-4 bg-gold-dark" />
      <span className="flex-1 bg-gold" />
      <span className="w-5 bg-black" />
      <span className="w-8 bg-beige" />
      <span className="flex-1 bg-gold" />
    </div>
  );
}
