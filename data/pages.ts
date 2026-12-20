import { articles, subtitle, intro, plan } from "./editorial";
import { places } from "./places";
import { tours } from "./tours";
import { Locale, url, locales } from "./config";
export const driver = "vehicle-with-driver";
export const pages: Record<string, [string, number, string]> = {
  "": ["Home|මුල් පිටුව|முகப்பு", 20, subtitle],
  destinations: [
    "Destinations|ගමනාන්ත|இடங்கள்",
    1,
    "Find your next stop in Sri Lanka.|ලංකාවේ ඊළඟ නැවතුම සොයන්න.|இலங்கையில் அடுத்த நிறுத்தத்தைத் தேடுங்கள்.",
  ],
  tours: [
    "Tours|සංචාර|சுற்றுலா",
    19,
    "Eight private routes you can make your own.|ඔබට ගැළපෙන ලෙස සකසන චාරිකා අටක්.|உங்களுக்கேற்ற எட்டு தனிப்பயணங்கள்.",
  ],
  [driver]: [
    "Vehicle with Driver|රියදුරු සමඟ රථයක්|சாரதியுடன் வாகனம்",
    20,
    "Estimate your daily hire in Sri Lanka.|දිනපතා කුලිය ගණනය කරන්න.|தினசரி வாடகையைக் கணக்கிடுங்கள்.",
  ],
  about: ["About|අප ගැන|எங்களைப் பற்றி", 18, intro],
  contact: ["Contact|අමතන්න|தொடர்பு", 4, plan],
  "how-we-plan": [
    "How we plan your trip|ගමන සැලසුම් කරන හැටි|பயணத்தைத் திட்டமிடும் முறை",
    17,
    plan,
  ],
  gallery: [
    "Gallery|ඡායාරූප|படங்கள்",
    2,
    "Sri Lanka in pictures|ලංකාවේ දසුන්|இலங்கைக் காட்சிகள்",
  ],
  faq: [
    "Frequently asked questions|නිතර අසන ප්‍රශ්න|பொதுவான கேள்விகள்",
    7,
    subtitle,
  ],
  guides: [
    "Travel guides|සංචාරක උපදෙස්|பயண வழிகாட்டிகள்",
    10,
    "Practical notes for the road|ගමනට උපදෙස්|பயணத்துக்கான குறிப்புகள்",
  ],
  privacy: [
    "Privacy|පෞද්ගලිකත්වය|தனியுரிமை",
    20,
    "How we handle your enquiry|විමසුම භාවිත කරන ආකාරය|விசாரணையைப் பயன்படுத்தும் விதம்",
  ],
};
export const routes: typeof pages = { ...pages };
places.forEach(
  ([slug, title, , , , desc], i) =>
    (routes["destinations/" + slug] = [title, i, desc]),
);
tours.forEach((o) => (routes["tours/" + o.slug] = [o.title, o.photo, o.intro]));
articles.forEach(
  (o) => (routes["guides/" + o.slug] = [o.title, o.photo, o.paragraphs[0]]),
);
export const base =
  process.env.SITE_URL ||
  "https://" +
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ||
      process.env.VERCEL_URL ||
      "localhost:3000");
export const alternates = (path: string) =>
  Object.fromEntries(locales.map((l) => [l, base + url(l, path)]));
export function parse(parts: string[] = []) {
  const l = locales.slice(1).find((v) => v === parts[0]) || "en";
  const path = parts.slice(l === "en" ? 0 : 1).join("/");
  return {
    l: l as Locale,
    path,
    entry: Object.hasOwn(routes, path) ? routes[path] : undefined,
  };
}
