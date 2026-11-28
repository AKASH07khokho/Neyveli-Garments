import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ProductCard } from "@/components/site/ProductCard";
import { ProductOptions } from "@/components/site/ProductOptions";
import { PRODUCTS, getProduct } from "@/lib/products";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.product.name} | KHELO SPORTS` : "Product | KHELO SPORTS";
    const d = loaderData?.product.description ?? "Premium sportswear by KHELO SPORTS.";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "product" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  notFoundComponent: () => (
    <div className="py-32 text-center"><h1 className="font-display text-4xl">Product not found</h1><Link to="/shop" className="mt-6 inline-block underline">Back to shop</Link></div>
  ),
  errorComponent: () => <div className="py-32 text-center">Something went wrong loading this product.</div>,
  component: Page,
});

function Page() {
  const { product } = Route.useLoaderData();
  const related = PRODUCTS.filter((p) => p.id !== product.id && p.collections.some((c) => product.collections.includes(c))).slice(0, 4);
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <div className="grid gap-12 md:grid-cols-2">
        <img src={product.image} alt={product.name} className="aspect-[4/5] w-full object-cover" />
        <div>
          <Link to="/shop" className="text-xs tracking-[0.25em] text-muted-foreground">← SHOP</Link>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">{product.name}</h1>
          <ProductOptions product={product} />
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="font-display text-3xl font-bold">You may also like</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      )}
    </div>
  );
}
