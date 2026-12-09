// The Studio's own root layout: none of the site's styles or fonts, so they can't clash with Sanity's.
export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
