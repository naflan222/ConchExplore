import { NextRequest, NextResponse } from "next/server";
import { locales } from "./data/config";
export function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const remembered = locales
    .slice(1)
    .find((v) => v === req.cookies.get("language")?.value);
  if (path === "/" && remembered)
    return NextResponse.redirect(new URL("/" + remembered, req.url));
  const h = new Headers(req.headers);
  h.set("x-site-lang", locales.find((v) => v === path.split("/")[1]) || "en");
  return NextResponse.next({ request: { headers: h } });
}
export const config = { matcher: ["/((?!_next/|.*\\..*).*)"] };
