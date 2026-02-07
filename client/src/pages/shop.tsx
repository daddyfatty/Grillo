import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ProductCard from "@/components/product-card";
import ProductGridSkeleton from "@/components/product-grid-skeleton";
import { Card } from "@/components/ui/card";
import type { WooProduct, WooCategory } from "@shared/schema";
import { decodeHtml } from "@/lib/utils-html";

export default function ShopPage() {
  const [orderBy, setOrderBy] = useState("date");
  const [page, setPage] = useState(1);
  const [categorySlug, setCategorySlug] = useState("all");
  const perPage = 24;

  const { data: categories } = useQuery<WooCategory[]>({
    queryKey: ["/api/categories"],
  });

  const categoryParam = categorySlug !== "all" ? `&category_slug=${categorySlug}` : "";

  const { data, isLoading } = useQuery<{ products: WooProduct[]; total: number; totalPages: number }>({
    queryKey: [`/api/products?per_page=${perPage}&page=${page}&orderby=${orderBy}${categoryParam}`],
    queryFn: async () => {
      const res = await fetch(`/api/products?per_page=${perPage}&page=${page}&orderby=${orderBy}${categoryParam}`);
      if (!res.ok) throw new Error("Failed to fetch products");
      const products = await res.json();
      return {
        products,
        total: parseInt(res.headers.get("x-wp-total") || "0", 10),
        totalPages: parseInt(res.headers.get("x-wp-totalpages") || "0", 10),
      };
    },
  });

  const products = data?.products;
  const total = data?.total || 0;
  const totalPages = data?.totalPages || 0;

  const visibleCategories = categories?.filter(
    (c) => c.slug !== "uncategorized" && c.count > 0
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1" data-testid="text-shop-title">All Products</h1>
        <p className="text-muted-foreground text-sm" data-testid="text-shop-description">Browse our full selection of landscape supplies.</p>
      </div>

      <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
        <p className="text-sm text-muted-foreground" data-testid="text-product-count">
          {total > 0 ? `${total} products` : isLoading ? "Loading..." : "No products"}
        </p>
        <div className="flex items-center gap-2 flex-wrap">
          <Select value={categorySlug} onValueChange={(v) => { setCategorySlug(v); setPage(1); }}>
            <SelectTrigger className="w-52" data-testid="select-category">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {visibleCategories?.map((cat) => (
                <SelectItem key={cat.id} value={cat.slug}>
                  {decodeHtml(cat.name)} ({cat.count})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={orderBy} onValueChange={(v) => { setOrderBy(v); setPage(1); }}>
            <SelectTrigger className="w-44" data-testid="select-sort">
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
      </div>

      {isLoading ? (
        <ProductGridSkeleton count={perPage} />
      ) : products && products.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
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
                data-testid="button-prev-page"
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground px-3" data-testid="text-page-number">
                Page {page} of {totalPages}
              </span>
              <Button
                variant="outline"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                data-testid="button-next-page"
              >
                Next
              </Button>
            </div>
          )}
        </>
      ) : (
        <Card className="p-8 text-center">
          <SlidersHorizontal className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <p className="font-medium mb-1" data-testid="text-no-products">No Products Found</p>
          <p className="text-sm text-muted-foreground">No products match your current filters.</p>
        </Card>
      )}
    </div>
  );
}
