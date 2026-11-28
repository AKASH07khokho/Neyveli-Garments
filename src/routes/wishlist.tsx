import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductCard } from "@/components/site/ProductCard";
import { pageHead } from "@/lib/head";
import { PRODUCTS } from "@/lib/products";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/wishlist")({
  head: () => pageHead("Wishlist", "Your saved KHELO SPORTS favourites."),
  component: Page,
});

function Page() {
  const { wishlist } = useStore();
  const items = PRODUCTS.filter((p) => wishlist.includes(p.id));
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <h1 className="font-display text-5xl font-bold">Wishlist</h1>
      {items.length === 0 ? (
        <div className="py-24 text-center"><p className="text-muted-foreground">Nothing saved yet.</p><Link to="/shop" className="mt-6 inline-block underline">Browse the shop</Link></div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      )}
    </div>
  );
}
