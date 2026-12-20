import { Locale, t, business as b } from "./config";
import { duration, tours } from "./tours";
import { places } from "./places";
import { rates } from "./guide";
export const homeTitle =
  "Sri Lanka Private Tours & Holidays|ශ්‍රී ලංකා පෞද්ගලික සංචාර|இலங்கை தனிப்பயணங்கள்|Sri Lanka Privatreisen & Rundreisen|Circuits privés et vacances au Sri Lanka";
export const driverTitle =
  "Car Hire with Driver in Sri Lanka|ශ්‍රී ලංකාවේ රියදුරු සමඟ වාහන කුලිය|இலங்கையில் சாரதியுடன் வாகன வாடகை|Sri Lanka Mietwagen mit Fahrer|Location de voiture avec chauffeur au Sri Lanka";
const titles: Record<string, string> = {
  "": homeTitle,
  tours:
    "Sri Lanka Tour Packages|ශ්‍රී ලංකා සංචාර පැකේජ|இலங்கை சுற்றுலாத் தொகுப்புகள்|Sri Lanka Rundreisen|Circuits au Sri Lanka",
  destinations:
    "Places to Visit in Sri Lanka|ශ්‍රී ලංකාවේ නැරඹිය යුතු තැන්|இலங்கையில் பார்க்க வேண்டிய இடங்கள்|Sehenswürdigkeiten in Sri Lanka|Que visiter au Sri Lanka ?",
  "vehicle-with-driver": driverTitle,
  contact:
    "Travel Agency in Galle, Sri Lanka|ගාල්ලේ සංචාරක සේවය|காலியில் சுற்றுலா நிறுவனம்|Reisebüro in Galle, Sri Lanka|Agence de voyages à Galle",
  about:
    "Our Galle Travel Team|ගාල්ලේ අප ගැන|காலியில் எங்கள் குழு|Unser Reisebüro in Galle|Notre équipe à Galle",
  gallery:
    "Sri Lanka Travel Gallery|ලංකාවේ ඡායාරූප|இலங்கைப் படங்கள்|Sri Lanka in Bildern|Le Sri Lanka en images",
  guides:
    "Sri Lanka Travel Guides|ශ්‍රී ලංකා සංචාරක මඟපෙන්වීම|இலங்கை பயண வழிகாட்டிகள்|Sri Lanka Reiseführer|Guides pour le Sri Lanka",
  faq: "Sri Lanka Tour & Driver FAQs|සංචාර හා රථ කුලී ප්‍රශ්න|சுற்றுலா மற்றும் சாரதி கேள்விகள்|Fragen zu Sri Lanka Reisen|Questions sur les circuits et chauffeurs",
};
const descriptions: Record<string, string> = {
  "": "Discover Sri Lanka with private tours, tailor-made holiday packages and vehicle hire with a driver. Plan your journey with Conch Lanka Explore in Galle.|ගාල්ලේ Conch Lanka Explore සමඟ ඔබට ගැළපෙන ශ්‍රී ලංකා පෞද්ගලික සංචාර හා රියදුරු සමඟ රථ කුලිය සැලසුම් කරන්න.|காலியில் Conch Lanka Explore உடன் இலங்கை தனிச் சுற்றுலா, விருப்பப் பயணம் மற்றும் சாரதியுடன் வாகனம் திட்டமிடுங்கள்.|Private Sri Lanka Reisen ab Galle mit Conch Lanka Explore. Planen Sie eine individuelle Rundreise oder mieten Sie ein Auto mit Fahrer.|Découvrez le Sri Lanka en circuit privé avec Conch Lanka Explore à Galle. Préparez vos vacances sur mesure ou louez une voiture avec chauffeur.",
  tours:
    "Compare private Sri Lanka tour packages from one day to two weeks. Choose a family holiday, wildlife safari or hill country route and request a custom quote.|දිනක සිට සති දෙකක් දක්වා පවුලේ, වනජීවී හා කඳුකර චාරිකා සසඳා මිල විමසන්න.|ஒரு நாள் முதல் இரு வாரங்கள் வரை குடும்பம், வனவிலங்கு, மலைப் பயணங்களை ஒப்பிட்டு விலை கேளுங்கள்.|Sri Lanka Rundreisen von einem Tag bis zwei Wochen vergleichen. Reisen für Familien, Safaris und Hochlandrouten individuell anfragen.|Comparez nos circuits privés au Sri Lanka de 1 à 14 jours. Choisissez nature, famille ou montagnes et demandez votre devis.",
  destinations:
    "Compare the best places to visit in Sri Lanka by season and route, from Galle Fort and Ella to Sigiriya and Yala. Find a guide and plan your stops.|ගාලු කොටුවේ සිට ඇල්ල හා යාල දක්වා සුදුසු කාලය හා මාර්ග බලන්න.|காலிக் கோட்டை, எல்ல, சிகிரியா, யால செல்லும் காலம், பாதை மற்றும் நிறுத்தங்களை அறியுங்கள்.|Von Galle über Ella bis Sigiriya und Yala. Vergleichen Sie Reisezeiten, Anreise und Sehenswürdigkeiten in Sri Lanka.|De Galle à Ella, Sigiriya et Yala, choisissez vos étapes au Sri Lanka selon les saisons, les accès et vos envies.",
  contact:
    "Contact our Galle travel agency by phone or WhatsApp for private Sri Lanka tours, day trips and vehicle hire with a driver.|සංචාර හා රියදුරු සේවා සඳහා ගාල්ලේ අපට දුරකථනයෙන් හෝ WhatsApp මගින් අමතන්න.|தனிப்பயணம் மற்றும் சாரதியுடன் வாடகைக்கு காலியில் எங்களை தொலைபேசி அல்லது WhatsApp வழி தொடர்புகொள்ளுங்கள்.|Kontaktieren Sie unser Reisebüro in Galle per Telefon oder WhatsApp für private Rundreisen, Tagesausflüge und Autos mit Fahrer.|Contactez notre agence à Galle par téléphone ou WhatsApp pour vos circuits privés, excursions et locations avec chauffeur.",
  faq: "Get answers about driver mileage, safari costs, flexible start points, availability and how to confirm a private trip.|රියදුරු දුර, සෆාරි මිල, ආරම්භය හා තහවුරු කිරීම ගැන පිළිතුරු බලන්න.|தூரம், சஃபாரி செலவு, தொடக்கம், உறுதி பற்றி அறியுங்கள்.|Antworten zu Kilometern, Safari, Startorten und Buchung in Sri Lanka.|Réponses sur les kilomètres, les safaris, les départs et la confirmation.",
  "how-we-plan":
    "From pickup to overnight stops, see how we plan a custom Sri Lanka trip, check daily distances and confirm a quote.|ගමන් දුර හා නවාතැන් අනුව සංචාර මිල තහවුරු කරන ක්‍රමය බලන්න.|நிறுத்தங்கள், தூரம் மற்றும் விலையைத் திட்டமிடுவது எப்படி எனப் பாருங்கள்.|So planen wir Abholung, Tagesetappen, Übernachtungen und Angebot für Ihre Sri Lanka Reise.|Comment nous organisons vos transferts, vos étapes, les nuitées et le devis de votre séjour.",
};
export const directoryPages = Math.ceil(places.length / 6);
export const directoryPath = (index: number) =>
  index ? "destinations/page/" + (index + 1) : "destinations";
export function seo(l: Locale, path: string, entry: [string, number, string]) {
  const tr = (s: string) => t(l, s);
  const tour = tours.find((o) => "tours/" + o.slug === path);
  const isDestination =
    path.startsWith("destinations/") && !path.includes("/page/");
  const label = tr(entry[0]);
  const dir = path.includes("/page/");
  let title = tr(titles[path] || entry[0]),
    description = tr(descriptions[path] || entry[2]);
  if (dir) {
    const page = Number(path.split("/").pop());
    title = tr(titles.destinations) + " · " + page;
    description =
      places
        .slice((page - 1) * 6, page * 6)
        .map((p) => tr(p[1]))
        .join(", ") +
      " – " +
      tr(entry[2]);
  }
  if (tour) {
    const n = tour.days.length;
    title =
      tr(
        n +
          "-Day Sri Lanka Tour|දින " +
          n +
          "ක ලංකා සංචාරය|" +
          n +
          " நாள் இலங்கைப் பயணம்|Sri Lanka Rundreise " +
          n +
          " Tage|Circuit Sri Lanka " +
          n +
          " jours",
      ) +
      " – " +
      label;
    description = duration(l, n) + " · " + description;
  }
  if (l === "en") {
    const labels: Record<string, string> = {
      "tours/honeymoon-tour": "8-Day Sri Lanka Honeymoon Tour",
      "tours/galle-on-foot": "Galle Fort Walking Tour | Private Day Trip",
      "tours/family-journey": "7-Day Sri Lanka Family Tour",
      "tours/rock-and-ruins": "5-Day Sri Lanka Cultural Triangle Tour",
      "tours/east-coast-wildlife": "6-Day East Coast Tour & Kumana Safari",
      "tours/southern-plains": "3-Day Sri Lanka Wildlife Tour | Udawalawe",
      "guides/driver-costs":
        "How Much Does a Private Driver Cost in Sri Lanka?",
    };
    title = labels[path] || title;
  }
  if (isDestination) {
    title =
      label +
      " – " +
      tr(
        "Sri Lanka Travel Guide|ලංකා සංචාරක මඟපෙන්වීම|இலங்கை பயண வழிகாட்டி|Sri Lanka Reiseführer|Guide du Sri Lanka",
      );
    description =
      label +
      " · " +
      description +
      " " +
      tr(
        "Check the best season, directions and nearby stops.|කාලය, මාර්ගය හා ළඟ තැන් බලන්න.|காலம், பாதை, அருகிலுள்ள இடங்கள்.|Reisezeit, Anreise und Ausflüge.|Saison, accès et étapes proches.",
      );
  }
  if (path === "vehicle-with-driver")
    description =
      l === "en"
        ? "Hire a vehicle with a driver in Sri Lanka for LKR " +
          b.daily.toLocaleString("en-US") +
          " per day, including " +
          b.km +
          " km. Calculate your estimated cost and plan your journey from Galle."
        : title + " · " + rates(l) + ".";
  if (
    !tour &&
    !isDestination &&
    !dir &&
    path !== "vehicle-with-driver" &&
    !descriptions[path]
  )
    description = label + " – " + description;
  if (description.length > 170)
    description = description.slice(0, 166).replace(/\s+\S*$/, "") + "…";
  return {
    title: title.length > 48 ? title : title + " | " + b.name,
    description,
  };
}
