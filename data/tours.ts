import { places } from "./places";
import { Locale, t } from "./config";
export const stay = (l: Locale, id: number) =>
  id === 5
    ? t(l, "Tissamaharama|තිස්සමහාරාමය|திஸ்ஸமகாராமை")
    : id === 8
      ? t(l, "Udawalawe|උඩවලව|உடவளவை")
      : id === 0
        ? t(l, "Galle|ගාල්ල|காலி")
        : t(l, places[id][1]);
const day = (place: number, plan: string, bed = place) => ({
  place,
  plan,
  bed,
});
const lake = day(
  3,
  "Leave the afternoon for Kandy Lake. Visit the temple if queues allow.|දහවලින් පසු වැව අසල ඇවිදින්න. හැකි නම් මාලිගාවට යන්න.|மாலையில் கண்டி ஏரிக்குச் செல்லவும். நேரமிருந்தால் கோயிலுக்குச் செல்லவும்.",
);
const tea = day(
  10,
  "Wind up to Nuwara Eliya with a tea stop. Walk by Gregory Lake after lunch.|තේ විවේකයක් සමඟ නුවරඑළියට නැග දිවා ආහාරයෙන් පසු වැව අසල යන්න.|தேநீர் இடைவேளையுடன் நுவரெலியா சென்று உணவுக்குப் பின் கிரகரி ஏரியில் நடக்கவும்.",
);
const bridge = day(
  2,
  "Take the road to Ella. Walk to a bridge viewpoint if the paths are dry.|ඇල්ලට රියෙන් යන්න. පාර වියළි නම් පාලම නරඹන්න.|சாலையில் எல்ல சென்று பாதை உலர்ந்திருந்தால் பாலத்தைக் காண நடக்கவும்.",
);
const fort = day(
  0,
  "Finish in Galle with a late walk along the ramparts and a cold lime juice.|ගාලු පවුරේ සවස ඇවිද දෙහි බීමකින් ගමන නිම කරන්න.|காலி மதிலில் மாலை நடை மற்றும் எலுமிச்சைச் சாறுடன் முடிக்கவும்.",
);
const rock = day(
  1,
  "Climb early or explore the water gardens. Rest through the hottest hours.|උදෙන් නගින්න හෝ ජල උයන් බලන්න. අව්වේ විවේක ගන්න.|காலையில் ஏறவும் அல்லது நீர்த் தோட்டம் பார்க்கவும். வெயிலில் ஓய்வெடுக்கவும்.",
);
const arrival = day(
  11,
  "Settle in near the coast. If you arrive early, walk beside the lagoon.|වෙරළ අසල නවතින්න. වේලාසන ආවොත් කලපු ඉවුරේ යන්න.|கரையருகே தங்கவும். முன்பே வந்தால் களப்போரம் நடக்கவும்.",
);
const plains = day(
  8,
  "Reach Udawalawe town for lunch. Request an afternoon safari if the park is open.|දිවා ආහාරයට උඩවලවට එන්න. උද්‍යානය විවෘත නම් සවස සෆාරියක් ඉල්ලන්න.|மதிய உணவுக்கு உடவளவை சேரவும். பூங்கா திறந்தால் மாலை சஃபாரி கோரவும்.",
);
export const tours = [
  {
    slug: "galle-on-foot",
    title:
      "Galle on Foot and by the Sea|ගාලු කොටුව හා මුහුදු වෙරළ|நடையிலும் கடலோரமும் காலி",
    intro:
      "A morning among old gateways and a barefoot afternoon in Unawatuna.|පැරණි දොරටු අතර උදෑසනක් හා උණවටුනේ සන්ධ්‍යාවක්.|பழைய வாயில்களில் ஒரு காலையும் உணவட்டுனையில் ஒரு மாலையும்.",
    photo: 18,
    tags: [2, 4, 0],
    route: [0, 6, 0],
    days: [
      day(
        0,
        "Meet in Galle. Walk to the lighthouse before lunch, drive to Unawatuna for a beach break and return to Galle.|ගාල්ලෙන් පිටත් වී ප්‍රදීපාගාරයට පයින් යන්න. දිවා ආහාරයෙන් පසු උණවටුනේ විවේක ගෙන ගාල්ලට එන්න.|காலியில் சந்தித்து கலங்கரை விளக்கத்துக்கு நடக்கவும். உணவுக்குப் பின் உணவட்டுனையில் ஓய்வெடுத்து காலி திரும்பவும்.",
      ),
    ],
  },
  {
    slug: "south-coast-weekend",
    title:
      "A Slow South Coast Weekend|දකුණු වෙරළේ සති අන්තයක්|தென் கரையில் ஒரு வார இறுதி",
    intro:
      "Spend a night by the surf with time for two different bays.|බොකු දෙකක් බලමින් රළ අසල රැයක් ගෙවන්න.|இரு வளைகுடாக்களையும் கண்டு கடலருகே ஓரிரவு தங்குங்கள்.",
    photo: 4,
    tags: [0, 4],
    route: [0, 7, 4, 0],
    days: [
      day(
        7,
        "Leave Galle after breakfast. Watch the boats at Weligama before sunset in Mirissa.|ගාල්ලෙන් උදෑසන පිටත්ව වැලිගම ඔරු බලා මිරිස්සට යන්න.|காலியிலிருந்து காலை புறப்பட்டு வெலிகம படகுகளைப் பார்த்து மிரிசை செல்லவும்.",
        4,
      ),
      day(
        0,
        "Linger over a Mirissa beach breakfast. Return to Galle after lunch.|මිරිස්සේ වෙරළ අසල උදෑසන ගත කර දිවා ආහාරයෙන් පසු ගාල්ලට එන්න.|மிரிசை கரையில் காலையைச் செலவிட்டு மதிய உணவின் பின் காலி திரும்பவும்.",
      ),
    ],
  },
  {
    slug: "southern-plains",
    title:
      "Elephants and the Southern Plains|අලි සහ දකුණු තැනිතලා|யானைகளும் தென் சமவெளிகளும்",
    intro:
      "Pair the open grasslands of Udawalawe with a night by the waves.|උඩවලව තණබිම් සහ මුහුදු රළ අසල රැයක්.|உடவளவை புல்வெளியும் அலைகளருகே ஓரிரவும்.",
    photo: 8,
    tags: [3, 1, 4],
    route: [0, 8, 9, 0],
    days: [
      plains,
      day(
        9,
        "Keep the morning free as a wildlife backup. Head to Tangalle for a sunset walk.|උදෑසන සෆාරියකට ඉඩ තබා තංගල්ලේ සවස ඇවිදින්න.|காலையை மாற்றுச் சஃபாரிக்கு ஒதுக்கி தங்காலையில் மாலை நடக்கவும்.",
      ),
      fort,
    ],
  },
  {
    slug: "tea-country",
    title: "Tea Country by Road|තේ කඳු අතර ගමනක්|தேயிலை மலைகள் வழியே",
    intro:
      "A winding journey from Kandy Lake to the footpaths above Ella.|මහනුවර වැවේ සිට ඇල්ල කඳු මං දක්වා.|கண்டி ஏரியிலிருந்து எல்ல மலைப் பாதைகள் வரை.",
    photo: 10,
    tags: [5, 0, 2],
    route: [3, 10, 2],
    days: [
      lake,
      tea,
      bridge,
      day(
        2,
        "Choose a short morning hike or a café in the mist. Finish in Ella town.|කෙටි පා ගමනක් හෝ කෝපි කඩයක් තෝරා ඇල්ලෙන් නිම කරන්න.|சிறு நடை அல்லது காப்பியுடன் எல்ல நகரில் முடிக்கவும்.",
      ),
    ],
  },
  {
    slug: "rock-and-ruins",
    title:
      "Rock Fortresses and Ancient Cities|පර්වත බලකොටු හා පුරාණ නගර|பாறைக் கோட்டைகளும் பழைய நகரங்களும்",
    intro:
      "Use one base for three nights between cave shrines and stone carvings.|ලෙන් හා කැටයම් අතර එක තැනක රැය තුනක්.|குகைகளுக்கும் சிற்பங்களுக்கும் நடுவே ஒரே இடத்தில் மூன்று இரவுகள்.",
    photo: 1,
    tags: [2],
    route: [11, 12, 1, 13, 1, 3],
    days: [
      arrival,
      day(
        12,
        "Drive inland with a lunch break. See the cave paintings before continuing to Sigiriya.|දිවා විවේකයක් ගෙන ලෙන් චිත්‍ර බලා සීගිරියට යන්න.|மதிய ஓய்வுடன் குகை ஓவியங்களைப் பார்த்து சிகிரியா செல்லவும்.",
        1,
      ),
      rock,
      day(
        13,
        "Visit Polonnaruwa’s stone shrines in stages. Return to Sigiriya after lunch.|පොළොන්නරුවේ ගල් විහාර බලා දිවා ආහාරයෙන් පසු සීගිරියට එන්න.|பொலன்னறுவை கற் கோயில்களைப் பார்த்து மதியத்தின் பின் சிகிரியா திரும்பவும்.",
        1,
      ),
      lake,
    ],
  },
  {
    slug: "hills-to-ocean",
    title:
      "From the Hills to the Indian Ocean|කඳුකරයෙන් ඉන්දියන් සාගරයට|மலையிலிருந்து இந்து சமுத்திரம் வரை",
    intro:
      "Start by Kandy Lake, cross the hills and slow down on the coast.|මහනුවර වැවෙන් පටන් ගෙන කඳු පසුකර වෙරළේ විවේක ගන්න.|கண்டி ஏரியில் தொடங்கி மலை கடந்து கரையில் ஓய்வெடுங்கள்.",
    photo: 19,
    tags: [5, 3, 4],
    route: [3, 2, 5, 4, 0],
    days: [
      lake,
      bridge,
      day(
        2,
        "Keep a full day in Ella for a valley walk and a slow lunch.|ඇල්ල නිම්නයේ ඇවිදීමට හා ආහාරයට දවසක් තබන්න.|எல்ல பள்ளத்தாக்கு நடைக்கும் உணவிற்கும் ஒரு நாள் விடுங்கள்.",
      ),
      day(
        5,
        "Descend to Tissamaharama. Request an evening drive in Yala if access allows.|තිස්සමහාරාමයට බැස හැකි නම් යාල සවස සෆාරියක් ඉල්ලන්න.|திஸ்ஸமகாராமை சென்று முடிந்தால் யால மாலை சஃபாரி கோரவும்.",
      ),
      day(
        4,
        "Break the coastal drive for a seafood lunch. Reach Mirissa before dusk.|මුහුදු ආහාර විවේකයක් ගෙන අඳුරට පෙර මිරිස්සට යන්න.|கடலுணவு இடைவேளையுடன் மாலைக்குள் மிரிசை சேரவும்.",
      ),
      fort,
    ],
  },
  {
    slug: "family-journey",
    title:
      "A Family Journey through Sri Lanka|පවුලේ ලංකා සංචාරය|இலங்கையில் குடும்பப் பயணம்",
    intro:
      "Two-night stops leave room for naps, lake walks and beach games.|රැය දෙක බැගින් නවතිමින් විවේකයට හා සෙල්ලමට ඉඩ තබන්න.|இரண்டு இரவு தங்கல்களால் ஓய்வுக்கும் விளையாட்டிற்கும் நேரம் கிடைக்கும்.",
    photo: 15,
    tags: [1, 2, 4],
    route: [11, 14, 3, 15],
    days: [
      arrival,
      day(
        14,
        "Travel to Habarana with snack stops. Keep the evening free.|අතරමග කෙටි ආහාර ගෙන හබරණට යන්න. සවස විවේක ගන්න.|சிற்றுண்டி இடைவெளிகளுடன் ஹபரணை சென்று மாலை ஓய்வெடுக்கவும்.",
      ),
      day(
        14,
        "Take a short guided lakeside walk, then a long rest.|මඟපෙන්වන්නෙකු සමඟ වැව අසල ඇවිද විවේක ගන්න.|வழிகாட்டியுடன் ஏரிக்கரையில் நடந்து ஓய்வெடுக்கவும்.",
      ),
      lake,
      day(
        3,
        "Let the children set the pace at Peradeniya gardens. Return for a quiet afternoon.|දරුවන් සමඟ පේරාදෙණිය උයනේ ඇවිද සවස විවේක ගන්න.|குழந்தைகளுடன் பேராதனை பூங்காவில் நடந்து மாலை ஓய்வெடுக்கவும்.",
      ),
      day(
        15,
        "Leave early for the longest drive. Stop for lunch before reaching Bentota.|දිගම ගමන උදෙන් අරඹා බෙන්තොටට පෙර දිවා ආහාරය ගන්න.|நீண்ட பயணத்துக்கு அதிகாலை கிளம்பி பெந்தோட்டைக்கு முன் உணவு அருந்தவும்.",
      ),
      day(
        15,
        "Spend the morning on the sand and finish in Bentota.|වැල්ලේ උදෑසන ගත කර බෙන්තොටින් නිම කරන්න.|மணலில் காலையைக் கழித்து பெந்தோட்டையில் முடிக்கவும்.",
      ),
    ],
  },
  {
    slug: "ruins-to-coast",
    title:
      "Ancient Ruins to the South Coast|පුරාණ නටබුන් සිට දකුණු වෙරළට|பண்டைய இடிபாடுகள் முதல் தென் கரை வரை",
    intro:
      "Ten days of sacred cities, tea roads and wildlife, finishing in Galle.|පූජා නගර, තේ වතු හා වන සතුන් අතර දින දහයක් ගාල්ලෙන් අවසන් වේ.|புனித நகரங்கள், தேயிலை, வனவிலங்குகளுடன் பத்து நாட்கள் காலியில் முடியும்.",
    photo: 16,
    tags: [2, 3, 5],
    route: [11, 16, 1, 3, 10, 2, 8, 0],
    days: [
      arrival,
      day(
        16,
        "Drive north with a meal stop. See Ruwanwelisaya in softer evening light.|ආහාර විවේකයක් සමඟ උතුරට ගොස් සවස රුවන්වැලිසෑය බලන්න.|உணவு இடைவேளையுடன் வடக்கே சென்று மாலையில் ருவன்வெலிசாய காணவும்.",
      ),
      day(
        1,
        "Visit Sri Maha Bodhi before driving to Sigiriya for a rest.|ශ්‍රී මහා බෝධිය වැඳ සීගිරියට ගොස් විවේක ගන්න.|ஸ்ரீ மகா போதியை தரிசித்து சிகிரியா சென்று ஓய்வெடுக்கவும்.",
      ),
      rock,
      lake,
      tea,
      bridge,
      day(
        2,
        "Reserve a second morning for the hills if mist hid the views.|මීදුම තිබුණොත් දෙවැනි උදෑසන කඳු බැලීමට තබන්න.|மூடுபனி இருந்தால் மலைக்கு இரண்டாம் காலையை ஒதுக்கவும்.",
      ),
      plains,
      fort,
    ],
  },
];
export type Tour = (typeof tours)[number];
export function duration(l: Locale, n: number) {
  return l === "en"
    ? n === 1
      ? "1 day"
      : n + " days / " + (n - 1) + (n === 2 ? " night" : " nights")
    : l === "si"
      ? "දින " + n + (n === 1 ? "" : " / රැය " + (n - 1))
      : n + " நாள்" + (n === 1 ? "" : " / " + (n - 1) + " இரவு");
}
