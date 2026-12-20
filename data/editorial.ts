import { business as b, money } from "./config";
export const subtitle =
  "Plan a private tour or hire a vehicle with a driver from Galle.|පෞද්ගලික සංචාරයක් සැලසුම් කරන්න හෝ ගාල්ලෙන් රියදුරු සමඟ වාහනයක් කුලියට ගන්න.|தனிப்பட்ட சுற்றுலா திட்டமிடுங்கள் அல்லது காலியில் சாரதியுடன் வாகனம் வாடகைக்கு எடுங்கள்.|Planen Sie Ihre private Rundreise oder buchen Sie ein Auto mit Fahrer ab Galle.|Préparez un circuit privé ou louez une voiture avec chauffeur au départ de Galle.";
export const plan =
  "Plan a custom trip|ගමන සැලසුම් කරන්න|பயணத்தைத் திட்டமிடுங்கள்|Reise nach Maß planen|Créer un voyage sur mesure";
export const quote =
  "Request a quote|මිල විමසන්න|விலை கேட்கவும்|Angebot anfragen|Demander un devis";
export const confirm =
  "Availability and final charges require confirmation.|ලබාගත හැකි බව හා අවසන් ගාස්තු තහවුරු කළ යුතුය.|கிடைப்பும் இறுதிக் கட்டணமும் உறுதி செய்யப்பட வேண்டும்.|Verfügbarkeit und Endpreis müssen bestätigt werden.|Les disponibilités et le tarif final restent à confirmer.";
export const allowance = b.poolMileage
  ? "Unused kilometres carry over.|ඉතිරි දුර ගෙන යයි.|மீதித் தூரம் அடுத்த நாளுக்கு சேரும்.|Restkilometer werden übertragen.|Les kilomètres inutilisés sont reportés."
  : "Unused kilometres do not carry over to another day.|දිනක ඉතිරි දුර වෙනත් දිනකට එකතු නොවේ.|மீதிக் கிலோமீட்டர்கள் அடுத்த நாளுக்குச் சேராது.|Freikilometer gelten nur am jeweiligen Tag.|Les kilomètres non utilisés ne sont pas reportés au lendemain.";
export const intro =
  "Tell us where you want to wake up, how far you like to travel in a day and what you’d hate to miss. From our base in Galle, we’ll help you connect the stops, with time for a long lunch or one more swim.|ඔබ කැමති නවාතැන්, දිනකට යා හැකි දුර සහ අනිවාර්යයෙන් බලන්න කැමති තැන් කියන්න. ගාල්ලේ සිට අපි ඔබේ විවේකයටත් ඉඩ තබා ගමන සැලසුම් කරමු.|தங்க விரும்பும் இடம், நாளொன்றில் பயணிக்க விரும்பும் தூரம், தவறவிடக் கூடாத இடங்களைச் சொல்லுங்கள். ஓய்வுக்கும் நீச்சலுக்கும் நேரம் ஒதுக்கி காலியிலிருந்து உங்கள் பயணத்தைத் திட்டமிட உதவுகிறோம்.|Wo möchten Sie aufwachen, wie weit möchten Sie täglich fahren und was möchten Sie unbedingt sehen? Von Galle aus planen wir mit Ihnen die Etappen. Zeit für eine lange Mittagspause oder ein Bad im Meer bleibt auch.|Où aimeriez-vous vous réveiller ? Quelle distance souhaitez-vous parcourir par jour ? Depuis Galle, nous relions vos étapes incontournables en gardant du temps pour un déjeuner tranquille ou une baignade.";
export const steps = [
  [
    "Choose a starting point|ආරම්භය තෝරන්න|தொடக்கத்தைத் தேர்ந்தெடுங்கள்|Startort wählen|Choisir le départ",
    "Share your arrival town and time.|එන නගරය හා වේලාව කියන්න.|வரும் ஊரும் நேரமும் சொல்லுங்கள்.|Nennen Sie Ort und Zeit Ihrer Ankunft.|Précisez votre ville et votre heure d’arrivée.",
  ],
  [
    "Set your dates|දින තෝරන්න|தேதிகளைத் தேர்ந்தெடுங்கள்|Reisedaten festlegen|Fixer les dates",
    "Include the day you need to leave.|පිටත්වන දිනයත් දෙන්න.|புறப்படும் நாளையும் சேருங்கள்.|Geben Sie auch den Abreisetag an.|Indiquez aussi le jour du retour.",
  ],
  [
    "Meet your group|කණ්ඩායම හඳුනා ගනිමු|குழுவை அறிவோம்|Ihre Reisegruppe|Votre groupe",
    "Tell us about children and luggage.|දරුවන් හා ගමන් මලු ගැන කියන්න.|குழந்தைகள், பொதிகளைப் பற்றிச் சொல்லுங்கள்.|Reisen Kinder mit? Wie viel Gepäck haben Sie?|Précisez le nombre d’enfants et les bagages.",
  ],
  [
    "Pick your highlights|කැමති තැන් තෝරන්න|முக்கிய இடங்களைத் தேருங்கள்|Höhepunkte wählen|Choisir les incontournables",
    "Choose one priority for each day.|දිනකට එක් ප්‍රධාන තැනක් තෝරන්න.|நாளுக்கு ஒரு முக்கிய இடம் தேருங்கள்.|Planen Sie einen Schwerpunkt pro Tag.|Choisissez une priorité par jour.",
  ],
  [
    "Check the drive|ගමන් දුර බලන්න|தூரம் பாருங்கள்|Fahrzeit prüfen|Vérifier les trajets",
    "Allow for meals and slow mountain roads.|ආහාර හා කඳු මාර්ග සඳහා කාලය තබන්න.|உணவும் மலைப்பாதையும் நேரம் எடுக்கும்.|Planen Sie Zeit für Mahlzeiten und Bergstraßen ein.|Prévoyez les repas et les routes de montagne.",
  ],
  [
    "Plan your nights|රැය සැලසුම් කරන්න|இரவுகளைத் திட்டமிடுங்கள்|Übernachtungen planen|Prévoir les nuitées",
    "Stay longer where you want to explore.|කැමති තැන වැඩිපුර නවතින්න.|பிடித்த இடத்தில் அதிகம் தங்குங்கள்.|Bleiben Sie länger an Ihren Lieblingsorten.|Prolongez le séjour aux étapes qui vous plaisent.",
  ],
  [
    "Review the quote|මිල බලන්න|கட்டணத்தைப் பாருங்கள்|Angebot prüfen|Vérifier le devis",
    "Ask which costs are covered.|ඇතුළත් ගාස්තු විමසන්න.|எந்தச் செலவுகள் அடங்கும் எனக் கேளுங்கள்.|Fragen Sie, welche Kosten enthalten sind.|Demandez quels frais sont inclus.",
  ],
  [
    "Confirm the details|විස්තර තහවුරු කරන්න|விவரங்களை உறுதிசெய்யுங்கள்|Details bestätigen|Confirmer les détails",
    confirm,
  ],
];
export const faqs = [
  [
    "Can I start outside Galle?|ගාල්ලෙන් පිට ආරම්භ කළ හැකිද?|காலிக்கு வெளியே தொடங்கலாமா?|Kann ich außerhalb von Galle starten?|Peut-on partir ailleurs que de Galle ?",
    "Yes. Send both pickup and drop-off towns so we can check the route and availability.|ඔව්. ගමන ඇරඹෙන හා අවසන් වන නගර දෙකම කියන්න.|ஆம். பாதையையும் கிடைப்பையும் சரிபார்க்க இரு ஊர்களையும் அனுப்புங்கள்.|Ja. Teilen Sie uns Start und Ziel mit, damit wir Strecke und Verfügbarkeit prüfen können.|Oui. Envoyez les lieux de départ et d’arrivée pour vérifier le trajet et les disponibilités.",
  ],
  [
    "Can we return the same day?|එදිනම ආපසු එන්න පුළුවන්ද?|ஒரே நாளில் திரும்பலாமா?|Ist eine Rückkehr am selben Tag möglich?|Peut-on rentrer le jour même ?",
    "Select the same start and end date. Tell us your latest return time.|ආරම්භයට හා අවසානයට එකම දිනය තෝරා එන්න ඕන වේලාව කියන්න.|ஒரே நாளைத் தேர்ந்து திரும்ப வேண்டிய நேரத்தைத் தெரிவிக்கவும்.|Wählen Sie dasselbe Datum für Hin- und Rückfahrt und geben Sie Ihre späteste Rückkehrzeit an.|Sélectionnez la même date pour l’aller et le retour et indiquez l’heure limite de retour.",
  ],
  [
    "How is mileage counted?|දුර ගණනය කරන්නේ කෙසේද?|தூரம் எப்படிக் கணக்கிடப்படும்?|Wie werden die Kilometer berechnet?|Comment calculez-vous le kilométrage ?",
    allowance,
  ],
  [
    "What does driver hire cover?|කුලියට ඇතුළත් මොනවාද?|வாடகையில் என்ன அடங்கும்?|Was umfasst die Fahrzeugmiete?|Que comprend la location ?",
    "A driver is included. Confirm fuel, tolls, parking and any other charges in writing.|රියදුරු ඇතුළත්. ඉන්ධන, මාර්ග හා ගාල් ගාස්තු ලිඛිතව විමසන්න.|சாரதி அடங்குவார். எரிபொருள், சுங்கம், நிறுத்தக் கட்டணங்களை எழுத்தில் உறுதி செய்யுங்கள்.|Ein Fahrer ist inbegriffen. Lassen Sie Kraftstoff, Maut, Parken und weitere Kosten schriftlich bestätigen.|Le chauffeur est inclus. Faites confirmer par écrit le carburant, les péages, le stationnement et les autres frais."
      .split("|")
      .map((s) => money(b.daily) + " · " + b.km + " km. " + s)
      .join("|"),
  ],
  [
    "Is a package the same price?|සංචාරයේ මිලත් එයමද?|சுற்றுலாவுக்கும் அதே விலையா?|Gilt derselbe Preis für Rundreisen?|Le tarif est-il identique pour un circuit ?",
    "Tours are quoted separately. Ask about tickets, accommodation and safari vehicles before committing.|සංචාර මිල වෙනමය. ටිකට්, නවාතැන් හා සෆාරි රථ ගැන කලින් අසන්න.|சுற்றுலாவுக்குத் தனி விலை. நுழைவுச்சீட்டு, தங்குமிடம், சஃபாரி வாகனம் பற்றி முன்பே கேளுங்கள்.|Rundreisen werden separat kalkuliert. Fragen Sie vorab nach Eintritt, Unterkunft und Safarifahrzeug.|Chaque circuit fait l’objet d’un devis distinct. Vérifiez les entrées, les hébergements et les véhicules de safari.",
  ],
  [
    "Does my enquiry reserve a vehicle?|විමසුමෙන් රථය වෙන් වෙනවාද?|விசாரணை வாகனத்தைப் பதிவு செய்யுமா?|Reserviert meine Anfrage ein Fahrzeug?|La demande réserve-t-elle un véhicule ?",
    "No. Send the prepared message and wait for direct confirmation before making plans.|නැත. පණිවිඩය යවා තහවුරු වන තෙක් රැඳෙන්න.|இல்லை. செய்தியை அனுப்பி நேரடி உறுதிப்படுத்தலுக்குக் காத்திருங்கள்.|Nein. Senden Sie die Nachricht und warten Sie auf eine persönliche Bestätigung.|Non. Envoyez le message et attendez une confirmation directe avant de vous engager.",
  ],
  [
    "Can we change a stop?|නැවතුම වෙනස් කළ හැකිද?|நிறுத்தத்தை மாற்றலாமா?|Kann ich eine Etappe ändern?|Peut-on modifier une étape ?",
    "Send your preferred change. We’ll check the distance and any impact on the quote.|වෙනස කියන්න. දුර හා මිල බලමු.|மாற்றத்தைச் சொல்லுங்கள். தூரமும் விலையும் சரிபார்ப்போம்.|Teilen Sie uns Ihren Wunsch mit. Wir prüfen Strecke und Preis.|Précisez le changement souhaité. Nous vérifierons le trajet et le prix.",
  ],
  [
    "Are sightings guaranteed?|සතුන් දැකීම සහතිකද?|விலங்குகளைப் பார்ப்பது உறுதியா?|Sind Tiersichtungen garantiert?|Est-on sûr de voir des animaux ?",
    "No. Wildlife moves freely. Check park opening and access before travel.|නැත. සතුන් නිදහසේ යයි. උද්‍යානය විවෘතදැයි විමසන්න.|இல்லை. விலங்குகள் சுதந்திரமாகச் சுற்றுகின்றன. பூங்கா திறப்பை விசாரிக்கவும்.|Nein. Tiere bewegen sich frei. Prüfen Sie vor der Fahrt die Öffnung und die Zugänge.|Non. Les animaux vivent en liberté. Vérifiez les accès et l’ouverture du parc avant le départ.",
  ],
];
export const articles = [
  {
    slug: "walking-galle-fort",
    photo: 0,
    title:
      "A morning walk around Galle Fort|ගාලු කොටුවේ උදෑසනක්|காலிக் கோட்டையில் காலை நடை|Morgenspaziergang durch Galle Fort|Promenade matinale dans le fort de Galle",
    paragraphs: [
      "Start at the clock tower while the grass is still damp. Look inland first, across the cricket ground, then turn towards the sea. The change of view is a good way to get your bearings.|තණකොළ තෙත තිබියදීම ඔරලෝසු කණුවෙන් පටන් ගන්න. ක්‍රිකට් පිටිය බලා මුහුදට හැරී දිශාව සොයාගන්න.|பனியுள்ள காலையில் மணிக்கூட்டுக் கோபுரத்தில் தொடங்குங்கள். முதலில் கிரிக்கெட் மைதானத்தைப் பார்த்து, பிறகு கடல் பக்கம் திரும்பி திசையை அறியுங்கள்.|Beginnen Sie am Uhrturm, solange das Gras noch feucht ist. Schauen Sie zuerst über den Cricketplatz, dann zum Meer. So finden Sie sich leichter zurecht.|Commencez à la tour de l’horloge quand l’herbe est encore humide. Regardez le terrain de cricket puis tournez-vous vers la mer pour vous orienter.",
      "Follow the western ramparts towards Flag Rock, staying back from the edge. The lighthouse lies around the next corner. Save the exposed stretch for early morning and carry water.|බටහිර පවුර දිගේ ෆ්ලැග් රොක් වෙත අයිනෙන් ඈත්ව යන්න. ඊළඟ වංගුවේ ප්‍රදීපාගාරයයි. උදෙන්ම වතුර ගෙන යන්න.|மேற்கு மதில் வழியே விளிம்பைத் தவிர்த்து கொடிப் பாறைக்குச் செல்லுங்கள். அடுத்த திருப்பத்தில் கலங்கரை விளக்கம். தண்ணீருடன் காலை நேரத்தில் நடக்கவும்.|Folgen Sie den westlichen Mauern bis Flag Rock mit Abstand zur Kante. Hinter der nächsten Biegung steht der Leuchtturm. Gehen Sie das sonnige Stück früh und nehmen Sie Wasser mit.|Suivez les remparts ouest vers Flag Rock, loin du bord. Le phare apparaît après le virage. Parcourez la partie exposée de bonne heure avec de l’eau.",
      "Turn inland for breakfast on a shady lane. This is a lived-in neighbourhood, so keep doorways clear and ask before photographing people. Agree on a meeting street with your driver before leaving the walls.|සෙවණ ඇති වීදියක උදෑසන ආහාරය ගන්න. දොරටු අවහිර නොකර ඡායාරූපයට අවසර ගන්න. රියදුරු හමුවන තැන කලින් කතා කරගන්න.|நிழலான தெருவில் காலை உணவை முடிக்கவும். குடியிருப்போரின் வாயிலை மறைக்காதீர்கள். படம் எடுக்க அனுமதி கேளுங்கள். சாரதியைச் சந்திக்கும் தெருவை முடிவு செய்யுங்கள்.|Biegen Sie zum Frühstück in eine schattige Gasse ein. Halten Sie Hauseingänge frei, fragen Sie vor Fotos um Erlaubnis und vereinbaren Sie vorher den Treffpunkt mit dem Fahrer.|Entrez dans une ruelle ombragée pour le petit déjeuner. Laissez les portes dégagées, demandez la permission avant de photographier les habitants et fixez un rendez-vous avec le chauffeur.",
    ],
  },
  {
    slug: "hill-country",
    photo: 33,
    title:
      "How to pace a hill-country trip|කඳුකර ගමනකට කාලය බෙදමු|மலைப் பயணத்துக்கு நேரம் ஒதுக்குவது எப்படி|Zeitplanung im Hochland|Quel rythme adopter en montagne ?",
    paragraphs: [
      "The line from Kandy to Ella looks short on a map. Each bend changes the view and slows the drive. Break the journey with a night in Nuwara Eliya.|මහනුවර සිට ඇල්ලට සිතියමේ දුර අඩුයි. වංගු නිසා ගමන දිගයි. නුවරඑළියේ රැයක් නවතින්න.|கண்டி முதல் எல்ல வரை வரைபடத்தில் குறுகியது. வளைவுகள் பயணத்தைத் தாமதிக்கும். நுவரெலியாவில் ஓரிரவு தங்குங்கள்.|Auf der Karte wirkt der Weg von Kandy nach Ella kurz. Die vielen Kurven kosten Zeit. Unterbrechen Sie die Fahrt mit einer Nacht in Nuwara Eliya.|Sur la carte, Kandy et Ella semblent proches. Les lacets ralentissent la route. Faites étape une nuit à Nuwara Eliya.",
      "Pick one walk for each morning. If cloud settles over the ridge, switch to a tea stop and hold the next morning open. Pack a dry layer in the day bag.|උදෑසනකට එක් මඟක් තෝරන්න. මීදුම නම් තේ විවේකයක් ගෙන පසුදාට මාරු කරන්න. වියළි ඇඳුමක් ගන්න.|காலைக்கு ஒரு நடை போதும். பனி சூழ்ந்தால் தேநீர் அருந்தி மறுநாள் நடக்கவும். உலர்ந்த ஆடை வைத்திருங்கள்.|Wählen Sie einen Spaziergang pro Morgen. Bei Nebel bietet sich eine Teepause an. Halten Sie den nächsten Morgen frei und nehmen Sie trockene Kleidung mit.|Prévoyez une marche par matinée. Si la brume tombe, prenez un thé et gardez le lendemain libre. Emportez des vêtements secs.",
      "For a rail segment, check Sri Lanka Railways for your date before changing the road plan. Agree which station the driver will meet you at and where your luggage will travel.|දුම්රියට මාරු වීමට පෙර දින පරීක්ෂා කරන්න. රියදුරු හමුවන ස්ථානය හා ගමන් මලු ගැන තීරණය කරන්න.|சாலைத் திட்டத்தை மாற்றுமுன் இலங்கை ரயில்வேயில் தேதியைப் பாருங்கள். சாரதியைச் சந்திக்கும் நிலையத்தையும் பொதிகள் செல்லும் முறையையும் முடிவு செய்யுங்கள்.|Prüfen Sie bei Sri Lanka Railways die Verbindung für Ihren Reisetag. Klären Sie Bahnhof und Gepäcktransport mit dem Fahrer, bevor Sie die Route ändern.|Vérifiez la liaison pour votre date auprès de Sri Lanka Railways. Convenez de la gare de rendez-vous et du transport des bagages avec le chauffeur avant de changer de programme.",
    ],
  },
  {
    slug: "driver-costs",
    photo: 7,
    title:
      "Estimating daily driver costs|දෛනික රථ කුලිය ගණනය කරමු|தின வாடகையைக் கணக்கிடுவது எப்படி|Was kostet ein Fahrer pro Tag?|Combien coûte un chauffeur par jour ?",
    paragraphs: [
      "List each day separately, including detours from your overnight stop. A beach day and a transfer day can have very different costs even when the average looks low.|නවාතැනේ සිට අමතර ගමන් ඇතුළුව දින වෙන්ව ලියන්න. වෙරළ දිනක හා දිගු ගමනක වියදම වෙනස්ය.|தங்குமிடத்திலிருந்து சிறு பயணங்களையும் தினமும் எழுதுங்கள். கடற்கரை நாளுக்கும் இடமாற்ற நாளுக்கும் செலவு மாறும்.|Listen Sie jeden Tag einzeln auf, auch Umwege ab Ihrer Unterkunft. Ein Strandtag und eine lange Etappe können trotz niedrigem Durchschnitt sehr unterschiedlich viel kosten.|Détaillez chaque journée, détours depuis votre hébergement compris. Une journée de plage et un transfert peuvent coûter très différemment malgré une moyenne basse.",
      allowance,
      "For example, try 100 km on day one and 200 km on day two in the calculator. Look at the excess on the second day, then send both distances with your pickup points for a confirmed quote.|උදාහරණයට පළමු දින කිමී 100 හා දෙවැන්නට 200 යොදන්න. දෙවැනි දින අමතර දුර බලා ස්ථාන සමඟ මිල විමසන්න.|முதல் நாள் 100 கிமீ, அடுத்த நாள் 200 கிமீ கொடுத்துப் பாருங்கள். இரண்டாம் நாள் கூடுதலைக் கவனித்து ஏறும் இடங்களுடன் விலை கேளுங்கள்.|Geben Sie im Rechner 100 km für den ersten und 200 km für den zweiten Tag ein. Prüfen Sie den Aufpreis am zweiten Tag und senden Sie beide Strecken mit den Abholorten für ein Angebot.|Essayez 100 km le premier jour et 200 km le second. Vérifiez le supplément du deuxième jour puis envoyez les deux distances et vos points de départ pour un devis.",
    ],
  },
  {
    slug: "best-time-to-visit",
    photo: 21,
    title:
      "Best time to visit Sri Lanka by coast|වෙරළ අනුව ලංකාවට එන්න හොඳ කාලය|இலங்கைக் கரைகளுக்கான சிறந்த காலம்|Beste Reisezeit für Sri Lankas Küsten|Quand partir au Sri Lanka selon la côte ?",
    paragraphs: [
      "Choose your beach days first. A December route that ends in Mirissa can work quite differently in July, even when the same hill-country stops fit both trips.|මුලින් වෙරළ දින තෝරන්න. කඳුකර නැවතුම් එකම වුවත් දෙසැම්බරයේ මිරිස්සෙන් අවසන් වන ගමන ජූලි මාසයේ වෙනස් විය හැක.|முதலில் கடற்கரை நாட்களைத் தேருங்கள். மலைப் பாதை ஒரே மாதிரி இருந்தாலும் டிசம்பரில் மிரிசையில் முடியும் பயணம் ஜூலையில் மாறும்.|Planen Sie die Strandtage zuerst. Eine Dezemberreise mit Abschluss in Mirissa kann im Juli anders verlaufen, selbst wenn die Bergetappen gleich bleiben.|Choisissez d’abord vos journées de plage. Un circuit qui finit à Mirissa en décembre peut être très différent en juillet, même avec les mêmes étapes en montagne.",
      "December to April often favours the southwest. Start early on Galle’s exposed ramparts and save a shaded lunch for Unawatuna. Give yourself another morning for the sea if the first is rough.|දෙසැම්බර් සිට අප්‍රේල් නිරිතට හොඳයි. ගාලු පවුරේ උදේ යන්න. උණවටුනේ සෙවණේ කන්න. රළ වැඩි නම් තවත් උදෑසනක් තබන්න.|டிசம்பர் முதல் ஏப்ரல் வரை தென்மேற்கு ஏற்றது. காலியில் அதிகாலையில் நடந்து உணவட்டுனையில் நிழலில் உண்ணுங்கள். அலைக்கு மாற்றுக் காலை வையுங்கள்.|Dezember bis April ist oft günstig im Südwesten. Morgens über Galles Mauern, mittags in den Schatten in Unawatuna. Reservieren Sie einen zweiten Morgen für das Meer.|De décembre à avril, le sud-ouest est souvent favorable. Parcourez Galle tôt puis déjeunez à l’ombre à Unawatuna. Gardez un autre matin si la mer est agitée.",
      "From May to September consider the east. Trincomalee pairs a temple visit with Uppuveli beach. Choose Pasikuda for a slower stay or Arugam Bay for surfing. Avoid squeezing all three into a weekend.|මැයි සිට සැප්තැම්බර් නැගෙනහිර බලන්න. ත්‍රිකුණාමල කෝවිල සහ උප්පුවේලි එක්කරන්න. විවේකයට පාසිකුඩා හෝ රළ පැදීමට ආරුගම් තෝරන්න. සති අන්තයට තුනම එපා.|மே முதல் செப்டம்பர் வரை கிழக்கில் திருகோணமலை கோயிலும் உப்புவெளியும் சேருங்கள். ஓய்வுக்கு பாசிக்குடா அல்லது அலைச்சறுக்குக்கு அறுகம் குடா. ஒரே வார இறுதியில் மூன்றும் வேண்டாம்.|Von Mai bis September bietet sich der Osten an. Verbinden Sie Trincomalee und Uppuveli. Wählen Sie Pasikuda für Ruhe oder Arugam Bay zum Surfen. Drei Orte sind zu viel für ein Wochenende.|De mai à septembre, pensez à l’est. Combinez le temple de Trincomalee et Uppuveli. Préférez Pasikuda pour le repos ou Arugam Bay pour le surf. Évitez les trois en un week-end.",
      "October and November can bring changeable weather. Ask for a flexible pickup window, carry a dry bag and never rely on a monthly average for swimming conditions.|ඔක්තෝබර් හා නොවැම්බර් කාලගුණය වෙනස් වේ. වේලාව වෙනස් කළ හැකිද අසන්න. ජලය නොයන බෑගයක් ගන්න. පිහිනීමට පෙර එදින තත්ත්වය බලන්න.|அக்டோபர் நவம்பரில் வானிலை மாறலாம். நேரத்தை மாற்றக் கேளுங்கள். நீர்ப்புகா பையுடன் சென்று நீந்தும் முன் அன்றைய நிலவரம் பாருங்கள்.|Im Oktober und November ist das Wetter wechselhaft. Abholzeiten flexibel halten, wasserdichte Tasche mitnehmen und Badebedingungen vor Ort prüfen.|En octobre et novembre, le temps est variable. Prévoyez un horaire souple et un sac étanche. Vérifiez les conditions de baignade sur place.",
    ],
  },
  {
    slug: "yala-or-udawalawe",
    photo: 5,
    title:
      "Yala or Udawalawe for a safari?|සෆාරියට යාලද උඩවලවද?|சஃபாரிக்கு யாலவா உடவளவையா?|Safari in Yala oder Udawalawe?|Safari à Yala ou à Udawalawe ?",
    paragraphs: [
      "Choose the park that gives you a full morning or afternoon to watch quietly. From Ella to Galle, both are possible with a night near the gate. A rushed detour to both can cost you the best light.|එක උදෑසනක් හෝ සවසක් නිදහසේ ගත කළ හැකි උයන තෝරන්න. ඇල්ල සිට ගාල්ලට පිවිසුම අසල රැය නවතී නම් එකක් තෝරාගත හැක. දෙකම කළොත් හොඳ ආලෝකය මඟහැරේ.|அமைதியாகப் பார்க்க முழுக் காலை அல்லது மாலை கிடைக்கும் பூங்காவைத் தேருங்கள். எல்ல முதல் காலி வரை வாயிலருகே இரவு தங்கி ஒன்றைப் பாருங்கள். இரண்டிலும் அவசரப்பட்டால் நல்ல ஒளி போகும்.|Wählen Sie den Park, für den ein ganzer Vor- oder Nachmittag bleibt. Zwischen Ella und Galle passt mit einer Nacht nahe dem Eingang einer von beiden. Wer beide einplant, verpasst leicht das beste Licht.|Choisissez le parc qui vous laisse une matinée ou un après-midi entier. Entre Ella et Galle, prévoyez une nuit près de l’entrée. Courir entre les deux risque de vous priver de la meilleure lumière.",
      "Udawalawe works well before Tangalle. Look across open grass and the reservoir edge for elephants and waterbirds. Stay in Udawalawe town so an early departure does not require a long transfer.|තංගල්ලට පෙර උඩවලව සුදුසුයි. තණබිම හා වැව අසල අලි සහ ජලජ පක්ෂීන් බලන්න. උදෙන් යන්න උඩවලව නගරයේ නවතින්න.|தங்காலை முன் உடவளவை ஏற்றது. புல்வெளியிலும் நீரருகிலும் யானை, பறவைகளைத் தேடுங்கள். காலைப் பயணம் குறைய ஊரில் தங்குங்கள்.|Udawalawe passt vor Tangalle. Beobachten Sie Grasland und Stausee auf Elefanten und Wasservögel. Eine Übernachtung im Ort verkürzt die Anfahrt.|Udawalawe se combine avec Tangalle. Cherchez éléphants et oiseaux d’eau entre prairies et réservoir. Dormez en ville pour raccourcir le trajet du matin.",
      "Yala suits a night in Tissamaharama. Its scrub and rocky outcrops reward patience. Ask which entrance is open for your date. Never ask a driver to chase a leopard or block an elephant’s path.|යාලට තිස්සමහාරාමයේ නවතින්න. පඳුරු හා ගල් අතර ඉවසීමෙන් බලන්න. විවෘත පිවිසුම අසන්න. දිවියන් හඹා නොයන්න. අලි මඟ නොඅහුරන්න.|யாலவுக்கு திஸ்ஸமகாராமையில் தங்குங்கள். புதரும் பாறையும் பொறுமையாகப் பாருங்கள். திறந்த வாயிலை விசாரிக்கவும். சிறுத்தையைத் துரத்தவோ யானையை மறிக்கவோ வேண்டாம்.|Für Yala bietet sich Tissamaharama an. Beobachten Sie geduldig Felsen und Buschland. Offenes Tor erfragen, Leoparden nicht verfolgen und Elefanten Platz lassen.|Pour Yala, dormez à Tissamaharama. Scrutez les rochers et broussailles. Vérifiez l’entrée ouverte. Ne poursuivez pas de léopard et laissez passer les éléphants.",
      "Ask for the road transfer, park entry and safari vehicle as separate lines in your quote. Confirm the meeting point, journey back and current park rules. Sightings are never certain.|මාර්ග රථය, ටිකට් හා සෆාරි රථය වෙනම මිල අසන්න. හමුවන තැන, ආපසු ගමන හා නීති තහවුරු කරන්න. සතුන් දැකීම ස්ථිර නැත.|சாலைப் பயணம், நுழைவு, சஃபாரி வாகனத்துக்குத் தனித்தனி விலை கேளுங்கள். சந்திப்பு, திரும்புதல், விதிகளை உறுதிசெய்யுங்கள். விலங்கைக் காண்பது உறுதியல்ல.|Transfer, Eintritt und Safarifahrzeug einzeln anfragen. Treffpunkt, Rückfahrt und Parkregeln bestätigen. Sichtungen sind nicht garantiert.|Demandez le détail du transfert, de l’entrée et du véhicule de safari. Confirmez rendez-vous, retour et règlement. Les observations restent incertaines.",
    ],
  },
];
export const privacy = [
  "Your enquiry draft and trip estimate stay in this browser tab until you clear them or close the tab. A cookie remembers your language. We keep no enquiry database. Optional usage measurement needs your consent.|විමසුම හා ඇස්තමේන්තුව මකන තුරු හෝ ටැබය වසන තුරු මෙහි ඇත. කුකියක භාෂාව තබයි. විමසුම් ගබඩා නොකරමු. භාවිත මිනුම් ඔබේ කැමැත්ත මතය.|வரைவும் மதிப்பீடும் அழிக்கும் வரை அல்லது தாவலை மூடும் வரை இங்கே இருக்கும். மொழியை குக்கி நினைவில் வைக்கும். விசாரணைகளை சேமிப்பதில்லை. பயன்பாட்டு அளவீட்டுக்கு உங்கள் சம்மதம் தேவை.|Ihre Anfrage und Schätzung bleiben bis zum Löschen oder Schließen dieses Tabs im Browser. Ein Cookie speichert Ihre Sprache. Wir führen keine Anfragedatenbank. Nutzungsmessung nur mit Zustimmung.|Votre demande et votre estimation restent dans cet onglet jusqu’à leur effacement ou sa fermeture. Un cookie mémorise la langue. Nous ne tenons pas de base de données des demandes. Mesure d’audience sur consentement.",
  "Opening WhatsApp passes your text to WhatsApp. Share and SMS pass it to the app you choose. You control sending. Map links open Google Maps. The hosting provider processes normal web requests, including IP addresses.|WhatsApp විවෘත කළ විට පෙළ එයට යයි. බෙදාගැනීම හා SMS තෝරන යෙදුමට යයි. යැවීම ඔබ සතුයි. සිතියම් Google Maps වෙත යයි. සත්කාරකයා IP ලිපින ඇතුළු සාමාන්‍ය ඉල්ලීම් සකසයි.|WhatsApp திறந்தால் செய்தி அதற்குச் செல்லும். பகிர்வும் SMS உம் தேர்ந்த செயலிக்குச் செல்லும். நீங்களே அனுப்ப வேண்டும். வரைபடம் Google Maps திறக்கும். சேவையகம் IP முகவரி உட்பட வழக்கமான கோரிக்கைகளைச் செயலாக்கும்.|Beim Öffnen von WhatsApp wird der Text an WhatsApp übergeben. Teilen und SMS verwenden Ihre gewählte App. Sie entscheiden über den Versand. Karten öffnen Google Maps. Der Hoster verarbeitet Anfragen einschließlich der IP-Adresse.|Ouvrir WhatsApp lui transmet votre texte. Le partage et les SMS utilisent l’application choisie. Vous décidez de l’envoi. Les cartes ouvrent Google Maps. L’hébergeur traite les requêtes, dont l’adresse IP.",
];
