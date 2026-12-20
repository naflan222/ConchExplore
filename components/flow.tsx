"use client";
import { event } from "./metrics";
import {
  createContext,
  useContext,
  useMemo,
  useState,
  useEffect,
  ReactNode,
} from "react";
import {
  business as b,
  Locale,
  estimate,
  t,
  today,
  url,
  money,
  whatsapp,
  telephone,
} from "@/data/config";
import { driver, pages, routes } from "@/data/pages";
import { places } from "@/data/places";
import { tours } from "@/data/tours";
import { allowance, confirm, plan, quote } from "@/data/editorial";
import { MessageCircle, Phone, Copy, Share2, Send } from "lucide-react";
const blank = {
  name: "",
  phone: "",
  method: "WhatsApp",
  dest: "",
  pickup: "",
  drop: "",
  start: "",
  end: "",
  people: "",
  notes: "",
  days: "1",
  km: [""],
  same: false,
  edited: "",
  review: false,
};
type Draft = typeof blank;
const context = createContext({
  l: "en" as Locale,
  path: "",

  tr: (s: string) => s,
  go: (_s: string) => {},
});
const draftContext = createContext({
  d: blank,
  patch: (_v: Partial<Draft>) => {},
});
export const useSite = () => useContext(context);
export function Site({
  l,
  path,
  children,
}: {
  l: Locale;
  path: string;
  children: ReactNode;
}) {
  const selected =
    path === driver ||
    path.startsWith("tours/") ||
    (path.startsWith("destinations/") && !path.includes("/page/"))
      ? path
      : "";
  const [d, set] = useState(() => ({ ...blank, dest: selected }));
  const site = useMemo(
    () => ({
      l,
      path,
      tr: (s: string) => t(l, s),
      go: (p: string) => location.assign(url(l, p)),
    }),
    [l, path],
  );
  useEffect(() => {
    document.documentElement.lang = l;
    let stored: string | null = null;
    let next = { ...blank };
    try {
      stored = sessionStorage.getItem("trip");
      next = {
        ...blank,
        ...JSON.parse(stored || "{}"),
      };
    } catch {}
    const dest = selected || next.dest;
    if (next.dest !== dest) next = { ...next, dest, review: false, edited: "" };
    const id = requestAnimationFrame(() => {
      if (stored) set(next);
      document.body.dataset.ready = "true";
    });
    return () => {
      cancelAnimationFrame(id);
      delete document.body.dataset.ready;
    };
  }, [l, path, selected]);
  function patch(v: Partial<Draft>) {
    const next = { ...d, edited: "", review: false, ...v };
    set(next);
    try {
      sessionStorage.setItem("trip", JSON.stringify(next));
    } catch {}
  }
  return (
    <context.Provider value={site}>
      <draftContext.Provider value={{ d, patch }}>
        {children}
      </draftContext.Provider>
    </context.Provider>
  );
}
const labels = {
  name: "Name|නම|பெயர்|Name|Nom",
  phone: "Contact number|දුරකථනය|தொலைபேசி|Telefonnummer|Téléphone",
  method: "Contact by|අමතන ක්‍රමය|தொடர்பு முறை|Kontaktweg|Contact par",
  dest: "Destination|ගමනාන්තය|இடம்|Reiseziel|Destination",
  people: "Travellers|මගීන්|பயணிகள்|Reisende|Voyageurs",
  start: "Start date|ආරම්භක දිනය|தொடக்கத் தேதி|Beginn|Début",
  end: "End date|අවසන් දිනය|முடிவுத் தேதி|Ende|Fin",
  pickup: "Pickup|ආරම්භය|ஏறும் இடம்|Abholort|Départ",
  drop: "Drop-off|අවසානය|இறங்கும் இடம்|Zielort|Arrivée",
  notes:
    "Notes (optional)|සටහන් (අමතර)|குறிப்பு (விரும்பினால்)|Anmerkungen (optional)|Notes (facultatif)",
};
type Field = keyof typeof labels;
const flexible =
  "Flexible destination|පසුව තීරණය කරමු|இடம் முடிவாகவில்லை|Noch offen|Destination flexible";
const call = "Call|අමතන්න|அழைப்பு|Anrufen|Appeler";
const daysLabel = "Rental days|කුලී දින|வாடகை நாட்கள்|Miettage|Jours de location";
const dayLabel = "Day|දිනය|நாள்|Tag|Jour";
const sameLabel =
  "Same distance each day|සෑම දිනකම එකම දුර|தினமும் ஒரே தூரம்|Täglich gleiche Strecke|Même distance par jour";
const unknown =
  "Distance unknown? Ask us to check your route.|දුර නොදනී නම් අපෙන් විමසන්න.|தூரம் தெரியவில்லையா? எங்களிடம் கேளுங்கள்.|Strecke unbekannt? Fragen Sie uns.|Distance inconnue ? Demandez-nous de vérifier le trajet.";
function calculate(d: Draft, tr: (v: string) => string) {
  const e = estimate(d.days, d.km, d.same);
  if (!e) return [];
  const rows = [
    [tr(daysLabel), d.days],
    [tr("Base cost|මූලික ගාස්තුව|அடிப்படை|Grundpreis|Tarif de base"), money(e.base)],
    [
      tr(
        "Daily allowance|දිනකට ඇතුළත්|தினசரி வரம்பு|Pro Tag enthalten|Inclus par jour",
      ),
      b.km + " km",
    ],
  ];
  if (e.total === undefined) return rows;
  return [
    ...rows,
    [
      tr(
        "Excess distance|අමතර දුර|கூடுதல் தூரம்|Mehrkilometer|Kilomètres en plus",
      ),
      e.excess + " km",
    ],
    [
      tr("Extra charge|අමතර ගාස්තුව|கூடுதல் செலவு|Aufpreis|Supplément"),
      money(e.charge),
    ],
    [
      tr(
        "Estimated total|ඇස්තමේන්තුව|மொத்த மதிப்பீடு|Gesamtbetrag (ca.)|Total estimé",
      ),
      money(e.total),
    ],
  ];
}
export function Calculator() {
  const { tr } = useSite();
  const { d, patch } = useContext(draftContext);
  const n = Number(d.days);
  const rows = calculate(d, tr);
  const [visible, show] = useState(30);
  const error = tr(
    "Enter a whole number of days above zero.|ධන පූර්ණ දින ගණනක් දෙන්න.|நேர்ம முழு நாட்களைத் தரவும்.|Geben Sie eine ganze Zahl ab 1 ein.|Indiquez un nombre entier de jours supérieur à zéro.",
  );
  return (
    <section className="calculator stack" id="estimate">
      <h3>
        {tr(
          "Calculate my estimate|කුලිය ගණනය කරන්න|கணக்கிடுங்கள்|Kosten berechnen|Calculer le tarif",
        )}
      </h3>
      <label>
        {tr(daysLabel)}
        <input
          inputMode="numeric"
          value={d.days}
          onChange={(e) => patch({ days: e.target.value })}
        />
      </label>
      {!rows.length ? (
        <small role="alert">{error}</small>
      ) : (
        <>
          <label className="inline">
            <input
              type="checkbox"
              checked={d.same}
              onChange={(e) => patch({ same: e.target.checked })}
            />
            {tr(sameLabel)}
          </label>
          {Array.from({ length: d.same ? 1 : Math.min(n, visible) }, (_, i) => (
            <label key={i}>
              {tr(
                d.same
                  ? "Daily distance|දිනක දුර|தினசரி தூரம்|Strecke pro Tag|Distance par jour"
                  : dayLabel,
              )}{" "}
              {!d.same && i + 1} (km)
              <input
                inputMode="decimal"
                value={d.km[i] ?? ""}
                onChange={(e) => {
                  const km = Array.from(
                    { length: Math.max(i + 1, d.km.length) },
                    (_, j) => (j === i ? e.target.value : d.km[j] || ""),
                  );
                  patch({ km });
                }}
              />
            </label>
          ))}
          {!d.same && n > visible && (
            <button onClick={() => show(visible + 30)}>
              {tr("More days|තවත් දින|மேலும் நாட்கள்|Mehr Tage|Plus de jours")}
            </button>
          )}
          <div aria-live="polite">
            {rows.slice(1).map(([k, v]) => (
              <div className="row" key={k}>
                <span>{k}</span>
                <b>{v}</b>
              </div>
            ))}
            {rows.length === 3 && (
              <p role="status">
                {tr(
                  "Enter a valid distance of 0 km or more for each day.|සෑම දිනකටම 0 හෝ වැඩි දුරක් දෙන්න.|ஒவ்வொரு நாளுக்கும் 0 அல்லது அதிக தூரம் தரவும்.|Geben Sie täglich mindestens 0 km ein.|Indiquez au moins 0 km pour chaque jour.",
                )}{" "}
                {tr(unknown)}
              </p>
            )}
          </div>
          <small>
            {tr(allowance)} {tr(confirm)}
          </small>
          <a
            className="btn"
            href="#enquiry"
            onClick={() => patch({ dest: driver })}
          >
            {tr(quote)}
          </a>
        </>
      )}
    </section>
  );
}
export function Form({
  mode = "full",
}: {
  mode?: "hero" | "footer" | "mini" | "full";
}) {
  const { go, tr, l, path } = useSite();
  const { d, patch } = useContext(draftContext);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState("");
  const [canShare, share] = useState(false);
  useEffect(() => {
    if (typeof navigator.share === "function")
      requestAnimationFrame(() => share(true));
  }, []);
  const full = mode === "full";
  const fields: Field[] = full
    ? [
        "name",
        "phone",
        "method",
        "dest",
        "pickup",
        "drop",
        "start",
        "end",
        "people",
        "notes",
      ]
    : mode === "hero"
      ? ["dest", "people", "start", "end"]
      : mode === "footer"
        ? ["name", "dest"]
        : ["name", "phone", "dest", "notes"];
  const dest =
    path === driver ||
    path.startsWith("tours/") ||
    (path.startsWith("destinations/") && !path.includes("/page/"))
      ? path
      : d.dest;
  const rows = calculate(d, tr);
  const summary = [
    b.name,
    ...fields
      .map((k) => [
        tr(labels[k]),
        k === "dest"
          ? tr(dest && routes[dest] ? routes[dest][0] : flexible)
          : k === "method" && d.method === "Call"
            ? tr(call)
            : d[k],
      ])
      .filter((r) => r[1])
      .map((r) => r.join(" — ")),
    ...(dest === driver
      ? [
          ...rows.map((r) => r.join(" — ")),
          rows.length === 6
            ? (d.same
                ? tr(sameLabel) + " " + d.km[0]
                : d.km.slice(0, Number(d.days)).join(" / ")) + " km"
            : tr(unknown),
          tr(allowance),
        ]
      : []),
  ].join("\n");
  const message = d.edited || summary;
  function submit() {
    const errs: typeof errors = {};
    const required = tr(
      "Please fill this in.|මෙය පුරවන්න.|இதை நிரப்புங்கள்.|Bitte ausfüllen.|Champ requis.",
    );
    for (const k of fields) {
      if (full && (k === "name" || k === "phone") && !d[k].trim())
        errs[k] = required;
      if (
        k === "phone" &&
        d[k] &&
        (!/^\+?[\d ().-]+$/.test(d.phone) ||
          !/^\d{7,15}$/.test(d.phone.replace(/\D/g, "")))
      )
        errs.phone = tr(
          "Check the phone number.|අංකය බලන්න.|எண்ணைச் சரிபார்க்கவும்.|Telefonnummer prüfen.|Vérifiez le numéro.",
        );
      if (k === "people" && d.people && !/^[1-9]\d*$/.test(d.people))
        errs.people = tr(
          "Enter at least one traveller.|එක් අයෙකු හෝ දෙන්න.|ஒருவராவது தேவை.|Mindestens eine Person angeben.|Indiquez au moins un voyageur.",
        );
      if (k === "start" || k === "end") {
        if (d[k] && d[k] < today())
          errs[k] = tr(
            "Choose today or later.|අද හෝ ඉදිරි දිනයක් තෝරන්න.|இன்று அல்லது பின்னர் தேர்ந்தெடுங்கள்.|Heute oder später wählen.|Choisissez aujourd’hui ou après.",
          );
        if (k === "end" && d.end && d.end < d.start)
          errs.end = tr(
            "End on or after the start date.|ආරම්භයට පෙර අවසන් විය නොහැක.|தொடக்க தேதிக்கு முன்னால் முடியாது.|Ende frühestens am Starttag.|La fin doit suivre le début ou tomber le même jour.",
          );
      }
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;
    if (full)
      event(
        dest.startsWith("tours/")
          ? "tour_enquiry_prepared"
          : "enquiry_prepared",
        l,
        path,
      );
    patch({ dest, review: full });
    if (full)
      requestAnimationFrame(() =>
        document.getElementById("enquiry")?.scrollIntoView({ block: "center" }),
      );
    if (!full) {
      event("quote_request", l, path);
      go("contact#enquiry");
    }
  }
  const title = tr(
    "Prepare enquiry|විමසුම සකසන්න|விசாரணை தயாரிக்கவும்|Anfrage vorbereiten|Préparer la demande",
  );
  if (full && d.review)
    return (
      <div id="enquiry" className="panel stack">
        <h3>{title}</h3>
        <p>
          {tr(
            "Review and send this yourself. Nothing has been sent yet.|පරීක්ෂා කර ඔබම යවන්න. තවම යවා නැත.|சரிபார்த்து நீங்களே அனுப்புங்கள். இதுவரை அனுப்பவில்லை.|Prüfen und selbst senden. Es wurde noch nichts verschickt.|Vérifiez puis envoyez vous-même le message. Rien n’a encore été envoyé.",
          )}
        </p>
        <textarea
          aria-label={title}
          rows={11}
          value={message}
          onChange={(e) => patch({ edited: e.target.value, review: true })}
        />
        {b.whatsapp && (
          <a
            className="btn"
            target="_blank"
            rel="noreferrer"
            href={whatsapp(message)}
          >
            <MessageCircle />
            {tr(
              "Enquire via WhatsApp|WhatsApp මගින් විමසන්න|WhatsApp மூலம் கேளுங்கள்|Per WhatsApp anfragen|Contacter sur WhatsApp",
            )}
          </a>
        )}
        <div className="actions">
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(message);
                setStatus(tr("Copied|පිටපත් කළා|நகலானது|Kopiert|Copié"));
              } catch {
                setStatus(
                  tr(
                    "Select and copy the text above.|ඉහත පෙළ පිටපත් කරන්න.|மேலுள்ள உரையை நகலெடுங்கள்.|Bitte Text oben markieren und kopieren.|Sélectionnez et copiez le texte ci-dessus.",
                  ),
                );
              }
            }}
          >
            <Copy />
            {tr("Copy|පිටපත් කරන්න|நகல்|Kopieren|Copier")}
          </button>
          {canShare && (
            <button
              type="button"
              onClick={() => navigator.share({ text: message }).catch(() => {})}
            >
              <Share2 />
              {tr("Share|බෙදාගන්න|பகிர்|Teilen|Partager")}
            </button>
          )}
          <a href={"sms:" + b.sms + "?body=" + encodeURIComponent(message)}>
            <Send />
            SMS
          </a>
          <a href={telephone()}>
            <Phone />
            {tr(call)}
          </a>
        </div>
        <small aria-live="polite">{status}</small>
        <button onClick={() => patch({})}>
          {tr("Edit details|වෙනස් කරන්න|திருத்து|Angaben ändern|Modifier")}
        </button>
        <button onClick={() => patch(blank)}>
          {tr("Clear|මකන්න|அழி|Löschen|Effacer")}
        </button>
      </div>
    );
  return (
    <form
      noValidate
      id={full ? "enquiry" : undefined}
      className={"form " + mode}
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      {mode === "mini" && <h3>{tr(plan)}</h3>}
      {fields.map((k) => {
        const name = tr(labels[k]);
        const props = {
          "aria-label": name,
          "aria-invalid": !!errors[k],
          value: k === "dest" ? dest : d[k],
          onChange: (
            e: React.ChangeEvent<
              HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
            >,
          ) => {
            patch({ [k]: e.target.value });
            setErrors({ ...errors, [k]: undefined });
          },
        };
        const date = k === "start" || k === "end";
        return (
          <label key={k} className={"field " + k}>
            <span>{name}</span>
            {k === "dest" ? (
              <select {...props} disabled={full && path !== "contact"}>
                <option value="">{name}</option>
                <option value="flexible">{tr(flexible)}</option>
                {places.map((p) => (
                  <option key={p[0]} value={"destinations/" + p[0]}>
                    {tr(p[1])}
                  </option>
                ))}
                {tours.map((o) => (
                  <option key={o.slug} value={"tours/" + o.slug}>
                    {tr(o.title)}
                  </option>
                ))}
                <option value={driver}>{tr(pages[driver][0])}</option>
              </select>
            ) : k === "method" ? (
              <select {...props}>
                <option>WhatsApp</option>
                <option value="Call">{tr(call)}</option>
              </select>
            ) : k === "notes" ? (
              <textarea {...props} rows={3} />
            ) : (
              <input
                {...props}
                placeholder={date ? undefined : name}
                type={date ? "date" : k === "phone" ? "tel" : "text"}
                inputMode={k === "people" ? "numeric" : undefined}
              />
            )}
            {errors[k] && <small role="alert">{errors[k]}</small>}
          </label>
        );
      })}
      {full && dest === driver && path !== driver && (
        <a href={url(l, driver + "#estimate")}>{tr(pages[driver][0])} →</a>
      )}
      <button className="btn">
        {full
          ? title
          : tr(
              mode === "hero"
                ? "Enquire Now|විමසන්න|விசாரிக்கவும்|Jetzt anfragen|Demander un devis"
                : "Continue|ඉදිරියට|தொடரவும்|Weiter|Continuer",
            )}
      </button>
      {full && <small>{tr(confirm)}</small>}
    </form>
  );
}
