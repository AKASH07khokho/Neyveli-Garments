import { Link } from "@tanstack/react-router";
import { Eye, Heart, Star } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { discountPercent, formatINR, type Product } from "@/lib/products";
import { useStore } from "@/lib/store";
import { ProductOptions } from "./ProductOptions";

export function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWish, addToCart } = useStore();
  const [quick, setQuick] = useState(false);
  const wished = wishlist.includes(product.id);
  const off = discountPercent(product);
  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        <Link to="/product/$id" params={{ id: product.id }}>
          <img src={product.image} alt={product.name} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </Link>
        {off > 0 && <span className="absolute left-3 top-3 bg-primary px-2 py-1 text-[10px] font-semibold tracking-widest text-primary-foreground">-{off}%</span>}
        <button aria-label={wished ? "Remove from wishlist" : "Add to wishlist"} onClick={() => toggleWish(product.id)} className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-background/90 transition hover:scale-110">
          <Heart className={`size-4 ${wished ? "fill-primary" : ""}`} />
        </button>
        <div className="absolute inset-x-3 bottom-3 flex gap-2 transition-all duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100">
          <button onClick={() => { addToCart({ id: product.id, size: product.sizes[1] ?? product.sizes[0] ?? "M", color: product.colors[0]?.name ?? "", qty: 1 }); toast.success(`${product.name} added to cart`); }} className="flex-1 bg-primary py-2.5 text-[11px] font-semibold tracking-[0.2em] text-primary-foreground hover:bg-primary/85">ADD TO CART</button>
          <button aria-label="Quick view" onClick={() => setQuick(true)} className="grid w-10 place-items-center bg-background hover:bg-secondary"><Eye className="size-4" /></button>
        </div>
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <Link to="/product/$id" params={{ id: product.id }} className="block truncate text-sm font-medium">{product.name}</Link>
          <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><Star className="size-3 fill-primary text-primary" />{product.rating} ({product.reviews})</div>
        </div>
        <div className="shrink-0 text-right text-sm">
          <p className="font-semibold">{formatINR(product.price)}</p>
          <p className="text-xs text-muted-foreground line-through">{formatINR(product.mrp)}</p>
        </div>
      </div>
      <div className="mt-2 flex gap-1.5">
        {product.colors.map((c) => <span key={c.name} title={c.name} className="size-3 rounded-full border border-border" style={{ backgroundColor: c.hex }} />)}
        <span className="ml-auto text-[10px] tracking-widest text-muted-foreground">{product.sizes.join(" · ")}</span>
      </div>
      <Dialog open={quick} onOpenChange={setQuick}>
        <DialogContent className="max-w-3xl gap-0 overflow-hidden rounded-none p-0 sm:grid sm:grid-cols-2">
          <img src={product.image} alt={product.name} className="aspect-square w-full object-cover" />
          <div className="p-6">
            <DialogTitle className="font-display text-2xl">{product.name}</DialogTitle>
            <ProductOptions product={product} onAdded={() => setQuick(false)} />
          </div>
        </DialogContent>
      </Dialog>
    </article>
  );
}
