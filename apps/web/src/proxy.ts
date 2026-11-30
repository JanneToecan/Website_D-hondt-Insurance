import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Next.js 16 renamed "Middleware" to "Proxy" (file: proxy.ts). next-intl's
// handler is filename-agnostic, so it plugs in here unchanged.
export default createMiddleware(routing);

export const config = {
  // Match everything except API routes, Next internals, and files with an extension.
  // `api` stays excluded because the form endpoints are not localized content:
  // they are posted to directly and must not be redirected to /{locale}/api/….
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
