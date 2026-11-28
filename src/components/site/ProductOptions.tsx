import { Minus, Plus, Star } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { discountPercent, formatINR, type Product } from "@/lib/products";
import { useStore } from "@/lib/store";

export function ProductOptions({ product, onAdded }: { product: Product; onAdded?: () => void }) {
  const { addToCart, toggleWish, wishlist } = useStore();
  const [size, setSize] = useState(product.sizes[0] ?? "");
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [qty, setQty] = useState(1);
  return (
    <div className="mt-3 space-y-5">
      <div className="flex items-center gap-1 text-sm text-muted-foreground"><Star className="size-4 fill-primary text-primary" />{product.rating} · {product.reviews} reviews</div>
      <div className="flex items-baseline gap-3">
        <span className="text-2xl font-semibold">{formatINR(product.price)}</span>
        <span className="text-muted-foreground line-through">{formatINR(product.mrp)}</span>
        <span className="text-sm font-semibold text-destructive">{discountPercent(product)}% OFF</span>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>
      <div>
        <p className="mb-2 text-xs tracking-[0.2em]">COLOR: {color}</p>
        <div className="flex gap-2">
          {product.colors.map((c) => (
            <button key={c.name} aria-label={c.name} onClick={() => setColor(c.name)} className={`size-8 rounded-full border-2 transition ${color === c.name ? "border-primary scale-110" : "border-border"}`} style={{ backgroundColor: c.hex }} />
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs tracking-[0.2em]">SIZE</p>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button key={s} onClick={() => setSize(s)} className={`min-w-11 border px-3 py-2 text-xs font-medium transition ${size === s ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}>{s}</button>
          ))}
        </div>
      </div>
      <div className="flex gap-3">
        <div className="flex items-center border border-border">
          <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3"><Minus className="size-3" /></button>
          <span className="w-6 text-center text-sm">{qty}</span>
          <button aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(10, q + 1))} className="p-3"><Plus className="size-3" /></button>
        </div>
        <button onClick={() => { addToCart({ id: product.id, size, color, qty }); toast.success(`${product.name} added to cart`); onAdded?.(); }} className="flex-1 bg-primary text-xs font-semibold tracking-[0.25em] text-primary-foreground transition hover:bg-primary/85">ADD TO CART</button>
      </div>
      <button onClick={() => toggleWish(product.id)} className="w-full border border-primary py-3 text-xs font-semibold tracking-[0.25em] transition hover:bg-primary hover:text-primary-foreground">
        {wishlist.includes(product.id) ? "REMOVE FROM WISHLIST" : "ADD TO WISHLIST"}
      </button>
    </div>
  );
}
