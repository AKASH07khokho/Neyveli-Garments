import { createFileRoute } from "@tanstack/react-router";
import { ShopView, parseShopSearch } from "@/components/site/ShopView";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/shop")({
  validateSearch: parseShopSearch,
  head: () => pageHead("All Products", "Premium sportswear for every session."),
  component: Page,
});

function Page() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return <ShopView title="All Products" subtitle="Premium sportswear for every session." search={search} onChange={(s) => navigate({ search: s, replace: true })} />;
}
