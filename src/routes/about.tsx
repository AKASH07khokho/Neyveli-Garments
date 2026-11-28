import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";
import { images } from "@/lib/products";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About", "KHELO SPORTS makes premium sportswear for people who move bold and live strong."),
  component: () => (
    <div>
      <section className="relative h-[60vh] overflow-hidden bg-primary text-primary-foreground">
        <img src={images.hero} alt="" className="absolute inset-0 size-full object-cover opacity-60" />
        <div className="relative mx-auto flex h-full max-w-7xl items-end px-4 pb-16 md:px-8"><h1 className="font-display text-6xl font-black md:text-8xl">Move bold.<br />Live strong.</h1></div>
      </section>
      <section className="mx-auto grid max-w-5xl gap-12 px-4 py-24 md:grid-cols-3 md:px-8">
        {[["Performance", "Fabrics engineered for stretch, sweat-wicking and recovery."], ["Craft", "Precision cuts and flat seams that move with your body."], ["Confidence", "Minimal, timeless design you'll wear far beyond the gym."]].map(([t, d]) => (
          <div key={t}><h2 className="font-display text-3xl font-bold">{t}</h2><p className="mt-3 text-muted-foreground">{d}</p></div>
        ))}
      </section>
    </div>
  ),
});
