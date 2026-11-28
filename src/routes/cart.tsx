import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { pageHead } from "@/lib/head";
import { cartTotals, formatINR, getProduct } from "@/lib/products";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/cart")({
  head: () => pageHead("Your Cart", "Review the items in your KHELO SPORTS cart."),
  component: Page,
});

function Page() {
  const { cart, setQty, removeLine } = useStore();
  const t = cartTotals(cart);
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <h1 className="font-display text-5xl font-bold">Your Cart</h1>
      {cart.length === 0 ? (
        <div className="py-24 text-center"><p className="text-muted-foreground">Your cart is empty.</p><Link to="/shop" className="mt-6 inline-block bg-primary px-8 py-4 text-xs font-semibold tracking-[0.25em] text-primary-foreground">START SHOPPING</Link></div>
      ) : (
        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_360px]">
          <ul className="divide-y divide-border border-y border-border">
            {cart.map((l, i) => {
              const p = getProduct(l.id);
              if (!p) return null;
              return (
                <li key={`${l.id}-${l.size}-${l.color}`} className="flex gap-4 py-6">
                  <img src={p.image} alt={p.name} className="size-24 shrink-0 object-cover md:size-32" />
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-2"><Link to="/product/$id" params={{ id: p.id }} className="font-medium">{p.name}</Link><button aria-label={`Remove ${p.name}`} onClick={() => removeLine(i)}><X className="size-4" /></button></div>
                    <p className="mt-1 text-sm text-muted-foreground">{l.color} · Size {l.size}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center border border-border">
                        <button aria-label="Decrease quantity" onClick={() => setQty(i, l.qty - 1)} className="p-2"><Minus className="size-3" /></button>
                        <span className="w-8 text-center text-sm" data-testid="line-qty">{l.qty}</span>
                        <button aria-label="Increase quantity" onClick={() => setQty(i, l.qty + 1)} className="p-2"><Plus className="size-3" /></button>
                      </div>
                      <p className="font-semibold">{formatINR(p.price * l.qty)}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <Summary {...t} />
        </div>
      )}
    </div>
  );
}

export function Summary({ subtotal, shipping, total, cta = true }: { subtotal: number; shipping: number; total: number; cta?: boolean }) {
  return (
    <aside className="h-fit bg-secondary p-6">
      <h2 className="font-display text-2xl font-bold">Summary</h2>
      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatINR(subtotal)}</dd></div>
        <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping === 0 ? "Free" : formatINR(shipping)}</dd></div>
        <div className="flex justify-between border-t border-border pt-3 text-base font-semibold"><dt>Total</dt><dd data-testid="cart-total">{formatINR(total)}</dd></div>
      </dl>
      {cta && <Link to="/checkout" className="mt-6 block bg-primary py-4 text-center text-xs font-semibold tracking-[0.25em] text-primary-foreground hover:bg-primary/85">CHECKOUT</Link>}
    </aside>
  );
}
