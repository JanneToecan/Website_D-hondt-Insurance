"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { FormError, FormSuccess } from "@/components/ui/FormFeedback";
import { BODY_TEXT } from "@/components/ui/typography";
import { AttachmentPicker } from "@/components/forms/AttachmentPicker";
import { ContactChannels } from "@/components/forms/ContactChannels";
import { submitClaim } from "@/lib/api/submissions";
import { encodeFile } from "@/lib/forms/files";
import { useSubmission } from "@/lib/forms/useSubmission";

type FieldKey =
  | "company"
  | "mainActivity"
  | "vat"
  | "street"
  | "postalCode"
  | "city"
  | "insuredLastName"
  | "insuredFirstName"
  | "email"
  | "phone";

// Two-column field pairs in the order of the claim frame (2026-10-16 board
// export), filling left→right, top→bottom: the person first, then the optional
// business and address details. Only name, e-mail and phone carry a star, so a
// private customer can file a claim without a company or VAT number.
const FIELDS: { key: FieldKey; type?: string; req?: boolean }[] = [
  { key: "insuredFirstName", req: true },
  { key: "insuredLastName", req: true },
  { key: "email", type: "email", req: true },
  { key: "phone", type: "tel", req: true },
  { key: "company" },
  { key: "mainActivity" },
  { key: "vat" },
  { key: "street" },
  { key: "postalCode" },
  { key: "city" },
];

const inputClass =
  "w-full border-0 border-b-2 border-brand-line bg-transparent py-2 text-sm text-brand-ink placeholder:text-brand-muted focus:border-brand-navy focus:outline-none";

function text(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

/** Empty means "not given", which the API stores as null rather than "". */
function optional(value: FormDataEntryValue | null): string | null {
  const trimmed = text(value);
  return trimmed === "" ? null : trimmed;
}

export function ClaimForm() {
  const t = useTranslations("Claim");
  const locale = useLocale();
  const { state, send, reset } = useSubmission(submitClaim);
  const [files, setFiles] = useState<File[]>([]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    // Encoded before posting: `send` takes a plain JSON payload.
    const attachments = await Promise.all(files.map(encodeFile));

    void send({
      company: optional(data.get("company")),
      // "Hoofdactiviteit", free text since the frame dropped the sector list.
      // It keeps the `sector` name so the SharePoint column stays as it is.
      sector: optional(data.get("mainActivity")),
      vat: optional(data.get("vat")),
      street: optional(data.get("street")),
      postal_code: optional(data.get("postalCode")),
      city: optional(data.get("city")),
      insured_last_name: text(data.get("insuredLastName")),
      insured_first_name: text(data.get("insuredFirstName")),
      email: text(data.get("email")),
      phone: text(data.get("phone")),
      message: text(data.get("message")),
      attachments,
      locale,
      // No reCAPTCHA keys yet, and v2 vs v3 is undecided. The backend accepts a
      // null token while CAPTCHA_ENABLED=false.
      captcha_token: null,
    });
  }

  if (state.status === "success") {
    return (
      <section className="bg-white py-16 lg:py-24">
        <Container>
          <FormSuccess
            title={t("status.successTitle")}
            body={t("status.successBody")}
            reference={t("status.successReference", { reference: state.result.reference })}
          />
        </Container>
      </section>
    );
  }

  const isSubmitting = state.status === "submitting";

  return (
    <section className="bg-white py-16 lg:py-24">
      <Container className="grid gap-10 lg:grid-cols-[200px_1fr] lg:gap-16">
        <aside>
          <ContactChannels
            phoneLabel={t("phoneLabel")}
            mailLabel={t("mailLabel")}
            email="info@dhondt-insurance.com"
          />
        </aside>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {FIELDS.map((f) => {
              const label = `${t(`form.${f.key}`)}${f.req ? " *" : ""}`;

              return (
                <input
                  key={f.key}
                  name={f.key}
                  type={f.type ?? "text"}
                  required={f.req}
                  placeholder={label}
                  aria-label={label}
                  className={inputClass}
                />
              );
            })}
          </div>

          <textarea
            name="message"
            required
            rows={4}
            placeholder={`${t("form.message")} *`}
            aria-label={t("form.message")}
            className="mt-8 w-full rounded-xl border border-brand-line bg-transparent p-4 text-sm text-brand-ink placeholder:text-brand-muted focus:border-brand-navy focus:outline-none"
          />

          {/* Photos of the damage, the police report and the like, mailed
              along with the claim. */}
          <AttachmentPicker namespace="Claim" files={files} onChange={setFiles} />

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

          <p className={`mt-3 max-w-xl ${BODY_TEXT} text-brand-muted`}>
            {t("form.recaptcha")}
          </p>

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
      </Container>
    </section>
  );
}

