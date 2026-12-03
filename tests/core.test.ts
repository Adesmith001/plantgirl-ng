import { test } from "node:test";
import assert from "node:assert/strict";
import {
  products,
  canOrder,
  reconcile,
  totals,
  whatsappMessage,
} from "../lib/catalogue";
import { consultationSchema } from "../lib/consultation";
import { validateRows } from "../scripts/import-products";
test("cart rejects restricted, invalid and removed entries, combines duplicates and caps quantities", () => {
  assert.deepEqual(
    reconcile([
      { id: "P001", quantity: 2 },
      { id: "P001", quantity: 3 },
      { id: "P010", quantity: 1 },
      { id: "missing", quantity: 1 },
      { id: "P002", quantity: 1.5 },
    ]),
    [{ id: "P001", quantity: 5 }]
  );
  assert.deepEqual(reconcile("bad"), []);
  assert.equal(reconcile([{ id: "P001", quantity: 1000 }])[0].quantity, 99);
  assert.equal(canOrder({ ...products[9], whatsappEligible: true }), false);
});
test("partial totals and WhatsApp messages are accurate", () => {
  assert.deepEqual(
    totals([
      { id: "P001", quantity: 2 },
      { id: "missing", quantity: 1 },
    ]),
    { sum: 17000, complete: false }
  );
  const message = whatsappMessage(
    [
      { id: "P001", quantity: 2 },
      { id: "P010", quantity: 4 },
    ],
    "https://example.com"
  );
  assert.match(message, /Quantity: 2/);
  assert.match(
    message,
    /https:\/\/example.com\/products\/daily-moisture-lotion/
  );
  assert.doesNotMatch(message, /Botanical infusion/);
  assert.throws(() => whatsappMessage([], "https://example.com"));
  assert.equal(decodeURIComponent(encodeURIComponent(message)), message);
});
test("import validates duplicates, images, prices, restrictions and publication", () => {
  assert.equal(validateRows(products).length, 12);
  assert.equal(validateRows([{ ...products[0], published: false }]).length, 0);
  assert.throws(() => validateRows([products[0], products[0]]), /duplicate/);
  assert.throws(() => validateRows([{ ...products[0], price: -1 }]), /Row 2/);
  assert.throws(
    () => validateRows([{ ...products[0], images: ["/products/missing.png"] }]),
    /missing/
  );
  assert.throws(
    () => validateRows([{ ...products[9], whatsappEligible: true }]),
    /Restricted/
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
    { website: "spam" },
    { email: "bad" },
    { time: "25:00" },
  ])
    assert.equal(
      consultationSchema.safeParse({ ...input, ...change }).success,
      false
    );
});

test("every published product has a price", () => {
  for (const p of products.filter((p) => p.published))
    assert.ok(typeof p.price === "number" && p.price >= 0);
});

test("published imports require a price", () => {
  assert.throws(
    () => validateRows([{ ...products[0], price: null }]),
    /require a price/
  );
  assert.equal(
    validateRows([{ ...products[0], published: false, price: null }]).length,
    0
  );
});
