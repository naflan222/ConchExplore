import { test } from "node:test";
import assert from "node:assert/strict";
import { estimate, today, whatsapp, locales, t } from "../data/config";
import { places } from "../data/places";
import { tours } from "../data/tours";
import { routes } from "../data/pages";
for (const [km, cost] of [
  [[150], 25000],
  [[180], 29500],
  [[200], 32500],
  [[100, 200], 57500],
  [[150, 150, 150], 75000],
] as const)
  test(km.join("+") + " km", () =>
    assert.equal(estimate(String(km.length), km.map(String))?.total, cost),
  );
test("unknown and invalid mileage cannot produce total", () => {
  for (const km of ["", "-1", "NaN", "2e4", " "])
    assert.deepEqual(estimate("1", [km]), { base: 25000 });
  for (const d of ["-2", "0", "", "2.5", "NaN"])
    assert.equal(estimate(d, ["0"]), null);
  assert.equal(estimate("2", ["180"], true)?.total, 59000);
  assert.equal(estimate("2", ["150"])?.total, undefined);
  assert.equal(estimate("1", ["0"])?.total, 25000);
});
test("Sri Lanka midnight", () =>
  assert.equal(today(new Date("2026-03-01T18:30Z")), "2026-03-02"));
test("WhatsApp prefill and destination", () => {
  const s = "A & B + 2\nසිංහල தமிழ்";
  const u = new URL(whatsapp(s));
  assert.equal(u.searchParams.get("text"), s);
  assert.equal(u.pathname, "/94765774646");
});
test("every stop, day and title is translated", () => {
  assert.deepEqual(
    tours.map((o) => o.days.length),
    [1, 2, 3, 4, 5, 6, 7, 10, 8, 12, 14, 6],
  );
  places.forEach((p, i) => {
    assert.ok(tours.some((o) => o.route.includes(i) || o.route.includes(p[4])));
    assert.ok(places[p[4]]);
  });
  for (const o of tours)
    for (const d of o.days) {
      assert.ok(o.route.includes(d.place));
      assert.ok(o.route.includes(d.bed));
      assert.equal(d.plan.split("|").length, locales.length);
    }
  Object.values(routes).forEach(([title, , desc]) =>
    locales.forEach((l) => {
      for (const s of [title, desc]) {
        assert.ok(t(l, s));
        assert.equal(s.split("|").length, locales.length);
      }
    }),
  );
});

import { seo } from "../data/strategy";
import { schema } from "../data/schema";
import { alternates, parse } from "../data/pages";
import { url } from "../data/config";
import { alt, guideFAQ, visits } from "../data/guide";
import { images } from "../data/places";
import { existsSync } from "node:fs";

test("each localized route has a unique title and description and resolves reciprocally", () => {
  const seen = new Set<string>(),
    descriptions = new Set<string>();
  for (const [key, entry] of Object.entries(routes)) {
    const links: Record<string, string> = alternates(
      key,
      "https://example.com",
    );
    assert.equal(links["x-default"], links.en);
    for (const l of locales) {
      const { title, description } = seo(l, key, entry);
      assert.ok(
        title.trim() &&
          description.trim() &&
          !seen.has(title) &&
          !descriptions.has(description),
        url(l, key),
      );
      seen.add(title);
      descriptions.add(description);
      const path = new URL(links[l]).pathname;
      assert.equal(path, url(l, key));
      assert.equal(parse(path.split("/").filter(Boolean)).entry, entry);
      assert.ok(schema(l, key)["@graph"].length >= 5);
    }
  }
  assert.equal(parse(["toString"]).entry, undefined);
});

test("all guide text and image variants are present", () => {
  assert.equal(places.length, visits.length);
  for (const [i, name] of images.entries()) {
    for (const variant of ["", "-sm"])
      assert.ok(existsSync("public/photos/" + name + variant + ".webp"));
    for (const l of locales) {
      assert.ok(alt(l, i));
      if (i < places.length) {
        assert.equal(visits[i].split("|").length, locales.length);
        assert.ok(
          guideFAQ(l, i).every(([q, a]) => q && a && !a.includes("undefined")),
        );
      }
    }
  }
});
