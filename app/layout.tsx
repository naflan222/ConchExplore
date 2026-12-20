import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";
import "@fontsource/josefin-sans/latin-700.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/noto-sans-sinhala/400.css";
import "@fontsource/noto-sans-sinhala/700.css";
import "@fontsource/noto-sans-tamil/400.css";
import "@fontsource/noto-sans-tamil/700.css";
import "./site.css";
import { headers } from "next/headers";
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lang = (await headers()).get("x-site-lang") || "en";
  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
