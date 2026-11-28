import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useStore } from "@/lib/store";

const NAV = [
  { to: "/shop", label: "Shop" },
  { to: "/men", label: "Men" },
  { to: "/women", label: "Women" },
  { to: "/collections", label: "Collections" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const { cartCount, wishlist } = useStore();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/shop", search: { q } });
    setOpen(false);
  };
  return (
    <header className="sticky top-0 z-40 bg-primary text-primary-foreground">
      <div className="bg-accent py-1.5 text-center text-[11px] tracking-[0.25em] text-accent-foreground">
        FREE SHIPPING ON ORDERS ABOVE ₹2,999
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 md:px-8">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="lg:hidden" aria-label="Open menu"><Menu className="size-5" /></SheetTrigger>
          <SheetContent side="left" className="bg-primary text-primary-foreground border-none">
            <SheetTitle className="font-display text-2xl text-primary-foreground">KHELO</SheetTitle>
            <form onSubmit={submit} className="mt-6 flex items-center gap-2 border-b border-primary-foreground/30 pb-2">
              <Search className="size-4" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search products" className="w-full bg-transparent text-sm outline-hidden placeholder:text-primary-foreground/50" />
            </form>
            <nav className="mt-8 flex flex-col gap-5">
              {NAV.map((n) => (
                <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="font-display text-2xl">{n.label}</Link>
              ))}
              <Link to="/login" onClick={() => setOpen(false)} className="text-sm tracking-widest">LOGIN / REGISTER</Link>
            </nav>
          </SheetContent>
        </Sheet>
        <Link to="/" className="font-display text-xl font-bold tracking-[0.2em] md:text-2xl">KHELO<span className="ml-1 text-xs font-sans tracking-[0.4em] opacity-70">SPORTS</span></Link>
        <nav className="ml-8 hidden gap-7 lg:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="link-underline text-xs font-medium tracking-[0.2em] uppercase" activeProps={{ className: "opacity-100" }}>{n.label}</Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <form onSubmit={submit} className="hidden items-center gap-2 border-b border-primary-foreground/30 md:flex">
            <Search className="size-4" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search products" className="w-36 bg-transparent py-1 text-sm outline-hidden placeholder:text-primary-foreground/50" />
          </form>
          <Link to="/login" aria-label="Account" className="hidden sm:block"><User className="size-5" /></Link>
          <Link to="/wishlist" aria-label="Wishlist" className="relative">
            <Heart className="size-5" />
            {wishlist.length > 0 && <span className="absolute -right-2 -top-2 grid size-4 place-items-center rounded-full bg-accent text-[10px] text-accent-foreground">{wishlist.length}</span>}
          </Link>
          <Link to="/cart" aria-label="Cart" className="relative">
            <ShoppingBag className="size-5" />
            {cartCount > 0 && <span data-testid="cart-count" className="absolute -right-2 -top-2 grid size-4 place-items-center rounded-full bg-accent text-[10px] text-accent-foreground">{cartCount}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
}
