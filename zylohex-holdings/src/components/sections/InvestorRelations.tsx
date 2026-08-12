import { useState } from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Marker from '../ui/Marker';
import Accordion from '../ui/Accordion';
import { IR_FAQS } from '../../data/institution';

const IR_DOCUMENTS = [
  'Financial reports',
  'Annual reports',
  'Presentations',
  'Governance documents',
  'Capital allocation philosophy',
  'Dividend policy',
];

/**
 * Section 12. Investor relations.
 * Conceptual document library and FAQ. Every item is marked as placeholder;
 * no financial information is asserted.
 */
export default function InvestorRelations() {
  const [faqQuery, setFaqQuery] = useState('');

  const filteredFaqs = IR_FAQS.filter((faq) => {
    const query = faqQuery.trim().toLowerCase();
    if (query === '') {
      return true;
    }
    return `${faq.question} ${faq.answer}`.toLowerCase().includes(query);
  });

  return (
    <section id="investor-relations" aria-labelledby="investor-relations-heading" className="border-t border-mist/60 bg-light py-section">
      <Container>
        <Reveal>
          <SectionHeading
            headingId="investor-relations-heading"
            overline="Investor Relations"
            title={
              <>
                Clear reporting for <span className="text-royal">patient capital</span>.
              </>
            }
            description="This section will carry financial reports, annual reports, presentations, governance documents, and the institution's capital allocation philosophy. All items are placeholders until verified documents exist."
          />
        </Reveal>

        <Reveal delayMs={80}>
          <div className="mt-8 max-w-3xl rounded-8 border border-royal/35 bg-royal/10 p-6">
            <p className="text-xs leading-relaxed text-charcoal/85">
              <span className="font-semibold uppercase tracking-[0.18em] text-royal">Notice: </span>
              ZyloHex Holdings is a fictional enterprise created for demonstration purposes. Nothing on
              this site constitutes an offer of securities, investment advice, or a solicitation. Any
              financial information shown is placeholder.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {IR_DOCUMENTS.map((document, documentIndex) => (
            <Reveal key={document} delayMs={documentIndex * 50}>
              <div className="flex h-full flex-col justify-between rounded-8 border border-mist bg-card p-6 transition-colors duration-base hover:border-royal/35">
                <div>
                  <Marker>Placeholder</Marker>
                  <h3 className="mt-4 font-display text-lg text-charcoal">{document}</h3>
                </div>
                <p className="mt-6 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate">
                  Pending publication
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl text-charcoal">Frequently asked questions</h3>
            <p className="mt-3 max-w-measure text-sm leading-relaxed text-slate">
              Answers are placeholder text and must be verified by the institution before production.
            </p>
            <label htmlFor="faq-filter" className="sr-only">
              Filter frequently asked questions
            </label>
            <input
              id="faq-filter"
              type="search"
              value={faqQuery}
              onChange={(event) => setFaqQuery(event.target.value)}
              placeholder="Filter questions"
              className="mt-6 w-full rounded-2 border border-mist bg-card px-4 py-3 text-sm text-charcoal placeholder:text-slate transition-colors duration-base focus:border-royal focus:outline-none"
            />
            <p aria-live="polite" className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate">
              {filteredFaqs.length} of {IR_FAQS.length} questions
            </p>
          </div>
          <div className="lg:col-span-8">
            {filteredFaqs.length > 0 ? (
              <Accordion
                items={filteredFaqs.map((faq) => ({ id: faq.id, label: faq.question, content: faq.answer }))}
                className="border-t border-mist"
              />
            ) : (
              <p className="rounded-2 border border-mist bg-card px-5 py-8 text-sm text-slate">
                No questions match your search. Try a different term or remove the filter.
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
