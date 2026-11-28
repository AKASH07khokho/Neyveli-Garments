import { createFileRoute } from "@tanstack/react-router";
import { ShopView, parseShopSearch } from "@/components/site/ShopView";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/women")({
  validateSearch: parseShopSearch,
  head: () => pageHead("Women's Activewear", "Sculpted, supportive pieces for every stride."),
  component: Page,
});

function Page() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return <ShopView title="Women's Activewear" subtitle="Sculpted, supportive pieces for every stride." gender="women" search={search} onChange={(s) => navigate({ search: s, replace: true })} />;
}
