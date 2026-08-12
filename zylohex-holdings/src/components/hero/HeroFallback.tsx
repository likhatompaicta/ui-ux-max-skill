/**
 * Static cinematic composition: the poster image with gradient overlays.
 * Used directly when video is unavailable or motion is reduced.
 * The overlays keep the lower-left text zone dark enough for white type
 * even on the brighter golden-hour image.
 */
export default function HeroFallback() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/media/hero-poster.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/75 via-navy/25 to-navy/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/60 via-transparent to-navy/35" />
    </div>
  );
}
