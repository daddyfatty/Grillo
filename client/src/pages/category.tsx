import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import { Package, Truck, AlertTriangle, Info, ClipboardList, CheckCircle2, Container } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import ProductCard from "@/components/product-card";
import ProductGridSkeleton from "@/components/product-grid-skeleton";
import type { WooProduct } from "@shared/schema";

const categoryNames: Record<string, string> = {
  "soils-compost": "Soils & Compost",
  "mulch": "Mulch",
  "sands-aggregates": "Sand & Aggregates",
  "decorative-stone": "Decorative Stone",
  "winter-products": "Winter Products",
  "hay": "Grass Seed & Hay",
  "organic-fertilizer": "Organic Fertilizer",
  "fire": "Firewood",
  "fertilizers": "Fertilizers",
  "dumpsters": "Dumpster Rental",
  "20-yards-free-delivery": "20 Yards - Bulk Delivery Rate",
};

const categoryDescriptions: Record<string, string> = {
  "soils-compost": "Screened topsoil, compost, garden mixes, and lawn-focused blends built for consistent results.",
  "mulch": "Mulch products including material produced from recycled logs and woodchips processed through our facility.",
  "sands-aggregates": "Sand, gravel, and base materials for leveling, drainage, and hardscape prep.",
  "decorative-stone": "Stone and decorative gravels for walkways, beds, and low-maintenance landscape design.",
  "winter-products": "Salt, ice melt, and sand/salt products. Order online — delivery available across Connecticut.",
  "hay": "Quality grass seed and hay for lawns, fields, and erosion control.",
  "organic-fertilizer": "Organic fertilizers to enrich your soil naturally.",
  "fire": "Seasoned firewood for warmth and ambiance.",
  "dumpsters": "Click a dumpster type, then choose your size. Delivery available across Connecticut.",
};

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [orderBy, setOrderBy] = useState("date");
  const [page, setPage] = useState(1);
  const perPage = 24;

  const displayName = categoryNames[slug || ""] || slug?.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()) || "Products";
  const description = categoryDescriptions[slug || ""];

  const { data, isLoading } = useQuery<{ products: WooProduct[]; total: number; totalPages: number }>({
    queryKey: [`/api/products?category_slug=${slug}&per_page=${perPage}&page=${page}&orderby=${orderBy}`],
    queryFn: async () => {
      const res = await fetch(`/api/products?category_slug=${slug}&per_page=${perPage}&page=${page}&orderby=${orderBy}`);
      if (!res.ok) throw new Error("Failed to fetch products");
      const products = await res.json();
      return {
        products,
        total: parseInt(res.headers.get("x-wp-total") || "0", 10),
        totalPages: parseInt(res.headers.get("x-wp-totalpages") || "0", 10),
      };
    },
    enabled: !!slug,
  });

  const products = data?.products;
  const total = data?.total || 0;
  const totalPages = data?.totalPages || 0;

  const isDumpsters = slug === "dumpsters";

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {isDumpsters ? (
        <DumpsterRentalHeader />
      ) : (
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1" data-testid="text-category-title">{displayName}</h1>
          {description && <p className="text-muted-foreground text-sm" data-testid="text-category-description">{description}</p>}
        </div>
      )}

      <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
        <p className="text-sm text-muted-foreground" data-testid="text-category-count">
          {total > 0 ? `${total} products` : isLoading ? "Loading..." : "No products"}
        </p>
        <Select value={orderBy} onValueChange={(v) => { setOrderBy(v); setPage(1); }}>
          <SelectTrigger className="w-44" data-testid="select-category-sort">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date">Newest</SelectItem>
            <SelectItem value="price">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="title">Name: A-Z</SelectItem>
            <SelectItem value="popularity">Popularity</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <ProductGridSkeleton count={12} />
      ) : products && products.length > 0 ? (
        <>
          <div className={`grid grid-cols-1 sm:grid-cols-2 ${slug === "dumpsters" ? "" : "md:grid-cols-3"} gap-4`}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <Button
                variant="outline"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                data-testid="button-category-prev"
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground px-3" data-testid="text-category-page">
                Page {page} of {totalPages}
              </span>
              <Button
                variant="outline"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                data-testid="button-category-next"
              >
                Next
              </Button>
            </div>
          )}
        </>
      ) : (
        <Card className="p-8 text-center">
          <Package className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <p className="font-medium mb-1" data-testid="text-no-category-products">No Products in This Category</p>
          <p className="text-sm text-muted-foreground">
            Products will appear once your WooCommerce store is connected.
          </p>
        </Card>
      )}
    </div>
  );
}

const dumpsterTypes = [
  {
    name: "General Use Dumpster",
    description: "Home cleanouts, renovation debris, mixed construction waste, furniture, roofing, and general job-site material.",
  },
  {
    name: "Brush Dumpster (Yard Waste)",
    description: "Brush, branches, leaves, and clean yard debris. Best for landscape cleanups and trimming projects.",
  },
  {
    name: "Stump Dumpster (Yard Waste)",
    description: "Stumps and root balls. Heavy material that requires the right container and disposal method.",
  },
  {
    name: "Log Dumpster (Yard Waste)",
    description: "Logs and heavier wood from tree work. Ideal when you're generating dense wood volume.",
  },
];

const orderSteps = [
  { step: 1, text: <>Select the <strong>dumpster type</strong> (General Use / Brush / Stump / Log) below.</> },
  { step: 2, text: <>Choose the <strong>size</strong> that matches your project (sizes vary by type).</> },
  { step: 3, text: <><strong>Checkout online</strong> to place the order and reserve your delivery.</> },
  { step: 4, text: <>We <strong>deliver and pick up</strong> when your project is complete (timing depends on schedule and season).</> },
];

function DumpsterRentalHeader() {
  return (
    <div className="mb-8" data-testid="section-dumpster-info">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" />
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Roll-Off Dumpster Rental in Connecticut</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold mb-3" data-testid="text-category-title">
          Dumpster Rental in Milford, CT &mdash; Delivered to Your Home or Job Site
        </h1>
        <p className="text-muted-foreground leading-relaxed max-w-3xl" data-testid="text-category-description">
          Grillo Services offers roll-off dumpster rental throughout Connecticut, delivered from Milford.
          Choose the dumpster type below (General Use, Brush, Stump, or Log) and then select the size
          that matches your project. Dumpsters are delivered and picked up by a <strong className="text-foreground">tri-axle roll-off truck</strong> &mdash; please read the placement notes before ordering.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {["Project-specific dumpsters", "12\u201340 yard options", "Tri-axle delivery", "Clear rental terms"].map((tag) => (
          <span key={tag} className="inline-flex items-center text-xs px-3 py-1.5 rounded-full border bg-accent/30 text-foreground font-medium">
            {tag}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="p-5 md:p-6">
          <h2 className="text-lg font-bold uppercase tracking-wide mb-1" data-testid="text-dumpster-types-heading">Choose the Right Dumpster Type</h2>
          <p className="text-sm text-muted-foreground mb-4">
            We offer different dumpster types for different waste streams. Choosing the right option keeps disposal compliant and avoids surprise charges.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {dumpsterTypes.map((dt) => (
              <Card key={dt.name} className="p-4" data-testid={`card-dumpster-type-${dt.name.toLowerCase().replace(/\s+/g, '-')}`}>
                <h3 className="font-semibold text-sm mb-1">{dt.name}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{dt.description}</p>
              </Card>
            ))}
          </div>

          <div className="mt-4 p-3 rounded-md bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800/40">
            <p className="text-xs leading-relaxed text-yellow-900 dark:text-yellow-200">
              <strong className="flex items-center gap-1.5 mb-1"><AlertTriangle className="w-3.5 h-3.5" /> Yard waste dumpsters must be clean:</strong>
              Brush, Stump, and Log dumpsters <strong>cannot</strong> contain demolition debris, trash, metal, shingles, drywall, plastics, or other foreign materials. If a yard waste load is mixed, it will be <strong>disposed of as a General Use container</strong> and charged the appropriate tonnage.
            </p>
          </div>

          <div className="mt-3 p-3 rounded-md bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/40">
            <p className="text-xs leading-relaxed text-blue-900 dark:text-blue-200">
              <strong className="flex items-center gap-1.5 mb-1"><Info className="w-3.5 h-3.5" /> Tip:</strong>
              If your project creates both yard waste and demolition debris, plan on two separate containers (or choose General Use if it's truly mixed).
            </p>
          </div>
        </Card>

        <Card className="p-5 md:p-6">
          <h2 className="text-lg font-bold uppercase tracking-wide mb-1" data-testid="text-ordering-heading">How Ordering Works</h2>
          <ol className="space-y-3 mb-5">
            {orderSteps.map((s) => (
              <li key={s.step} className="flex items-start gap-3">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold shrink-0 mt-0.5">{s.step}</span>
                <span className="text-sm text-muted-foreground leading-relaxed">{s.text}</span>
              </li>
            ))}
          </ol>

          <div className="space-y-3">
            <div className="p-3 rounded-md border bg-accent/20">
              <p className="text-xs leading-relaxed">
                <strong className="flex items-center gap-1.5 mb-1"><Truck className="w-3.5 h-3.5 text-primary" /> Tri-axle delivery + low wires:</strong>
                <span className="text-muted-foreground">Dumpsters are delivered by a tri-axle roll-off truck. If you have <strong className="text-foreground">low overhead wires</strong>, tight access, steep driveways, tree limbs, or roof overhangs, contact us before delivery so we can plan safe placement.</span>
              </p>
            </div>

            <div className="p-3 rounded-md border bg-accent/20">
              <p className="text-xs leading-relaxed">
                <strong className="flex items-center gap-1.5 mb-1"><CheckCircle2 className="w-3.5 h-3.5 text-primary" /> Placement prep:</strong>
                <span className="text-muted-foreground">Choose a firm, level surface with a clear approach. If you're concerned about the driveway, request <strong className="text-foreground">wood blocking under the dumpster wheels</strong>. Avoid placing dumpsters on soft lawns.</span>
              </p>
            </div>

            <div className="p-3 rounded-md border bg-accent/20">
              <p className="text-xs leading-relaxed">
                <strong className="flex items-center gap-1.5 mb-1"><ClipboardList className="w-3.5 h-3.5 text-primary" /> Terms that matter:</strong>
                <span className="text-muted-foreground">Stay below the fill line. Overweight and over-limit fees apply (common overage is billed per ton), and rentals kept beyond the base term may incur additional charges. Full details: <a href="https://www.grilloservices.com/dumpster-rental-terms-conditions/" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold underline" data-testid="link-dumpster-terms-inline">Dumpster Rental Terms & Conditions</a>.</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-5">
            <a href="https://www.grilloservices.com/dumpster-rental-terms-conditions/" target="_blank" rel="noopener noreferrer" data-testid="link-dumpster-terms">
              <Button size="sm" className="gap-1.5">
                <ClipboardList className="w-3.5 h-3.5" /> Read Dumpster Terms
              </Button>
            </a>
            <a href="https://www.grilloservices.com/bulk-soil-mulch-delivery-ct/" target="_blank" rel="noopener noreferrer" data-testid="link-delivery-rates">
              <Button size="sm" variant="outline" className="gap-1.5">
                <Truck className="w-3.5 h-3.5" /> Delivery Rates & Truck Info
              </Button>
            </a>
            <a href="https://www.grilloservices.com/pricing/" target="_blank" rel="noopener noreferrer" data-testid="link-pricing">
              <Button size="sm" variant="outline" className="gap-1.5">
                Pricing
              </Button>
            </a>
          </div>
        </Card>
      </div>

      <h2 className="text-xl font-bold mb-1" data-testid="text-select-dumpster">Select Your Dumpster</h2>
      <p className="text-sm text-muted-foreground mb-4">Click a dumpster type, then choose your size. Delivery available across Connecticut.</p>
    </div>
  );
}
