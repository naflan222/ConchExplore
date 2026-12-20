import { routes, base, alternates } from "@/data/pages";
import { locales, url } from "@/data/config";
export default function sitemap() {
  return Object.keys(routes).flatMap((path) =>
    locales.map((l) => ({
      url: base + url(l, path),
      alternates: { languages: alternates(path) },
    })),
  );
}
