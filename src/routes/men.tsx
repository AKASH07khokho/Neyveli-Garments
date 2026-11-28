import { createFileRoute } from "@tanstack/react-router";
import { ShopView, parseShopSearch } from "@/components/site/ShopView";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/men")({
  validateSearch: parseShopSearch,
  head: () => pageHead("Men's Sportswear", "Performance essentials built for the grind."),
  component: Page,
});

function Page() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return <ShopView title="Men's Sportswear" subtitle="Performance essentials built for the grind." gender="men" search={search} onChange={(s) => navigate({ search: s, replace: true })} />;
}
