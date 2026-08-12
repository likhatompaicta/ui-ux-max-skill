import { useState } from 'react';
import Marker from '../ui/Marker';
import Button from '../ui/Button';
import { FRAMEWORK_QUESTIONS, FRAMEWORK_RESULTS } from '../../data/frameworkTest';

/**
 * "Test the framework": an interactive exercise where the reader answers
 * six yes/no questions about a hypothetical business and receives an
 * alignment verdict. The exercise is conceptual and clearly labeled; it
 * is not investment advice.
 */
export default function FrameworkTest() {
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const answeredCount = FRAMEWORK_QUESTIONS.filter((question) => answers[question.id] !== undefined).length;
  const complete = answeredCount === FRAMEWORK_QUESTIONS.length;

  const yesCount = FRAMEWORK_QUESTIONS.filter((question) => answers[question.id] === true).length;
  const result = FRAMEWORK_RESULTS.find((entry) => yesCount >= entry.minimum) ?? FRAMEWORK_RESULTS[2];

  const setAnswer = (id: string, value: boolean): void => {
    setAnswers((current) => ({ ...current, [id]: value }));
  };

  const reset = (): void => setAnswers({});

  return (
    <div className="mt-16 rounded-8 border border-mist bg-card p-6 shadow-panel md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="font-display text-2xl text-charcoal">Test the framework</h3>
        <Marker>Conceptual exercise</Marker>
      </div>
      <p className="mt-3 max-w-measure text-sm leading-relaxed text-slate">
        Consider a business you know, or a hypothetical one. Answer the six questions as honestly as the
        evidence allows, and the framework returns an alignment verdict. This exercise illustrates how
        ZyloHex weighs evidence. It is not investment advice.
      </p>

      <div className="mt-8 space-y-6">
        {FRAMEWORK_QUESTIONS.map((question, questionIndex) => {
          const answer = answers[question.id];
          return (
            <fieldset key={question.id}>
              <legend className="flex gap-3 text-sm font-medium text-charcoal">
                <span aria-hidden="true" className="font-display text-base text-royal">
                  {String(questionIndex + 1).padStart(2, '0')}
                </span>
                {question.statement}
              </legend>
              <div className="mt-3 flex gap-3 pl-7">
                <button
                  type="button"
                  aria-pressed={answer === true}
                  onClick={() => setAnswer(question.id, true)}
                  className={`rounded-2 border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-base ${
                    answer === true
                      ? 'border-navy bg-navy text-paper'
                      : 'border-mist text-slate hover:border-royal hover:text-royal'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  aria-pressed={answer === false}
                  onClick={() => setAnswer(question.id, false)}
                  className={`rounded-2 border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-base ${
                    answer === false
                      ? 'border-charcoal bg-charcoal text-paper'
                      : 'border-mist text-slate hover:border-royal hover:text-royal'
                  }`}
                >
                  No
                </button>
              </div>
            </fieldset>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <p aria-live="polite" className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">
          {complete
            ? 'Assessment complete'
            : `${answeredCount} of ${FRAMEWORK_QUESTIONS.length} questions answered`}
        </p>
        {answeredCount > 0 ? (
          <Button type="button" variant="ghost" tone="light" size="md" onClick={reset}>
            Reset
          </Button>
        ) : null}
      </div>

      {complete && result ? (
        <div role="status" className="mt-6 rounded-2 border border-royal/35 bg-royal/10 p-6">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-royal">
            Verdict: {result.verdict}
          </p>
          <p className="mt-2 max-w-measure text-sm leading-relaxed text-charcoal/85">{result.detail}</p>
        </div>
      ) : null}
    </div>
  );
}
