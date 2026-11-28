import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";
import { COLLECTIONS, PRODUCTS } from "@/lib/products";

export const Route = createFileRoute("/collections")({
  head: () => pageHead("Collections", "Explore every KHELO SPORTS collection, from training tees to accessories."),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <h1 className="font-display text-5xl font-bold md:text-7xl">Collections</h1>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {COLLECTIONS.map((c) => (
          <Link key={c.slug} to="/shop" search={{ collection: c.slug }} className="group relative aspect-[4/3] overflow-hidden">
            <img src={c.image} alt={c.name} loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-linear-to-t from-primary/75 to-transparent" />
            <div className="absolute bottom-6 left-6 text-primary-foreground">
              <p className="font-display text-3xl font-bold">{c.name}</p>
              <p className="mt-1 text-xs tracking-[0.25em]">{PRODUCTS.filter((p) => p.collections.includes(c.slug)).length} PRODUCTS</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
