import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ShoppingCart, Minus, Plus, ArrowLeft, Truck, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import ProductCard from "@/components/product-card";
import { useCart } from "@/lib/cart";
import { useToast } from "@/hooks/use-toast";
import type { WooProduct } from "@shared/schema";

function formatPrice(price: string) {
  const num = parseFloat(price);
  if (isNaN(num)) return "";
  return `$${num.toFixed(2)}`;
}

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addItem } = useCart();
  const { toast } = useToast();

  const { data: product, isLoading } = useQuery<WooProduct>({
    queryKey: ["/api/products/slug", slug],
  });

  const { data: relatedProducts } = useQuery<WooProduct[]>({
    queryKey: [`/api/products?include=${product?.related_ids?.slice(0, 4).join(",") || ""}`],
    enabled: !!product?.related_ids?.length,
  });

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Skeleton className="aspect-square w-full rounded-md" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h1 className="text-xl font-semibold mb-2" data-testid="text-product-not-found">Product Not Found</h1>
        <p className="text-muted-foreground mb-4">This product may have been removed or the link may be incorrect.</p>
        <Link href="/shop">
          <Button data-testid="button-back-to-shop">Back to Shop</Button>
        </Link>
      </div>
    );
  }

  const isOnSale = product.on_sale && product.sale_price;
  const images = product.images || [];
  const currentImage = images[selectedImage] || images[0];

  function handleAddToCart() {
    addItem(product, quantity);
    toast({
      title: "Added to cart",
      description: `${quantity}x ${product.name}`,
    });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link href="/shop" className="inline-flex items-center gap-1 text-sm text-muted-foreground mb-6" data-testid="link-back-to-shop">
        <ArrowLeft className="w-4 h-4" /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="aspect-[4/3] overflow-hidden rounded-md bg-[#4a4a3e] mb-3">
            {currentImage ? (
              <img
                src={currentImage.src}
                alt={currentImage.alt || product.name}
                className="w-full h-full object-contain"
                data-testid="img-product-main"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                No Image Available
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImage(i)}
                  className={`w-16 h-16 rounded-md overflow-hidden border-2 shrink-0 transition-colors ${
                    i === selectedImage ? "border-primary" : "border-transparent"
                  }`}
                  data-testid={`button-thumbnail-${i}`}
                >
                  <img src={img.src} alt={img.alt || ""} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          {product.categories?.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {product.categories.map((cat) => (
                <Link key={cat.id} href={`/category/${cat.slug}`}>
                  <Badge variant="secondary" className="text-xs" data-testid={`badge-category-${cat.slug}`}>
                    {cat.name}
                  </Badge>
                </Link>
              ))}
            </div>
          )}

          <h1 className="text-2xl font-bold mb-3" data-testid="text-product-title">{product.name}</h1>

          <div className="flex items-center gap-3 mb-4 flex-wrap">
            {isOnSale ? (
              <>
                <span className="text-2xl font-bold text-primary" data-testid="text-product-sale-price">
                  {formatPrice(product.sale_price)}
                </span>
                <span className="text-lg text-muted-foreground line-through" data-testid="text-product-regular-price">
                  {formatPrice(product.regular_price)}
                </span>
                <Badge data-testid="badge-sale">Sale</Badge>
              </>
            ) : (
              <span className="text-2xl font-bold" data-testid="text-product-price">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {product.stock_status === "outofstock" ? (
            <Badge variant="destructive" className="mb-4" data-testid="badge-out-of-stock">Out of Stock</Badge>
          ) : (
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <div className="flex items-center border rounded-md">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  data-testid="button-decrease-qty"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="w-10 text-center text-sm font-medium" data-testid="text-quantity">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity((q) => q + 1)}
                  data-testid="button-increase-qty"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <Button className="flex-1 gap-2" onClick={handleAddToCart} data-testid="button-add-to-cart">
                <ShoppingCart className="w-4 h-4" /> Add to Cart
              </Button>
            </div>
          )}

          <Separator className="my-4" />

          {product.short_description && (
            <div
              className="prose prose-sm max-w-none text-muted-foreground mb-4"
              dangerouslySetInnerHTML={{ __html: product.short_description }}
              data-testid="text-short-description"
            />
          )}

          <Card className="p-4 space-y-2">
            <div className="flex items-center gap-2 text-sm" data-testid="text-delivery-info">
              <Truck className="w-4 h-4 text-primary shrink-0" />
              <span>Delivery available across Connecticut</span>
            </div>
            <div className="flex items-center gap-2 text-sm" data-testid="text-pickup-info">
              <Package className="w-4 h-4 text-primary shrink-0" />
              <span>Pickup at our Milford, CT yard</span>
            </div>
          </Card>

          {product.sku && (
            <p className="text-xs text-muted-foreground mt-4" data-testid="text-sku">SKU: {product.sku}</p>
          )}
        </div>
      </div>

      {product.description && (
        <div className="mt-10">
          <h2 className="text-xl font-bold mb-4" data-testid="text-description-heading">Product Description</h2>
          <div
            className="prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: product.description }}
            data-testid="text-full-description"
          />
        </div>
      )}

      {relatedProducts && relatedProducts.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-bold mb-4" data-testid="text-related-heading">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
