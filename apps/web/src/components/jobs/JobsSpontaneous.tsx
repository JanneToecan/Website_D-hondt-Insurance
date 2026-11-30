"use client";

import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { BODY_TEXT } from "@/components/ui/typography";
import { PILL } from "@/components/ui/ButtonLink";

/**
 * The navy "spontaan solliciteren" band Janne added to the Jobs frame on
 * 2026-08-25 (`1086:800`–`1086:803`) — centred heading, copy, and a white pill
 * that opens the application modal with no vacancy preselected.
 */
export function JobsSpontaneous({ onApply }: { onApply: () => void }) {
  const t = useTranslations("Jobs.spontaneous");

  return (
    <section className="bg-brand-navy py-20 lg:py-28">
      <Container className="max-w-3xl text-center">
        <h2 className="text-2xl font-semibold uppercase tracking-wide text-white sm:text-3xl">
          {t("title")}
        </h2>
        {/* Figma's text box is 482px at the 12px body size, i.e. ~40em — three
            lines. Capped in `em` so it stays three lines as the fluid body
            size scales with the viewport. */}
        <p className={`mx-auto mt-6 max-w-[40em] ${BODY_TEXT} text-brand-sky`}>{t("body")}</p>
        <button
          type="button"
          onClick={onApply}
          className={`${PILL} mt-10 bg-white text-brand-navy hover:bg-brand-sky`}
        >
          {t("cta")}
        </button>
      </Container>
    </section>
  );
}
