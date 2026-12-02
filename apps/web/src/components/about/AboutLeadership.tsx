import { useTranslations } from "next-intl";
import { LEADERSHIP, type PortraitFocus } from "@/config/leadership";
import { AboutFrame } from "@/components/about/AboutFrame";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BODY_TEXT } from "@/components/ui/typography";

/**
 * The full-bleed directie group photo, followed by the sky band with the
 * arch-masked portraits. The two read as one unit in the wireframe (team shot →
 * meet them individually), so they live in one section.
 *
 * Portraits are 270×285 in the wireframe — hence the `aspect-[270/285]` box
 * rather than a taller portrait crop.
 */
const PORTRAIT_FOCUS: Record<PortraitFocus, string> = {
  center: "object-center",
  low: "object-[50%_70%]",
};

export function AboutLeadership() {
  const t = useTranslations("About.leadership");

  return (
    <section>
      <Photo
        src="/images/about/leadership-group.webp"
        alt={t("groupImage")}
        mask="none"
        sizes="100vw"
        className="h-[46vw] max-h-[700px] min-h-[320px] w-full"
      />

      <div className="bg-brand-sky py-16 lg:py-20">
        <AboutFrame>
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-16">
            <SectionHeading>{t("title")}</SectionHeading>
            <p className={`max-w-sm ${BODY_TEXT} text-brand-ink`}>
              {t("intro")}
            </p>
          </div>

          {/* Three portraits since 2026-11-30: three columns, held to about
              the width four had, so each portrait keeps its size. */}
          <ul className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 sm:max-w-2xl sm:grid-cols-3 lg:max-w-[54rem] lg:gap-x-16">
            {LEADERSHIP.map((member) => (
              <li key={member.name}>
                <Photo
                  src={member.image}
                  alt={member.name}
                  mask="dome"
                  sizes="(min-width: 640px) 22vw, 45vw"
                  imgClassName={PORTRAIT_FOCUS[member.focus]}
                  className="aspect-[270/285] w-full"
                />
                <h3 className="mt-5 text-base font-bold uppercase tracking-wide text-brand-navy">
                  {member.name}
                </h3>
                <p className={`mt-1 ${BODY_TEXT} text-brand-muted`}>
                  {t(`roles.${member.role}`)}
                </p>
              </li>
            ))}
          </ul>
        </AboutFrame>
      </div>
    </section>
  );
}
