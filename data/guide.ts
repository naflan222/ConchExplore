import { places } from "./places";
import { business as b, Locale, t, money } from "./config";
export const subjects = [
  "White lighthouse on the ramparts|පවුරේ සුදු ප්‍රදීපාගාරය|மதிலின் வெண்கலங்கரை விளக்கம்|Weißer Leuchtturm auf der Stadtmauer|Phare blanc sur les remparts",
  "Rock fortress above the forest|වනයට ඉහළ බලකොටුව|வனத்தின் மேல் பாறைக் கோட்டை|Felsenfestung über dem Wald|Forteresse au-dessus de la forêt",
  "Blue train on the Nine Arch Bridge|ආරුක්කු පාලමේ නිල් දුම්රිය|பாலத்தில் நீல ரயில்|Blauer Zug auf der Neunbogenbrücke|Train bleu sur le pont aux neuf arches",
  "Temple of the Tooth by the lake|වැව අසල දළදා මාලිගාව|ஏரிக்கரையில் தலதா மாளிகை|Zahntempel am See|Temple de la Dent au bord du lac",
  "Sunset over the palm-lined beach|වෙරළේ හිරු බැසීම|தென்னை சூழ்ந்த கரையில் மாலை|Sonnenuntergang am Palmenstrand|Coucher de soleil sur la plage",
  "Elephant beside a waterhole|දිය අසල අලියා|நீரருகே யானை|Elefant am Wasserloch|Éléphant au point d’eau",
  "Snorkeller in the bay|බොක්කේ පිහිනන්නෙක්|வளைகுடாவில் நீச்சல்|Schnorchler in der Bucht|Plongeur dans la baie",
  "Fishing boats on the sand|වැල්ලේ ධීවර ඔරු|மணலில் மீன்பிடிப் படகுகள்|Fischerboote im Sand|Barques sur le sable",
  "Elephant family by the reservoir|වැව අසල අලි පවුල|நீர்த்தேக்கத்தில் யானைக் குடும்பம்|Elefantenfamilie am Stausee|Famille d’éléphants au réservoir",
  "Surf on the rocky coast|ගල් වෙරළේ රළ|பாறைக் கரை அலைகள்|Brandung an den Felsen|Vagues sur les rochers",
  "Tea estates in the mist|මීදුමේ තේ වතු|பனியில் தேயிலைத் தோட்டங்கள்|Teeplantagen im Nebel|Théiers dans la brume",
  "Boats on the lagoon|කලපුවේ බෝට්ටු|களப்பில் படகுகள்|Boote auf der Lagune|Bateaux sur la lagune",
  "Cave temple under the rock|පර්වතය යට ලෙන් විහාරය|பாறையின் கீழ் குகைக் கோயில்|Höhlentempel unter dem Fels|Temple sous le rocher",
  "Carved steps at the Vatadage|වටදාගෙයි පඩි|வட்டதாகை படிகள்|Stufen am Vatadage|Marches du Vatadage",
  "Lilies on the lake|වැවේ මල්|ஏரியில் அல்லிகள்|Seerosen|Nénuphars sur le lac",
  "River mouth and beach from above|ගං මෝය හා වෙරළ|ஆற்று முகமும் கரையும்|Flussmündung und Strand von oben|Embouchure et plage vues du ciel",
  "White Ruwanwelisaya stupa|සුදු රුවන්වැලිසෑය|ருவன்வெலிசாய வெண் தூபி|Weißer Stupa Ruwanwelisaya|Stupa blanc de Ruwanwelisaya",
  "Galle Face skyline|ගාලු මුවදොර ගොඩනැගිලි|காலிமுகக் கட்டிடங்கள்|Skyline am Galle Face Green|Immeubles de Galle Face",
  "Fish on a coral reef|කොරල් පරයේ මසුන්|பவளத்தில் மீன்கள்|Fische am Riff|Poissons du récif",
  "Surfer riding a wave|රළ පදින්නෙක්|அலைச்சறுக்கு|Surfer in einer Welle|Surfeur sur une vague",
  "Temple on the headland|තුඩුවේ කෝවිල|பாறையில் கோயில்|Tempel auf dem Kap|Temple sur le promontoire",
  "Shallow bay and white sand|නොගැඹුරු බොක්ක|ஆழமற்ற வளைகுடா|Flache Sandbucht|Baie peu profonde",
  "Fort walls by the moat|දිය අගල සහ පවුර|அகழியும் மதிலும்|Mauer am Festungsgraben|Remparts et douves",
  "Painted stork in the shallows|දිය අසල කොක්කු|நீரில் மஞ்சள் மூக்கு நாரை|Buntstorch im Wasser|Tantale indien dans l’eau",
  "Grassland trail and cloud forest|තණබිම් මාර්ගය|புல்வெளிப் பாதை|Pfad am Nebelwald|Sentier et forêt de nuages",
  "Pilgrim lights on the mountain|කන්දේ වන්දනා පහන්|மலையில் விளக்குகள்|Pilgerlichter am Berg|Lumières du pèlerinage",
  "Stone viaduct among tea fields|තේ වතු අතර පාලම|தேயிலை நடுவே பாலம்|Viadukt zwischen Teefeldern|Viaduc entre les théiers",
  "Rainforest footpath|වැසි වනයේ මඟ|மழைக்காட்டுப் பாதை|Regenwaldpfad|Sentier forestier",
  "Elephants in the Maha Oya|මා ඔයේ අලි|ஆற்றில் யானைகள்|Elefanten im Maha Oya|Éléphants dans la Maha Oya",
  "Herd by the lake at sunset|සවස වැව අසල අලි|மாலையில் யானைக் கூட்டம்|Herde im Abendlicht|Troupeau au crépuscule",
  "Kitesurfer and sand spit|කලපුවේ සරුංගල් ක්‍රීඩාව|களப்பில் பட்டச்சறுக்கு|Kitesurfer und Sandbank|Kitesurf et banc de sable",
  "Visitor on the walls of Galle Fort|ගාලු පවුරේ සංචාරකයෙක්|காலி மதிலில் பயணி|Reisende auf der Mauer von Galle|Voyageuse sur les remparts de Galle",
  "Tuk-tuk in a lane of Galle Fort|ගාලු කොටුවේ ත්‍රිරෝද රථයක්|காலியில் முச்சக்கர வண்டி|Tuk-Tuk in Galle|Tuk-tuk à Galle",
  "Blue train in the highlands|උඩරට දුම්රිය|மலை ரயில்|Blauer Zug im Hochland|Train bleu en montagne",
  "Aerial view of Sri Lanka’s south coast|ලංකාවේ දකුණු වෙරළ ඉහළින්|இலங்கை தென் கரையின் வான்காட்சி|Sri Lankas Südküste von oben|Vue aérienne de la côte sud du Sri Lanka",
];
export function alt(l: Locale, i: number) {
  return (places[i] ? t(l, places[i][1]) + " — " : "") + t(l, subjects[i]);
}
export const visits = [
  "For a shorter loop, turn from the lighthouse towards the Old Dutch Hospital and return along Hospital Street. Agree on a meeting point inside the walls.|කෙටි ගමනකට ප්‍රදීපාගාරයේ සිට පැරණි ලන්දේසි රෝහල දෙසට ගොස් රෝහල් වීදියෙන් එන්න. හමුවන තැන කලින් තෝරන්න.|சிறிய நடைக்கு கலங்கரை விளக்கிலிருந்து பழைய ஒல்லாந்தர் மருத்துவமனைக்குச் சென்று மருத்துவமனை வீதி வழியே திரும்புங்கள். சந்திக்கும் இடத்தை முடிவு செய்யுங்கள்.|Für eine kurze Runde vom Leuchtturm zum alten niederländischen Krankenhaus und über die Hospital Street zurückgehen. Treffpunkt innerhalb der Mauern vereinbaren.|Pour une boucle courte, allez du phare à l’ancien hôpital néerlandais et revenez par Hospital Street. Fixez un rendez-vous dans le fort.",
  "The lion paws mark the last steep section, not the summit. Decide here whether everyone wants to tackle the exposed stairs. Leave time for the boulder gardens on the way out.|සිංහ පාද ළඟින් අවසන් තද නැගීම ඇරඹේ. ඉහළට යනවාද තීරණය කර ආපසු එන විට ගල් උයන බලන්න.|சிங்கப் பாதங்களிலிருந்து கடைசி செங்குத்தான படிகள் தொடங்கும். அங்கு மேலே செல்வதா என முடிவு செய்யலாம். திரும்பும் வழியில் பாறைத் தோட்டத்தைப் பாருங்கள்.|An den Löwenpranken beginnt erst die letzte steile Treppe. Hier entscheiden, wer weiter hinauf möchte. Auf dem Rückweg Zeit für die Felsgärten lassen.|Les pattes du lion marquent le début du dernier escalier à découvert. Décidez à cet endroit qui veut continuer. Gardez du temps pour les jardins de rochers au retour.",
  "Both the bridge paths and Little Adam’s Peak start on the Passara Road side of town. Combine them on foot if the paths are dry. Ella Rock needs its own longer walking window.|ආරුක්කු පාලම හා පුංචි ශ්‍රී පාදය පස්සර පාර දෙසින් බලන්න පුළුවන්. මංපෙත් වියළි නම් පයින් යන්න. ඇල්ල ගලට වෙනම කාලයක් තබන්න.|பாலமும் சின்ன சிவனொளிபாத மலையும் பசறை வீதி பக்கம் உள்ளன. பாதை உலர்ந்தால் இரண்டுக்கும் நடந்து செல்லலாம். எல்ல ரொக்கிற்கு தனி நேரம் ஒதுக்குங்கள்.|Brücke und Little Adam’s Peak liegen auf der Seite der Passara Road. Bei trockenen Wegen lässt sich beides verbinden. Für den Ella Rock einen längeren eigenen Ausflug planen.|Le pont et Little Adam’s Peak se rejoignent du côté de Passara Road. Combinez-les à pied par temps sec. Réservez une autre randonnée, plus longue, à Ella Rock.",
  "If you are arriving from Colombo, stop at Peradeniya’s botanical gardens before entering central Kandy. Allow an extra half day for the river paths and orchid collection.|කොළඹ සිට එන විට නගරයට පෙර පේරාදෙණිය උයනට එන්න. ගඟ අසල මංපෙත් හා ඕකිඩ් සඳහා තවත් දින භාගයක් ගන්න.|கொழும்பிலிருந்து வந்தால் கண்டிக்குள் செல்லும் முன் பேராதனைப் பூங்காவில் நிற்கலாம். ஆற்றோரப் பாதைக்கும் ஒற்கிட் சேகரிப்புக்கும் அரை நாள் கூடுதலாக ஒதுக்குங்கள்.|Aus Colombo kommend zuerst den botanischen Garten in Peradeniya besuchen. Für Flusswege und Orchideen einen zusätzlichen halben Tag einplanen.|Depuis Colombo, arrêtez-vous au jardin botanique de Peradeniya avant le centre. Ajoutez une demi-journée pour les allées au bord du fleuve et les orchidées.",
  "Parrot Rock is separated from the beach by a tidal crossing. Enjoy the view from the sand if waves are washing over the approach. A harbour excursion requires a separate morning.|ගිරා ගලට යන මඟ රළින් වැසී ඇත්නම් වෙරළේ සිට බලන්න. වරායෙන් යන චාරිකාවකට වෙනම උදෑසනක් තබන්න.|பரோட் ரொக் செல்லும் பாதையை அலை மூடினால் கரையிலிருந்தே பாருங்கள். துறைமுகப் பயணத்துக்குத் தனி காலை ஒதுக்குங்கள்.|Der Zugang zum Parrot Rock ist gezeitenabhängig. Bei überspültem Weg am Strand bleiben. Für eine Bootsfahrt vom Hafen einen eigenen Vormittag reservieren.|La marée coupe parfois l’accès à Parrot Rock. Si les vagues couvrent le passage, restez sur le sable. Gardez une matinée distincte pour une sortie du port.",
  "Ask which block your permit covers before agreeing to a pickup. A Palatupana start and a Katagamuwa start require different drives. Look for crocodiles on exposed banks between bird stops.|බලපත්‍රයට අදාළ කලාපය අහන්න. පලටුපාන හා කටගමුව පිවිසුම්වලට මාර්ග වෙනස්. ඉවුරු මත කිඹුලන් ද බලන්න.|அனுமதி எந்தப் பகுதிக்கு எனக் கேளுங்கள். பலட்டுபான, கட்டகமுவ நுழைவாயில்களுக்கு வழிகள் வேறு. கரைகளில் முதலைகளைக் கவனியுங்கள்.|Vor der Abholung den gebuchten Block klären. Palatupana und Katagamuwa haben verschiedene Zufahrten. An offenen Ufern nach Krokodilen Ausschau halten.|Vérifiez le secteur du permis avant le départ. Palatupana et Katagamuwa ont des accès différents. Cherchez les crocodiles sur les berges dégagées.",
  "For a view back towards Galle, set aside a separate stop at the Japanese Peace Pagoda on Rumassala. Bring something to cover your beachwear at the shrine.|ගාල්ල දෙස බලන්න රූමස්සල ජපන් සාම චෛත්‍යයට යන්න. ආගමික ස්ථානයට සුදුසු ඇඳුමක් ගන්න.|காலியைப் பார்க்க ருமஸ்ஸல ஜப்பானிய சமாதானத் தூபிக்கு நேரம் ஒதுக்குங்கள். நீச்சலுடைக்கு மேல் அணிய ஆடை எடுங்கள்.|Für den Blick nach Galle einen Halt an der japanischen Friedenspagode auf Rumassala einplanen. Am Heiligtum die Badekleidung bedecken.|Pour la vue sur Galle, faites une halte à la pagode japonaise de la Paix sur Rumassala. Prévoyez de quoi couvrir votre tenue de plage.",
  "Use Taprobane Island as a landmark when arranging a pickup on the long beachfront. The island is private. The beach offers a clear view without a crossing.|දිගු වෙරළේ හමුවීමට තැප්‍රොබේන් දූපත සලකුණක් කරගන්න. එය පෞද්ගලික නිසා වෙරළේ සිට බලන්න.|சந்திப்புக்கு தப்ரோபேன் தீவை அடையாளமாகப் பயன்படுத்துங்கள். தனியார் தீவை கரையிலிருந்தே பார்க்கலாம்.|Die private Insel Taprobane ist ein guter Orientierungspunkt für die Abholung am langen Strand. Der Blick vom Ufer genügt.|Prenez l’île de Taprobane comme repère pour retrouver votre chauffeur sur la longue plage. L’île est privée et se voit bien depuis le rivage.",
  "The Elephant Transit Home has a separate entrance and visiting schedule. If you include it, check viewing arrangements before choosing a morning or afternoon park drive.|ඇත් අතුරු සෙවණට වෙනම පිවිසුමක් හා වේලාවන් තිබේ. සෆාරිය වෙන් කිරීමට පෙර ඒවා බලන්න.|யானைகள் இடைத்தங்கல் இல்லத்துக்கு தனி நுழைவாயிலும் நேரமும் உண்டு. சவாரி நேரத்தைத் தேர்வதற்கு முன் விசாரியுங்கள்.|Das Elephant Transit Home hat einen eigenen Eingang und Besuchszeiten. Diese vor der Wahl einer Morgen- oder Nachmittagssafari prüfen.|L’Elephant Transit Home a son entrée et ses horaires propres. Vérifiez les conditions de visite avant de choisir le matin ou l’après-midi pour le parc.",
  "For birdwatching, choose a quiet paddle on the Rekawa Lagoon instead of another beach stop. Confirm the launch point in advance. The lagoon and the turtle beach have different access points.|කුරුල්ලන් බලන්න රැකව කලපුවේ ඔරු ගමනක් තෝරන්න. කැස්බෑ වෙරළට හා කලපුවට පිවිසුම් වෙනස් නිසා හමුවන තැන අහන්න.|பறவைகளுக்காக ரெக்கவ களப்பில் படகு செல்லலாம். ஆமை கடற்கரைக்கும் களப்புக்கும் வழிகள் வேறு. படகு ஏறும் இடத்தை உறுதிப்படுத்துங்கள்.|Für Vogelbeobachtungen eine ruhige Paddeltour auf der Lagune von Rekawa wählen. Einstieg vorher klären, der Zugang zum Schildkrötenstrand ist ein anderer.|Pour observer les oiseaux, pagayez sur la lagune de Rekawa. Confirmez le lieu de départ, différent de l’accès à la plage des tortues.",
  "Ask whether the tea factory will be processing leaves on your date. If the machinery is idle, opt for a garden walk at Hakgala on the road towards Welimada.|තේ කම්හල ක්‍රියා කරන දිනයක්ද අහන්න. නැත්නම් වැලිමඩ පාරේ හක්ගල උයනේ ඇවිදින්න.|தேயிலை ஆலை இயங்குமா என்று கேளுங்கள். இல்லாவிட்டால் வெலிமடை வீதியில் ஹக்கல பூங்காவில் நடக்கலாம்.|Erkundigen Sie sich, ob die Teefabrik an Ihrem Besuchstag Blätter verarbeitet. Sonst bietet sich der Garten von Hakgala an der Straße nach Welimada an.|Demandez si la fabrique traitera des feuilles ce jour-là. À défaut, promenez-vous dans le jardin de Hakgala sur la route de Welimada.",
  "The fish market is an early stop near the old fort. Walk around the edge of the unloading area and leave room for carts. The hotel strip lies farther north.|පැරණි බලකොටුව අසල මාළු වෙළඳපොළට උදෙන් යන්න. කරත්තවලට ඉඩ දී අයිනෙන් යන්න. හෝටල් ඇත්තේ තව උතුරටයි.|பழைய கோட்டை அருகே மீன் சந்தைக்கு அதிகாலையில் செல்லுங்கள். வண்டிகளுக்கு இடம்விட்டு ஓரமாக நடங்கள். விடுதிகள் வடக்கே உள்ளன.|Den Fischmarkt am alten Fort früh besuchen. Am Rand bleiben und Platz für die Karren lassen. Die Strandhotels liegen weiter nördlich.|Rendez-vous tôt au marché aux poissons près du vieux fort. Laissez passer les chariots de débarquement. Les hôtels de plage sont plus au nord.",
  "The golden statue at road level and the caves uphill are separate stops. Check the ticket office location before climbing. Inside, give your eyes time to adjust to the painted ceilings.|පාර අසල රන් පිළිමය හා කන්දේ ලෙන් වෙනමයි. නගින්න පෙර ප්‍රවේශපත් කවුළුව සොයන්න. අඳුරට ඇස් හුරු වූ විට සිවිලිමේ සිතුවම් බලන්න.|வீதியிலுள்ள பொற்சிலையும் மேலேயுள்ள குகைகளும் தனித்தனி. ஏறும் முன் சீட்டிடம் கேளுங்கள். கண்கள் இருளுக்குப் பழகியபின் கூரை ஓவியங்களைப் பாருங்கள்.|Goldene Statue an der Straße und Höhlen am Hang sind zwei Stationen. Vor dem Aufstieg die Kasse suchen. Für die Deckenbilder die Augen ans Dunkel gewöhnen lassen.|La statue dorée au bord de la route et les grottes en hauteur sont deux arrêts distincts. Repérez la billetterie avant la montée. Laissez vos yeux s’adapter pour voir les plafonds peints.",
  "The ancient city spreads along a north–south road. Start with the palace ruins and move north to the stone Buddhas. Agree where to meet your driver after each walk.|මාලිගා නටබුන්වලින් පටන් ගෙන උතුරට ගල් විහාරය දක්වා යන්න. සෑම නැවතුමකදීම රියදුරු හමුවන තැන එකඟ වන්න.|அரண்மனை இடிபாடுகளில் தொடங்கி வடக்கே கல் புத்தர் சிலைகளை நோக்கிச் செல்லுங்கள். ஒவ்வொரு நடைக்குப் பின்பும் சாரதியைச் சந்திக்கும் இடத்தைப் பேசுங்கள்.|Die Stadt erstreckt sich von Süden nach Norden. Beim Palast beginnen und zu den Buddhafiguren nach Norden fahren. Nach jedem Rundgang einen Treffpunkt vereinbaren.|La ville suit un axe nord-sud. Commencez par le palais puis remontez vers les bouddhas de pierre. Convenez d’un point de rencontre après chaque promenade.",
  "If you have only one dawn here, choose between the Sigiriya climb and a park drive. Ask which nearby reserve is suitable that week before buying a safari ticket.|එක උදෑසනක් ඇත්නම් සීගිරිය හෝ සෆාරිය තෝරන්න. ප්‍රවේශපත් ගන්න පෙර ඒ සතියේ සුදුසු වනෝද්‍යානය අහන්න.|ஒரு காலை மட்டுமே இருந்தால் சிகிரியா அல்லது சவாரியைத் தேர்ந்தெடுங்கள். அந்த வாரத்துக்கு ஏற்ற பூங்காவை சீட்டு வாங்குமுன் கேளுங்கள்.|Bei nur einem Morgen zwischen Sigiriya und einer Safari wählen. Vor dem Ticketkauf nachfragen, welcher Park sich in dieser Woche anbietet.|Avec une seule matinée, choisissez entre Sigiriya et un safari. Renseignez-vous sur les conditions dans les réserves voisines avant de prendre vos billets.",
  "Ask for a river route that spends time beside the mangroves. If you prefer to stay on land, arrange a visit to Lunuganga rather than arriving without a garden booking.|කඩොලාන ළඟ කාලය ගත කරන ගඟේ ගමනක් ඉල්ලන්න. ගොඩබිමට කැමති නම් ලුණුගඟ උයන කලින් වෙන් කරගන්න.|கண்டல் மரங்கள் அருகே நேரம் செலவிடும் படகுப் பாதையைக் கேளுங்கள். தரையில் இருக்க விரும்பினால் லுனுகங்க தோட்டத்தை முன்பதிவு செய்யுங்கள்.|Um eine Fahrt mit Zeit an den Mangroven bitten. Wer an Land bleibt, kann vorab einen Besuch im Garten von Lunuganga vereinbaren.|Demandez un parcours fluvial qui laisse du temps près des mangroves. À terre, réservez à l’avance une visite du jardin de Lunuganga.",
  "The twin ponds and Abhayagiri lie north of the sacred tree. Visit them as a second cluster after a shaded break. A vehicle between clusters saves a long walk in the sun.|කුට්ටම් පොකුණ හා අභයගිරිය ශ්‍රී මහා බෝධියට උතුරින්. විවේකයකින් පසු වාහනයෙන් එහි යාමෙන් අව්වේ ගමන අඩු වේ.|இரட்டைக் குளமும் அபயகிரியும் புனித மரத்திற்கு வடக்கே உள்ளன. ஓய்வுக்குப் பின் வாகனத்தில் சென்றால் வெயிலில் நடப்பது குறையும்.|Die Zwillingsbecken und Abhayagiri liegen nördlich des heiligen Baums. Nach einer Pause im Schatten dorthin fahren, um den langen Fußweg in der Sonne zu sparen.|Les bassins jumeaux et Abhayagiri se trouvent au nord de l’arbre sacré. Après une pause à l’ombre, rejoignez-les en voiture pour éviter une longue marche au soleil.",
  "Use the Old Dutch Hospital courtyard as a pause between the market streets and the seafront. Keep bags with you in crowded lanes.|වෙළඳපොළ හා වෙරළ අතර පැරණි ලන්දේසි රෝහල් මළුවේ විවේක ගන්න. තදබදයේ බෑග් ළඟ තබාගන්න.|சந்தைக்கும் கரைக்கும் இடையே பழைய ஒல்லாந்தர் மருத்துவமனை முற்றத்தில் ஓய்வெடுங்கள். கூட்டத்தில் பைகளை அருகில் வையுங்கள்.|Zwischen Markt und Meer im Hof des alten niederländischen Krankenhauses pausieren. Im Gedränge Taschen nah am Körper tragen.|Faites une pause dans la cour de l’ancien hôpital néerlandais entre marché et front de mer. Gardez vos sacs près de vous dans la foule.",
  "The reef and Narigama’s surf beach offer different conditions on the same day. Ask where boats enter before choosing a stretch for swimming.|ගල්පරය හා නාරිගම රළ තත්ත්වය වෙනස් විය හැක. පිහිනීමට පෙර බෝට්ටු එන තැන අහන්න.|பவளப்பாறையிலும் நரிகமவிலும் அலைகள் வேறுபடலாம். நீந்துமுன் படகுகள் வரும் இடம் கேளுங்கள்.|Am Riff und am Surfstrand von Narigama können die Bedingungen stark abweichen. Vor dem Baden die Bootszufahrten klären.|Le récif et la plage de surf de Narigama ont des conditions différentes. Repérez les passages des bateaux avant la baignade.",
  "For a change from the beach, visit the white stupa at Muhudu Maha Viharaya near Pottuvil. Take temple clothing and leave the board at your accommodation.|වෙරළෙන් පසු පොතුවිල් මුහුදු මහා විහාරයට සුදුසු ඇඳුමින් යන්න. රළ පුවරුව නවාතැනේ තබන්න.|பொத்துவில் அருகே முகுது மகா விகாரையின் வெண்தூபிக்குச் செல்லுங்கள். உரிய உடை எடுத்து பலகையை விடுதியில் வையுங்கள்.|Abwechslung bietet die weiße Stupa des Muhudu Maha Viharaya bei Pottuvil. Für den Tempel passende Kleidung mitnehmen und das Brett in der Unterkunft lassen.|Près de Pottuvil, découvrez le stupa blanc de Muhudu Maha Viharaya. Emportez une tenue pour le temple et laissez la planche à votre hébergement.",
  "Keep Nilaveli and a possible Pigeon Island crossing for a second day. Boat departures depend on sea conditions and park access.|නිලාවේලි හා පරෙවි දූපතට දෙවැනි දවසක් තබන්න. බෝට්ටු ගමන් මුහුද හා උද්‍යාන අවසරය මත රඳා පවතී.|நிலாவெளிக்கும் புறாத் தீவிற்கும் இன்னொரு நாள் வையுங்கள். படகுகள் கடல் நிலை, பூங்கா அனுமதியைப் பொறுத்தவை.|Nilaveli und eine mögliche Überfahrt nach Pigeon Island für einen zweiten Tag aufheben. Boote sind von Seegang und Parkzugang abhängig.|Gardez Nilaveli et une éventuelle traversée vers Pigeon Island pour le lendemain. Les départs dépendent de la mer et de l’accès au parc.",
  "Face the bay at dawn for softer light and cooler sand. If you continue south, break the road journey with a walk beside Batticaloa Lagoon.|උදේම බොක්ක අසල සිසිල් වැල්ලේ ඇවිදින්න. දකුණට යන විට මඩකලපුවේ කලපුව ළඟ විවේක ගන්න.|அதிகாலையில் குளிர்ந்த மணலில் நடக்கலாம். தெற்கே சென்றால் மட்டக்களப்பு வாவிக்கரையில் இடைவெளி எடுங்கள்.|Bei Sonnenaufgang ist der Sand kühl und das Licht weich. Auf der Fahrt nach Süden an der Lagune von Batticaloa spazieren gehen.|Profitez du sable frais à l’aube. Sur la route du sud, faites une halte à pied au bord de la lagune de Batticaloa.",
  "Combine the public library exterior with the fort on foot. For an island day, check the return ferry from Nainativu before driving out to the jetty at Kurikadduwan.|බලකොටුව සමඟ මහජන පුස්තකාලය පිටතින් බලන්න. කුරිකඩ්ඩුවාන් යාමට පෙර නාගදීපයේ සිට ආපසු බෝට්ටු වේලාව අහන්න.|கோட்டையிலிருந்து பொது நூலகத்தின் வெளிப்புறம் வரை நடக்கலாம். குறிகாட்டுவான் செல்லுமுன் நயினாதீவிலிருந்து திரும்பும் படகு நேரத்தை விசாரிக்கவும்.|Vom Fort zur Fassade der Bibliothek gehen. Vor der Fahrt zum Anleger Kurikadduwan die Rückfähre von Nainativu prüfen.|Allez à pied du fort à la façade de la bibliothèque. Avant de rejoindre l’embarcadère de Kurikadduwan, vérifiez le ferry retour de Nainativu.",
  "Plan an out-and-back safari from the east. Do not count on driving through the park to the Yala gates near Tissamaharama.|නැගෙනහිරින් ඇතුළු වී එම පැත්තටම ආපසු එන්න. තිස්සමහාරාම යාල දොරටු වෙත උද්‍යානය හරහා යාමට සැලසුම් නොකරන්න.|கிழக்கிலிருந்து சென்று அங்கேயே திரும்புங்கள். பூங்கா வழியாக திஸ்ஸமஹாராம யால வாயில்களுக்குச் செல்லத் திட்டமிட வேண்டாம்.|Hin- und Rückfahrt von Osten planen. Keine Durchfahrt zu den Yala-Toren bei Tissamaharama voraussetzen.|Prévoyez un aller-retour depuis l’est. Ne comptez pas traverser le parc pour rejoindre les entrées de Yala près de Tissamaharama.",
  "The main loop is about nine kilometres on foot. Check trail access and park rules for bottles and wrappers before packing breakfast.|ප්‍රධාන වටය කිලෝමීටර නවයක් පමණයි. උදෑසන ආහාරයට පෙර බෝතල් හා ඇසුරුම් නීති සහ මාර්ග තත්ත්වය බලන්න.|முதன்மைச் சுற்று சுமார் ஒன்பது கி.மீ. காலை உணவு எடுக்குமுன் பாதை, போத்தல், பொதிக்கான விதிகளைச் சரிபார்க்கவும்.|Die Hauptrunde ist etwa neun Kilometer lang. Vor dem Frühstückspacken Wegfreigabe und Regeln für Flaschen und Verpackungen prüfen.|La boucle principale fait environ neuf kilomètres à pied. Vérifiez l’accès et les règles sur les bouteilles et emballages avant de préparer le petit déjeuner.",
  "Dalhousie is also called Nallathanniya. Give your driver the trail name as well as the town because the Ratnapura approach finishes on another side of the mountain.|ඩල්හවුසි යනු නල්ලතන්නියයි. රත්නපුර මඟ කන්දේ අනෙක් පස නිසා රියදුරුට මාර්ගයත් කියන්න.|டல்ஹவுசி நல்லதண்ணி என்றும் அழைக்கப்படும். இரத்தினபுரி வழி மறுபுறம் என்பதால் சாரதியிடம் பாதையையும் சொல்லுங்கள்.|Dalhousie heißt auch Nallathanniya. Dem Fahrer den Weg nennen, denn der Zugang von Ratnapura liegt auf der anderen Bergseite.|Dalhousie se nomme aussi Nallathanniya. Précisez le sentier au chauffeur, car l’accès de Ratnapura se trouve sur un autre versant.",
  "From a higher viewpoint the full curve is easier to see. After rain, allow extra time for the uphill return and skip muddy shortcuts through private tea plots.|ඉහළින් සම්පූර්ණ වංගුව පෙනේ. වැස්සෙන් පසු නැගීමට කාලය තබා පෞද්ගලික තේ ඉඩම් හරහා නොයන්න.|உயரத்திலிருந்து முழு வளைவும் தெரியும். மழைக்குப் பின் ஏற நேரம் ஒதுக்கி, தனியார் தேயிலைத் தோட்டங்கள் வழியே செல்லாதீர்கள்.|Von oben sieht man den gesamten Bogen. Nach Regen mehr Zeit für den Rückweg einplanen und private Teefelder meiden.|La courbe entière se voit mieux en hauteur. Après la pluie, prévoyez plus de temps pour remonter et évitez les raccourcis dans les plantations privées.",
  "Pitadeniya and Kudawa are on different sides of the forest. Match your accommodation to the agreed entrance. A short distance on the map can mean a long detour by road.|පිටදෙණිය හා කුඩව වනයේ දෙපසයි. මාර්ගයේ දුර වැඩි විය හැකි නිසා පිවිසුම ළඟ නවතින්න.|பிட்டதெனியவும் குடாவவும் காட்டின் இருபுறம். சாலை சுற்றிச் செல்வதால் நுழைவாயிலுக்கு அருகில் தங்குங்கள்.|Pitadeniya und Kudawa liegen auf verschiedenen Waldseiten. Die Unterkunft am vereinbarten Eingang wählen, da die Straße weit herumführt.|Pitadeniya et Kudawa sont de part et d’autre de la forêt. Choisissez un hébergement près de votre entrée pour éviter un long détour par la route.",
  "If arriving by train, arrange the final road leg from Rambukkana station. Agree on a return time before joining the busy riverside lanes.|දුම්රියෙන් එන්නේ නම් රඹුක්කන සිට රථයක් සූදානම් කරගන්න. ගඟ අසලට යන්න පෙර ආපසු වේලාව කතා කරගන්න.|புகையிரதத்தில் வந்தால் ரம்புக்கனை நிலையத்திலிருந்து வாகனம் ஏற்பாடு செய்யுங்கள். ஆற்றோரம் செல்லுமுன் திரும்பும் நேரத்தைத் தீர்மானியுங்கள்.|Bei Bahnanreise die Weiterfahrt ab Rambukkana organisieren. Vor dem Gang durch die belebten Gassen am Fluss die Rückfahrt absprechen.|En train, organisez le dernier trajet depuis la gare de Rambukkana. Convenez de l’heure de retour avant de rejoindre les ruelles animées du bord de l’eau.",
  "During the dry season, often July to September, more grass is exposed. Ask about recent movements between Minneriya and Kaudulla before deciding which gate to use.|බොහෝවිට ජූලි සිට සැප්තැම්බර් වියළි කාලයේ තණබිම් මතු වේ. මින්නේරිය හා කවුඩුල්ල අතර අලි ගමන් ගැන අහන්න.|பொதுவாக ஜூலை முதல் செப்டம்பர் வரை புல்வெளி வெளிப்படும். மின்னேரியா, கௌடுல்ல இடையிலான யானைகளின் நடமாட்டத்தைக் கேளுங்கள்.|In der Trockenzeit, oft Juli bis September, liegen mehr Grasflächen frei. Vor der Parkwahl nach Wanderungen zwischen Minneriya und Kaudulla fragen.|En saison sèche, souvent de juillet à septembre, les prairies se découvrent. Renseignez-vous sur les déplacements entre Minneriya et Kaudulla avant de choisir le parc.",
  "For a land-based afternoon, follow the peninsula north towards Kalpitiya town. Ask locally about access to the Dutch fort before planning a visit inside.|සවස අර්ධද්වීපයේ උතුරට කල්පිටිය නගරයට යන්න. ලන්දේසි කොටුවට පිවිසිය හැකිද කලින් අහන්න.|மாலையில் தீபகற்பத்தின் வடக்கே கற்பிட்டி நகருக்குச் செல்லுங்கள். ஒல்லாந்தர் கோட்டைக்குள் செல்லலாமா என்று முன்கூட்டியே கேளுங்கள்.|Nachmittags auf der Halbinsel nach Norden in den Ort Kalpitiya fahren. Vorher vor Ort nach dem Zugang zum niederländischen Fort fragen.|Dans l’après-midi, remontez la péninsule vers Kalpitiya. Renseignez-vous sur l’accès au fort néerlandais avant de prévoir une visite intérieure.",
];
const windows = [
  "December to April often brings calmer days in the southwest. Check the local forecast before setting off.|දෙසැම්බර් සිට අප්‍රේල් දක්වා නිරිතදිග සාමාන්‍යයෙන් සන්සුන්ය. කාලගුණය බලන්න.|டிசம்பர் முதல் ஏப்ரல் வரை தென்மேற்கு பொதுவாக அமைதியாகும். வானிலை பாருங்கள்.|Dezember bis April ist im Südwesten oft ruhiger. Prüfen Sie die Wettervorhersage.|De décembre à avril le sud-ouest est souvent plus calme. Vérifiez la météo locale.",
  "Try January to March for cooler walks. Carry rain protection even on clear mornings.|ජනවාරි සිට මාර්තු දක්වා ඇවිදින්න. වැසි ආවරණයක් ගන්න.|ஜனவரி முதல் மார்ச் வரை நடை ஏற்றது. மழைக்கவசம் எடுத்துச் செல்லுங்கள்.|Januar bis März eignet sich für Wanderungen. Regenschutz mitnehmen.|Privilégiez janvier à mars pour marcher. Gardez un imperméable.",
  "May to September is a useful starting point for the north and east. Check conditions again before travelling.|උතුරට හා නැගෙනහිරට මැයි සිට සැප්තැම්බර් හොඳයි. කලින් තත්ත්වය බලන්න.|வடக்கு கிழக்குக்கு மே முதல் செப்டம்பர் வரை ஏற்றது. நிலவரம் பார்க்கவும்.|Für Norden und Osten Mai bis September anpeilen und Wetter prüfen.|Pour le nord et l’est, visez mai à septembre et vérifiez les conditions.",
  "Plan outdoor visits early in the day, especially in the hotter months from May to September. Rain can change the route.|මැයි සිට සැප්තැම්බර් දක්වා උදෙන් යන්න. වැස්සට මඟ වෙනස් විය හැක.|மே முதல் செப்டம்பர் வரை அதிகாலையில் செல்லுங்கள். மழையால் பாதை மாறலாம்.|Besonders von Mai bis September früh starten. Regen kann die Route ändern.|Partez tôt, surtout de mai à septembre. La pluie peut modifier le parcours.",
  "The pilgrimage usually runs from December to May. Check opening dates and avoid crowded full moons if you need a quieter climb.|දෙසැම්බර් සිට මැයි වන්දනා සමයයි. දින තහවුරු කර පෝය මගහරින්න.|டிசம்பர் முதல் மே வரை யாத்திரைக் காலம். தேதிகளை உறுதிசெய்து கூட்டமான பௌர்ணமியைத் தவிர்க்கவும்.|Pilgerzeit meist Dezember bis Mai. Termine prüfen und volle Vollmondnächte meiden.|Pèlerinage généralement de décembre à mai. Vérifiez les dates et évitez les foules de pleine lune.",
  "Dry periods make some tracks easier. Check rain, seasonal closures and entry rules directly with the park before booking.|වියළි සමයේ ඇතැම් මං පහසුයි. වර්ෂාව, වාරික වැසීම් හා නීති උද්‍යානයෙන් විමසන්න.|வறண்ட காலத்தில் சில பாதைகள் எளிது. மழை, மூடல், விதிகளைப் பூங்காவில் கேளுங்கள்.|Bei Trockenheit sind manche Wege leichter. Regen, Sperrzeiten und Zugang vorab beim Park prüfen.|Certains chemins sont plus faciles par temps sec. Vérifiez pluie, fermetures et accès auprès du parc.",
];
const region = [
  0, 3, 1, 1, 0, 5, 0, 0, 5, 0, 1, 0, 3, 3, 3, 0, 3, 0, 0, 2, 2, 2, 5, 5, 1, 4,
  1, 5, 1, 5, 0,
];
const approaches = [
  "Colombo → Galle → Main Gate",
  "Dambulla → Inamaluwa → Sigiriya",
  "Bandarawela → Ella",
  "Colombo → Kegalle → Kandy",
  "Matara → Mirissa",
  "Tissamaharama → Palatupana",
  "Galle → Unawatuna",
  "Matara → Weligama",
  "Embilipitiya → Udawalawe",
  "Matara → Dikwella → Tangalle",
  "Kandy → Ramboda → Nuwara Eliya",
  "Katunayake → Negombo",
  "Kandy → Matale → Dambulla",
  "Habarana → Minneriya → Polonnaruwa",
  "Dambulla → Habarana",
  "Colombo → Aluthgama → Bentota",
  "Dambulla → Kekirawa → Anuradhapura",
  "Katunayake → Colombo Fort",
  "Galle → Hikkaduwa",
  "Pottuvil → Arugam Bay",
  "Habarana → Kantale → Trincomalee",
  "Batticaloa → Valaichchenai → Pasikuda",
  "Vavuniya → Kilinochchi → Jaffna",
  "Arugam Bay → Panama → Okanda",
  "Nuwara Eliya → Pattipola",
  "Hatton → Maskeliya → Dalhousie",
  "Ella → Passara Road",
  "Deniyaya → Pitadeniya",
  "Kegalle → Rambukkana Road",
  "Habarana → Polonnaruwa Road",
  "Negombo → Palavi → Kalpitiya",
];
export function guideFAQ(l: Locale, i: number) {
  const tr = (s: string) => t(l, s);
  return [
    [
      tr(
        "When should I visit?|කවදා යන්නද?|எப்போது செல்லலாம்?|Wann ist die beste Reisezeit?|Quand partir ?",
      ),
      tr(windows[region[i]]),
    ],
    [
      tr(
        "How do I get there?|එහි යන්නේ කොහොමද?|எப்படிச் செல்லலாம்?|Wie reise ich an?|Comment y aller ?",
      ),
      tr("Suggested road approach|මාර්ගය|சாலை வழி|Anfahrt|Trajet conseillé") +
        " · " +
        approaches[i] +
        ". " +
        tr(
          i === 26 || i === 25 || i === 27 || i === 24
            ? "Continue on foot from the signed trailhead.|සලකුණු කළ තැනින් පයින් යන්න.|குறித்த இடத்திலிருந்து நடக்கவும்.|Ab dem Wegweiser zu Fuß weiter.|Continuez à pied depuis le départ balisé."
            : places[i][2] === 3
              ? "Arrange a separate park vehicle and confirm the gate.|වෙනම උද්‍යාන රථයක් හා පිවිසුම තහවුරු කරන්න.|பூங்கா வாகனம், நுழைவாயிலை உறுதிசெய்யுங்கள்.|Parkfahrzeug und Tor separat klären.|Confirmez séparément le véhicule et l’entrée du parc."
              : "Confirm the pickup and return point with your driver.|රියදුරු සමඟ දෙපස තහවුරු කරන්න.|சாரதியிடம் ஏறும் இறங்கும் இடம் உறுதிசெய்யுங்கள்.|Treffpunkt und Rückfahrt vereinbaren.|Convenez des lieux de prise en charge et de retour.",
        ),
    ],
  ];
}
export const rentalText =
  "Hire a vehicle with a private driver in Galle for a day trip or a longer Sri Lanka tour. Enter each day’s distance, including detours, then send the estimate with your route.|ගාල්ලෙන් දිනකට හෝ දින ගණනකට රියදුරු සමඟ රථයක් ගන්න. එක් එක් දින දුර දී මිල විමසන්න.|காலியில் ஒரு நாள் அல்லது பல நாட்களுக்கு சாரதியுடன் வாகனம் பெறுங்கள். தினசரி தூரத்துடன் மதிப்பீட்டை அனுப்புங்கள்.|Mieten Sie in Galle ein Auto mit Fahrer für einen Tagesausflug oder eine Sri-Lanka-Rundreise. Geben Sie die Tagesstrecken inklusive Umwegen ein und senden Sie Ihre Route.|Louez une voiture avec chauffeur à Galle pour une excursion ou un circuit au Sri Lanka. Indiquez les kilomètres par jour, détours compris, puis envoyez votre itinéraire.";
export function rates(l: Locale) {
  return [
    money(b.daily) +
      " " +
      t(
        l,
        "per day with a driver|දිනකට රියදුරු සමඟ|சாரதியுடன் நாளுக்கு|pro Tag mit Fahrer|par jour avec chauffeur",
      ),
    b.km +
      " km " +
      t(
        l,
        "included daily|දිනකට ඇතුළත්|தினமும் அடங்கும்|pro Tag inklusive|inclus par jour",
      ),
    money(b.extra) +
      " " +
      t(
        l,
        "per extra km|අමතර කිමී එකකට|கூடுதல் கிமீ ஒன்றுக்கு|je Mehrkilometer|par km supplémentaire",
      ),
  ].join(" · ");
}
