import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getSectorBySlug, SECTORS } from "@/config/sectors";
import { getSectorProducts } from "@/config/productDetails";
import { ProductDetailPage } from "@/components/sectors/ProductDetail";

type Params = { locale: string; audience: string; slug: string; product: string };

/**
 * Resolves the route to a sector and one of its insurances, or nothing. The
 * page exists only where the sector's own page lists that insurance, so every
 * sector whose blocks include e.g. `fire` gets the fire page for free.
 */
function resolve({ audience, slug, product }: Omit<Params, "locale">) {
  const sector = getSectorBySlug(slug);
  if (audience !== "business" || !sector) return null;
  const products = getSectorProducts(sector);
  const current = products.find((p) => p.slug === product);
  if (!current) return null;
  // A photo delivered for the page itself wins; otherwise the page reuses the
  // one beside this insurance on the sector's own page (Janne, 2026-10-16: the
  // photos not in the new frames stay as in the older design).
  const block = sector.detail?.blocks.find((b) => b.key === current.key);
  const image = current.image ?? block?.image;
  return { sector, current, image, others: products.filter((p) => p !== current) };
}

/**
 * Generates both segments, bottom-up: the parent `[slug]` emits its params from
 * a page, not a layout, so they are not passed down to this function. Like the
 * parent, it emits for every audience and lets the page `notFound()` the
 * personal ones.
 */
export function generateStaticParams() {
  return SECTORS.flatMap((sector) =>
    getSectorProducts(sector).map((p) => ({ slug: sector.slug, product: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, ...rest } = await params;
  const resolved = resolve(rest);
  if (!resolved) return {};
  const t = await getTranslations({ locale, namespace: "ProductDetail" });
  const sectors = await getTranslations({ locale, namespace: "Sectors" });
  return {
    title: `${t(`${resolved.current.key}.title`)} — ${sectors(resolved.sector.key)} — D'hondt Insurance`,
  };
}

export default async function SectorProductPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale, ...rest } = await params;
  setRequestLocale(locale);

  const resolved = resolve(rest);
  if (!resolved) notFound();

  return (
    <ProductDetailPage
      product={resolved.current}
      sector={resolved.sector}
      image={resolved.image}
      others={resolved.others}
    />
  );
}
