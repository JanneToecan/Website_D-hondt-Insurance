import { BODY_TEXT } from "@/components/ui/typography";

/**
 * The success and error panels shared by the public forms. Copy is passed in
 * rather than read here, so each form keeps its own translation namespace
 * (`Claim.status.*`, `Contact.status.*`) and can word things for its context.
 */

export function FormSuccess({
  title,
  body,
  reference,
}: {
  title: string;
  body: string;
  /** Already formatted, e.g. "Referentie: 3f2c…". Omitted where there is
   * nothing to quote back — a newsletter signup has no case to follow up. */
  reference?: string;
}) {
  return (
    // `role="status"` so screen readers announce it when the form is replaced.
    <div
      role="status"
      className="rounded-xl border border-brand-line bg-brand-sky-soft p-6"
    >
      <div className="flex items-start gap-3">
        <CheckIcon />
        <div>
          <p className="text-base font-semibold text-brand-navy">{title}</p>
          <p className={`mt-2 max-w-xl ${BODY_TEXT}`}>{body}</p>
          {reference ? (
            <p className="mt-3 font-mono text-xs text-brand-muted">{reference}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function FormError({
  title,
  body,
  retryLabel,
  onRetry,
}: {
  title: string;
  body: string;
  retryLabel: string;
  onRetry: () => void;
}) {
  return (
    // `role="alert"` because this interrupts — the visitor thinks they are done.
    <div role="alert" className="mt-6 rounded-xl border border-red-300 bg-red-50 p-4">
      <p className="text-sm font-semibold text-red-800">{title}</p>
      <p className={`mt-1 max-w-xl ${BODY_TEXT} text-red-800`}>{body}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-3 text-sm font-semibold text-red-900 underline underline-offset-2"
      >
        {retryLabel}
      </button>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mt-0.5 h-5 w-5 shrink-0 text-brand-navy"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path d="m4 12.5 5 5 11-11" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
