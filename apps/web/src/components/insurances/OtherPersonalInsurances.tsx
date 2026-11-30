import { useTranslations } from "next-intl";
import { PERSONAL_INSURANCES } from "@/config/insurances";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AdviceTile, InsuranceCell } from "@/components/home/InsuranceGrid";
import { BODY_TEXT } from "@/components/ui/typography";
import { SECTION_Y } from "@/components/ui/spacing";

/**
 * "Onze overige persoonlijke verzekeringen" under a personal-insurance page
 * (Figma `1345:16162` et al.): the *other* categories as a 3-column grid — the
 * first and third rows on the pale tint, the second untinted, closed by the navy "Advies
 * op maat" tile. Janne's frames all list the original five and still number the
 * page's own category, so this lists every other category instead.
 */
export function OtherPersonalInsurances({ current }: { current: string }) {
  const t = useTranslations("PersonalInsurance.others");
  const labels = useTranslations("Insurances");
  const more = useTranslations("Home.insurances")("more");

  const others = PERSONAL_INSURANCES.filter((i) => i.key !== current);

  return (
    <section className="bg-white">
      <Container className={SECTION_Y}>
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <SectionHeading className="max-w-md">
            {t("heading")}
          </SectionHeading>
          <p className={`max-w-sm ${BODY_TEXT} text-brand-ink`}>{t("intro")}</p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 lg:mt-24 lg:grid-cols-3">
          {others.map((cat, i) => (
            <InsuranceCell
              key={cat.key}
              index={i + 1}
              href={`/personal/insurances/${cat.slug}`}
              label={labels(`${cat.key}.label`)}
              teaser={labels(`${cat.key}.teaser`)}
              more={more}
              // One per row on a phone, tinted alternately as on the overview;
              // from lg the first and third rows of three, per the frames.
              className={`${i % 2 === 0 ? "bg-brand-sky-soft" : "bg-transparent"} ${
                i < 3 || i >= 6 ? "lg:bg-brand-sky-soft" : "lg:bg-transparent"
              }`}
            />
          ))}
          <AdviceTile />
        </div>
      </Container>
    </section>
  );
}
