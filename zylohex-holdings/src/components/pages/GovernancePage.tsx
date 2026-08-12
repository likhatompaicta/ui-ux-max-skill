import PlaceholderPage from './PlaceholderPage';

const GOVERNANCE_AREAS = [
  { title: 'Board and leadership', text: 'Board composition, committee mandates, and appointment practices. To be documented.' },
  { title: 'Ethics and conduct', text: 'The code of conduct and conflict-of-interest policy. To be documented.' },
  { title: 'Risk oversight', text: 'How risks are identified, measured, and reviewed at board level. To be documented.' },
  { title: 'Audit and reporting', text: 'Audit arrangements and the standards applied to financial reporting. To be documented.' },
  { title: 'Compliance', text: 'The regulatory obligations of each business and how they are met. To be documented.' },
];

/**
 * Phase 2 destination: governance. Clearly a placeholder so that the
 * Governance navigation destination is never a dead link.
 */
export default function GovernancePage() {
  return (
    <PlaceholderPage
      overline="Governance"
      title="Governance is the foundation of trust."
      intro={
        <>
          This page will document the board, the ethics framework, risk oversight, audit arrangements,
          and compliance practice of ZyloHex Holdings. The structures are being formalized; nothing here
          is asserted as fact.
        </>
      }
    >
      <div className="max-w-3xl">
        <div className="border-t border-mist">
          {GOVERNANCE_AREAS.map((area) => (
            <div key={area.title} className="flex flex-col gap-2 border-b border-mist py-6 md:flex-row md:items-baseline md:gap-10">
              <h2 className="w-56 shrink-0 font-display text-lg text-charcoal">{area.title}</h2>
              <p className="text-sm leading-relaxed text-slate">{area.text}</p>
            </div>
          ))}
        </div>
      </div>
    </PlaceholderPage>
  );
}
