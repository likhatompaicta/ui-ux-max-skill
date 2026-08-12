import { useState, type ChangeEvent, type FormEvent } from 'react';
import Button from './Button';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Research briefing signup. Validates locally and is honest about its
 * demonstration mode: it does not transmit data.
 */
export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const onChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setEmail(event.target.value);
    if (error) {
      setError(null);
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubscribed(true);
  };

  return (
    <div className="mt-12 rounded-8 border border-mist bg-card p-6 md:p-8">
      <div className="grid gap-6 md:grid-cols-2 md:items-center">
        <div>
          <h3 className="font-display text-xl text-charcoal">Receive our research briefings</h3>
          <p className="mt-2 max-w-measure text-sm leading-relaxed text-slate">
            White papers, market intelligence, and the annual review, sent as they are published.
          </p>
        </div>
        <div>
          {subscribed ? (
            <p role="status" className="rounded-2 border border-success bg-success/10 px-5 py-4 text-sm font-medium text-success-ink">
              Thank you. Demonstration mode: your subscription was not transmitted. In production it would
              be confirmed by email.
            </p>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={onChange}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'newsletter-error' : undefined}
                  className={`w-full rounded-2 border bg-paper px-4 py-3.5 text-sm text-charcoal placeholder:text-slate transition-colors duration-base focus:outline-none ${
                    error ? 'border-error' : 'border-mist focus:border-royal'
                  }`}
                />
                <Button type="submit" variant="primary" tone="light" size="md" className="shrink-0">
                  Subscribe
                </Button>
              </div>
              {error ? (
                <p id="newsletter-error" className="mt-2 text-xs text-error-ink">
                  {error}
                </p>
              ) : null}
              <p className="mt-3 text-xs leading-relaxed text-slate">
                Demonstration mode: no data is transmitted. Privacy-first processing will be documented
                before production.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
