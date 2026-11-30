import Image from "next/image";
import { useTranslations } from "next-intl";
import { getTools } from "@/config/tools";
import type { Audience } from "@/config/audiences";
import { Container } from "@/components/ui/Container";
import { BODY_TEXT } from "@/components/ui/typography";

/**
 * The audience's digital tools, three across (business: five; personal: Mobiss
 * and the Klantenzone), each a logo over a rule with the name, a paragraph and
 * "Meer info".
 *
 * The logos ship at wildly different ratios (1.04 for Klantenzone's square
 * checkmark, 1.96 for Mobility's lockup), so each is set to a common height and
 * left as `w-auto`, resting on the rule. Scaling them to a common *width*
 * instead would blow the square marks up next to the wide ones.
 *
 * The logos are decorative: each card's <h2> already names the tool, so alt text
 * here would only be read out twice.
 */
export function ToolsGrid({ audience }: { audience: Audience }) {
  const t = useTranslations("Tools");

  return (
    <Container className="pb-20 pt-16 lg:pb-28 lg:pt-24">
      <ul className="grid gap-x-16 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
        {getTools(audience).map((tool) => (
          // A column whose last item is pushed down, so the "Meer info" links
          // line up across a row whatever the description length, as in the
          // news and insurance lists.
          <li key={tool.key} className="flex flex-col">
            <div className="flex h-20 items-end border-b border-brand-navy pb-4">
              <Image
                src={tool.logo.src}
                alt=""
                width={tool.logo.width}
                height={tool.logo.height}
                className="h-16 w-auto"
              />
            </div>

            <h2 className="mt-6 text-base font-semibold uppercase tracking-wide text-brand-navy">
              {tool.name}
            </h2>
            <p className={`mt-4 ${BODY_TEXT} text-brand-muted`}>
              {t(`items.${tool.key}`)}
            </p>
            {/* These leave the site, so: a plain <a> (a next-intl <Link> would
                prefix `/{locale}`), a new tab, and `noopener` so the opened tab
                can't reach back through `window.opener`. The accessible name
                carries the tool name — several bare "Meer info" links read as
                identical out of context. */}
            <a
              href={tool.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t("more")} — ${tool.name}`}
              className="mt-auto self-start pt-6 text-sm font-bold text-brand-navy underline underline-offset-4 hover:decoration-2"
            >
              {t("more")}
            </a>
          </li>
        ))}
      </ul>
    </Container>
  );
}
