export const business = {
  name: "Conch Lanka Explore",
  address: "Richman Hills Residence, Galle, Sri Lanka",
  phones: ["+94 76 577 4646", "+94 70 677 4646"],
  whatsapp: "94765774646",
  sms: "",
  timezone: "Asia/Colombo",
  languages: {
    en: "English",
    si: "සිංහල",
    ta: "தமிழ்",
    de: "Deutsch",
    fr: "Français",
  },
  daily: 25000,
  km: 150,
  extra: 150,
  driver: 1,
  poolMileage: false,
};
export type Locale = keyof typeof business.languages;
export const locales = Object.keys(business.languages) as Locale[];
export const t = (l: Locale, v: string) =>
  v.split("|")[locales.indexOf(l)] ?? v.split("|")[0];
export function url(l: Locale, path = "") {
  return (
    (l === "en" ? "" : "/" + l) + (path ? "/" + path : l === "en" ? "/" : "")
  );
}
export const telephone = (i = 0) =>
  "tel:" + business.phones[i].replaceAll(" ", "");
export const whatsapp = (text: string) =>
  "https://wa.me/" + business.whatsapp + "?text=" + encodeURIComponent(text);
export const money = (n: number) =>
  "LKR " + n.toLocaleString("en-US", { maximumFractionDigits: 2 });
export function today(now = new Date()) {
  const fields = new Intl.DateTimeFormat("en-CA", {
    timeZone: business.timezone,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).formatToParts(now);
  return ["year", "month", "day"]
    .map((k) => fields.find((x) => x.type === k)?.value)
    .join("-");
}
export function estimate(days: string, km: string[], same = false) {
  const count = Number(days);
  if (
    !/^\d+$/.test(days) ||
    !Number.isSafeInteger(count) ||
    count <= 0 ||
    !Number.isSafeInteger(count * business.daily)
  )
    return null;
  const base = count * business.daily;
  const values = km.slice(0, same ? 1 : count);
  const distances = values.map(Number);
  if (
    values.length !== (same ? 1 : count) ||
    values.some(
      (v, i) => !/^\d+(\.\d+)?$/.test(v) || !Number.isFinite(distances[i]),
    )
  )
    return { base };
  const multiplier = same ? count : 1;
  const excess = business.poolMileage
    ? Math.max(
        0,
        distances.reduce((a, b) => a + b, 0) * multiplier - count * business.km,
      )
    : distances.reduce((a, b) => a + Math.max(0, b - business.km), 0) *
      multiplier;
  const charge = Math.round(excess * business.extra * 100) / 100;
  if (!Number.isSafeInteger(Math.round((base + charge) * 100))) return { base };
  return {
    base,
    excess: Number(excess.toFixed(5)),
    charge,
    total: base + charge,
  };
}
