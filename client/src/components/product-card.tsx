import { Link } from "wouter";
import { ShoppingCart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import type { WooProduct } from "@shared/schema";
import { decodeHtml } from "@/lib/utils-html";

function formatPrice(price: string) {
  const num = parseFloat(price);
  if (isNaN(num)) return "";
  return `$${num.toFixed(2)}`;
}

export default function ProductCard({ product }: { product: WooProduct }) {
  const { addItem } = useCart();
  const mainImage = product.images?.[0];
  const isOnSale = product.on_sale && product.sale_price;

  return (
    <Card className="group overflow-visible flex flex-col hover-elevate" data-testid={`card-product-${product.id}`}>
      <Link href={`/product/${product.slug}`} data-testid={`link-product-${product.id}`}>
        <div className="relative overflow-hidden rounded-t-md bg-[#4a4a3e] aspect-square">
          {mainImage ? (
            <img
              src={mainImage.src}
              alt={mainImage.alt || product.name}
              className="w-full h-full object-cover"
              loading="lazy"
              data-testid={`img-product-${product.id}`}
            />
          ) : (
            <div className="w-full aspect-[2/1] flex items-center justify-center text-muted-foreground text-sm">
              No Image
            </div>
          )}
          {isOnSale && (
            <Badge className="absolute top-2 left-2" data-testid={`badge-sale-${product.id}`}>
              Sale
            </Badge>
          )}
          {product.stock_status === "outofstock" && (
            <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
              <Badge variant="secondary" data-testid={`badge-outofstock-${product.id}`}>Out of Stock</Badge>
            </div>
          )}
        </div>
      </Link>

      <div className="p-3 flex flex-col flex-1 gap-2">
        <Link href={`/product/${product.slug}`} data-testid={`link-product-name-${product.id}`}>
          <h3 className="font-medium text-sm leading-snug line-clamp-2 min-h-[2.5rem]" data-testid={`text-product-name-${product.id}`}>
            {decodeHtml(product.name)}
          </h3>
        </Link>

        <div className="flex items-center gap-2 mt-auto flex-wrap">
          {isOnSale ? (
            <>
              <span className="text-muted-foreground line-through text-sm" data-testid={`text-regular-price-${product.id}`}>
                {formatPrice(product.regular_price)}
              </span>
              <span className="text-primary font-semibold" data-testid={`text-sale-price-${product.id}`}>
                {formatPrice(product.sale_price)}
              </span>
            </>
          ) : (
            <span className="font-semibold" data-testid={`text-price-${product.id}`}>
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        {product.stock_status !== "outofstock" && (
          <Button
            size="sm"
            className="w-full gap-2 mt-1"
            onClick={(e) => {
              e.preventDefault();
              addItem(product);
            }}
            data-testid={`button-add-to-cart-${product.id}`}
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </Button>
        )}
      </div>
    </Card>
  );
}
