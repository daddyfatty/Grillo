import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useSearch } from "wouter";
import { Search as SearchIcon, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ProductCard from "@/components/product-card";
import ProductGridSkeleton from "@/components/product-grid-skeleton";
import type { WooProduct } from "@shared/schema";

export default function SearchPage() {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const initialQuery = params.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const newQ = new URLSearchParams(searchString).get("q") || "";
    setQuery(newQ);
  }, [searchString]);

  const { data: products, isLoading } = useQuery<WooProduct[]>({
    queryKey: [`/api/products?search=${encodeURIComponent(initialQuery)}`],
    enabled: !!initialQuery,
  });

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      setLocation(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4" data-testid="text-search-title">Search Products</h1>

      <form onSubmit={handleSearch} className="relative max-w-lg mb-8">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search for products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9 pr-10"
          data-testid="input-search-page"
        />
        {query && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2"
            onClick={() => {
              setQuery("");
              setLocation("/search");
            }}
            data-testid="button-clear-search"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </form>

      {initialQuery && (
        <p className="text-sm text-muted-foreground mb-4" data-testid="text-search-results-for">
          {isLoading
            ? `Searching for "${initialQuery}"...`
            : products
              ? `${products.length} results for "${initialQuery}"`
              : `Results for "${initialQuery}"`}
        </p>
      )}

      {isLoading ? (
        <ProductGridSkeleton count={8} />
      ) : products && products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : initialQuery ? (
        <Card className="p-8 text-center">
          <SearchIcon className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <p className="font-medium mb-1" data-testid="text-no-results">No Results Found</p>
          <p className="text-sm text-muted-foreground">
            Try a different search term or browse our categories.
          </p>
        </Card>
      ) : (
        <Card className="p-8 text-center">
          <SearchIcon className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground" data-testid="text-search-prompt">Enter a search term to find products.</p>
        </Card>
      )}
    </div>
  );
}
