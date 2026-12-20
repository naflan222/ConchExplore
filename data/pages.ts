import { articles, subtitle, intro, plan } from "./editorial";
import { places } from "./places";
import { tours } from "./tours";
import { Locale, url, locales } from "./config";
export const driver = "vehicle-with-driver";
export const pages: Record<string, [string, number, string]> = {
  "": ["Home|මුල් පිටුව|முகப்பு|Start|Accueil", 34, subtitle],
  destinations: [
    "Destinations|ගමනාන්ත|இடங்கள்|Reiseziele|Destinations",
    1,
    "Find your next stop in Sri Lanka.|ලංකාවේ ඊළඟ නැවතුම සොයන්න.|இலங்கையில் அடுத்த நிறுத்தத்தைத் தேடுங்கள்.|Finden Sie Ihren nächsten Halt in Sri Lanka.|Choisissez votre prochaine étape au Sri Lanka.",
  ],
  tours: [
    "Tours|සංචාර|சுற்றுலா|Rundreisen|Circuits",
    33,
    "Private routes you can make your own.|ඔබට ගැළපෙන ලෙස සකසන චාරිකා.|உங்களுக்கேற்ற தனிப்பயணங்கள்.|Private Routen, die Sie selbst mitgestalten.|Des circuits privés à adapter à vos envies.",
  ],
  [driver]: [
    "Vehicle with Driver|රියදුරු සමඟ රථයක්|சாரதியுடன் வாகனம்|Auto mit Fahrer|Voiture avec chauffeur",
    34,
    "Estimate your daily hire in Sri Lanka.|දිනපතා කුලිය ගණනය කරන්න.|தினசரி வாடகையைக் கணக்கிடுங்கள்.|Berechnen Sie Ihre Fahrtkosten pro Tag in Sri Lanka.|Estimez le prix par jour de votre véhicule avec chauffeur au Sri Lanka.",
  ],
  about: ["About|අප ගැන|எங்களைப் பற்றி|Über uns|À propos", 32, intro],
  contact: ["Contact|අමතන්න|தொடர்பு|Kontakt|Contact", 4, plan],
  "how-we-plan": [
    "How we plan your trip|ගමන සැලසුම් කරන හැටි|பயணத்தைத் திட்டமிடும் முறை|So planen wir Ihre Reise|Comment nous préparons votre voyage",
    31,
    plan,
  ],
  gallery: [
    "Gallery|ඡායාරූප|படங்கள்|Galerie|Galerie",
    2,
    "Sri Lanka in pictures|ලංකාවේ දසුන්|இலங்கைக் காட்சிகள்|Sri Lanka in Bildern|Le Sri Lanka en images",
  ],
  faq: [
    "Frequently asked questions|නිතර අසන ප්‍රශ්න|பொதுவான கேள்விகள்|Häufige Fragen|Questions fréquentes",
    7,
    subtitle,
  ],
  guides: [
    "Travel guides|සංචාරක උපදෙස්|பயண வழிகாட்டிகள்|Reiseführer|Guides de voyage",
    10,
    "Practical notes for the road|ගමනට උපදෙස්|பயணத்துக்கான குறிப்புகள்|Tipps für unterwegs|Conseils pour la route",
  ],
  privacy: [
    "Privacy|පෞද්ගලිකත්වය|தனியுரிமை|Datenschutz|Confidentialité",
    34,
    "How we handle your enquiry|විමසුම භාවිත කරන ආකාරය|விசாரணையைப் பயன்படுத்தும் விதம்|So verarbeiten wir Ihre Anfrage|Traitement de votre demande",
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
import { directoryPath, directoryPages } from "./strategy";
for (let i = 1; i < directoryPages; i++)
  routes[directoryPath(i)] = pages.destinations;
export const alternates = (path: string, base: string) => ({
  ...Object.fromEntries(locales.map((l) => [l, base + url(l, path)])),
  "x-default": base + url("en", path),
});
export function parse(parts: string[] = []) {
  const l = locales.slice(1).find((v) => v === parts[0]) || "en";
  const path = parts.slice(l === "en" ? 0 : 1).join("/");
  return {
    l: l as Locale,
    path,
    entry: Object.hasOwn(routes, path) ? routes[path] : undefined,
  };
}
