import { places } from "./places";
import { Locale, t } from "./config";
export const stay = (l: Locale, id: number) =>
  id === 5
    ? t(l, "Tissamaharama|තිස්සමහාරාමය|திஸ்ஸமகாராமை|Tissamaharama|Tissamaharama")
    : id === 8
      ? t(l, "Udawalawe|උඩවලව|உடவளவை|Udawalawe|Udawalawe")
      : id === 0
        ? t(l, "Galle|ගාල්ල|காலி|Galle|Galle")
        : t(l, places[id][1]);
const day = (place: number, plan: string, bed = place) => ({
  place,
  plan,
  bed,
});
const lake = day(
  3,
  "Leave the afternoon for Kandy Lake. Visit the temple if queues allow.|දහවලින් පසු වැව අසල ඇවිදින්න. හැකි නම් මාලිගාවට යන්න.|மாலையில் கண்டி ஏரிக்குச் செல்லவும். நேரமிருந்தால் கோயிலுக்குச் செல்லவும்.|Nachmittags zum Kandy-See. Bei kurzer Schlange Besuch des Zahntempels.|Gardez l’après-midi pour le lac de Kandy et le temple si la file le permet.",
);
const tea = day(
  10,
  "Wind up to Nuwara Eliya with a tea stop. Walk by Gregory Lake after lunch.|තේ විවේකයක් සමඟ නුවරඑළියට නැග දිවා ආහාරයෙන් පසු වැව අසල යන්න.|தேநீர் இடைவேளையுடன் நுவரெலியா சென்று உணவுக்குப் பின் கிரகரி ஏரியில் நடக்கவும்.|Mit Teepause hinauf nach Nuwara Eliya. Nach dem Essen am Gregory-See entlang.|Montez à Nuwara Eliya avec une pause thé. Après déjeuner, longez le lac Gregory.",
);
const bridge = day(
  2,
  "Take the road to Ella. Walk to a bridge viewpoint if the paths are dry.|ඇල්ලට රියෙන් යන්න. පාර වියළි නම් පාලම නරඹන්න.|சாலையில் எல்ல சென்று பாதை உலர்ந்திருந்தால் பாலத்தைக் காண நடக்கவும்.|Fahrt nach Ella. Bei trockenen Wegen zum Aussichtspunkt an der Brücke.|Route vers Ella. Si les sentiers sont secs, marchez jusqu’au belvédère du pont.",
);
const fort = day(
  0,
  "Finish in Galle with a late walk along the ramparts and a cold lime juice.|ගාලු පවුරේ සවස ඇවිද දෙහි බීමකින් ගමන නිම කරන්න.|காலி மதிலில் மாலை நடை மற்றும் எலுமிச்சைச் சாறுடன் முடிக்கவும்.|Abschluss in Galle mit Abendspaziergang auf den Mauern und frischem Limettensaft.|Terminez à Galle par une promenade sur les remparts et un jus de citron vert frais.",
);
const rock = day(
  1,
  "Climb early or explore the water gardens. Rest through the hottest hours.|උදෙන් නගින්න හෝ ජල උයන් බලන්න. අව්වේ විවේක ගන්න.|காலையில் ஏறவும் அல்லது நீர்த் தோட்டம் பார்க்கவும். வெயிலில் ஓய்வெடுக்கவும்.|Früher Aufstieg oder Wassergärten. Pause in der Mittagshitze.|Montez tôt ou visitez les jardins d’eau. Reposez-vous aux heures chaudes.",
);
const arrival = day(
  11,
  "Settle in near the coast. If you arrive early, walk beside the lagoon.|වෙරළ අසල නවතින්න. වේලාසන ආවොත් කලපු ඉවුරේ යන්න.|கரையருகே தங்கவும். முன்பே வந்தால் களப்போரம் நடக்கவும்.|Ankunft an der Küste. Bei früher Anreise Spaziergang an der Lagune.|Installez-vous sur la côte. Si vous arrivez tôt, longez la lagune.",
);
const plains = day(
  8,
  "Reach Udawalawe town for lunch. Request an afternoon safari if the park is open.|දිවා ආහාරයට උඩවලවට එන්න. උද්‍යානය විවෘත නම් සවස සෆාරියක් ඉල්ලන්න.|மதிய உணவுக்கு உடவளவை சேரவும். பூங்கா திறந்தால் மாலை சஃபாரி கோரவும்.|Mittagessen in Udawalawe. Bei geöffnetem Park Safari am Nachmittag anfragen.|Déjeunez à Udawalawe. Si le parc est ouvert, demandez un safari l’après-midi.",
);
const stop = (i: number, bed = i) => day(i, places[i][6], bed);
const north = day(
  22,
  "Take the A9 north with a lunch break. Leave the evening free in Jaffna.|ඒ 9 මාර්ගයෙන් දිවා විවේකයක් සමඟ යාපනයට යන්න. සවස විවේක ගන්න.|ஏ9 வழியில் மதிய ஓய்வுடன் யாழ்ப்பாணம் செல்லுங்கள். மாலை ஓய்வெடுங்கள்.|Über die A9 mit Mittagspause nach Jaffna. Der Abend bleibt frei.|Prenez l’A9 avec une pause déjeuner. Soirée libre à Jaffna.",
);
const longRoad = (i: number) =>
  day(
    i,
    "Leave after breakfast for a transfer day. Pause for lunch and settle in before exploring on foot.|උදේ කෑමෙන් පසු ගමන් අරඹන්න. දිවා ආහාරයෙන් පසු නවාතැනට ගොස් ටිකක් ඇවිදින්න.|காலை உணவுக்குப் பின் புறப்பட்டு மதிய ஓய்வுக்குப் பிறகு தங்குமிடத்தில் சிறிது நடக்கவும்.|Transfer nach dem Frühstück. Mittagspause unterwegs und ein kurzer Spaziergang nach der Ankunft.|Étape de route après le petit déjeuner. Pause repas puis courte promenade après l’installation.",
  );
const east = day(
  20,
  "Travel inland via Vavuniya with a long lunch stop. Stay in Trincomalee tonight.|වවුනියාව හරහා දිවා විවේකයක් සමඟ ත්‍රිකුණාමලයට යන්න.|வவுனியா வழியே மதிய இடைவேளையுடன் திருகோணமலை செல்லவும்.|Über Vavuniya mit langer Mittagspause nach Trincomalee.|Rejoignez Trincomalee par Vavuniya avec une longue pause déjeuner.",
);
const coastDay = day(
  4,
  "Spend a morning on the sand, then choose a quiet dinner overlooking the bay.|උදේ වෙරළේ සිට සවස බොක්ක අසල ආහාර ගන්න.|காலையில் கடற்கரை, மாலையில் வளைகுடா அருகே இரவு உணவு.|Vormittag am Strand und ein ruhiges Abendessen an der Bucht.|Matin sur la plage puis dîner tranquille face à la baie.",
);
const additions = [
  {
    slug: "honeymoon-tour",
    photo: 6,
    title:
      "Eight days for two|දෙදෙනාට දින අටක්|இருவருக்கு எட்டு நாட்கள்|Acht Tage zu zweit|Huit jours à deux",
    intro:
      "A honeymoon route from Kandy to Galle with a tea-country hideaway and two slow mornings by the coast.|මහනුවර සිට ගාල්ලට තේ කඳු හා මුහුද සමඟ මධුසමය.|கண்டி முதல் காலி வரை தேயிலை மலைகளும் கடற்கரையும் சேர்ந்த தேனிலவு.|Flitterwochen von Kandy nach Galle mit Teeland und zwei ruhigen Morgen am Meer.|Lune de miel de Kandy à Galle entre théiers et deux matinées au bord de l’eau.",
    tags: [0, 4, 5],
    route: [3, 10, 2, 26, 4, 6, 0],
    days: [
      lake,
      tea,
      bridge,
      stop(26, 2),
      longRoad(4),
      coastDay,
      stop(6, 0),
      fort,
    ],
  },
  {
    slug: "sri-lanka-12-day-tour",
    photo: 22,
    title:
      "Northern forts and eastern bays|උතුරු කොටු හා නැගෙනහිර වෙරළ|வடக்குக் கோட்டைகளும் கிழக்குக் கடலும்|Festungen und Buchten im Norden und Osten|Forts du Nord et baies de l’Est",
    intro:
      "A northern loop from Negombo to Colombo through Jaffna and Trincomalee. Allow two longer road days between bases.|මීගමුවෙන් යාපනය හා ත්‍රිකුණාමලය හරහා කොළඹට. දිගු ගමන් දෙකක් සඳහා දින තබන්න.|நீர்கொழும்பிலிருந்து யாழ்ப்பாணம் மற்றும் திருகோணமலை வழியே கொழும்பு. இரண்டு நீண்ட பயண நாட்கள்.|Von Negombo über Jaffna und Trincomalee nach Colombo. Zwei längere Fahrten einplanen.|Boucle de Negombo à Colombo par Jaffna et Trincomalee avec deux longues étapes.",
    tags: [2, 4, 3],
    route: [11, 30, 16, 22, 20, 14, 29, 1, 3, 17],
    days: [
      arrival,
      stop(30),
      longRoad(16),
      stop(16),
      north,
      stop(22),
      east,
      stop(20),
      stop(29, 14),
      day(1, rock.plan, 14),
      lake,
      longRoad(17),
    ],
  },
  {
    slug: "sri-lanka-14-day-tour",
    photo: 24,
    title:
      "Two weeks around Sri Lanka|ශ්‍රී ලංකාව වටා සති දෙකක්|இலங்கையைச் சுற்றி இரு வாரங்கள்|Zwei Wochen durch Sri Lanka|Deux semaines au Sri Lanka",
    intro:
      "A private round trip from Colombo combining cave temples, a full walking day on Horton Plains, wildlife and the south coast.|කොළඹින් ඇරඹෙන ලෙන් විහාර, හෝර්ටන් තැන්න, වනජීවී හා දකුණු වෙරළ ගමනක්.|கொழும்பிலிருந்து குகைக் கோயில், ஹோர்டன் சமவெளி நடை, வனவிலங்குகள் மற்றும் தென் கரை சுற்றுலா.|Rundreise ab Colombo zu Höhlentempeln, Horton Plains, Tierwelt und Südküste.|Circuit privé depuis Colombo entre temples rupestres, randonnée à Horton Plains, faune et côte sud.",
    tags: [1, 2, 3, 4, 5],
    route: [17, 12, 1, 13, 3, 10, 24, 2, 26, 8, 4, 0, 18, 17],
    days: [
      stop(17),
      day(12, places[12][5], 1),
      rock,
      stop(13, 1),
      lake,
      tea,
      stop(24, 10),
      bridge,
      stop(26, 2),
      plains,
      coastDay,
      stop(0),
      stop(18, 0),
      longRoad(17),
    ],
  },
  {
    slug: "east-coast-wildlife",
    photo: 23,
    title:
      "East coast and Kumana birds|නැගෙනහිර හා කුමන කුරුල්ලන්|கிழக்கும் குமண பறவைகளும்|Ostküste und Vogelwelt von Kumana|Côte est et oiseaux de Kumana",
    intro:
      "Follow the east coast from Trincomalee to Arugam Bay for lagoon birds, surfing and an afternoon in Pasikuda.|ත්‍රිකුණාමලයෙන් ආරුගම් බොක්කට. කලපු පක්ෂීන්, රළ පැදීම හා පාසිකුඩා බලන්න.|திருகோணமலையிலிருந்து அறுகம் குடா வரை பறவைகள், அலைச்சறுக்கு மற்றும் பாசிக்குடா.|Von Trincomalee nach Arugam Bay mit Lagunenvögeln, Surfen und Pasikuda.|De Trincomalee à Arugam Bay entre oiseaux, surf et baignade à Pasikuda.",
    tags: [4, 3],
    route: [20, 21, 19, 23, 19],
    days: [
      stop(20),
      stop(21),
      longRoad(19),
      stop(19),
      stop(23, 19),
      day(19, places[19][5]),
    ],
  },
];

export const tours = [
  {
    slug: "galle-on-foot",
    title:
      "Galle on Foot and by the Sea|ගාලු කොටුව හා මුහුදු වෙරළ|நடையிலும் கடலோரமும் காலி|Galle zu Fuß und am Meer|Galle à pied et en bord de mer",
    intro:
      "A morning among old gateways and a barefoot afternoon in Unawatuna.|පැරණි දොරටු අතර උදෑසනක් හා උණවටුනේ සන්ධ්‍යාවක්.|பழைய வாயில்களில் ஒரு காலையும் உணவட்டுனையில் ஒரு மாலையும்.|Morgens alte Stadttore, nachmittags barfuß in Unawatuna.|Les portes du fort le matin et les pieds dans le sable à Unawatuna l’après-midi.",
    photo: 32,
    tags: [2, 4, 0],
    route: [0, 6, 0],
    days: [
      day(
        0,
        "Meet in Galle. Walk to the lighthouse before lunch, drive to Unawatuna for a beach break and return to Galle.|ගාල්ලෙන් පිටත් වී ප්‍රදීපාගාරයට පයින් යන්න. දිවා ආහාරයෙන් පසු උණවටුනේ විවේක ගෙන ගාල්ලට එන්න.|காலியில் சந்தித்து கலங்கரை விளக்கத்துக்கு நடக்கவும். உணவுக்குப் பின் உணவட்டுனையில் ஓய்வெடுத்து காலி திரும்பவும்.|Treffen in Galle und Spaziergang zum Leuchtturm. Nach dem Mittagessen Strandpause in Unawatuna und zurück nach Galle.|Rendez-vous à Galle. Marchez jusqu’au phare, déjeunez, profitez de la plage à Unawatuna et rentrez à Galle.",
      ),
    ],
  },
  {
    slug: "south-coast-weekend",
    title:
      "A Slow South Coast Weekend|දකුණු වෙරළේ සති අන්තයක්|தென் கரையில் ஒரு வார இறுதி|Wochenende an der Südküste|Week-end sur la côte sud",
    intro:
      "Spend a night by the surf with time for two different bays.|බොකු දෙකක් බලමින් රළ අසල රැයක් ගෙවන්න.|இரு வளைகுடாக்களையும் கண்டு கடலருகே ஓரிரவு தங்குங்கள்.|Eine Nacht am Meer mit Zeit für zwei Buchten.|Une nuit près des vagues et le temps de découvrir deux baies.",
    photo: 4,
    tags: [0, 4],
    route: [0, 7, 4, 0],
    days: [
      day(
        7,
        "Leave Galle after breakfast. Watch the boats at Weligama before sunset in Mirissa.|ගාල්ලෙන් උදෑසන පිටත්ව වැලිගම ඔරු බලා මිරිස්සට යන්න.|காலியிலிருந்து காலை புறப்பட்டு வெலிகம படகுகளைப் பார்த்து மிரிசை செல்லவும்.|Nach dem Frühstück ab Galle zu den Booten in Weligama. Sonnenuntergang in Mirissa.|Quittez Galle après le petit déjeuner. Voyez les bateaux de Weligama puis le coucher de soleil à Mirissa.",
        4,
      ),
      day(
        0,
        "Linger over a Mirissa beach breakfast. Return to Galle after lunch.|මිරිස්සේ වෙරළ අසල උදෑසන ගත කර දිවා ආහාරයෙන් පසු ගාල්ලට එන්න.|மிரிசை கரையில் காலையைச் செலவிட்டு மதிய உணவின் பின் காலி திரும்பவும்.|Frühstück am Strand von Mirissa. Nach dem Mittagessen zurück nach Galle.|Prenez le temps de déjeuner sur la plage de Mirissa. Retour à Galle dans l’après-midi.",
      ),
    ],
  },
  {
    slug: "southern-plains",
    title:
      "Elephants and the Southern Plains|අලි සහ දකුණු තැනිතලා|யானைகளும் தென் சமவெளிகளும்|Elefanten im Süden|Les éléphants des plaines du sud",
    intro:
      "Pair the open grasslands of Udawalawe with a night by the waves.|උඩවලව තණබිම් සහ මුහුදු රළ අසල රැයක්.|உடவளவை புல்வெளியும் அலைகளருகே ஓரிரவும்.|Auf die Graslandschaft von Udawalawe folgt eine Nacht am Meer.|Après les plaines d’Udawalawe, passez une nuit en bord de mer.",
    photo: 8,
    tags: [3, 1, 4],
    route: [0, 8, 9, 0],
    days: [
      plains,
      day(
        9,
        "Keep the morning free as a wildlife backup. Head to Tangalle for a sunset walk.|උදෑසන සෆාරියකට ඉඩ තබා තංගල්ලේ සවස ඇවිදින්න.|காலையை மாற்றுச் சஃபாரிக்கு ஒதுக்கி தங்காலையில் மாலை நடக்கவும்.|Halten Sie den Morgen für eine mögliche Safari frei. Abendspaziergang in Tangalle.|Gardez le matin pour un éventuel safari. Promenade au crépuscule à Tangalle.",
      ),
      fort,
    ],
  },
  {
    slug: "tea-country",
    title:
      "Tea Country by Road|තේ කඳු අතර ගමනක්|தேயிலை மலைகள் வழியே|Durch das Teeland|Les routes du thé",
    intro:
      "A winding journey from Kandy Lake to the footpaths above Ella.|මහනුවර වැවේ සිට ඇල්ල කඳු මං දක්වා.|கண்டி ஏரியிலிருந்து எல்ல மலைப் பாதைகள் வரை.|Vom Kandy-See auf kurvigen Straßen zu den Pfaden von Ella.|Du lac de Kandy aux sentiers d’Ella en passant par les lacets des montagnes.",
    photo: 10,
    tags: [5, 0, 2],
    route: [3, 10, 2],
    days: [
      lake,
      tea,
      bridge,
      day(
        2,
        "Choose a short morning hike or a café in the mist. Finish in Ella town.|කෙටි පා ගමනක් හෝ කෝපි කඩයක් තෝරා ඇල්ලෙන් නිම කරන්න.|சிறு நடை அல்லது காப்பியுடன் எல்ல நகரில் முடிக்கவும்.|Kurze Wanderung oder Café im Nebel. Ende in Ella.|Petite marche ou café dans la brume. Fin du voyage à Ella.",
      ),
    ],
  },
  {
    slug: "rock-and-ruins",
    title:
      "Rock Fortresses and Ancient Cities|පර්වත බලකොටු හා පුරාණ නගර|பாறைக் கோட்டைகளும் பழைய நகரங்களும்|Felsenfestungen und Königsstädte|Forteresses et cités anciennes",
    intro:
      "Use one base for three nights between cave shrines and stone carvings.|ලෙන් හා කැටයම් අතර එක තැනක රැය තුනක්.|குகைகளுக்கும் சிற்பங்களுக்கும் நடுவே ஒரே இடத்தில் மூன்று இரவுகள்.|Drei Nächte am selben Ort zwischen Höhlentempeln und Steinreliefs.|Trois nuits au même endroit entre grottes et sculptures sur pierre.",
    photo: 1,
    tags: [2],
    route: [11, 12, 1, 13, 1, 3],
    days: [
      arrival,
      day(
        12,
        "Drive inland with a lunch break. See the cave paintings before continuing to Sigiriya.|දිවා විවේකයක් ගෙන ලෙන් චිත්‍ර බලා සීගිරියට යන්න.|மதிய ஓய்வுடன் குகை ஓவியங்களைப் பார்த்து சிகிரியா செல்லவும்.|Ins Landesinnere mit Mittagspause. Vor der Weiterfahrt nach Sigiriya Höhlenmalereien besuchen.|Route vers l’intérieur avec pause déjeuner. Visitez les grottes peintes avant de gagner Sigiriya.",
        1,
      ),
      rock,
      day(
        13,
        "Visit Polonnaruwa’s stone shrines in stages. Return to Sigiriya after lunch.|පොළොන්නරුවේ ගල් විහාර බලා දිවා ආහාරයෙන් පසු සීගිරියට එන්න.|பொலன்னறுவை கற் கோயில்களைப் பார்த்து மதியத்தின் பின் சிகிரியா திரும்பவும்.|Etappenweise zu den Steinheiligtümern von Polonnaruwa. Nach dem Mittagessen zurück nach Sigiriya.|Visitez les sanctuaires de Polonnaruwa en plusieurs étapes. Retour à Sigiriya après déjeuner.",
        1,
      ),
      lake,
    ],
  },
  {
    slug: "hills-to-ocean",
    title:
      "From the Hills to the Indian Ocean|කඳුකරයෙන් ඉන්දියන් සාගරයට|மலையிலிருந்து இந்து சமுத்திரம் வரை|Vom Bergland zum Indischen Ozean|Des montagnes à l’océan Indien",
    intro:
      "Start by Kandy Lake, cross the hills and slow down on the coast.|මහනුවර වැවෙන් පටන් ගෙන කඳු පසුකර වෙරළේ විවේක ගන්න.|கண்டி ஏரியில் தொடங்கி மலை கடந்து கரையில் ஓய்வெடுங்கள்.|Vom Kandy-See über die Berge zur ruhigen Küste.|Du lac de Kandy, traversez les montagnes et ralentissez sur la côte.",
    photo: 33,
    tags: [5, 3, 4],
    route: [3, 2, 5, 4, 0],
    days: [
      lake,
      bridge,
      day(
        2,
        "Keep a full day in Ella for a valley walk and a slow lunch.|ඇල්ල නිම්නයේ ඇවිදීමට හා ආහාරයට දවසක් තබන්න.|எல்ல பள்ளத்தாக்கு நடைக்கும் உணவிற்கும் ஒரு நாள் விடுங்கள்.|Ein ganzer Tag in Ella für eine Talwanderung und ein ausgedehntes Mittagessen.|Une journée à Ella pour marcher dans la vallée et déjeuner tranquillement.",
      ),
      day(
        5,
        "Descend to Tissamaharama. Request an evening drive in Yala if access allows.|තිස්සමහාරාමයට බැස හැකි නම් යාල සවස සෆාරියක් ඉල්ලන්න.|திஸ்ஸமகாராமை சென்று முடிந்தால் யால மாலை சஃபாரி கோரவும்.|Hinab nach Tissamaharama. Bei freiem Zugang Abendsafari in Yala anfragen.|Descendez à Tissamaharama. Demandez un safari en soirée à Yala si l’accès est possible.",
      ),
      day(
        4,
        "Break the coastal drive for a seafood lunch. Reach Mirissa before dusk.|මුහුදු ආහාර විවේකයක් ගෙන අඳුරට පෙර මිරිස්සට යන්න.|கடலுணவு இடைவேளையுடன் மாலைக்குள் மிரிசை சேரவும்.|Mittagspause mit Meeresfrüchten an der Küste. Vor der Dämmerung nach Mirissa.|Pause fruits de mer sur la côte. Rejoignez Mirissa avant la nuit.",
      ),
      fort,
    ],
  },
  {
    slug: "family-journey",
    title:
      "A Family Journey through Sri Lanka|පවුලේ ලංකා සංචාරය|இலங்கையில் குடும்பப் பயணம்|Sri Lanka mit der Familie|Le Sri Lanka en famille",
    intro:
      "Two-night stops leave room for naps, lake walks and beach games.|රැය දෙක බැගින් නවතිමින් විවේකයට හා සෙල්ලමට ඉඩ තබන්න.|இரண்டு இரவு தங்கல்களால் ஓய்வுக்கும் விளையாட்டிற்கும் நேரம் கிடைக்கும்.|Zwei Nächte pro Etappe lassen Zeit für Pausen, Spaziergänge und Strandspiele.|Des étapes de deux nuits laissent du temps pour les siestes, le lac et la plage.",
    photo: 15,
    tags: [1, 2, 4],
    route: [11, 14, 3, 15],
    days: [
      arrival,
      day(
        14,
        "Travel to Habarana with snack stops. Keep the evening free.|අතරමග කෙටි ආහාර ගෙන හබරණට යන්න. සවස විවේක ගන්න.|சிற்றுண்டி இடைவெளிகளுடன் ஹபரணை சென்று மாலை ஓய்வெடுக்கவும்.|Nach Habarana mit Imbisspausen. Der Abend bleibt frei.|Route vers Habarana avec pauses goûter. Soirée libre.",
      ),
      day(
        14,
        "Take a short guided lakeside walk, then a long rest.|මඟපෙන්වන්නෙකු සමඟ වැව අසල ඇවිද විවේක ගන්න.|வழிகாட்டியுடன் ஏரிக்கரையில் நடந்து ஓய்வெடுக்கவும்.|Kurzer geführter Spaziergang am See, dann ausruhen.|Courte promenade guidée au lac, puis longue pause.",
      ),
      lake,
      day(
        3,
        "Let the children set the pace at Peradeniya gardens. Return for a quiet afternoon.|දරුවන් සමඟ පේරාදෙණිය උයනේ ඇවිද සවස විවේක ගන්න.|குழந்தைகளுடன் பேராதனை பூங்காவில் நடந்து மாலை ஓய்வெடுக்கவும்.|Im Tempo der Kinder durch die Gärten von Peradeniya. Ruhiger Nachmittag.|Visitez les jardins de Peradeniya au rythme des enfants. Après-midi de repos.",
      ),
      day(
        15,
        "Leave early for the longest drive. Stop for lunch before reaching Bentota.|දිගම ගමන උදෙන් අරඹා බෙන්තොටට පෙර දිවා ආහාරය ගන්න.|நீண்ட பயணத்துக்கு அதிகாலை கிளம்பி பெந்தோட்டைக்கு முன் உணவு அருந்தவும்.|Früh zur längsten Etappe aufbrechen. Mittagspause vor Bentota.|Partez tôt pour le trajet le plus long. Pause déjeuner avant Bentota.",
      ),
      day(
        15,
        "Spend the morning on the sand and finish in Bentota.|වැල්ලේ උදෑසන ගත කර බෙන්තොටින් නිම කරන්න.|மணலில் காலையைக் கழித்து பெந்தோட்டையில் முடிக்கவும்.|Vormittag am Strand und Abschluss in Bentota.|Matinée sur le sable et fin du séjour à Bentota.",
      ),
    ],
  },
  {
    slug: "ruins-to-coast",
    title:
      "Ancient Ruins to the South Coast|පුරාණ නටබුන් සිට දකුණු වෙරළට|பண்டைய இடிபாடுகள் முதல் தென் கரை வரை|Von Ruinen zur Südküste|Des cités anciennes à la côte sud",
    intro:
      "Ten days of sacred cities, tea roads and wildlife, finishing in Galle.|පූජා නගර, තේ වතු හා වන සතුන් අතර දින දහයක් ගාල්ලෙන් අවසන් වේ.|புனித நகரங்கள், தேயிலை, வனவிலங்குகளுடன் பத்து நாட்கள் காலியில் முடியும்.|Zehn Tage zwischen heiligen Städten, Teefeldern und Tierwelt bis nach Galle.|Dix jours entre cités sacrées, plantations de thé et faune, jusqu’à Galle.",
    photo: 16,
    tags: [2, 3, 5],
    route: [11, 16, 1, 3, 10, 2, 8, 0],
    days: [
      arrival,
      day(
        16,
        "Drive north with a meal stop. See Ruwanwelisaya in softer evening light.|ආහාර විවේකයක් සමඟ උතුරට ගොස් සවස රුවන්වැලිසෑය බලන්න.|உணவு இடைவேளையுடன் வடக்கே சென்று மாலையில் ருவன்வெலிசாய காணவும்.|Fahrt nach Norden mit Essenspause. Ruwanwelisaya im Abendlicht.|Route vers le nord avec pause repas. Découvrez Ruwanwelisaya au soleil couchant.",
      ),
      day(
        1,
        "Visit Sri Maha Bodhi before driving to Sigiriya for a rest.|ශ්‍රී මහා බෝධිය වැඳ සීගිරියට ගොස් විවේක ගන්න.|ஸ்ரீ மகா போதியை தரிசித்து சிகிரியா சென்று ஓய்வெடுக்கவும்.|Sri Maha Bodhi besuchen und in Sigiriya ausruhen.|Visitez Sri Maha Bodhi puis reposez-vous à Sigiriya.",
      ),
      rock,
      lake,
      tea,
      bridge,
      day(
        2,
        "Reserve a second morning for the hills if mist hid the views.|මීදුම තිබුණොත් දෙවැනි උදෑසන කඳු බැලීමට තබන්න.|மூடுபனி இருந்தால் மலைக்கு இரண்டாம் காலையை ஒதுக்கவும்.|Bei Nebel nutzen Sie den zweiten Morgen für die Bergblicke.|Gardez un deuxième matin en cas de brume sur les montagnes.",
      ),
      plains,
      fort,
    ],
  },
  ...additions,
];
export type Tour = (typeof tours)[number];
export function duration(l: Locale, n: number) {
  if (l === "fr" || l === "de") {
    const unit =
      l === "de"
        ? ["Tag", "Tage", "Nacht", "Nächte"]
        : ["jour", "jours", "nuit", "nuits"];
    return (
      n +
      " " +
      unit[n === 1 ? 0 : 1] +
      (n === 1 ? "" : " / " + (n - 1) + " " + unit[n === 2 ? 2 : 3])
    );
  }
  return l === "en"
    ? n === 1
      ? "1 day"
      : n + " days / " + (n - 1) + (n === 2 ? " night" : " nights")
    : l === "si"
      ? "දින " + n + (n === 1 ? "" : " / රැය " + (n - 1))
      : n + " நாள்" + (n === 1 ? "" : " / " + (n - 1) + " இரவு");
}
