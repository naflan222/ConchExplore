import { routes, alternates } from "@/data/pages";
import { base } from "@/data/origin";
import { locales, url } from "@/data/config";
import { images } from "@/data/places";
import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(routes).flatMap(([path, entry]) =>
    locales.map((l) => ({
      url: base + url(l, path),
      alternates: { languages: alternates(path, base) },
      images: [base + "/photos/" + images[entry[1]] + ".webp"],
    })),
  );
}
