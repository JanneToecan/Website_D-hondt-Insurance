import type { NextConfig } from "next";
import path from "node:path";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactCompiler: true,
  // 75 is next/image's default; 90 is for large hero photos where 75's
  // artefacts show (see `Photo`'s `quality` prop). Next 16 rejects any other.
  images: { qualities: [75, 90] },
  // Monorepo: pin the workspace root so Turbopack doesn't infer it from
  // multiple lockfiles (this app lives under apps/web).
  turbopack: {
    root: path.join(__dirname, "..", ".."),
  },
};

export default withNextIntl(nextConfig);
