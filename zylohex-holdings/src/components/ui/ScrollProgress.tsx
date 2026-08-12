import { useEffect, useState } from 'react';

/**
 * Thin brand-gradient progress bar under the fixed header showing how far
 * the reader has scrolled. Purely decorative feedback; the page remains
 * fully usable without it.
 */
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = (): void => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      setProgress(value);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[55] h-[3px] origin-left bg-brand will-change-transform"
      style={{ transform: `scaleX(${progress})` }}
    />
  );
}
