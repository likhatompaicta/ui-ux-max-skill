interface WordmarkProps {
  className?: string;
  /** True when the wordmark sits on a dark surface (hero, footer). */
  onDark?: boolean;
}

/**
 * Institutional wordmark: the hex mark in brand blue with the name in
 * letterspaced Playfair. Links to the top of the homepage.
 * Note: placeholder emblem. To be replaced by the official logo asset
 * once it is provided.
 */
export default function Wordmark({ className = '', onDark = true }: WordmarkProps) {
  return (
    <a
      href="#/"
      className={`inline-flex items-center gap-3 ${className}`}
      aria-label="ZyloHex Holdings, home"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="h-8 w-8 shrink-0"
        focusable="false"
      >
        <defs>
          <linearGradient id="wordmark-hex" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={onDark ? '#2EA8FF' : '#0A2F6B'} />
            <stop offset="100%" stopColor={onDark ? '#5CCEFF' : '#1F5FBF'} />
          </linearGradient>
        </defs>
        <path
          d="M32 4 L56 17 L56 47 L32 60 L8 47 L8 17 Z"
          fill="none"
          stroke="url(#wordmark-hex)"
          strokeWidth="3"
        />
        <path
          d="M23 22 L41 22 L23 42 L41 42"
          fill="none"
          stroke={onDark ? '#5CCEFF' : '#0A2F6B'}
          strokeWidth="3.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-[0.95rem] font-medium leading-none tracking-[0.18em] transition-colors duration-base ${
          onDark ? 'text-paper' : 'text-charcoal'
        }`}
      >
        ZYLOHEX
        <span
          className={`mt-1 block text-[0.55rem] font-normal tracking-[0.42em] transition-colors duration-base ${
            onDark ? 'text-electric' : 'text-royal'
          }`}
        >
          HOLDINGS
        </span>
      </span>
    </a>
  );
}
