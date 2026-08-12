import { useState } from 'react';
import HeroFallback from './HeroFallback';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * The cinematic hero layer.
 *
 * Layering:
 *  1. Static poster composition (always present, styled by CSS).
 *  2. A self-hosted muted looping video, rendered only when the user has
 *     not requested reduced motion and the browser supports autoplay.
 *
 * The video is decorative: all of its information exists in the poster and
 * the hero copy, so it is hidden from assistive technology.
 */
export default function HeroMedia() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);

  const showVideo = !prefersReducedMotion && !videoFailed;

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {/* Slow atmospheric drift. Disabled for reduced motion in CSS. */}
      <div className="absolute inset-0 animate-hero-drift will-change-transform">
        <HeroFallback />
        {showVideo ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/media/hero-poster.jpg"
            width={1920}
            height={1080}
            onError={() => setVideoFailed(true)}
          >
            <source src="/media/hero-video.mp4" type="video/mp4" />
          </video>
        ) : null}
      </div>
      <div className="grain absolute inset-0" aria-hidden="true" />
    </div>
  );
}
