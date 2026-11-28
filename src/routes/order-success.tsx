import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/order-success")({
  head: () => pageHead("Order Confirmed", "Thank you for shopping with KHELO SPORTS."),
  component: () => (
    <div className="mx-auto max-w-xl px-4 py-32 text-center">
      <CheckCircle2 className="mx-auto size-14" />
      <h1 className="mt-6 font-display text-5xl font-bold">Order confirmed.</h1>
      <p className="mt-4 text-muted-foreground">Thank you for shopping with KHELO SPORTS. Your gear is on its way.</p>
      <Link to="/shop" className="mt-8 inline-block bg-primary px-8 py-4 text-xs font-semibold tracking-[0.25em] text-primary-foreground">CONTINUE SHOPPING</Link>
    </div>
  ),
});
