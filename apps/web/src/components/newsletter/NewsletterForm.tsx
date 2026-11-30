"use client";

import type { FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { FormError, FormSuccess } from "@/components/ui/FormFeedback";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BODY_TEXT } from "@/components/ui/typography";
import { subscribeToNewsletter } from "@/lib/api/submissions";
import { useSubmission } from "@/lib/forms/useSubmission";

const inputClass =
  "w-full border-0 border-b-2 border-brand-line bg-transparent py-2 text-sm text-brand-ink placeholder:text-brand-muted focus:border-brand-navy focus:outline-none";

export function NewsletterForm() {
  const t = useTranslations("Newsletter");
  const locale = useLocale();
  const { state, send, reset } = useSubmission(subscribeToNewsletter);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    void send({
      email: String(data.get("email") ?? "").trim(),
      // The checkbox is `required`, so reaching here means it was ticked. Sent
      // explicitly anyway — the server rejects a false, and the real proof of
      // consent is the confirmation click that follows.
      consent: data.get("privacy") !== null,
      locale,
      captcha_token: null,
    });
  }

  if (state.status === "success") {
    // Two different outcomes, and conflating them would mislead: "check your
    // inbox" is wrong for someone already on the list, who will get no mail.
    const alreadyOn = state.result.status === "already_confirmed";
    return (
      <Container className="max-w-3xl">
        <FormSuccess
          title={alreadyOn ? t("status.alreadyTitle") : t("status.pendingTitle")}
          body={alreadyOn ? t("status.alreadyBody") : t("status.pendingBody")}
        />
      </Container>
    );
  }

  const isSubmitting = state.status === "submitting";

  return (
    <Container className="max-w-3xl">
      {/* The form is passed in as `actions` so it shares the title's left
          outline, with the book icon left of the whole block — rendering it as a
          sibling would align it under the icon instead. */}
      <SectionHeading
        as="h1"
        description={<p className={`mt-4 max-w-xl ${BODY_TEXT}`}>{t("intro")}</p>}
        actions={
          <form onSubmit={handleSubmit}>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={`${t("form.email")} *`}
              aria-label={t("form.email")}
              className={`${inputClass} max-w-md`}
            />

            <label className="mt-6 flex items-start gap-3 text-sm text-brand-ink">
              <input
                type="checkbox"
                name="privacy"
                required
                className="mt-0.5 h-4 w-4 accent-brand-navy"
              />
              <span>
                {t.rich("form.privacy", {
                  link: (chunks) => (
                    <Link
                      href="/privacy"
                      className="font-medium text-brand-navy underline underline-offset-2"
                    >
                      {chunks}
                    </Link>
                  ),
                })}{" "}
                *
              </span>
            </label>

            <p className={`mt-3 max-w-xl ${BODY_TEXT} text-brand-muted`}>{t("form.recaptcha")}</p>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-brand-navy px-6 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-navy-soft disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? t("status.submitting") : t("form.submit")}
            </button>

            {state.status === "error" && (
              <FormError
                title={t("status.errorTitle")}
                body={t("status.errorBody")}
                retryLabel={t("status.retry")}
                onRetry={reset}
              />
            )}
          </form>
        }
      >
        {t("title")}
      </SectionHeading>
    </Container>
  );
}
