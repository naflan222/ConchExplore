import { Website } from "@/components/site";
import { headers } from "next/headers";
import { locales } from "@/data/config";
export default async function Missing() {
  const lang = (await headers()).get("x-site-lang");
  return <Website path="404" l={locales.find((v) => v === lang) || "en"} />;
}
