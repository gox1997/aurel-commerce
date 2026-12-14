import assert from "node:assert/strict";
import test from "node:test";

import { getProductBySlug, productCategories, products } from "../lib/catalog.mjs";

test("catalogue contains unique, route-safe product slugs", () => {
  const slugs = products.map((product) => product.slug);

  assert.ok(products.length > 0);
  assert.equal(new Set(slugs).size, slugs.length);

  for (const slug of slugs) {
    assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  }
});

test("every concept has a supported category and accessible artwork text", () => {
  for (const product of products) {
    assert.ok(productCategories.includes(product.category));
    assert.ok(product.name.trim().length > 0);
    assert.ok(product.description.trim().length > 0);
    assert.ok(product.image.startsWith("/art/"));
    assert.ok(product.imageAlt.trim().length > 0);
    assert.ok(product.designNotes.length > 0);
  }
});

test("product lookup resolves known slugs and safely misses unknown slugs", () => {
  assert.equal(getProductBySlug("solis-pendant")?.name, "The Solis Pendant");
  assert.equal(getProductBySlug("not-a-product"), undefined);
});

test("concept catalogue does not imply live pricing or stock", () => {
  for (const product of products) {
    assert.equal(Object.hasOwn(product, "price"), false);
    assert.equal(Object.hasOwn(product, "inventory"), false);
    assert.equal(Object.hasOwn(product, "sku"), false);
  }
});
