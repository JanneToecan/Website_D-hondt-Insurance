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
import { submitContactMessage } from "@/lib/api/submissions";
import { encodeFile } from "@/lib/forms/files";
import { useSubmission } from "@/lib/forms/useSubmission";

type FieldKey =
  | "firstName"
  | "lastName"
  | "email"
  | "phone"
  | "company"
  | "activity"
  | "vat"
  | "street"
  | "postalCode"
  | "city";

// Two-column field pairs, in wireframe order. `req`/`type` per field.
const FIELDS: { key: FieldKey; type?: string; req?: boolean }[] = [
  { key: "firstName", req: true },
  { key: "lastName", req: true },
  { key: "email", type: "email", req: true },
  { key: "phone", type: "tel", req: true },
  { key: "company" },
  { key: "activity" },
  { key: "vat" },
  { key: "street" },
  { key: "postalCode" },
  { key: "city" },
];

const inputClass =
  "w-full border-0 border-b border-brand-line bg-transparent py-2 text-sm text-brand-ink placeholder:text-brand-muted focus:border-brand-navy focus:outline-none";

/** Trims and turns an empty optional field into null, which is what the API
 * stores for "not given" — an empty string would read as a real answer. */
function optional(value: FormDataEntryValue | null): string | null {
  const text = typeof value === "string" ? value.trim() : "";
  return text === "" ? null : text;
}

function required(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

export function ContactForm() {
  const t = useTranslations("Contact");
  const locale = useLocale();
  const { state, send, reset } = useSubmission(submitContactMessage);
  const [files, setFiles] = useState<File[]>([]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    // Encoded before posting: `send` takes a plain JSON payload.
    const attachments = await Promise.all(files.map(encodeFile));

    // The inputs are named in camelCase to match the wireframe labels; the API
    // speaks snake_case, so the mapping happens here.
    void send({
      first_name: required(data.get("firstName")),
      last_name: required(data.get("lastName")),
      email: required(data.get("email")),
      phone: required(data.get("phone")),
      company: optional(data.get("company")),
      activity: optional(data.get("activity")),
      vat: optional(data.get("vat")),
      street: optional(data.get("street")),
      postal_code: optional(data.get("postalCode")),
      city: optional(data.get("city")),
      message: required(data.get("message")),
      attachments,
      locale,
      // reCAPTCHA is not wired up yet (no keys, and v2 vs v3 is undecided).
      // The backend accepts a null token while CAPTCHA_ENABLED=false.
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

        <form onSubmit={handleSubmit} noValidate={false}>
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

          {/* Mailed along with the enquiry. */}
          <AttachmentPicker namespace="Contact" files={files} onChange={setFiles} />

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
