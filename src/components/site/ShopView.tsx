import { COLLECTIONS, PRODUCTS, filterProducts, formatINR, type Filters, type SortKey } from "@/lib/products";
import { ProductCard } from "./ProductCard";

export type ShopSearch = { q?: string; collection?: string; max?: number; sort?: SortKey };

export function parseShopSearch(s: Record<string, unknown>): ShopSearch {
  const out: ShopSearch = {};
  if (typeof s["q"] === "string" && s["q"]) out.q = s["q"];
  if (typeof s["collection"] === "string" && s["collection"]) out.collection = s["collection"];
  const max = Number(s["max"]);
  if (s["max"] !== undefined && Number.isFinite(max)) out.max = max;
  if (typeof s["sort"] === "string") out.sort = s["sort"] as SortKey;
  return out;
}

export function ShopView({ title, subtitle, gender, search, onChange }: {
  title: string; subtitle: string; gender?: "men" | "women"; search: ShopSearch; onChange: (s: ShopSearch) => void;
}) {
  const f: Filters = { sort: search.sort ?? "featured" };
  if (search.q) f.q = search.q;
  if (search.collection) f.collection = search.collection;
  if (search.max !== undefined) f.maxPrice = search.max;
  if (gender) f.gender = gender;
  const list = filterProducts(PRODUCTS, f);
  const max = search.max ?? 5000;
  const set = (patch: { [K in keyof ShopSearch]?: ShopSearch[K] | undefined }) => {
    const next = { ...search, ...patch } as ShopSearch;
    (Object.keys(next) as (keyof ShopSearch)[]).forEach((k) => { if (next[k] === undefined || next[k] === "") delete next[k]; });
    onChange(next);
  };
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <p className="text-xs tracking-[0.3em] text-muted-foreground">KHELO SPORTS</p>
      <h1 className="mt-2 font-display text-5xl font-bold md:text-7xl">{title}</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">{subtitle}</p>
      <div className="mt-10 grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="space-y-8">
          <div>
            <label htmlFor="shop-q" className="text-xs tracking-[0.2em]">SEARCH</label>
            <input id="shop-q" value={search.q ?? ""} onChange={(e) => set({ q: e.target.value })} placeholder="Tee, shorts, hoodie…" className="mt-2 w-full border-b border-border bg-transparent py-2 text-sm outline-hidden focus:border-primary" />
          </div>
          <div>
            <p className="text-xs tracking-[0.2em]">CATEGORY</p>
            <div className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:items-start">
              <button onClick={() => set({ collection: undefined })} className={`text-sm ${!search.collection ? "font-semibold underline underline-offset-4" : "text-muted-foreground hover:text-foreground"}`}>All</button>
              {COLLECTIONS.map((c) => (
                <button key={c.slug} onClick={() => set({ collection: c.slug })} className={`text-sm ${search.collection === c.slug ? "font-semibold underline underline-offset-4" : "text-muted-foreground hover:text-foreground"}`}>{c.name}</button>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="shop-max" className="text-xs tracking-[0.2em]">MAX PRICE: {formatINR(max)}</label>
            <input id="shop-max" type="range" min={1000} max={5000} step={250} value={max} onChange={(e) => set({ max: Number(e.target.value) })} className="mt-3 w-full accent-primary" />
          </div>
        </aside>
        <div>
          <div className="mb-6 flex items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">{list.length} products</p>
            <select aria-label="Sort products" value={search.sort ?? "featured"} onChange={(e) => set({ sort: e.target.value as SortKey })} className="border border-border bg-background px-3 py-2 text-sm">
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>
          {list.length === 0 ? (
            <p className="py-20 text-center text-muted-foreground">No products match your filters.</p>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3">
              {list.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
