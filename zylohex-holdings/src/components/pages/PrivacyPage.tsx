import PlaceholderPage from './PlaceholderPage';

/**
 * Phase 2 destination: privacy notice placeholder.
 * No legal compliance is claimed; the notice must be reviewed by counsel
 * before production.
 */
export default function PrivacyPage() {
  return (
    <PlaceholderPage
      overline="Privacy"
      title="Privacy notice placeholder."
      intro={
        <>
          This placeholder describes the privacy architecture of the demonstration site. It is not legal
          advice and claims no compliance with any specific regulation. It must be reviewed by legal
          counsel and replaced with a verified notice before production.
        </>
      }
    >
      <div className="max-w-3xl space-y-6">
        <div className="rounded-8 border border-mist bg-card p-8">
          <h2 className="font-display text-xl text-charcoal">Data we may collect</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate">
            In demonstration mode, no personal data is collected or transmitted. If enquiry handling is
            activated in production, the data collected would be limited to the fields of the enquiry
            form: name, email address, organisation, and message content.
          </p>
        </div>
        <div className="rounded-8 border border-mist bg-card p-8">
          <h2 className="font-display text-xl text-charcoal">Cookies</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate">
            This demonstration site sets no tracking cookies. A consent preference is stored locally in
            your browser. If analytics are introduced in production, they will be privacy-first and will
            respect the consent recorded here.
          </p>
        </div>
        <div className="rounded-8 border border-mist bg-card p-8">
          <h2 className="font-display text-xl text-charcoal">Your rights</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate">
            Placeholder: rights of access, correction, and deletion will be documented here, together
            with the verified contact channel for exercising them.
          </p>
        </div>
      </div>
    </PlaceholderPage>
  );
}
