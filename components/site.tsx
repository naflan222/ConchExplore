"use client";
import { Metrics, event } from "./metrics";
import {
  alt as caption,
  visits,
  guideFAQ,
  rates,
  rentalText,
} from "@/data/guide";
import { directoryPages, directoryPath, driverTitle } from "@/data/strategy";
import { useState, useRef, useEffect, ReactNode } from "react";
import {
  PhoneCall,
  Menu,
  ChevronDown,
  Globe,
  MapPinned,
  MessagesSquare,
  CarFront,
  Images,
  ChevronLeft,
  ChevronRight,
  X,
  Heart,
  Users,
  Landmark,
  Binoculars,
  Umbrella,
  Mountain,
  Clock,
  MapPin,
  MessageCircle,
  CalendarDays,
  ArrowRight,
  Pause,
  Play,
} from "lucide-react";
import {
  Locale,
  business as b,
  url,
  telephone,
  whatsapp,
  money,
  estimate,
  locales,
} from "@/data/config";
import { pages, routes, driver } from "@/data/pages";
import { places, images, interests, categories } from "@/data/places";
import { tours, Tour, duration, stay } from "@/data/tours";
import {
  articles,
  plan,
  quote,
  subtitle,
  steps,
  intro,
  faqs,
  privacy,
  confirm,
} from "@/data/editorial";
import { Site, useSite, Calculator, Form } from "./flow";
const all = places.map((_, i) => i);
const nav = ["", "destinations", "tours", driver, "about", "contact"];
const menus: Record<string, string[]> = {
  destinations: ["gallery", "guides"],
  tours: ["how-we-plan", "faq"],
  about: ["how-we-plan", "contact"],
};
const ideas = "Trip ideas|සංචාර යෝජනා|பயண யோசனைகள்|Reiseideen|Idées de voyage";
const tips =
  "Tips for your trip|ගමනට උපදෙස්|பயணக் குறிப்புகள்|Reisetipps|Conseils pratiques";
const learn = "Learn more|තව දැනගන්න|மேலும் அறிய|Mehr erfahren|En savoir plus";
const ask =
  "Get in touch|අප අමතන්න|தொடர்பு கொள்ளுங்கள்|Kontakt aufnehmen|Nous contacter";
const noResults =
  "No matches. Try another option.|ගැළපීම් නැත. වෙනත් තේරීමක් බලන්න.|பொருத்தம் இல்லை. வேறு தேர்வு செய்யுங்கள்.|Keine Treffer. Andere Auswahl versuchen.|Aucun résultat. Modifiez les critères.";
const map = "Open map|සිතියම|வரைபடம்|Karte öffnen|Voir la carte";
const goMap = (q: string) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
const galleryLabel =
  "Open gallery|ඡායාරූප බලන්න|படங்களைத் திற|Galerie öffnen|Ouvrir la galerie";
function Pic({ i, hero = false }: { i: number; hero?: boolean }) {
  const { l } = useSite();
  const name = images[i],
    alt = caption(l, i);
  return (
    <img
      className="photo"
      alt={alt}
      src={"/photos/" + name + ".webp"}
      width={i === 34 ? 1858 : 619}
      height={i === 34 ? 846 : 619}
      fetchPriority={hero ? "high" : "auto"}
      loading={hero ? "eager" : "lazy"}
      srcSet={
        "/photos/" +
        name +
        "-sm.webp 360w, " +
        (i === 34 ? "/photos/coast-960.webp 960w, " : "") +
        "/photos/" +
        name +
        ".webp " +
        (i === 34 ? "1858" : "619") +
        "w"
      }
      sizes={
        hero
          ? "100vw"
          : i === 34
            ? "auto, 100vw"
            : "auto, (max-width:768px) 95vw, 44vw"
      }
      decoding={hero ? "auto" : "async"}
    />
  );
}
function Link({
  p,
  children,
  cls = "",
}: {
  p: string;
  children?: ReactNode;
  cls?: string;
}) {
  const { l, tr } = useSite();
  return (
    <a className={cls} href={url(l, p)}>
      {children ?? tr(pages[p][0])}
    </a>
  );
}
function Brand() {
  return (
    <Link p="" cls="logo">
      <img src="/brand.svg" alt={b.name} width="128" height="82" />
    </Link>
  );
}
function Header() {
  const { tr, l, path } = useSite();
  const [open, toggle] = useState(false),
    [sub, expand] = useState("-");
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          expand("-");
        }
      }}
    >
      <div className="bound bar">
        <Brand />
        <button
          className="hamb"
          aria-label={tr("Menu|මෙනුව|பட்டி|Menü|Menu")}
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "open" : ""}>
          {nav.map((p) => (
            <div
              key={p}
              className={"navItem " + (p === path ? "current" : "")}
              onMouseEnter={() => {
                if (matchMedia("(hover:hover)").matches) expand(p);
              }}
              onMouseLeave={() => expand("-")}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) expand("-");
              }}
            >
              <Link p={p} />
              {menus[p] && (
                <>
                  <button
                    aria-label={tr(pages[p][0]) + " +"}
                    aria-expanded={sub === p}
                    onClick={(e) =>
                      expand(
                        e.detail > 0 && matchMedia("(hover:hover)").matches
                          ? p
                          : sub === p
                            ? "-"
                            : p,
                      )
                    }
                  >
                    <ChevronDown size={15} />
                  </button>
                  {sub === p && (
                    <div className="drop">
                      {menus[p].map((x) => (
                        <Link p={x} key={x} />
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
          <label className="lang">
            <Globe size={17} />
            <select
              aria-label={tr("Language|භාෂාව|மொழி|Sprache|Langue")}
              value={l}
              onChange={(e) => {
                const v = e.target.value as Locale;
                event("language_change", v, path);
                document.cookie =
                  "language=" + v + "; Max-Age=31536000; SameSite=Lax; Path=/";
                location.assign(url(v, path) + location.search + location.hash);
              }}
            >
              {locales.map((v) => (
                <option value={v} key={v}>
                  {b.languages[v]}
                </option>
              ))}
            </select>
          </label>
        </nav>
        <a className="telephone" href={telephone()}>
          <PhoneCall size={31} />
          <span>
            <small>
              {tr(
                "Need help? Call us|අප අමතන්න|அழைக்கவும்|Fragen? Rufen Sie an|Appelez-nous",
              )}
            </small>
            <strong>{b.phones[0]}</strong>
          </span>
        </a>
      </div>
    </header>
  );
}
function Footer() {
  const { tr } = useSite();
  return (
    <footer>
      <Pic i={34} />
      <div className="bound">
        <div className="strip">
          <div>
            <h3>
              {tr(
                "Quick trip request|ඉක්මන් විමසුම|விரைவு விசாரணை|Kurzanfrage|Demande rapide",
              )}
            </h3>
            <p>{tr(plan)}</p>
          </div>
          <Form mode="footer" />
        </div>
        <div className="footerGrid">
          <div>
            <Brand />
            <p>{b.address}</p>
            {b.phones.map((p, i) => (
              <a key={p} href={telephone(i)}>
                {p}
              </a>
            ))}
          </div>
          {[
            ["destinations", "gallery", "guides"],
            ["tours", driver, "faq"],
            ["about", "how-we-plan", "contact", "privacy"],
          ].map((group, i) => (
            <div key={i}>
              <h4>
                {tr(
                  [
                    "Explore|ගවේෂණය|ஆராயுங்கள்|Entdecken|Découvrir",
                    "Plan|සැලසුම|திட்டம்|Planen|Préparer",
                    "Company|ආයතනය|நிறுவனம்|Unternehmen|Agence",
                  ][i],
                )}
              </h4>
              {group.map((p) => (
                <Link p={p} key={p} />
              ))}
            </div>
          ))}
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} {b.name}
          <Link p="privacy" />
        </div>
      </div>
    </footer>
  );
}
function Banner({
  i,
  children,
  cls = "",
}: {
  i: number;
  children: ReactNode;
  cls?: string;
}) {
  return (
    <section className={"banner " + cls}>
      <Pic i={i} hero={cls.includes("heading")} />
      <div className="bound">{children}</div>
    </section>
  );
}
function Hero() {
  const { tr } = useSite();
  const [frame, set] = useState(0),
    [paused, pause] = useState(false);
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const timer = setInterval(() => set((i) => (i + 1) % 4), 10000);
    return () => clearInterval(timer);
  }, [paused]);
  return (
    <>
      <section className={"banner mainHero " + (paused ? "paused" : "")}>
        <div className="slide" key={frame}>
          <Pic i={[34, 1, 10, 4][frame]} hero />
        </div>
        <div className="heroCopy">
          <strong className="eyebrow">
            {tr(
              "Welcome to|සාදරයෙන් පිළිගනිමු|வரவேற்கிறோம்|Willkommen bei|Bienvenue chez",
            )}{" "}
            {b.name}
          </strong>
          <h1>
            {tr(
              "Explore Sri Lanka|ශ්‍රී ලංකාව බලන්න|இலங்கையை உங்கள்|Sri Lanka privat|Circuits privés",
            )}{" "}
            <br />
            {tr(
              "with Private Tours|ඔබේ රිද්මයට.|வேகத்தில் காணுங்கள்.|entdecken|au Sri Lanka",
            )}
          </h1>
          <p>{tr(subtitle)}</p>
        </div>
        <button
          className="pause"
          aria-label={tr(
            paused
              ? "Play|අරඹන්න|இயக்கு|Starten|Lire"
              : "Pause|නවතන්න|இடைநிறுத்து|Pause|Pause",
          )}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </section>
      <div className="bound overlap">
        <Form mode="hero" />
      </div>
    </>
  );
}
function Intro() {
  const { tr, path } = useSite();
  return (
    <section className="pad rope">
      <div className="bound split">
        <div>
          <strong className="eyebrow">
            {tr("Who we are|අප ගැන|நாங்கள் யார்|Wer wir sind|Qui sommes-nous ?")}
          </strong>
          <h2>
            {tr(
              "From Galle, with time to explore.|ගාල්ලෙන් පටන් ගෙන නිදහසේ බලන්න.|காலியிலிருந்து நிதானமாகச் சுற்றுங்கள்.|Von Galle aus in aller Ruhe reisen.|Prenez le temps de découvrir l’île depuis Galle.",
            )}
          </h2>
          <p>{tr(intro)}</p>
          <Link p={path === "about" ? "how-we-plan" : "about"} cls="btn">
            {tr(path === "about" ? pages["how-we-plan"][0] : pages.about[0])}
          </Link>
        </div>
        <div className="prints">
          <Pic i={31} />
          <Pic i={32} />
        </div>
      </div>
    </section>
  );
}
function Gallery({
  list = all,
  mode = "grid",
}: {
  list?: number[];
  mode?: string;
}) {
  const { tr } = useSite();
  const dlg = useRef<HTMLDialogElement>(null);
  const [index, set] = useState(0);
  function change(i: number) {
    set((i + list.length) % list.length);
  }
  const open = (i: number) => {
    set(i);
    dlg.current?.showModal();
  };
  const label = tr(galleryLabel);
  return (
    <>
      {mode === "play" ? (
        <button className="play" aria-label={label} onClick={() => open(0)}>
          <Images size={35} />
        </button>
      ) : (
        <div className={"photos " + mode}>
          {list.map((id, i) => (
            <button
              key={id}
              onClick={() => open(i)}
              aria-label={label + " " + tr(places[id]?.[1] || b.name)}
            >
              <Pic i={id} />
              {mode === "grid" && <strong>{tr(places[id][1])}</strong>}
            </button>
          ))}
        </div>
      )}
      <dialog
        ref={dlg}
        aria-label={label}
        onClick={(e) => {
          if (e.currentTarget === e.target) dlg.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") change(index - 1);
          if (e.key === "ArrowRight") change(index + 1);
        }}
      >
        <button
          aria-label={tr("Close|වසන්න|மூடு|Schließen|Fermer")}
          onClick={() => dlg.current?.close()}
        >
          <X />
        </button>
        <Pic i={list[index]} />
        <div className="actions">
          <button
            aria-label={tr("Previous|පෙර|முன்|Zurück|Précédent")}
            onClick={() => change(index - 1)}
          >
            <ChevronLeft />
          </button>
          <b aria-live="polite">{tr(places[list[index]]?.[1] || b.name)}</b>
          <button
            aria-label={tr("Next|ඊළඟ|அடுத்து|Weiter|Suivant")}
            onClick={() => change(index + 1)}
          >
            <ChevronRight />
          </button>
        </div>
      </dialog>
    </>
  );
}
function Services() {
  const { tr } = useSite();
  return (
    <>
      <Banner i={10} cls="scenic">
        <h2>
          {tr(
            "Where will the road take you?|ඔබේ මීළඟ ගමන කොතැනටද?|அடுத்து எங்கு செல்கிறீர்கள்?|Wohin führt Ihre Reise?|Où vous mènera la route ?",
          )}
        </h2>
        <p>{tr(pages.gallery[2])}</p>
        <Gallery mode="play" />
      </Banner>
      <div className="bound cards lift">
        {[MapPinned, CarFront, MessagesSquare].map((Icon, i) => (
          <Link p={["tours", driver, "contact"][i]} key={i}>
            <Icon />
            <h3 className="size4">
              {tr(
                [
                  "Custom routes|ඔබට ගැළපෙන මාර්ග|தனிப்பாதைகள்|Individuelle Routen|Circuits sur mesure",
                  pages[driver][0],
                  "Direct trip enquiries|කෙළින්ම විමසන්න|நேரடி விசாரணை|Direkte Anfragen|Demandes directes",
                ][i],
              )}
            </h3>
            <p>
              {tr(
                [
                  "Choose the stops and the pace.|නැවතුම් හා වේගය තෝරන්න.|இடங்களையும் வேகத்தையும் தேருங்கள்.|Wählen Sie Orte und Tempo.|Choisissez vos étapes et votre rythme.",
                  pages[driver][2],
                  "Share your plans on WhatsApp.|WhatsApp මඟින් අදහස් එවන්න.|WhatsApp இல் திட்டத்தை அனுப்பவும்.|Senden Sie Ihre Pläne per WhatsApp.|Partagez votre projet sur WhatsApp.",
                ][i],
              )}
            </p>
          </Link>
        ))}
      </div>
    </>
  );
}
function Destinations({ directory = false }) {
  const { tr } = useSite();
  const { path } = useSite();
  const page =
    directory && path.includes("/page/")
      ? Number(path.split("/").pop()) - 1
      : 0;
  return (
    <section className="pad bound center">
      <h2>
        {tr(
          "Explore Sri Lanka|ලංකාව ගවේෂණය කරන්න|இலங்கையை ஆராயுங்கள்|Sri Lanka entdecken|Découvrir le Sri Lanka",
        )}
      </h2>
      <p>{tr(pages.destinations[2])}</p>
      <div className="tiles">
        {places
          .slice(page * 6, page * 6 + 6)
          .map(([slug, title, cat, , , desc], i) => (
            <Link p={"destinations/" + slug} key={slug}>
              <Pic i={page * 6 + i} />
              <span className="badge">{tr(categories[cat])}</span>
              <div>
                <h3>{tr(title)}</h3>
                <p>{tr(desc)}</p>
                <span className="outline">
                  {tr("View guide|විස්තර|வழிகாட்டி|Zum Reiseführer|Voir le guide")}
                </span>
              </div>
            </Link>
          ))}
      </div>
      {directory && (
        <div className="actions">
          {Array.from({ length: directoryPages }, (_, n) => (
            <Link p={directoryPath(n)} key={n} cls={n === page ? "btn" : ""}>
              {n + 1}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
function Interests() {
  const { tr } = useSite();
  return (
    <section className="pad sand center">
      <div className="bound">
        <strong className="eyebrow">
          {tr("What we offer|අපේ සේවා|எங்கள் சேவைகள்|Unser Angebot|Nos services")}
        </strong>
        <h2>
          {tr(
            "Find your kind of journey.|ඔබට ගැළපෙන ගමන සොයන්න.|உங்கள் விருப்பப் பயணத்தைக் கண்டறியுங்கள்.|Welche Reise passt zu Ihnen?|Quel voyage vous ressemble ?",
          )}
        </h2>
        <div className="cards">
          {[Heart, Users, Landmark, Binoculars, Umbrella, Mountain].map(
            (Icon, i) => (
              <Link p={"tours?interest=" + i} key={i}>
                <Icon />
                <h3 className="size4">{tr(interests[i])}</h3>
                <p>{tr(places[[4, 15, 1, 5, 6, 10][i]][5])}</p>
              </Link>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
function Tips() {
  const { tr } = useSite();
  return (
    <section className="pad rope">
      <div className="bound tips">
        <div className="print">
          <Pic i={33} />
        </div>
        <div>
          <strong className="eyebrow">{tr(pages.guides[0])}</strong>
          <h2>{tr(tips)}</h2>
          <div className="notes">
            {articles.slice(0, 2).map((a, i) => (
              <Link p={"guides/" + a.slug} key={i}>
                <p>{tr(a.paragraphs[0])}</p>
                <strong>
                  <ArrowRight /> {tr(a.title)}
                </strong>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
function Promo({ facts = false }) {
  const { tr } = useSite();
  return (
    <>
      <Banner i={2} cls={facts ? "scenic" : ""}>
        <strong className="eyebrow">{tr(pages[driver][0])}</strong>
        <h2>
          {tr(
            "Explore Sri Lanka with a driver|රියදුරෙකු සමඟ ලංකාව බලන්න|சாரதியுடன் இலங்கையைச் சுற்றுங்கள்|Sri Lanka mit Fahrer entdecken|Explorer le Sri Lanka avec chauffeur",
          )}
        </h2>
        <p>{tr(confirm)}</p>
        <Link p={driver + "#estimate"} cls="btn">
          {tr(
            "Calculate my estimate|කුලිය ගණනය කරන්න|கணக்கிடுங்கள்|Kosten berechnen|Calculer le tarif",
          )}
        </Link>
      </Banner>
      {facts && (
        <div className="bound stats lift">
          {[money(b.daily), b.km + " km", money(b.extra), b.driver].map(
            (v, i) => (
              <div key={i}>
                <strong>{v}</strong>
                {tr(
                  [
                    "Daily rate|දිනක කුලිය|தின விலை|Tagespreis|Tarif journalier",
                    "Included per day|දිනකට ඇතුළත්|தினமும் அடங்கும்|Pro Tag inklusive|Inclus par jour",
                    "Per extra km|අමතර කිමී එකකට|கூடுதல் கிமீ ஒன்றுக்கு|Pro Mehrkilometer|Par km supplémentaire",
                    "Driver included|රියදුරු ඇතුළත්|சாரதி உட்பட|Fahrer inklusive|Chauffeur inclus",
                  ][i],
                )}
              </div>
            ),
          )}
        </div>
      )}
    </>
  );
}
function TourCards({
  list = tours,
  filter = false,
}: {
  list?: Tour[];
  filter?: boolean;
}) {
  const { tr, l } = useSite();
  const [tag, set] = useState(""),
    [days, setDays] = useState("");
  useEffect(() => {
    if (filter) {
      const v = new URLSearchParams(location.search).get("interest");
      if (v && interests[+v]) requestAnimationFrame(() => set(v));
    }
  }, [filter]);
  const shown = list.filter(
    (o) =>
      (!tag || o.tags.includes(+tag)) && (!days || o.days.length === +days),
  );
  return (
    <section className="pad wide center">
      <h2>{tr(ideas)}</h2>
      <p>{tr(pages.tours[2])}</p>
      {filter && (
        <div className="filters">
          <select
            aria-label={tr("Interest|රුචිය|விருப்பம்|Interesse|Thème")}
            value={tag}
            onChange={(e) => set(e.target.value)}
          >
            <option value="">
              {tr("All interests|සියල්ල|அனைத்தும்|Alle Interessen|Tous les thèmes")}
            </option>
            {interests.map((v, i) => (
              <option key={v} value={i}>
                {tr(v)}
              </option>
            ))}
          </select>
          <select
            aria-label={tr("Duration|කාලය|காலம்|Dauer|Durée")}
            value={days}
            onChange={(e) => setDays(e.target.value)}
          >
            <option value="">
              {tr(
                "Any duration|ඕනෑම කාලයක්|எத்தனை நாளும்|Beliebige Dauer|Toute durée",
              )}
            </option>
            {tours
              .filter(
                (o, i) =>
                  tours.findIndex((v) => v.days.length === o.days.length) === i,
              )
              .sort((a, b) => a.days.length - b.days.length)
              .map((o) => (
                <option key={o.slug} value={o.days.length}>
                  {duration(l, o.days.length)}
                </option>
              ))}
          </select>
          <button
            onClick={() => {
              set("");
              setDays("");
              history.replaceState(null, "", location.pathname);
            }}
          >
            {tr("Reset|යළි සකසන්න|மீட்டமை|Zurücksetzen|Réinitialiser")}
          </button>
        </div>
      )}
      {!shown.length && <p role="status">{tr(noResults)}</p>}
      <div className="tourgrid">
        {shown.map((o) => (
          <Link p={"tours/" + o.slug} key={o.slug}>
            <div className="cover">
              <Pic i={o.photo} />
              <span className="badge">
                <Clock size={15} />
                {duration(l, o.days.length)}
              </span>
            </div>
            <div>
              <h3 className="size4">{tr(o.title)}</h3>
              <p>{tr(o.intro)}</p>
              <span className="btn">{tr(quote)}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
function CTA() {
  const { tr } = useSite();
  return (
    <Banner i={15}>
      <h2>{tr(plan)}</h2>
      <p>{tr(subtitle)}</p>
      <Link p="contact#enquiry" cls="btn">
        {tr(ask)}
      </Link>
    </Banner>
  );
}
function Mini() {
  const { tr } = useSite();
  return (
    <section className="pad bound split">
      <div>
        <strong className="eyebrow">{tr(ask)}</strong>
        <h2>
          {tr(
            "Where would you like to go?|ඔබ යන්න කැමති කොහෙද?|எங்கு செல்ல விரும்புகிறீர்கள்?|Wohin möchten Sie reisen?|Où voulez-vous aller ?",
          )}
        </h2>
        <p>{tr(subtitle)}</p>
        <Link cls="btn" p="contact" />
      </div>
      <div className="airmail">
        <Form mode="mini" />
      </div>
    </section>
  );
}
function FAQ({ compact = false }) {
  const { tr } = useSite();
  const [search, set] = useState("");
  const result = faqs.filter((r) =>
    r.some((s) => tr(s).toLowerCase().includes(search.trim().toLowerCase())),
  );
  return (
    <div className={compact ? "" : "bound pad center"}>
      <h2>{tr(pages.faq[0])}</h2>
      {!compact && (
        <input
          type="search"
          aria-label={tr(pages.faq[0])}
          placeholder={tr(
            "Search questions|ප්‍රශ්න සොයන්න|கேள்விகளைத் தேடுங்கள்|Fragen durchsuchen|Rechercher une question",
          )}
          value={search}
          onChange={(e) => set(e.target.value)}
        />
      )}
      <div className={compact ? "" : "columns"}>
        {result.length
          ? result.map(([q, a]) => (
              <details key={q}>
                <summary>{tr(q)}</summary>
                <p>{tr(a)}</p>
              </details>
            ))
          : tr(noResults)}
      </div>
    </div>
  );
}
function Detail() {
  const { tr, l, path } = useSite();
  const [title, photo, desc] = routes[path];
  const o = tours.find((o) => "tours/" + o.slug === path);
  const rental = path === driver;
  const p = places[photo];
  const direct = tours.filter((o) => o.route.includes(photo));
  const related = o
    ? []
    : rental
      ? tours.slice(0, 3)
      : direct.length
        ? direct
        : tours.filter((o) => o.route.includes(p[4])).slice(0, 3);
  const route = o?.route.map((i) => places[i][1].split("|")[0] + ", Sri Lanka");
  const directions = route
    ? "https://www.google.com/maps/dir/" +
      route.map(encodeURIComponent).join("/")
    : goMap(rental ? b.address : p[1].split("|")[0] + ", Sri Lanka");
  const list = Array.from(
    new Set(
      o
        ? o.route
        : rental
          ? [0, 4, 2]
          : [photo, p[4], ...related.flatMap((t) => t.route), 34],
    ),
  ).slice(0, 3);
  if (list.length < 3) list.push(31);
  const pace = o
    ? o.days.length === 10
      ? "Active|ක්‍රියාශීලී|சுறுசுறுப்பு|Aktiv|Soutenu"
      : [2, 7].includes(o.days.length)
        ? "Relaxed|සැහැල්ලු|நிதானம்|Entspannt|Détendu"
        : "Moderate|මධ්‍යස්ථ|மிதம்|Gemäßigt|Modéré"
    : "";
  return (
    <>
      <Banner i={photo} cls="heading detail">
        <h1>{tr(rental ? driverTitle : title)}</h1>
        <span>
          <MapPin size={18} />{" "}
          {o
            ? stay(l, o.route[0]) + " → " + stay(l, o.route.at(-1)!)
            : "Sri Lanka"}
        </span>
      </Banner>
      <div className="bound detailGrid">
        <article>
          <h2 className="size3">
            {tr(
              rental
                ? pages[driver][0]
                : o
                  ? "Your route|ගමන් මඟ|பாதை|Ihre Route|Votre parcours"
                  : "Highlights|විශේෂතා|சிறப்புகள்|Höhepunkte|À découvrir",
            )}
          </h2>
          <p>{rental ? rates(l) : tr(desc)}</p>
          {o ? (
            <>
              <p>
                {o.route.map((id, i) => (
                  <span key={i}>
                    {i > 0 && " → "}
                    <Link p={"destinations/" + places[id][0]}>
                      {tr(places[id][1])}
                    </Link>
                  </span>
                ))}
              </p>
              <p>
                {tr(pace)} · {o.tags.map((i) => tr(interests[i])).join(" · ")}
              </p>
              <div className="pair">
                <div>
                  <h3 className="size4">
                    {tr(
                      "Suggested experiences|යෝජිත අත්දැකීම්|பரிந்துரைகள்|Mögliche Erlebnisse|Activités suggérées",
                    )}
                  </h3>
                  {[...new Set(o.route)].slice(0, 3).map((i) => (
                    <p key={i}>✓ {tr(places[i][5])}</p>
                  ))}
                </div>
                <div>
                  <h3 className="size4">
                    {tr(
                      "Confirm with your quote|මිල සමඟ තහවුරු කරන්න|விலையுடன் உறுதி செய்யவும்|Im Angebot prüfen|À confirmer sur le devis",
                    )}
                  </h3>
                  <p>{tr(faqs[4][1])}</p>
                  <p>{tr(places[o.route[1]][6])}</p>
                </div>
              </div>
              <h3>
                {tr("Itinerary|දින සැලැස්ම|தினத் திட்டம்|Reiseverlauf|Itinéraire")}
              </h3>
              {o.days.map((day, i) => (
                <details key={i} open={!i}>
                  <summary>
                    {tr("Day|දිනය|நாள்|Tag|Jour")} {i + 1} ·{" "}
                    {tr(places[day.place][1])}
                  </summary>
                  <p>{tr(day.plan)}</p>
                  {i < o.days.length - 1 && (
                    <b>
                      {tr("Overnight|නවාතැන|இரவு|Übernachtung|Nuit")} ·{" "}
                      {stay(l, day.bed)}
                    </b>
                  )}
                </details>
              ))}
            </>
          ) : rental ? (
            <>
              <p>{tr(rentalText)}</p>
              <p>{tr(faqs[3][1])}</p>
              <p>
                {tr(faqs[4][1])}{" "}
                <Link p="guides/driver-costs">{tr(articles[2].title)}</Link>
              </p>
              <FAQ compact />
            </>
          ) : (
            <>
              <h3 className="size4">{tr(tips)}</h3>
              <p>{tr(visits[photo])}</p>
              <p>{tr(p[6])}</p>
              <p>
                <Clock size={17} />{" "}
                {tr("Allow about|වෙන් කරන්න|ஒதுக்குங்கள்|Etwa|Prévoir environ")}{" "}
                {p[3]} {tr("hours|පැය|மணி|Stunden|heures")}
              </p>
              <h3 className="size4">
                {tr("Nearby stop|ළඟ නැවතුම|அருகில்|In der Nähe|À proximité")}
              </h3>
              <p>
                <Link p={"destinations/" + places[p[4]][0]}>
                  {tr(places[p[4]][1])}
                </Link>
              </p>
            </>
          )}
          {!o && !rental && (
            <>
              {guideFAQ(l, photo).map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
              <p>
                <Link p={driver}>{tr(pages[driver][0])}</Link> ·{" "}
                <Link p="tours">{tr(ideas)}</Link>
              </p>
            </>
          )}
          <Gallery mode="thumbs" list={list} />
          <a className="btn" href="#enquiry">
            {tr(quote)}
          </a>
        </article>
        <aside>
          <div className="orange">
            <h3>{rental ? money(b.daily) : tr(quote)}</h3>
            {o ? (
              duration(l, o.days.length)
            ) : rental ? (
              <>
                {tr(
                  "Per day with a driver|රියදුරු සමඟ දිනකට|சாரதியுடன் நாளுக்கு|Pro Tag mit Fahrer|Par jour avec chauffeur",
                )}{" "}
                · {b.km} km
                <br />
                {money(b.extra)}{" "}
                {tr(
                  "per extra km|අමතර කිමී එකකට|கூடுதல் கிமீ ஒன்றுக்கு|je Mehrkilometer|par km supplémentaire",
                )}
              </>
            ) : (
              tr(title)
            )}
          </div>
          {rental && <Calculator />}
          <Form />
          <a className="map" target="_blank" rel="noreferrer" href={directions}>
            <MapPinned />
            {tr(map)}
          </a>
        </aside>
      </div>
      {!o && <TourCards list={related} />} {rental ? <CTA /> : <Promo />}
    </>
  );
}
function Contact() {
  const { tr } = useSite();
  return (
    <>
      <section className="bound center pad">
        <h2>{tr(ask)}</h2>
        <div className="cards">
          <div>
            <PhoneCall />
            {b.phones.map((p, i) => (
              <h3 className="size4" key={p}>
                <a href={telephone(i)}>{p}</a>
              </h3>
            ))}
          </div>
          <a href={goMap(b.address)}>
            <MapPin />
            <h3 className="size4">{b.address}</h3>
            {tr(map)}
          </a>
          <a href={whatsapp(tr(plan))}>
            <MessageCircle />
            <h3 className="size4">WhatsApp</h3>
            {b.phones[0]}
          </a>
        </div>
      </section>
      <a className="map bigmap" href={goMap(b.address)}>
        <MapPinned /> {tr(map)} · {b.address}
      </a>
      <div className="airmail contact">
        <h3>{tr(plan)}</h3>
        <Form />
      </div>
    </>
  );
}
function relatedLinks(slug: string) {
  return (
    (
      {
        "walking-galle-fort": [
          "destinations/galle-fort",
          "tours/galle-on-foot",
        ],
        "hill-country": ["destinations/ella", "tours/tea-country"],
        "driver-costs": [driver, "tours/family-journey"],
        "best-time-to-visit": [
          "destinations/mirissa",
          "destinations/trincomalee",
          "tours/east-coast-wildlife",
        ],
        "yala-or-udawalawe": [
          "destinations/yala",
          "destinations/udawalawe",
          "tours/southern-plains",
        ],
      } as Record<string, string[]>
    )[slug] || ["destinations", "tours"]
  );
}
function Blog({ path }: { path: string }) {
  const { tr } = useSite();
  const article = articles.find((x) => "guides/" + x.slug === path);
  const [term, search] = useState("");
  const list = articles.filter((a) =>
    tr(a.title).toLowerCase().includes(term.toLowerCase()),
  );
  return (
    <div className="bound blog">
      <article>
        {article || path === "privacy" ? (
          <>
            {(article?.paragraphs || privacy).map((s, i) => (
              <div key={s}>
                <p>{tr(s)}</p>
                {i === 0 && article && <Pic i={article.photo} />}
              </div>
            ))}
            {article?.slug === "driver-costs" && (
              <table className="rates">
                <caption>
                  {tr(
                    "Two days with a driver|රියදුරු සමඟ දින දෙකක්|சாரதியுடன் இரண்டு நாட்கள்|Zwei Tage mit Fahrer|Deux jours avec chauffeur",
                  )}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">km</th>
                    <th scope="col">
                      {tr("Excess|අමතර|கூடுதல்|Mehrkosten|Supplément")}
                    </th>
                    <th scope="col">
                      {tr("Estimate|ඇස්තමේන්තුව|மதிப்பீடு|Schätzung|Estimation")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[["100"], ["200"], ["100", "200"]].map((distances) => {
                    const bill = estimate(String(distances.length), distances)!;
                    return (
                      <tr key={distances.join()}>
                        <th scope="row">{distances.join(" + ")}</th>
                        <td>{money(bill.charge!)}</td>
                        <td>{money(bill.total!)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
            {article && (
              <p>
                {relatedLinks(article.slug).map((key, i) => (
                  <span key={key}>
                    {i > 0 && " · "}
                    <Link p={key}>{tr(routes[key][0])}</Link>
                  </span>
                ))}
              </p>
            )}
            <Link p={article?.photo === 7 ? driver : "contact"} cls="btn">
              {tr(article?.photo === 7 ? pages[driver][0] : plan)}
            </Link>
          </>
        ) : list.length ? (
          list.map((a) => (
            <Link p={"guides/" + a.slug} key={a.slug} cls="post">
              <div>
                <h2 className="size4">{tr(a.title)}</h2>
                <p>{tr(a.paragraphs[0])}</p>
                <b>{tr(learn)} →</b>
              </div>
              <Pic i={a.photo} />
            </Link>
          ))
        ) : (
          tr(noResults)
        )}
      </article>
      <aside className="stack">
        {!article && path !== "privacy" && (
          <input
            type="search"
            aria-label={tr(pages.guides[0])}
            placeholder={tr("Search|සොයන්න|தேடல்|Suchen|Rechercher")}
            value={term}
            onChange={(e) => search(e.target.value)}
          />
        )}
        <div className="panel">
          <h2 className="size4">{tr(plan)}</h2>
          <Form mode="footer" />
        </div>
        <h3>{tr(pages.guides[0])}</h3>
        {articles.map((a) => (
          <Link key={a.slug} p={"guides/" + a.slug}>
            {tr(a.title)}
          </Link>
        ))}
      </aside>
    </div>
  );
}
function Content() {
  const { path, tr } = useSite();
  if (path === "")
    return (
      <>
        <Hero />
        <Intro />
        <Services />
        <Destinations />
        <Interests />
        <Tips />
        <Promo facts />
        <TourCards list={tours.slice(0, 8)} />
        <CTA />
        <Mini />
      </>
    );
  if (
    path === driver ||
    path.startsWith("tours/") ||
    (path.startsWith("destinations/") && !path.includes("/page/"))
  )
    return <Detail />;
  const info = routes[path];
  if (!info)
    return (
      <Banner i={1} cls="heading error">
        <div className="panel">
          <h1>404</h1>
          <h2 className="size3">
            {tr(
              "Page not found|පිටුව හමු නොවීය|பக்கம் இல்லை|Seite nicht gefunden|Page introuvable",
            )}
          </h2>
          <Link cls="btn" p="" />
        </div>
      </Banner>
    );
  return (
    <>
      <Banner i={info[1]} cls="heading">
        <h1>
          {tr(info[0])}
          {path.includes("/page/") ? " · " + path.split("/").pop() : ""}
        </h1>
        {!path.includes("/") && path !== "about" && <p>{tr(info[2])}</p>}
      </Banner>
      {path === "tours" ? (
        <>
          <TourCards filter />
          <Promo facts />
          <Tips />
        </>
      ) : path === "destinations" || path.includes("/page/") ? (
        <>
          <Destinations directory />
          <Services />
          <Tips />
        </>
      ) : path === "contact" ? (
        <Contact />
      ) : path === "about" ? (
        <>
          <Intro />
          <section className="pad sand">
            <div className="bound split">
              <div>
                <h2>{tr(pages["how-we-plan"][0])}</h2>
                <Link p="how-we-plan" cls="btn">
                  {tr(pages["how-we-plan"][0])}
                </Link>
              </div>
              <div>
                {steps.slice(0, 4).map(([a, s], i) => (
                  <div key={i}>
                    <h3 className="size4">
                      0{i + 1} · {tr(a)}
                    </h3>
                    <p>{tr(s)}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <Interests />
          <Services />
          <Tips />
          <CTA />
          <Mini />
        </>
      ) : path === "how-we-plan" ? (
        <>
          <Intro />
          <section className="bound pad tourgrid">
            {steps.map(([s, v], i) => (
              <div key={i}>
                <div className="cover">
                  <Pic i={[11, 10, 6, 1, 33, 4, 7, 0][i]} />
                </div>
                <div>
                  <h3 className="size4">
                    {i + 1}. {tr(s)}
                  </h3>
                  <p>{tr(v)}</p>
                </div>
              </div>
            ))}
          </section>
          <CTA />
          <Mini />
        </>
      ) : path === "gallery" ? (
        <>
          <Intro />
          <section className="pad bound center">
            <h2>{tr(pages.gallery[2])}</h2>
            <Gallery />
          </section>
          <Promo />
        </>
      ) : path === "faq" ? (
        <>
          <FAQ />
          <CTA />
          <div className="bound pad cards">
            {articles.map((a) => (
              <Link key={a.slug} p={"guides/" + a.slug}>
                <CalendarDays />
                <h2 className="size4">{tr(a.title)}</h2>
              </Link>
            ))}
          </div>
        </>
      ) : (
        <Blog path={path} />
      )}
    </>
  );
}
export function Website({ l, path }: { l: Locale; path: string }) {
  return (
    <Site l={l} path={path}>
      <Metrics l={l} path={path} />
      <Header />
      <main>
        <Content />
      </main>
      <Footer />
    </Site>
  );
}
