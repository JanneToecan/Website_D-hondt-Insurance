import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Variant = "claim" | "contact";

const HREF: Record<Variant, string> = {
  claim: "/claim",
  contact: "/contact",
};

// advisor-desk: only the right-hand person is a current colleague, so we crop to
// the right side of the frame everywhere this photo is used.
const IMAGE: Record<Variant, string> = {
  claim: "/images/home/advisor-desk.webp",
  contact: "/images/home/advisor-desk.webp",
};

/**
 * Full-bleed photo banner with white overlay text bottom-left. Business shows
 * the claim prompt; personal shows a contact/advice prompt (per the wireframes).
 */
export function PromoBanner({ variant }: { variant: Variant }) {
  const t = useTranslations(`Home.promo.${variant}`);

  return (
    <section className="relative isolate flex min-h-[560px] items-end overflow-hidden lg:min-h-[820px]">
      <div className="absolute inset-0 -z-10">
        <Photo
          src={IMAGE[variant]}
          alt=""
          mask="none"
          sizes="100vw"
          imgClassName="object-right"
          className="h-full w-full"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy/80 via-brand-navy/30 to-transparent" />

      <Container className="pb-24 pt-24">
        <SectionHeading
          tone="light"
          className="max-w-2xl"
          actions={
            <ButtonLink href={HREF[variant]} variant="light">
              {t("cta")}
            </ButtonLink>
          }
        >
          {t("title")}
          <br />
          {t("subtitle")}
        </SectionHeading>
      </Container>
    </section>
  );
}
