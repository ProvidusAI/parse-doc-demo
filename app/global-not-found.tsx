// The 404 for addresses no route matches. With two root layouts ((en) and ar) there is no single layout around it,
// so it brings its own <html> (next.config.ts: experimental.globalNotFound).
import type { Metadata } from "next";
import { Html, rootMetadata } from "./html";

// no layout runs here, so the site defaults come along; Next adds the 404 noindex itself
export const metadata: Metadata = { ...rootMetadata, title: "Page not found · ProvidusAI" };

export default function GlobalNotFound() {
  return (
    <Html lang="en">
      <main style={{ minHeight: "100vh", display: "grid", placeContent: "center", gap: 16, textAlign: "center", padding: 24 }}>
        <h1>Page not found</h1>
        <p>
          <a href="/">Go to the homepage</a> · <a href="/ar">الصفحة الرئيسية</a>
        </p>
      </main>
    </Html>
  );
}
