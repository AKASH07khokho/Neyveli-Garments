import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { pageHead } from "@/lib/head";
import { images } from "@/lib/products";

export const Route = createFileRoute("/register")({
  head: () => pageHead("Create Account", "Join KHELO — your KHELO SPORTS account."),
  component: Page,
});

const field = "w-full border border-border bg-background px-4 py-3 text-sm outline-hidden focus:border-primary";

function Page() {
  return (
    <div className="grid md:grid-cols-2">
      <img src={images.women} alt="" className="hidden h-full max-h-[80vh] w-full object-cover md:block" />
      <div className="flex items-center px-6 py-20 md:px-16">
        <form onSubmit={(e) => { e.preventDefault(); toast.info("Accounts are coming soon — this is a preview."); }} className="w-full max-w-sm space-y-4">
          <h1 className="font-display text-5xl font-bold">Join KHELO</h1>
          <input required aria-label="Full name" placeholder="Full name" className={field} />
          <input required type="email" aria-label="Email" placeholder="Email" className={field} />
          <input required type="password" aria-label="Password" placeholder="Password" className={field} />
          <button type="submit" className="w-full bg-primary py-4 text-xs font-semibold tracking-[0.25em] text-primary-foreground hover:bg-primary/85">CREATE ACCOUNT</button>
          <p className="text-sm text-muted-foreground">Already a member? <Link to="/login" className="font-medium text-foreground underline">Sign in</Link></p>
        </form>
      </div>
    </div>
  );
}
