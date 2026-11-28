import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Get in touch with the KHELO SPORTS team."),
  component: Page,
});

const field = "w-full border border-border bg-background px-4 py-3 text-sm outline-hidden focus:border-primary";

function Page() {
  return (
    <div className="mx-auto grid max-w-6xl gap-16 px-4 py-20 md:grid-cols-2 md:px-8">
      <div>
        <h1 className="font-display text-5xl font-bold md:text-6xl">Let's talk.</h1>
        <p className="mt-4 text-muted-foreground">Questions about sizing, orders or collaborations? Send us a message and we'll reply within 24 hours.</p>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); toast.success("Message sent — we'll be in touch."); e.currentTarget.reset(); }} className="space-y-4">
        <input required aria-label="Name" placeholder="Name" className={field} />
        <input required type="email" aria-label="Email" placeholder="Email" className={field} />
        <textarea required aria-label="Message" placeholder="Message" rows={5} className={field} />
        <button type="submit" className="w-full bg-primary py-4 text-xs font-semibold tracking-[0.25em] text-primary-foreground hover:bg-primary/85">SEND MESSAGE</button>
      </form>
    </div>
  );
}
