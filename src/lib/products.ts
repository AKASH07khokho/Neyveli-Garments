import hero from "@/assets/hero.jpg.asset.json";
import men from "@/assets/men.jpg.asset.json";
import women from "@/assets/women.jpg.asset.json";
import flat from "@/assets/flat.jpg.asset.json";
import p1 from "@/assets/p1.jpg.asset.json";
import p2 from "@/assets/p2.jpg.asset.json";
import p3 from "@/assets/p3.jpg.asset.json";
import p4 from "@/assets/p4.jpg.asset.json";
import p5 from "@/assets/p5.jpg.asset.json";
import p6 from "@/assets/p6.jpg.asset.json";

export const images = { hero: hero.url, men: men.url, women: women.url, flat: flat.url };

export const SIZES = ["S", "M", "L", "XL", "XXL"] as const;

export type Color = { name: string; hex: string };
export type Product = {
  id: string;
  name: string;
  price: number;
  mrp: number;
  gender: "men" | "women" | "unisex";
  collections: string[];
  colors: Color[];
  sizes: string[];
  rating: number;
  reviews: number;
  image: string;
  description: string;
};

export const COLLECTIONS = [
  { slug: "mens", name: "Men's Sportswear", image: men.url },
  { slug: "womens", name: "Women's Activewear", image: women.url },
  { slug: "tshirts", name: "Training T-Shirts", image: p1.url },
  { slug: "shorts", name: "Sports Shorts", image: p4.url },
  { slug: "track-pants", name: "Track Pants", image: p3.url },
  { slug: "gym", name: "Gym Wear", image: p5.url },
  { slug: "running", name: "Running Wear", image: hero.url },
  { slug: "new", name: "New Arrivals", image: p2.url },
  { slug: "best", name: "Best Sellers", image: flat.url },
  { slug: "accessories", name: "Accessories", image: p6.url },
] as const;

const BLACK = { name: "Onyx", hex: "#111111" };
const CREAM = { name: "Cream", hex: "#EFE6D2" };
const GREY = { name: "Graphite", hex: "#55575A" };
const OLIVE = { name: "Olive", hex: "#5B5E3C" };
const ALL = [...SIZES];

export const PRODUCTS: Product[] = [
  { id: "core-training-tee", name: "Core Training Tee", price: 1299, mrp: 1799, gender: "men", collections: ["mens", "tshirts", "gym", "best"], colors: [BLACK, CREAM, GREY], sizes: ALL, rating: 4.7, reviews: 312, image: p1.url, description: "Lightweight, quick-dry performance tee with a sculpted athletic fit." },
  { id: "sculpt-leggings-set", name: "Sculpt Leggings Set", price: 2899, mrp: 3999, gender: "women", collections: ["womens", "gym", "new", "best"], colors: [CREAM, BLACK], sizes: ALL, rating: 4.8, reviews: 207, image: p2.url, description: "High-waist leggings and matching bra in a buttery four-way stretch knit." },
  { id: "stride-track-pants", name: "Stride Track Pants", price: 2499, mrp: 2999, gender: "men", collections: ["mens", "track-pants", "running"], colors: [BLACK, OLIVE], sizes: ALL, rating: 4.6, reviews: 158, image: p3.url, description: "Tapered track pants with a cream side stripe and zip ankle." },
  { id: "pace-running-shorts", name: "Pace Running Shorts", price: 1499, mrp: 1999, gender: "men", collections: ["mens", "shorts", "running", "best"], colors: [GREY, BLACK], sizes: ALL, rating: 4.5, reviews: 96, image: p4.url, description: "7-inch shorts with built-in liner and a secure zip pocket." },
  { id: "studio-zip-hoodie", name: "Studio Zip Hoodie", price: 3299, mrp: 4499, gender: "unisex", collections: ["mens", "womens", "gym", "new"], colors: [CREAM, BLACK, GREY], sizes: ALL, rating: 4.9, reviews: 84, image: p5.url, description: "Oversized brushed-fleece hoodie for warm-ups and rest days." },
  { id: "endurance-duffel", name: "Endurance Duffel & Bottle", price: 3499, mrp: 3999, gender: "unisex", collections: ["accessories", "gym", "new"], colors: [BLACK], sizes: ["One Size"], rating: 4.7, reviews: 61, image: p6.url, description: "Water-resistant gym duffel with shoe pocket and insulated steel bottle." },
  { id: "aero-run-tee", name: "Aero Run Tee", price: 1399, mrp: 1899, gender: "women", collections: ["womens", "tshirts", "running"], colors: [CREAM, GREY], sizes: ALL, rating: 4.4, reviews: 72, image: p1.url, description: "Featherweight mesh-panel tee built for long runs." },
  { id: "flex-shorts-women", name: "Flex Training Shorts", price: 1199, mrp: 1599, gender: "women", collections: ["womens", "shorts", "gym"], colors: [BLACK, OLIVE], sizes: ALL, rating: 4.5, reviews: 88, image: p4.url, description: "High-rise shorts with a soft waistband that stays put." },
  { id: "motion-joggers-women", name: "Motion Joggers", price: 2299, mrp: 2799, gender: "women", collections: ["womens", "track-pants", "new"], colors: [BLACK, CREAM], sizes: ALL, rating: 4.6, reviews: 54, image: p3.url, description: "Relaxed joggers in a breathable cotton-blend terry." },
  { id: "power-compression-tee", name: "Power Compression Tee", price: 1699, mrp: 2199, gender: "men", collections: ["mens", "tshirts", "gym", "new"], colors: [BLACK, GREY], sizes: ALL, rating: 4.6, reviews: 131, image: p1.url, description: "Second-skin compression for heavy lifting days." },
  { id: "marathon-set", name: "Marathon Running Set", price: 3999, mrp: 5499, gender: "women", collections: ["womens", "running", "best"], colors: [CREAM, BLACK], sizes: ALL, rating: 4.8, reviews: 119, image: p2.url, description: "Supportive bra and leggings combo engineered for distance." },
  { id: "recovery-hoodie", name: "Recovery Hoodie", price: 2999, mrp: 3999, gender: "men", collections: ["mens", "gym", "best"], colors: [GREY, CREAM], sizes: ALL, rating: 4.7, reviews: 143, image: p5.url, description: "Heavyweight fleece hoodie for post-session comfort." },
];

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

export const discountPercent = (p: Pick<Product, "price" | "mrp">) =>
  Math.round(((p.mrp - p.price) / p.mrp) * 100);

export const formatINR = (n: number) => "₹" + n.toLocaleString("en-IN");

export type SortKey = "featured" | "price-asc" | "price-desc" | "rating" | "discount";
export type Filters = {
  q?: string;
  collection?: string;
  gender?: "men" | "women";
  maxPrice?: number;
  sort?: SortKey;
};

export function filterProducts(list: Product[], f: Filters): Product[] {
  const q = f.q?.trim().toLowerCase();
  const out = list.filter((p) => {
    if (q && !`${p.name} ${p.description} ${p.collections.join(" ")}`.toLowerCase().includes(q)) return false;
    if (f.collection && !p.collections.includes(f.collection)) return false;
    if (f.gender && p.gender !== f.gender && p.gender !== "unisex") return false;
    if (f.maxPrice !== undefined && p.price > f.maxPrice) return false;
    return true;
  });
  const sorted = [...out];
  switch (f.sort) {
    case "price-asc": sorted.sort((a, b) => a.price - b.price); break;
    case "price-desc": sorted.sort((a, b) => b.price - a.price); break;
    case "rating": sorted.sort((a, b) => b.rating - a.rating); break;
    case "discount": sorted.sort((a, b) => discountPercent(b) - discountPercent(a)); break;
  }
  return sorted;
}

export type CartLine = { id: string; size: string; color: string; qty: number };

export function cartTotals(lines: CartLine[]) {
  const subtotal = lines.reduce((s, l) => s + (getProduct(l.id)?.price ?? 0) * l.qty, 0);
  const shipping = subtotal === 0 || subtotal >= 2999 ? 0 : 99;
  return { subtotal, shipping, total: subtotal + shipping };
}
