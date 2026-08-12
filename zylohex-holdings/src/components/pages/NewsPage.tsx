import PlaceholderPage from './PlaceholderPage';

/**
 * Phase 2 destination: the newsroom. Clearly a placeholder so that the
 * News navigation destination is never a dead link.
 */
export default function NewsPage() {
  return (
    <PlaceholderPage
      overline="News"
      title="The newsroom is being prepared."
      intro={
        <>
          This page will carry announcements, press releases, and institutional statements as they are
          published. Nothing has been published yet, and nothing here should be read as a statement of
          fact about ZyloHex Holdings.
        </>
      }
    >
      <div className="max-w-3xl rounded-8 border border-mist bg-card p-8">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-royal">Status</p>
        <p className="mt-3 text-sm leading-relaxed text-slate">
          This is a Phase 2 destination. The newsroom will be built and populated before production.
          Until then, announcements will be published through the institutions that verify them.
        </p>
      </div>
    </PlaceholderPage>
  );
}
