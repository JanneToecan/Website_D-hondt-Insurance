import type { ReactNode } from "react";

// Passthrough root layout. The real <html>/<body> live in [locale]/layout.tsx,
// where the active locale is known so `lang` and messages can be set correctly.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
