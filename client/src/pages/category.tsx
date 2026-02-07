import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import { Package } from "lucide-react";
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

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1" data-testid="text-category-title">{displayName}</h1>
        {description && <p className="text-muted-foreground text-sm" data-testid="text-category-description">{description}</p>}
      </div>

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
