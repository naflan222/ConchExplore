"use client";
import { useEffect } from "react";
import { routes } from "@/data/pages";
import { Locale, url } from "@/data/config";
declare global {
  interface Window {
    dataLayer?: unknown[];
    conchAnalyticsConsent?: boolean;
  }
}
const manager = process.env.NEXT_PUBLIC_GTM_ID;
const ga = process.env.NEXT_PUBLIC_GA4_ID;
const gtm = manager && /^GTM-[A-Z0-9]+$/.test(manager);
const id = gtm ? manager : ga && /^G-[A-Z0-9]+$/.test(ga) ? ga : null;
const dispatch = function (...args: unknown[]) {
  void args;
  window.dataLayer?.push(arguments);
};
export function event(name: string, language: Locale, path: string) {
  if (!id || !window.conchAnalyticsConsent || !Object.hasOwn(routes, path))
    return;
  const properties = {
    language,
    page_path: url(language, path),
    page_location: location.origin + url(language, path),
    page_referrer: "",
  };
  if (gtm) window.dataLayer?.push({ event: name, ...properties });
  else dispatch("event", name, properties);
}
export function Metrics({ l, path }: { l: Locale; path: string }) {
  useEffect(() => {
    if (!id || !Object.hasOwn(routes, path)) return;
    const start = () => {
      if (
        !window.conchAnalyticsConsent ||
        document.getElementById("conch-analytics")
      )
        return;
      window.dataLayer = window.dataLayer || [];
      const script = document.createElement("script");
      script.id = "conch-analytics";
      script.async = true;
      script.src =
        "https://www.googletagmanager.com/" +
        (gtm ? "gtm.js?id=" : "gtag/js?id=") +
        id;
      if (gtm)
        window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      else {
        dispatch("js", new Date());
        dispatch("config", id, {
          send_page_view: false,
          allow_google_signals: false,
          allow_ad_personalization_signals: false,
          page_location: location.origin + url(l, path),
          page_referrer: "",
        });
      }
      document.head.append(script);
      event("page_view", l, path);
      if (path.startsWith("tours/")) event("tour_view", l, path);
      if (path.startsWith("destinations/") && !path.includes("/page/"))
        event("destination_view", l, path);
    };
    let used = false;
    function click(e: Event) {
      const link = (e.target as Element)?.closest("a");
      if (!link) return;
      if (link.protocol === "tel:") event("phone_click", l, path);
      else if (link.hostname === "wa.me") event("whatsapp_click", l, path);
      else if (link.hash === "#enquiry") event("quote_request", l, path);
      else if (link.closest(".tourgrid")) event("tour_select", l, path);
    }
    const change = (e: Event) => {
      if (!used && (e.target as Element)?.closest(".calculator")) {
        used = true;
        event("calculator_use", l, path);
      }
    };
    start();
    window.addEventListener("conch:consent", start);
    document.addEventListener("click", click);
    document.addEventListener("change", change);
    return () => {
      window.removeEventListener("conch:consent", start);
      document.removeEventListener("click", click);
      document.removeEventListener("change", change);
    };
  }, [l, path]);
  return null;
}
