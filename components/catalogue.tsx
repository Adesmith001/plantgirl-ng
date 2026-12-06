"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { products } from "@/lib/catalogue";
import { ProductCard } from "./product-card";
export function Catalogue() {
  const params = useSearchParams(),
    router = useRouter();
  const q = params.get("q") || "",
    requestedCategory = params.get("category") || "",
    sort = params.get("sort") || "name";
  const categories = [...new Set(products.filter((p) => p.published).map((p) => p.category))];
  const category = categories.includes(requestedCategory) ? requestedCategory : "";
  const [search, setSearch] = useState(q);
  useEffect(() => setSearch(q), [q]);
  function update(key: string, value: string) {
    const p = new URLSearchParams(params.toString());
    if (value) p.set(key, value);
    else p.delete(key);
    router.replace("/products" + (p.size ? "?" + p.toString() : ""), {
      scroll: false,
    });
  }
  const filtered = products
    .filter(
      (p) =>
        p.published &&
        (!category || p.category === category) &&
        (p.name + " " + p.brand).toLowerCase().includes(q.toLowerCase())
    )
    .sort((a, b) =>
      sort === "name"
        ? a.name.localeCompare(b.name)
        : a.price == null
        ? b.price == null
          ? 0
          : 1
        : b.price == null
        ? -1
        : sort === "price-desc"
        ? b.price - a.price
        : a.price - b.price
    );
  return (
    <>
      <form
        className="filters"
        onSubmit={(e) => {
          e.preventDefault();
          update("q", search);
        }}
      >
        <label>
          Search products
          <input
            type="search"
            value={search}
            placeholder="Search name or brand"
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <button className="button small">Search</button>
        <label>
          Category
          <select
            aria-label="Category"
            value={category}
            onChange={(e) => update("category", e.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Sort by
          <select
            aria-label="Sort by"
            value={sort}
            onChange={(e) => update("sort", e.target.value)}
          >
            <option value="name">Name A–Z</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
        <button
          className="text-link"
          type="button"
          onClick={() => {
            setSearch("");
            router.replace("/products");
          }}
        >
          Reset
        </button>
      </form>
      <p className="results" aria-live="polite">
        {filtered.length} products · Availability confirmed by PLANTGIRLNG
      </p>
      {filtered.length ? (
        <div className="product-grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>No products found</h2>
          <p>Try another search or reset your filters.</p>
        </div>
      )}
    </>
  );
}
