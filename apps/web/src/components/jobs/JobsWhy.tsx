import { useTranslations } from "next-intl";
import { CONTENT } from "@/components/jobs/JobsList";
import { BODY_TEXT } from "@/components/ui/typography";
import { SECTION_Y } from "@/components/ui/spacing";

type Reason = { title: string; body: string };

/**
 * "Waarom bij D'hondt?" (Janne's "Jobs V2 Stage", 2026-10-20): a white section
 * under the navy spontaneous band, so two navy sections (band and footer) no
 * longer meet. Four numbered sky cards in a 2×2 grid, and the fifth as a navy
 * card with an arched corner spanning both rows on the right. On the same
 * outline as the vacancy list.
 */
export function JobsWhy() {
  const t = useTranslations("Jobs.why");
  const reasons = t.raw("items") as Reason[];
  const last = reasons.length - 1;

  return (
    <section className={`bg-white ${SECTION_Y}`}>
      <div className={CONTENT}>
        {/* The size of the "spontaan solliciteren" title above. */}
        <h2 className="text-center text-2xl font-semibold uppercase tracking-wide text-brand-navy sm:text-3xl">
          {t("title")}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {reasons.map((reason, i) =>
            i === last ? (
              <div
                key={reason.title}
                className="rounded-tr-[6rem] bg-brand-navy p-6 text-white sm:p-8 sm:col-span-2 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:rounded-tr-[8rem] lg:p-10"
              >
                <StepNumber value={i + 1} />
                <h3 className="mt-5 text-xl font-semibold uppercase leading-snug tracking-wide">
                  {reason.title}
                </h3>
                <p className={`mt-4 ${BODY_TEXT} leading-relaxed text-white/90`}>{reason.body}</p>
              </div>
            ) : (
              <div
                key={reason.title}
                className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-3 bg-brand-sky p-6 sm:p-8"
              >
                <StepNumber value={i + 1} />
                <h3 className="text-base font-semibold uppercase tracking-wide text-brand-navy">
                  {reason.title}
                </h3>
                <p className={`col-span-2 ${BODY_TEXT} leading-relaxed text-brand-ink sm:col-span-1 sm:col-start-2`}>
                  {reason.body}
                </p>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

/** The white pill with a card's two-digit number. */
function StepNumber({ value }: { value: number }) {
  return (
    <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-bold leading-none text-brand-navy">
      {String(value).padStart(2, "0")}
    </span>
  );
}
