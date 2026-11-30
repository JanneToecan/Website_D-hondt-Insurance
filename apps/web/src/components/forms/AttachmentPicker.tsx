"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  ATTACHMENT_ACCEPT,
  ATTACHMENT_TYPES,
  MAX_ATTACHMENTS,
  MAX_ATTACHMENT_BYTES,
  extensionOf,
} from "@/config/uploads";

/**
 * The "Bijlagen invoegen" button plus the list of picked files, shared by the
 * contact and claim forms. The files are held by the form (in state rather than
 * read off the input at submit time), so a second pick adds to the list instead
 * of replacing it, and each file can be removed.
 *
 * Validated here as well as in the route, so a wrong or oversized file is
 * caught before it is encoded and posted.
 */
export function AttachmentPicker({
  namespace,
  files,
  onChange,
}: {
  namespace: "Contact" | "Claim";
  files: File[];
  onChange: (files: File[]) => void;
}) {
  const t = useTranslations(`${namespace}.form`);
  const [error, setError] = useState<string | null>(null);

  function add(picked: File[]) {
    const next = [...files, ...picked];
    if (picked.some((file) => !ATTACHMENT_TYPES[extensionOf(file.name)])) {
      setError(t("attachmentsWrongType"));
    } else if (next.length > MAX_ATTACHMENTS) {
      setError(t("attachmentsTooMany", { max: MAX_ATTACHMENTS }));
    } else if (next.reduce((sum, file) => sum + file.size, 0) > MAX_ATTACHMENT_BYTES) {
      setError(t("attachmentsTooLarge"));
    } else {
      onChange(next);
      setError(null);
    }
  }

  return (
    <>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-brand-sky-soft px-4 py-2 text-xs font-medium text-brand-navy transition hover:brightness-95">
          <input
            type="file"
            multiple
            accept={ATTACHMENT_ACCEPT}
            className="hidden"
            onChange={(event) => {
              add(Array.from(event.currentTarget.files ?? []));
              // Cleared so picking the same file again still fires onChange.
              event.currentTarget.value = "";
            }}
          />
          {t("attachments")}
        </label>
        {files.length === 0 ? (
          <span className="text-xs text-brand-muted">{t("attachmentsNote")}</span>
        ) : null}
      </div>
      {files.length > 0 ? (
        <ul className="mt-3 space-y-1">
          {files.map((file, i) => (
            <li key={`${file.name}-${i}`} className="flex items-center gap-2 text-xs text-brand-ink">
              {file.name}
              <button
                type="button"
                onClick={() => {
                  onChange(files.filter((_, j) => j !== i));
                  setError(null);
                }}
                className="underline underline-offset-2 hover:no-underline"
              >
                {t("attachmentsRemove")}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {error ? <p className="mt-2 text-xs text-red-600">{error}</p> : null}
    </>
  );
}
