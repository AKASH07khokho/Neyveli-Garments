import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";
import { cartTotals } from "@/lib/products";
import { useStore } from "@/lib/store";
import { Summary } from "./cart";

export const Route = createFileRoute("/checkout")({
  head: () => pageHead("Checkout", "Complete your KHELO SPORTS order."),
  component: Page,
});

const field = "w-full border border-border bg-background px-4 py-3 text-sm outline-hidden focus:border-primary";

function Page() {
  const { cart, clearCart } = useStore();
  const navigate = useNavigate();
  if (cart.length === 0) return <div className="py-32 text-center"><p className="text-muted-foreground">Your cart is empty.</p><Link to="/shop" className="mt-6 inline-block underline">Shop now</Link></div>;
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <h1 className="font-display text-5xl font-bold">Checkout</h1>
      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_360px]">
        <form id="checkout" onSubmit={(e) => { e.preventDefault(); clearCart(); navigate({ to: "/order-success" }); }} className="grid gap-4 sm:grid-cols-2">
          <input required aria-label="Full name" placeholder="Full name" className={`${field} sm:col-span-2`} />
          <input required type="email" aria-label="Email" placeholder="Email" className={field} />
          <input required type="tel" aria-label="Phone" placeholder="Phone" className={field} />
          <input required aria-label="Address" placeholder="Address" className={`${field} sm:col-span-2`} />
          <input required aria-label="City" placeholder="City" className={field} />
          <input required aria-label="PIN code" placeholder="PIN code" className={field} />
          <fieldset className="sm:col-span-2 space-y-2 pt-2 text-sm">
            <legend className="mb-2 text-xs tracking-[0.2em]">PAYMENT</legend>
            <label className="flex items-center gap-2"><input type="radio" name="pay" defaultChecked className="accent-primary" /> Cash on Delivery</label>
            <label className="flex items-center gap-2"><input type="radio" name="pay" className="accent-primary" /> UPI / Card (coming soon)</label>
          </fieldset>
          <button type="submit" className="bg-primary py-4 text-xs font-semibold tracking-[0.25em] text-primary-foreground hover:bg-primary/85 sm:col-span-2">PLACE ORDER</button>
        </form>
        <Summary {...cartTotals(cart)} cta={false} />
      </div>
    </div>
  );
}
