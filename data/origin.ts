const env = process.env;
const approved = env.SITE_URL?.replace(/\/+$/, "");
export const base =
  approved && /^https:\/\/[a-z0-9.-]+$/i.test(approved)
    ? approved
    : "https://conchexplore.vercel.app";
export const allowIndex =
  env.ALLOW_INDEXING === "true" &&
  env.VERCEL_ENV === "production" &&
  approved === base;
export function approvedHost(host: string | null) {
  return allowIndex && host === new URL(base).host;
}
