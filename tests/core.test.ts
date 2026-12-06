import { test } from "node:test";
import assert from "node:assert/strict";
import {
  money,
  products,
  canOrder,
  reconcile,
  totals,
  whatsappMessage,
} from "../lib/catalogue";
import { consultationSchema, consultationEmailHref } from "../lib/consultation";
import { site } from "../lib/site";
test("supplied catalogue has 34 distinct priced products and no sample images", () => {
  assert.equal(products.length, 34);
  assert.equal(new Set(products.map((p) => p.id)).size, 34);
  assert.equal(new Set(products.map((p) => p.slug)).size, 34);
  for (const p of products) {
    assert.ok(typeof p.price === "number" && p.price > 0);
    assert.equal(p.brand, "PLANTGIRLNG");
    assert.deepEqual(p.images, []);
  }
  assert.equal(products.filter((p) => p.group === "Teas").length, 11);
  assert.equal(products.filter((p) => p.group === "Herbs").length, 6);
  assert.equal(products.filter((p) => p.group === "Seeds").length, 4);
  const oils = products.filter((p) => p.group === "Essential oils");
  assert.equal(oils.length, 9);
  assert.ok(oils.every((p) => p.price === 3500 && p.size === "10ml"));
  assert.equal(
    products.find((p) => p.name === "Detox and cleanse")?.price,
    7000
  );
  assert.equal(
    products.find((p) => p.name === "Hormonal balance tea")?.price,
    8600
  );
  assert.equal(products.find((p) => p.name === "Fenugreek seed")?.price, 2000);
  assert.equal(
    products.find((p) => p.name === "Hibiscus body scrub")?.price,
    5500
  );
  assert.ok(
    products
      .filter((p) => p.group === "Herbs" || p.group === "Seeds")
      .every((p) => p.size === "100g")
  );
});
test("cart drops old sample IDs and invalid entries, combines duplicates and caps quantities", () => {
  assert.deepEqual(
    reconcile([
      { id: "PG-TEA-04", quantity: 2 },
      { id: "PG-TEA-04", quantity: 3 },
      { id: "PG-TEA-02", quantity: 1 },
      { id: "P001", quantity: 1 },
      { id: "PG-TEA-06", quantity: 1.5 },
    ]),
    [
      { id: "PG-TEA-04", quantity: 5 },
      { id: "PG-TEA-02", quantity: 1 },
    ]
  );
  assert.deepEqual(reconcile("bad"), []);
  assert.equal(
    reconcile([{ id: "PG-TEA-04", quantity: 1000 }])[0].quantity,
    99
  );
  const restricted = products.find((p) => p.id === "PG-TEA-02")!;
  assert.equal(canOrder({ ...restricted, whatsappEligible: true }), true);
});
test("cart totals and WhatsApp message preserve names, sizes, quantities and eligibility", () => {
  const items = [
    { id: "PG-TEA-04", quantity: 2 },
    { id: "PG-OIL-01", quantity: 2 },
  ];
  assert.deepEqual(totals(items), { sum: 21000, complete: true });
  const message = whatsappMessage([...items, { id: "PG-TEA-02", quantity: 1 }]);
  assert.match(message, /Golden zing/);
  assert.match(message, /Lavender essential oil \(10ml\)/);
  assert.match(message, /Quantity: 2/);
  assert.match(message, /Hormonal balance/);
  assert.doesNotMatch(message, /\(\)/);
  assert.throws(() => whatsappMessage([]));
  assert.equal(decodeURIComponent(encodeURIComponent(message)), message);
});
test("contact defaults use the supplied Nigerian WhatsApp number and email", () => {
  assert.equal(site.contact.phone, "09030040775");
  assert.equal(site.contact.phoneInternational, "+2349030040775");
  assert.equal(site.contact.email, "Plantgirlng97@gmail.com");
  assert.equal(
    site.whatsapp,
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2349030040775"
  );
});
test("consultations reject past dates, invalid dates, missing consent and spam", () => {
  const input = {
    name: "Test Visitor",
    email: "visitor@example.com",
    phone: "+2348000000000",
    date: "2099-12-10",
    time: "12:00",
    format: "virtual",
    privacy: true,
    website: "",
    token: "test-token",
  };
  assert.equal(consultationSchema.safeParse(input).success, true);
  for (const change of [
    { date: "2020-01-01" },
    { date: "2099-02-30" },
    { privacy: false },
    { email: "bad" },
    { time: "25:00" },
  ])
    assert.equal(
      consultationSchema.safeParse({ ...input, ...change }).success,
      false
    );
});

test("WhatsApp order request includes unit prices, subtotals and total without website URLs", () => {
  assert.equal(
    whatsappMessage([
      { id: "PG-OIL-01", quantity: 1 },
      { id: "PG-TEA-06", quantity: 2 },
    ]),
    "Hello, I want to make an order for these products:\n\n1. Lavender essential oil (10ml)\nQuantity: 1\nPrice: " +
      money(3500) +
      "\nSubtotal: " +
      money(3500) +
      "\n\n2. Green tea\nQuantity: 2\nPrice: " +
      money(5000) +
      "\nSubtotal: " +
      money(10000) +
      "\n\nTotal: " +
      money(13500) +
      "\n\nPlease confirm availability and delivery or pickup options. Thank you."
  );
});

test("consultation email draft includes every field and encodes special characters safely", () => {
  const fields = {
    name: "Tolu & Ada",
    email: "tolu+test@example.com",
    phone: "+2348000000000",
    date: "2099-12-10",
    time: "14:30",
    format: "in-person",
    privacy: true,
  };
  const href = consultationEmailHref(fields, "orders@example.test");
  const url = new URL(href);
  assert.equal(url.pathname, "orders@example.test");
  assert.equal(
    url.searchParams.get("subject"),
    "Wellness consultation request"
  );
  const body = url.searchParams.get("body")!;
  for (const value of [
    "Tolu & Ada",
    "tolu+test@example.com",
    "+2348000000000",
    "2099-12-10",
    "14:30 (Africa/Lagos)",
    "In person",
    "Privacy acknowledgement: Yes",
  ])
    assert.ok(body.includes(value), value);
  assert.equal([...url.searchParams.keys()].length, 2);
  assert.throws(() =>
    consultationEmailHref(
      { ...fields, date: "2020-01-01" },
      "orders@example.test"
    )
  );
  assert.throws(() =>
    consultationEmailHref(
      { ...fields, privacy: false },
      "orders@example.test"
    )
  );
});
