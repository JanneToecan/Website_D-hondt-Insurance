import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BODY_TEXT } from "@/components/ui/typography";
import { SECTION_BOTTOM } from "@/components/ui/spacing";

// Order per the 2026-10-15 home frame: transport first.
const PILLARS = ["transport", "entrepreneurs", "international"] as const;

/** The three "why us" pillars shown on the business homepage. */
export function Pillars() {
  const t = useTranslations("Home.pillars");

  return (
    <Container className={`grid gap-10 pt-16 sm:grid-cols-3 lg:gap-16 lg:pt-20 ${SECTION_BOTTOM}`}>
      {PILLARS.map((key) => (
        <div key={key}>
          <SectionHeading
            as="h3"
            description={
              <p className={`mt-3 ${BODY_TEXT} text-brand-muted`}>{t(`${key}.body`)}</p>
            }
          >
            {t(`${key}.title`)}
          </SectionHeading>
        </div>
      ))}
    </Container>
  );
}
