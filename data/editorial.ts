import { business as b, money } from "./config";
export const subtitle =
  "Plan a private tour or hire a vehicle with a driver from Galle.|පෞද්ගලික සංචාරයක් සැලසුම් කරන්න හෝ ගාල්ලෙන් රියදුරු සමඟ වාහනයක් කුලියට ගන්න.|தனிப்பட்ட சுற்றுலா திட்டமிடுங்கள் அல்லது காலியில் சாரதியுடன் வாகனம் வாடகைக்கு எடுங்கள்.";
export const plan = "Plan a custom trip|ගමන සැලසුම් කරන්න|பயணத்தைத் திட்டமிடுங்கள்";
export const quote = "Request a quote|මිල විමසන්න|விலை கேட்கவும்";
export const confirm =
  "Availability and final charges require confirmation.|ලබාගත හැකි බව හා අවසන් ගාස්තු තහවුරු කළ යුතුය.|கிடைப்பும் இறுதிக் கட்டணமும் உறுதி செய்யப்பட வேண்டும்.";
export const allowance = b.poolMileage
  ? "Unused kilometres carry over.|ඉතිරි දුර ගෙන යයි.|மீதித் தூரம் அடுத்த நாளுக்கு சேரும்."
  : "Unused kilometres do not carry over to another day.|දිනක ඉතිරි දුර වෙනත් දිනකට එකතු නොවේ.|மீதிக் கிலோமீட்டர்கள் அடுத்த நாளுக்குச் சேராது.";
export const intro =
  "Tell us where you want to wake up, how far you like to travel in a day and what you’d hate to miss. From our base in Galle, we’ll help you connect the stops, with time for a long lunch or one more swim.|ඔබ කැමති නවාතැන්, දිනකට යා හැකි දුර සහ අනිවාර්යයෙන් බලන්න කැමති තැන් කියන්න. ගාල්ලේ සිට අපි ඔබේ විවේකයටත් ඉඩ තබා ගමන සැලසුම් කරමු.|தங்க விரும்பும் இடம், நாளொன்றில் பயணிக்க விரும்பும் தூரம், தவறவிடக் கூடாத இடங்களைச் சொல்லுங்கள். ஓய்வுக்கும் நீச்சலுக்கும் நேரம் ஒதுக்கி காலியிலிருந்து உங்கள் பயணத்தைத் திட்டமிட உதவுகிறோம்.";
export const steps = [
  [
    "Choose a starting point|ආරම්භය තෝරන්න|தொடக்கத்தைத் தேர்ந்தெடுங்கள்",
    "Share your arrival town and time.|එන නගරය හා වේලාව කියන්න.|வரும் ஊரும் நேரமும் சொல்லுங்கள்.",
  ],
  [
    "Set your dates|දින තෝරන්න|தேதிகளைத் தேர்ந்தெடுங்கள்",
    "Include the day you need to leave.|පිටත්වන දිනයත් දෙන්න.|புறப்படும் நாளையும் சேருங்கள்.",
  ],
  [
    "Meet your group|කණ්ඩායම හඳුනා ගනිමු|குழுவை அறிவோம்",
    "Tell us about children and luggage.|දරුවන් හා ගමන් මලු ගැන කියන්න.|குழந்தைகள், பொதிகளைப் பற்றிச் சொல்லுங்கள்.",
  ],
  [
    "Pick your highlights|කැමති තැන් තෝරන්න|முக்கிய இடங்களைத் தேருங்கள்",
    "Choose one priority for each day.|දිනකට එක් ප්‍රධාන තැනක් තෝරන්න.|நாளுக்கு ஒரு முக்கிய இடம் தேருங்கள்.",
  ],
  [
    "Check the drive|ගමන් දුර බලන්න|தூரம் பாருங்கள்",
    "Allow for meals and slow mountain roads.|ආහාර හා කඳු මාර්ග සඳහා කාලය තබන්න.|உணவும் மலைப்பாதையும் நேரம் எடுக்கும்.",
  ],
  [
    "Plan your nights|රැය සැලසුම් කරන්න|இரவுகளைத் திட்டமிடுங்கள்",
    "Stay longer where you want to explore.|කැමති තැන වැඩිපුර නවතින්න.|பிடித்த இடத்தில் அதிகம் தங்குங்கள்.",
  ],
  [
    "Review the quote|මිල බලන්න|கட்டணத்தைப் பாருங்கள்",
    "Ask which costs are covered.|ඇතුළත් ගාස්තු විමසන්න.|எந்தச் செலவுகள் அடங்கும் எனக் கேளுங்கள்.",
  ],
  ["Confirm the details|විස්තර තහවුරු කරන්න|விவரங்களை உறுதிசெய்யுங்கள்", confirm],
];
export const faqs = [
  [
    "Can I start outside Galle?|ගාල්ලෙන් පිට ආරම්භ කළ හැකිද?|காலிக்கு வெளியே தொடங்கலாமா?",
    "Yes. Send both pickup and drop-off towns so we can check the route and availability.|ඔව්. ගමන ඇරඹෙන හා අවසන් වන නගර දෙකම කියන්න.|ஆம். பாதையையும் கிடைப்பையும் சரிபார்க்க இரு ஊர்களையும் அனுப்புங்கள்.",
  ],
  [
    "Can we return the same day?|එදිනම ආපසු එන්න පුළුවන්ද?|ஒரே நாளில் திரும்பலாமா?",
    "Select the same start and end date. Tell us your latest return time.|ආරම්භයට හා අවසානයට එකම දිනය තෝරා එන්න ඕන වේලාව කියන්න.|ஒரே நாளைத் தேர்ந்து திரும்ப வேண்டிய நேரத்தைத் தெரிவிக்கவும்.",
  ],
  [
    "How is mileage counted?|දුර ගණනය කරන්නේ කෙසේද?|தூரம் எப்படிக் கணக்கிடப்படும்?",
    allowance,
  ],
  [
    "What does driver hire cover?|කුලියට ඇතුළත් මොනවාද?|வாடகையில் என்ன அடங்கும்?",
    "A driver is included. Confirm fuel, tolls, parking and any other charges in writing.|රියදුරු ඇතුළත්. ඉන්ධන, මාර්ග හා ගාල් ගාස්තු ලිඛිතව විමසන්න.|சாரதி அடங்குவார். எரிபொருள், சுங்கம், நிறுத்தக் கட்டணங்களை எழுத்தில் உறுதி செய்யுங்கள்."
      .split("|")
      .map((s) => money(b.daily) + " · " + b.km + " km. " + s)
      .join("|"),
  ],
  [
    "Is a package the same price?|සංචාරයේ මිලත් එයමද?|சுற்றுலாவுக்கும் அதே விலையா?",
    "Tours are quoted separately. Ask about tickets, accommodation and safari vehicles before committing.|සංචාර මිල වෙනමය. ටිකට්, නවාතැන් හා සෆාරි රථ ගැන කලින් අසන්න.|சுற்றுலாவுக்குத் தனி விலை. நுழைவுச்சீட்டு, தங்குமிடம், சஃபாரி வாகனம் பற்றி முன்பே கேளுங்கள்.",
  ],
  [
    "Does my enquiry reserve a vehicle?|විමසුමෙන් රථය වෙන් වෙනවාද?|விசாரணை வாகனத்தைப் பதிவு செய்யுமா?",
    "No. Send the prepared message and wait for direct confirmation before making plans.|නැත. පණිවිඩය යවා තහවුරු වන තෙක් රැඳෙන්න.|இல்லை. செய்தியை அனுப்பி நேரடி உறுதிப்படுத்தலுக்குக் காத்திருங்கள்.",
  ],
  [
    "Can we change a stop?|නැවතුම වෙනස් කළ හැකිද?|நிறுத்தத்தை மாற்றலாமா?",
    "Send your preferred change. We’ll check the distance and any impact on the quote.|වෙනස කියන්න. දුර හා මිල බලමු.|மாற்றத்தைச் சொல்லுங்கள். தூரமும் விலையும் சரிபார்ப்போம்.",
  ],
  [
    "Are sightings guaranteed?|සතුන් දැකීම සහතිකද?|விலங்குகளைப் பார்ப்பது உறுதியா?",
    "No. Wildlife moves freely. Check park opening and access before travel.|නැත. සතුන් නිදහසේ යයි. උද්‍යානය විවෘතදැයි විමසන්න.|இல்லை. விலங்குகள் சுதந்திரமாகச் சுற்றுகின்றன. பூங்கா திறப்பை விசாரிக்கவும்.",
  ],
];
export const articles = [
  {
    slug: "walking-galle-fort",
    photo: 0,
    title:
      "A morning walk around Galle Fort|ගාලු කොටුවේ උදෑසනක්|காலிக் கோட்டையில் காலை நடை",
    paragraphs: [
      "Start at the clock tower while the grass is still damp. Look inland first, across the cricket ground, then turn towards the sea. The change of view is a good way to get your bearings.|තණකොළ තෙත තිබියදීම ඔරලෝසු කණුවෙන් පටන් ගන්න. ක්‍රිකට් පිටිය බලා මුහුදට හැරී දිශාව සොයාගන්න.|பனியுள்ள காலையில் மணிக்கூட்டுக் கோபுரத்தில் தொடங்குங்கள். முதலில் கிரிக்கெட் மைதானத்தைப் பார்த்து, பிறகு கடல் பக்கம் திரும்பி திசையை அறியுங்கள்.",
      "Follow the western ramparts towards Flag Rock, staying back from the edge. The lighthouse lies around the next corner. Save the exposed stretch for early morning and carry water.|බටහිර පවුර දිගේ ෆ්ලැග් රොක් වෙත අයිනෙන් ඈත්ව යන්න. ඊළඟ වංගුවේ ප්‍රදීපාගාරයයි. උදෙන්ම වතුර ගෙන යන්න.|மேற்கு மதில் வழியே விளிம்பைத் தவிர்த்து கொடிப் பாறைக்குச் செல்லுங்கள். அடுத்த திருப்பத்தில் கலங்கரை விளக்கம். தண்ணீருடன் காலை நேரத்தில் நடக்கவும்.",
      "Turn inland for breakfast on a shady lane. This is a lived-in neighbourhood, so keep doorways clear and ask before photographing people. Agree on a meeting street with your driver before leaving the walls.|සෙවණ ඇති වීදියක උදෑසන ආහාරය ගන්න. දොරටු අවහිර නොකර ඡායාරූපයට අවසර ගන්න. රියදුරු හමුවන තැන කලින් කතා කරගන්න.|நிழலான தெருவில் காலை உணவை முடிக்கவும். குடியிருப்போரின் வாயிலை மறைக்காதீர்கள். படம் எடுக்க அனுமதி கேளுங்கள். சாரதியைச் சந்திக்கும் தெருவை முடிவு செய்யுங்கள்.",
    ],
  },
  {
    slug: "hill-country",
    photo: 19,
    title:
      "How to pace a hill-country trip|කඳුකර ගමනකට කාලය බෙදමු|மலைப் பயணத்துக்கு நேரம் ஒதுக்குவது எப்படி",
    paragraphs: [
      "The line from Kandy to Ella looks short on a map. Each bend changes the view and slows the drive. Break the journey with a night in Nuwara Eliya.|මහනුවර සිට ඇල්ලට සිතියමේ දුර අඩුයි. වංගු නිසා ගමන දිගයි. නුවරඑළියේ රැයක් නවතින්න.|கண்டி முதல் எல்ல வரை வரைபடத்தில் குறுகியது. வளைவுகள் பயணத்தைத் தாமதிக்கும். நுவரெலியாவில் ஓரிரவு தங்குங்கள்.",
      "Pick one walk for each morning. If cloud settles over the ridge, switch to a tea stop and hold the next morning open. Pack a dry layer in the day bag.|උදෑසනකට එක් මඟක් තෝරන්න. මීදුම නම් තේ විවේකයක් ගෙන පසුදාට මාරු කරන්න. වියළි ඇඳුමක් ගන්න.|காலைக்கு ஒரு நடை போதும். பனி சூழ்ந்தால் தேநீர் அருந்தி மறுநாள் நடக்கவும். உலர்ந்த ஆடை வைத்திருங்கள்.",
      "For a rail segment, check Sri Lanka Railways for your date before changing the road plan. Agree which station the driver will meet you at and where your luggage will travel.|දුම්රියට මාරු වීමට පෙර දින පරීක්ෂා කරන්න. රියදුරු හමුවන ස්ථානය හා ගමන් මලු ගැන තීරණය කරන්න.|சாலைத் திட்டத்தை மாற்றுமுன் இலங்கை ரயில்வேயில் தேதியைப் பாருங்கள். சாரதியைச் சந்திக்கும் நிலையத்தையும் பொதிகள் செல்லும் முறையையும் முடிவு செய்யுங்கள்.",
    ],
  },
  {
    slug: "driver-costs",
    photo: 7,
    title:
      "Estimating daily driver costs|දෛනික රථ කුලිය ගණනය කරමු|தின வாடகையைக் கணக்கிடுவது எப்படி",
    paragraphs: [
      "List each day separately, including detours from your overnight stop. A beach day and a transfer day can have very different costs even when the average looks low.|නවාතැනේ සිට අමතර ගමන් ඇතුළුව දින වෙන්ව ලියන්න. වෙරළ දිනක හා දිගු ගමනක වියදම වෙනස්ය.|தங்குமிடத்திலிருந்து சிறு பயணங்களையும் தினமும் எழுதுங்கள். கடற்கரை நாளுக்கும் இடமாற்ற நாளுக்கும் செலவு மாறும்.",
      allowance,
      "For example, try 100 km on day one and 200 km on day two in the calculator. Look at the excess on the second day, then send both distances with your pickup points for a confirmed quote.|උදාහරණයට පළමු දින කිමී 100 හා දෙවැන්නට 200 යොදන්න. දෙවැනි දින අමතර දුර බලා ස්ථාන සමඟ මිල විමසන්න.|முதல் நாள் 100 கிமீ, அடுத்த நாள் 200 கிமீ கொடுத்துப் பாருங்கள். இரண்டாம் நாள் கூடுதலைக் கவனித்து ஏறும் இடங்களுடன் விலை கேளுங்கள்.",
    ],
  },
];
export const privacy = [
  "Your enquiry draft and trip estimate stay in this browser tab until you clear them or close the tab. A cookie remembers your language. We don’t run an enquiry database or analytics scripts.|විමසුම හා ඇස්තමේන්තුව මකන තුරු හෝ ටැබය වසන තුරු මෙහි ඇත. කුකියක භාෂාව තබයි. විමසුම් ගබඩාවක් හෝ විශ්ලේෂණයක් නැත.|வரைவும் மதிப்பீடும் அழிக்கும் வரை அல்லது தாவலை மூடும் வரை இங்கே இருக்கும். மொழியை குக்கி நினைவில் வைக்கும். விசாரணை தரவுத்தளமோ பகுப்பாய்வோ இல்லை.",
  "Opening WhatsApp passes your text to WhatsApp. Share and SMS pass it to the app you choose. You control sending. Map links open Google Maps. The hosting provider processes normal web requests, including IP addresses.|WhatsApp විවෘත කළ විට පෙළ එයට යයි. බෙදාගැනීම හා SMS තෝරන යෙදුමට යයි. යැවීම ඔබ සතුයි. සිතියම් Google Maps වෙත යයි. සත්කාරකයා IP ලිපින ඇතුළු සාමාන්‍ය ඉල්ලීම් සකසයි.|WhatsApp திறந்தால் செய்தி அதற்குச் செல்லும். பகிர்வும் SMS உம் தேர்ந்த செயலிக்குச் செல்லும். நீங்களே அனுப்ப வேண்டும். வரைபடம் Google Maps திறக்கும். சேவையகம் IP முகவரி உட்பட வழக்கமான கோரிக்கைகளைச் செயலாக்கும்.",
];
