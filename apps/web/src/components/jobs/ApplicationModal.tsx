"use client";

import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { VACANCIES } from "@/config/jobs";
import { FormError, FormSuccess } from "@/components/ui/FormFeedback";
import { BODY_TEXT } from "@/components/ui/typography";
import { submitApplication } from "@/lib/api/submissions";
import { encodeFile } from "@/lib/forms/files";
import { ContactChannels } from "@/components/forms/ContactChannels";
import { useSubmission } from "@/lib/forms/useSubmission";

/**
 * The "Solliciteren" form, per Janne's Figma frame `1090:1415` — a **modal**,
 * not a page: it opens over the Jobs page from either a vacancy's "Solliciteer
 * hier" or the spontaneous band, so there is no `/jobs/apply` route.
 *
 * Built on the native `<dialog>` element deliberately: it gives a focus trap,
 * Escape-to-close and an inert background for free, all of which are fiddly and
 * easy to get wrong by hand.
 */
/** Matches the route's cap; Graph's simple upload tops out at 4 MB. */
const MAX_CV_BYTES = 4 * 1024 * 1024;

const CV_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/rtf",
  "text/plain",
];

const inputClass =
  "w-full border-0 border-b-2 border-brand-line bg-transparent py-2 text-sm text-brand-ink placeholder:text-brand-muted focus:border-brand-navy focus:outline-none";

type FieldKey =
  | "firstName"
  | "lastName"
  | "email"
  | "phone"
  | "availableFrom"
  | "street"
  | "postalCode"
  | "city"
  | "diploma";

// Wireframe order, filling left→right. `vacancy` is a select and is rendered
// separately, in the third slot.
const FIELDS: { key: FieldKey; type?: string; req?: boolean }[] = [
  { key: "firstName", req: true },
  { key: "lastName", req: true },
  { key: "email", type: "email", req: true },
  { key: "phone", type: "tel", req: true },
  { key: "availableFrom" },
  { key: "street", req: true },
  { key: "postalCode", req: true },
  { key: "city", req: true },
  { key: "diploma", req: true },
];

function text(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

export function ApplicationModal({
  open,
  onClose,
  /** Preselects the vacancy when opened from a specific posting. */
  vacancyKey,
}: {
  open: boolean;
  onClose: () => void;
  vacancyKey?: string;
}) {
  const t = useTranslations("Jobs.application");
  const tVacancies = useTranslations("Jobs.vacancies");
  const locale = useLocale();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { state, send, reset } = useSubmission(submitApplication);
  // Held in state rather than read off the input at submit time so the chosen
  // filename can be shown and a rejected file can be cleared.
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvError, setCvError] = useState<string | null>(null);
  const cvInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    // showModal() is what makes the rest of the page inert and traps focus;
    // simply rendering the element does not.
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const vacancy = text(data.get("vacancy"));

    // Read the file before posting: `send` takes a plain JSON payload, and the
    // encode is async.
    const cv = cvFile ? await encodeFile(cvFile) : null;

    void send({
      first_name: text(data.get("firstName")),
      last_name: text(data.get("lastName")),
      email: text(data.get("email")),
      phone: text(data.get("phone")),
      // "" is the spontaneous option; the API stores that as no vacancy.
      vacancy_key: vacancy === "" ? null : vacancy,
      available_from: text(data.get("availableFrom")) || null,
      street: text(data.get("street")),
      postal_code: text(data.get("postalCode")),
      city: text(data.get("city")),
      highest_diploma: text(data.get("diploma")),
      motivation: text(data.get("motivation")),
      cv,
      consent: data.get("privacy") !== null,
      locale,
      captcha_token: null,
    });
  }

  function handleClose() {
    // Reset on close so reopening does not show the previous result.
    if (state.status !== "idle") reset();
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      // `cancel` fires on Escape; without preventing the default the dialog
      // closes without telling the parent, and `open` would go out of sync.
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onClose={handleClose}
      className="m-auto w-[min(72rem,92vw)] rounded-2xl bg-white p-0 backdrop:bg-brand-navy/50 backdrop:backdrop-blur-sm"
      aria-labelledby="application-modal-title"
    >
      <div className="relative max-h-[88vh] overflow-y-auto p-8 sm:p-12">
        {/* Sticky, so the close button stays reachable while the form scrolls
            on a phone. The zero-height row keeps it from pushing the content
            down; the negative margins put it where it sat before (20px from the
            corner). */}
        <div className="sticky top-5 z-10 -mr-3 -mt-3 flex h-0 justify-end sm:-mr-7 sm:-mt-7">
          <button
            type="button"
            onClick={handleClose}
            aria-label={t("close")}
            className="h-fit rounded-full bg-white p-1 text-brand-navy transition-opacity hover:opacity-60"
          >
            <CloseIcon />
          </button>
        </div>

        {state.status === "success" ? (
          <FormSuccess
            title={t("status.successTitle")}
            body={t("status.successBody")}
            reference={t("status.successReference", { reference: state.result.reference })}
          />
        ) : (
          <div className="grid gap-10 lg:grid-cols-[16rem_1fr] lg:gap-16">
            <aside>
              <h2
                id="application-modal-title"
                className="text-2xl font-semibold uppercase tracking-wide text-brand-navy sm:text-3xl"
              >
                {t("title")}
              </h2>
              <p className={`mt-4 ${BODY_TEXT} text-brand-ink`}>{t("intro")}</p>

              <ContactChannels
                phoneLabel={t("phoneLabel")}
                mailLabel={t("mailLabel")}
                email="hr@dhondt-insurance.com"
                className="mt-10 lg:mt-16"
              />
            </aside>

            <form onSubmit={handleSubmit}>
              <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {FIELDS.slice(0, 4).map((f) => (
                  <Field key={f.key} field={f} label={t(`form.${f.key}`)} />
                ))}

                {/* A select, not the free-text box the frame draws: the vacancy
                    list already exists in config/jobs.ts, and storing the English
                    key rather than a typed job title keeps it language-neutral
                    and groupable in the admin. Same call as the claim form's
                    sector field. */}
                <div className="relative">
                  <select
                    name="vacancy"
                    defaultValue={vacancyKey ?? ""}
                    aria-label={t("form.vacancy")}
                    className={`${inputClass} appearance-none pr-6`}
                  >
                    <option value="">{t("form.spontaneous")}</option>
                    {VACANCIES.map((vacancy) => (
                      <option key={vacancy.key} value={vacancy.key}>
                        {tVacancies(`${vacancy.key}.title`)}
                      </option>
                    ))}
                  </select>
                  <ChevronIcon />
                </div>

                {FIELDS.slice(4).map((f) => (
                  <Field key={f.key} field={f} label={t(`form.${f.key}`)} />
                ))}
              </div>

              <textarea
                name="motivation"
                required
                rows={5}
                placeholder={t("form.motivation")}
                aria-label={t("form.motivation")}
                className="mt-8 w-full rounded-xl border border-brand-line bg-transparent p-4 text-sm text-brand-ink placeholder:text-brand-muted focus:border-brand-navy focus:outline-none"
              />

              {/* The CV goes to the mail as an attachment and to the SharePoint
                  document library. Validated here as well as in the route so an
                  oversized file is caught before it is encoded and posted. */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-brand-sky px-4 py-2 text-xs font-semibold uppercase tracking-wide text-brand-navy transition hover:brightness-95">
                  <input
                    ref={cvInputRef}
                    type="file"
                    name="cv"
                    accept=".pdf,.doc,.docx,.rtf,.txt"
                    className="hidden"
                    onChange={(event) => {
                      const file = event.currentTarget.files?.[0] ?? null;
                      if (!file) {
                        setCvFile(null);
                        setCvError(null);
                        return;
                      }
                      if (file.type && !CV_TYPES.includes(file.type)) {
                        setCvFile(null);
                        setCvError(t("form.cvWrongType"));
                        event.currentTarget.value = "";
                        return;
                      }
                      if (file.size > MAX_CV_BYTES) {
                        setCvFile(null);
                        setCvError(t("form.cvTooLarge"));
                        event.currentTarget.value = "";
                        return;
                      }
                      setCvFile(file);
                      setCvError(null);
                    }}
                  />
                  {t("form.cv")}
                </label>
                {cvFile ? (
                  <span className="flex items-center gap-2 text-xs text-brand-ink">
                    {cvFile.name}
                    <button
                      type="button"
                      onClick={() => {
                        setCvFile(null);
                        setCvError(null);
                        if (cvInputRef.current) cvInputRef.current.value = "";
                      }}
                      className="underline underline-offset-2 hover:no-underline"
                    >
                      {t("form.cvRemove")}
                    </button>
                  </span>
                ) : (
                  <span className="text-xs text-brand-muted">{t("form.cvNote")}</span>
                )}
              </div>
              {cvError ? <p className="mt-2 text-xs text-red-600">{cvError}</p> : null}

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
                disabled={state.status === "submitting"}
                className="mt-6 inline-flex items-center justify-center rounded-full bg-brand-navy px-6 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-navy-soft disabled:cursor-not-allowed disabled:opacity-60"
              >
                {state.status === "submitting" ? t("status.submitting") : t("form.submit")}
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
          </div>
        )}
      </div>
    </dialog>
  );
}

function Field({
  field,
  label,
}: {
  field: { key: string; type?: string; req?: boolean };
  label: string;
}) {
  const full = `${label}${field.req ? " *" : ""}`;
  return (
    <input
      name={field.key}
      type={field.type ?? "text"}
      required={field.req}
      placeholder={full}
      aria-label={full}
      className={inputClass}
    />
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 12 12"
      className="pointer-events-none absolute right-0 top-3 h-3 w-3 text-brand-muted"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden="true"
    >
      <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
