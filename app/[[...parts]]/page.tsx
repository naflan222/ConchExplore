import { Website } from "@/components/site";
import { alternates, base, parse, routes } from "@/data/pages";
import { images } from "@/data/places";
import { business as b, t, url } from "@/data/config";
import { notFound } from "next/navigation";
type Props = { params: Promise<{ parts?: string[] }> };
export async function generateMetadata({ params }: Props) {
  const { l, path, entry } = parse((await params).parts);
  if (!entry) return { title: "404 | " + b.name };
  const title = t(l, entry[0]) + " | " + b.name,
    description = t(l, entry[2]).slice(0, 165);
  return {
    title,
    description,
    robots:
      process.env.ALLOW_INDEXING === "true"
        ? "index, follow"
        : "noindex, nofollow",
    alternates: { canonical: base + url(l, path), languages: alternates(path) },
    openGraph: {
      title,
      description,
      url: base + url(l, path),
      images: [base + "/photos/" + images[entry[1]] + ".webp"],
    },
  };
}
export default async function Page({ params }: Props) {
  const { l, path, entry } = parse((await params).parts);
  if (!entry) notFound();
  const graph = [
    {
      "@type": "TravelAgency",
      name: b.name,
      address: b.address,
      telephone: b.phones,
      url: base + url(l),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        "",
        ...(path
          ? path.split("/").map((_, i) =>
              path
                .split("/")
                .slice(0, i + 1)
                .join("/"),
            )
          : []),
      ].map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: t(l, routes[p][0]),
        item: base + url(l, p),
      })),
    },
  ];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": graph,
          }).replaceAll("<", "\\u003c"),
        }}
      />
      <Website l={l} path={path} />
    </>
  );
}
