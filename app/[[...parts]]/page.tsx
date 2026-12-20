import { Website } from "@/components/site";
import { alternates, parse } from "@/data/pages";
import { images } from "@/data/places";
import { business as b, url } from "@/data/config";
import { base, approvedHost } from "@/data/origin";
import { alt } from "@/data/guide";
import { schema } from "@/data/schema";
import { seo } from "@/data/strategy";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import type { Metadata } from "next";
type Props = { params: Promise<{ parts?: string[] }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { l, path, entry } = parse((await params).parts);
  if (!entry) return { title: "404 | " + b.name, robots: "noindex, nofollow" };
  const { title, description } = seo(l, path, entry);
  const index = approvedHost((await headers()).get("host")),
    canonical = base + url(l, path);
  const image = {
    url: base + "/photos/" + images[entry[1]] + ".webp",
    width: entry[1] === 34 ? 1858 : 619,
    height: entry[1] === 34 ? 846 : 619,
    alt: alt(l, entry[1]),
  };
  return {
    title,
    description,
    robots: { index, follow: index },
    alternates: { canonical, languages: alternates(path, base) },
    openGraph: {
      type: path.startsWith("guides/") ? "article" : "website",
      siteName: b.name,
      title,
      description,
      url: canonical,
      images: [image],
      locale: {
        en: "en_GB",
        si: "si_LK",
        ta: "ta_LK",
        de: "de_DE",
        fr: "fr_FR",
      }[l],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      ...(process.env.BING_SITE_VERIFICATION
        ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
        : {}),
    },
  };
}
export default async function Page({ params }: Props) {
  const { l, path, entry } = parse((await params).parts);
  if (!entry) notFound();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema(l, path)).replaceAll("<", "\\u003c"),
        }}
      />
      <Website l={l} path={path} />
    </>
  );
}
