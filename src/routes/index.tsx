import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/site/ProductCard";
import { pageHead } from "@/lib/head";
import { COLLECTIONS, PRODUCTS, images } from "@/lib/products";

export const Route = createFileRoute("/")({
  head: () => pageHead("Push Your Limits", "Discover premium sportswear designed for movement, performance and everyday confidence."),
  component: Index,
});

function Index() {
  const best = PRODUCTS.filter((p) => p.collections.includes("best")).slice(0, 4);
  const fresh = PRODUCTS.filter((p) => p.collections.includes("new")).slice(0, 4);
  return (
    <>
      <section className="relative h-[88vh] min-h-[560px] overflow-hidden bg-primary text-primary-foreground">
        <img src={images.hero} alt="Athletes in KHELO premium sportswear" fetchPriority="high" className="absolute inset-0 size-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-linear-to-r from-primary via-primary/60 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-20 md:px-8">
          <p className="animate-in fade-in slide-in-from-bottom-4 text-xs tracking-[0.4em] duration-700">MOVE BOLD. LIVE STRONG.</p>
          <h1 className="mt-4 max-w-3xl font-display text-6xl font-black leading-[0.9] md:text-8xl lg:text-9xl animate-in fade-in slide-in-from-bottom-6 duration-1000">PUSH YOUR LIMITS.</h1>
          <p className="mt-6 max-w-md text-base opacity-85 md:text-lg">Discover premium sportswear designed for movement, performance and everyday confidence.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/men" className="bg-background px-8 py-4 text-xs font-semibold tracking-[0.25em] text-foreground transition hover:bg-accent">SHOP MEN</Link>
            <Link to="/women" className="border border-primary-foreground px-8 py-4 text-xs font-semibold tracking-[0.25em] transition hover:bg-primary-foreground hover:text-primary">SHOP WOMEN</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-20 md:grid-cols-2 md:px-8">
        {[{ to: "/men" as const, img: images.men, label: "MEN", t: "Built for the grind" }, { to: "/women" as const, img: images.women, label: "WOMEN", t: "Strength in every stride" }].map((c) => (
          <Link key={c.to} to={c.to} className="group relative aspect-[4/5] overflow-hidden">
            <img src={c.img} alt={c.t} loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-linear-to-t from-primary/70 to-transparent" />
            <div className="absolute bottom-8 left-8 text-primary-foreground">
              <p className="text-xs tracking-[0.3em]">{c.label}</p>
              <p className="mt-2 font-display text-4xl font-bold">{c.t}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-xs tracking-[0.25em]">SHOP NOW <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
            </div>
          </Link>
        ))}
      </section>

      <ProductRow title="Best Sellers" collection="best" items={best} />

      <section className="bg-primary py-20 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="font-display text-4xl font-bold md:text-6xl">Shop by Collection</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-5">
            {COLLECTIONS.map((c) => (
              <Link key={c.slug} to="/shop" search={{ collection: c.slug }} className="group">
                <div className="aspect-square overflow-hidden"><img src={c.image} alt={c.name} loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-110" /></div>
                <p className="mt-3 text-sm tracking-wide">{c.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProductRow title="New Arrivals" collection="new" items={fresh} />

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-24 md:grid-cols-2 md:px-8">
        <img src={images.flat} alt="KHELO essentials" loading="lazy" className="aspect-square w-full object-cover" />
        <div>
          <p className="text-xs tracking-[0.3em] text-muted-foreground">THE KHELO STANDARD</p>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-6xl">Engineered for movement.</h2>
          <p className="mt-5 text-muted-foreground">Every piece is tested by athletes for stretch, breathability and durability — then refined until it feels like nothing at all.</p>
          <Link to="/about" className="mt-8 inline-block border-b border-primary pb-1 text-xs font-semibold tracking-[0.25em]">OUR STORY</Link>
        </div>
      </section>
    </>
  );
}

function ProductRow({ title, collection, items }: { title: string; collection: string; items: typeof PRODUCTS }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
      <div className="mb-10 flex items-end justify-between gap-4">
        <h2 className="font-display text-4xl font-bold md:text-6xl">{title}</h2>
        <Link to="/shop" search={{ collection }} className="shrink-0 border-b border-primary pb-1 text-xs font-semibold tracking-[0.25em]">VIEW ALL</Link>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
        {items.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
