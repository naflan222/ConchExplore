import { business as b, Locale, t, url } from "./config";
import { base } from "./origin";
import { driver, routes } from "./pages";
import { places, images } from "./places";
import { tours } from "./tours";
import { guideFAQ, rates, alt } from "./guide";
import { faqs, articles } from "./editorial";
import { seo } from "./strategy";
export function schema(l: Locale, path: string) {
  const tr = (s: string) => t(l, s),
    entry = routes[path],
    { title, description } = seo(l, path, entry);
  const full = (p: string) => base + url(l, p),
    here = full(path),
    org = base + "/#agency",
    site = base + "/#site",
    image = here + "#photo",
    page = here + "#page";
  const ref = (id: string) => ({ "@id": id });
  const tour = tours.find((o) => "tours/" + o.slug === path);
  const destination =
    path.startsWith("destinations/") && !path.includes("/page/");
  const article = articles.find((a) => "guides/" + a.slug === path);
  const qs = path === "faq" ? faqs.map((pair) => pair.map(tr)) : null;
  const crumbs = path.includes("/page/")
    ? ["", "destinations", path]
    : [
        "",
        ...(path.includes("/") ? [path.split("/")[0]] : []),
        ...(path ? [path] : []),
      ];
  const main = here + "#subject";
  const subject =
    destination || tour || article || path === driver || path === "tours";
  const nodes: object[] = [
    {
      "@type": ["Organization", "TravelAgency", "LocalBusiness"],
      "@id": org,
      name: b.name,
      url: base + "/",
      telephone: b.phones,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Richman Hills Residence",
        addressLocality: "Galle",
        addressCountry: "LK",
      },
      areaServed: "Sri Lanka",
      image: base + "/photos/coast.webp",
      logo: base + "/brand.svg",
    },
    {
      "@type": "WebSite",
      "@id": site,
      name: b.name,
      url: base + "/",
      publisher: ref(org),
      inLanguage: Object.keys(b.languages),
    },
    {
      "@type": "ImageObject",
      "@id": image,
      url: base + "/photos/" + images[entry[1]] + ".webp",
      contentUrl: base + "/photos/" + images[entry[1]] + ".webp",
      caption: alt(l, entry[1]),
      width: entry[1] === 34 ? 1858 : 619,
      height: entry[1] === 34 ? 846 : 619,
    },
    {
      "@type": qs ? "FAQPage" : "WebPage",
      "@id": page,
      url: here,
      inLanguage: l,
      name: title,
      description,
      isPartOf: ref(site),
      primaryImageOfPage: ref(image),
      breadcrumb: ref(here + "#breadcrumbs"),
      mainEntity: qs
        ? qs.map(([name, text]) => ({
            "@type": "Question",
            name,
            acceptedAnswer: { "@type": "Answer", text },
          }))
        : subject
          ? ref(main)
          : undefined,
    },
    {
      "@type": "BreadcrumbList",
      "@id": here + "#breadcrumbs",
      itemListElement: crumbs.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.includes("/page/") ? title : tr(routes[p][0]),
        item: full(p),
      })),
    },
  ];
  const common = {
    "@id": main,
    name: tr(entry[0]),
    url: here,
    description: tr(entry[2]),
    image: ref(image),
  };
  if (destination)
    nodes.push({
      ...common,
      "@type": "TouristDestination",
      description: [
        tr(entry[2]),
        ...guideFAQ(l, entry[1]).map((q) => q[1]),
      ].join(" "),
    });
  if (tour)
    nodes.push({
      ...common,
      "@type": "TouristTrip",
      provider: ref(org),
      itinerary: {
        "@type": "ItemList",
        itemListElement: tour.route.map((id, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "TouristDestination",
            name: tr(places[id][1]),
            url: full("destinations/" + places[id][0]),
          },
        })),
      },
    });
  if (article)
    nodes.push({
      ...common,
      "@type": ["Article", "BlogPosting"],
      headline: tr(article.title),
      author: ref(org),
      inLanguage: l,
      publisher: ref(org),
      mainEntityOfPage: ref(page),
      articleBody: article.paragraphs.map(tr).join("\n"),
    });
  if (path === driver || path === "tours")
    nodes.push({
      ...common,
      "@type": "Service",
      provider: ref(org),
      areaServed: "Sri Lanka",
      serviceType: tr(entry[0]),
      offers:
        path === driver
          ? {
              "@type": "Offer",
              url: here,
              priceCurrency: "LKR",
              price: b.daily,
              description: rates(l),
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: b.daily,
                priceCurrency: "LKR",
                unitCode: "DAY",
              },
            }
          : undefined,
    });
  return { "@context": "https://schema.org", "@graph": nodes };
}
