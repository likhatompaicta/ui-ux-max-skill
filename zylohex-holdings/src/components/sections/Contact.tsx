import { useState, type ChangeEvent, type FormEvent } from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';

interface FormValues {
  name: string;
  email: string;
  organisation: string;
  subject: string;
  message: string;
  consent: boolean;
}

type FormErrors = Partial<Record<'name' | 'email' | 'message' | 'consent', string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  organisation: '',
  subject: 'General enquiry',
  message: '',
  consent: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Section 13. Contact.
 * Office details are placeholders (no fabricated addresses) and the enquiry
 * form performs client-side validation only. The form is honest about its
 * demonstration mode: it does not transmit data.
 */
export default function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof FormValues) => (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ): void => {
    const nextValue =
      event.target instanceof HTMLInputElement && event.target.type === 'checkbox'
        ? event.target.checked
        : event.target.value;
    setValues((current) => ({ ...current, [field]: nextValue }));
    if (field in errors) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field as keyof FormErrors];
        return next;
      });
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least ten characters.';
    }
    if (!values.consent) {
      nextErrors.consent = 'Please confirm that your enquiry may be processed.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const errorClass = (hasError: boolean): string =>
    `w-full rounded-2 border bg-card px-4 py-3.5 text-sm text-charcoal placeholder:text-slate transition-colors duration-base focus:outline-none ${
      hasError ? 'border-error' : 'border-mist focus:border-royal/35'
    }`;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-mist/60 bg-light py-section">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <SectionHeading
                  headingId="contact-heading"
                  overline="Contact"
                  title={
                    <>
                      Begin a <span className="text-royal">conversation</span>.
                    </>
                  }
                  description="Business owners, investors, partners, and future colleagues are welcome to write to us. Every enquiry is read by a person."
                />

                <dl className="mt-10 space-y-6">
                  <div>
                    <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-royal">
                      Corporate office
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-slate">
                      Registered office: to be confirmed before production.
                      <br />
                      Office locations: to be published before production.
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-royal">
                      Enquiries
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-slate">
                      <a href="mailto:enquiries@zylohex.example.com" className="underline decoration-royal/40 underline-offset-4 transition-colors duration-base hover:text-royal">
                        enquiries@zylohex.example.com
                      </a>
                      <br />
                      <a href="mailto:press@zylohex.example.com" className="underline decoration-royal/40 underline-offset-4 transition-colors duration-base hover:text-royal">
                        press@zylohex.example.com
                      </a>
                      <br />
                      <span className="text-xs text-slate">Placeholder addresses. Replace before production.</span>
                    </dd>
                  </div>
                </dl>

                <div
                  role="img"
                  aria-label="Interactive map placeholder: office locations to be published"
                  className="mt-10 flex aspect-[4/3] items-center justify-center rounded-8 border border-dashed border-mist bg-card p-8 text-center"
                >
                  <p className="text-xs uppercase tracking-[0.18em] leading-relaxed text-slate">
                    Interactive map placeholder.
                    <br />
                    Office locations to be published before production.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal delayMs={80}>
              <form onSubmit={onSubmit} noValidate className="rounded-8 border border-mist bg-card p-7 shadow-panel md:p-10">
                <h3 className="font-display text-2xl text-charcoal">Secure enquiry form</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate">
                  Demonstration mode: this form performs local validation only and does not transmit data.
                  In production it connects to a secured processing endpoint with server-side validation
                  and rate limiting.
                </p>

                {/* Honeypot field. Hidden from users, visible to bots. */}
                <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="company-website">Leave this field empty</label>
                  <input id="company-website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-charcoal/80">
                      Full name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={update('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={errorClass(Boolean(errors.name))}
                    />
                    {errors.name ? (
                      <p id="contact-name-error" className="mt-2 text-xs text-error-ink">{errors.name}</p>
                    ) : null}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-charcoal/80">
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={update('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={errorClass(Boolean(errors.email))}
                    />
                    {errors.email ? (
                      <p id="contact-email-error" className="mt-2 text-xs text-error-ink">{errors.email}</p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="contact-organisation" className="mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-charcoal/80">
                      Organisation <span className="text-slate">(optional)</span>
                    </label>
                    <input
                      id="contact-organisation"
                      type="text"
                      autoComplete="organization"
                      value={values.organisation}
                      onChange={update('organisation')}
                      className={errorClass(false)}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-charcoal/80">
                      Subject
                    </label>
                    <select id="contact-subject" value={values.subject} onChange={update('subject')} className={errorClass(false)}>
                      <option value="General enquiry">General enquiry</option>
                      <option value="Investment and partnerships">Investment and partnerships</option>
                      <option value="Business sale enquiry">Business sale enquiry</option>
                      <option value="Media and press">Media and press</option>
                      <option value="Careers">Careers</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="mt-6">
                  <label htmlFor="contact-message" className="mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-charcoal/80">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={6}
                    value={values.message}
                    onChange={update('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={errorClass(Boolean(errors.message))}
                  />
                  {errors.message ? (
                    <p id="contact-message-error" className="mt-2 text-xs text-error-ink">{errors.message}</p>
                  ) : null}
                </div>

                <div className="mt-6">
                  <label htmlFor="contact-consent" className="flex items-start gap-3 text-sm leading-relaxed text-slate">
                    <input
                      id="contact-consent"
                      type="checkbox"
                      checked={values.consent}
                      onChange={update('consent')}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
                      className="mt-1 h-4 w-4 shrink-0 accent-[#0A2F6B]"
                    />
                    <span>
                      I consent to this enquiry being processed for the purpose of responding to my message.
                      No data is transmitted in demonstration mode.
                    </span>
                  </label>
                  {errors.consent ? (
                    <p id="contact-consent-error" className="mt-2 text-xs text-error-ink">{errors.consent}</p>
                  ) : null}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <Button type="submit" variant="primary" size="lg">
                    Send enquiry
                  </Button>
                  {submitted ? (
                    <p role="status" className="text-sm leading-relaxed text-success-ink">
                      Thank you. Demonstration mode: your enquiry was not transmitted. In production it
                      would be sent to the secured processing endpoint.
                    </p>
                  ) : null}
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
