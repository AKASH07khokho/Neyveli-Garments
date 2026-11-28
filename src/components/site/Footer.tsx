import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-4 md:px-8">
        <div>
          <p className="font-display text-3xl font-bold tracking-[0.15em]">KHELO</p>
          <p className="mt-3 text-xs tracking-[0.3em] opacity-70">MOVE BOLD. LIVE STRONG.</p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="mb-3 text-xs tracking-[0.25em] opacity-60">SHOP</p>
          <Link to="/men" className="block">Men</Link>
          <Link to="/women" className="block">Women</Link>
          <Link to="/collections" className="block">Collections</Link>
        </div>
        <div className="space-y-2 text-sm">
          <p className="mb-3 text-xs tracking-[0.25em] opacity-60">COMPANY</p>
          <Link to="/about" className="block">About</Link>
          <Link to="/contact" className="block">Contact</Link>
          <Link to="/login" className="block">Account</Link>
        </div>
        <div className="text-sm">
          <p className="mb-3 text-xs tracking-[0.25em] opacity-60">NEWSLETTER</p>
          <p className="opacity-80">First access to drops and member pricing.</p>
        </div>
      </div>
      <p className="border-t border-primary-foreground/10 py-6 text-center text-xs opacity-60">© {new Date().getFullYear()} KHELO SPORTS. All rights reserved.</p>
    </footer>
  );
}
