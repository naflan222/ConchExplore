import { NextRequest, NextResponse } from "next/server";
import { locales } from "./data/config";
import { approvedHost } from "./data/origin";
export function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const canonical =
    path
      .replace(/^\/en(?=\/|$)/, "")
      .replace(/\/destinations\/page\/1$/, "/destinations")
      .replace(/\/destinations\/yala-national-park$/, "/destinations/yala")
      .replace(
        /\/destinations\/udawalawe-national-park$/,
        "/destinations/udawalawe",
      ) || "/";
  if (path !== canonical) {
    const target = req.nextUrl.clone();
    target.pathname = canonical;
    return NextResponse.redirect(target, 308);
  }
  const h = new Headers(req.headers);
  h.set("x-site-lang", locales.find((v) => v === path.split("/")[1]) || "en");
  const res = NextResponse.next({ request: { headers: h } });
  if (!approvedHost(req.headers.get("host")))
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}
export const config = { matcher: ["/((?!_next/|photos/|.*\\.svg$).*)"] };
