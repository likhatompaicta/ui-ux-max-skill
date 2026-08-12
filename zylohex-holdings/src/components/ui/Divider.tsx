interface DividerProps {
  /** "gold" is the fine metallic rule; "faint" is a quiet white rule. */
  tone?: 'gold' | 'faint';
  className?: string;
}

/**
 * Horizontal divider. Decorative in most placements; where it separates
 * meaningful groups, it remains a semantic <hr>.
 */
export default function Divider({ tone = 'gold', className = '' }: DividerProps) {
  if (tone === 'gold') {
    return <hr aria-hidden="true" className={`brand-rule w-24 border-0 ${className}`} />;
  }
  return <hr aria-hidden="true" className={`border-t border-mist ${className}`} />;
}
