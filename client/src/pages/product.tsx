import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ShoppingCart, Minus, Plus, ArrowLeft, Truck, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ProductCard from "@/components/product-card";
import { useCart } from "@/lib/cart";
import { useToast } from "@/hooks/use-toast";
import type { WooProduct } from "@shared/schema";
import { decodeHtml } from "@/lib/utils-html";

interface WooVariation {
  id: number;
  price: string;
  regular_price: string;
  sale_price: string;
  on_sale: boolean;
  stock_status: string;
  attributes: { id: number; name: string; slug?: string; option: string }[];
  image?: { id: number; src: string; name?: string; alt?: string };
}

function formatPrice(price: string) {
  const num = parseFloat(price);
  if (isNaN(num)) return "";
  return `$${num.toFixed(2)}`;
}

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedAttributes, setSelectedAttributes] = useState<Record<string, string>>({});
  const { addItem } = useCart();
  const { toast } = useToast();

  const { data: product, isLoading } = useQuery<WooProduct>({
    queryKey: ["/api/products/slug", slug],
  });

  const isVariable = product?.type === "variable";
  const variationAttributes = product?.attributes?.filter(a => a.variation) || [];

  const { data: variations } = useQuery<WooVariation[]>({
    queryKey: ["/api/products", product?.id, "variations"],
    queryFn: async () => {
      const res = await fetch(`/api/products/${product!.id}/variations`);
      if (!res.ok) throw new Error("Failed to fetch variations");
      return res.json();
    },
    enabled: isVariable && !!product?.id,
  });

  const { data: relatedProducts } = useQuery<WooProduct[]>({
    queryKey: [`/api/products?include=${product?.related_ids?.slice(0, 3).join(",") || ""}&per_page=3`],
    enabled: !!product?.related_ids?.length,
  });

  const selectedVariation = useMemo(() => {
    if (!isVariable || !variations || variationAttributes.length === 0) return null;
    const allSelected = variationAttributes.every(attr => selectedAttributes[attr.name]);
    if (!allSelected) return null;

    return variations.find(v => {
      if (v.attributes.length === 0) return true;
      return v.attributes.every(va => {
        const selected = selectedAttributes[va.name];
        return selected && selected === va.option;
      });
    }) || null;
  }, [isVariable, variations, variationAttributes, selectedAttributes]);

  const displayPrice = selectedVariation ? selectedVariation.price : product?.price || "";
  const displayRegularPrice = selectedVariation ? selectedVariation.regular_price : product?.regular_price || "";
  const displaySalePrice = selectedVariation ? selectedVariation.sale_price : product?.sale_price || "";
  const displayOnSale = selectedVariation ? selectedVariation.on_sale : product?.on_sale;
  const displayStockStatus = selectedVariation ? selectedVariation.stock_status : product?.stock_status;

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

  const isOnSale = displayOnSale && displaySalePrice;
  const images = product.images || [];
  const currentImage = images[selectedImage] || images[0];

  const needsSelection = isVariable && variationAttributes.length > 0 && !selectedVariation;

  function handleAddToCart() {
    if (needsSelection) {
      toast({
        title: "Please select options",
        description: `Choose ${variationAttributes.map(a => a.name.replace(/:$/, '')).join(" and ")} before adding to cart.`,
        variant: "destructive",
      });
      return;
    }

    const variationId = selectedVariation?.id;
    addItem(product, quantity, variationId, variationId ? selectedAttributes : undefined);

    const attrSummary = Object.entries(selectedAttributes).map(([k, v]) => `${k.replace(/:$/, '')}: ${v}`).join(", ");
    toast({
      title: "Added to cart",
      description: `${quantity}x ${decodeHtml(product.name)}${attrSummary ? ` (${attrSummary})` : ""}`,
    });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link href="/shop" className="inline-flex items-center gap-1 text-sm text-muted-foreground mb-6" data-testid="link-back-to-shop">
        <ArrowLeft className="w-4 h-4" /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="overflow-hidden rounded-md bg-[#4a4a3e] mb-3">
            {currentImage ? (
              <img
                src={currentImage.src}
                alt={currentImage.alt || product.name}
                className="w-full h-auto block"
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
                    {decodeHtml(cat.name)}
                  </Badge>
                </Link>
              ))}
            </div>
          )}

          <h1 className="text-2xl font-bold mb-3" data-testid="text-product-title">{decodeHtml(product.name)}</h1>

          <div className="flex items-center gap-3 mb-4 flex-wrap">
            {isOnSale ? (
              <>
                <span className="text-2xl font-bold text-primary" data-testid="text-product-sale-price">
                  {formatPrice(displaySalePrice)}
                </span>
                <span className="text-lg text-muted-foreground line-through" data-testid="text-product-regular-price">
                  {formatPrice(displayRegularPrice)}
                </span>
                <Badge data-testid="badge-sale">Sale</Badge>
              </>
            ) : (
              <span className="text-2xl font-bold" data-testid="text-product-price">
                {displayPrice ? formatPrice(displayPrice) : "Select options for price"}
              </span>
            )}
          </div>

          {isVariable && variationAttributes.length > 0 && (
            <div className="space-y-3 mb-4">
              {variationAttributes.map((attr) => {
                const label = attr.name.replace(/:$/, '').trim();
                return (
                  <div key={attr.name} data-testid={`variation-selector-${label.toLowerCase()}`}>
                    <label className="text-sm font-medium mb-1 block">{label}</label>
                    <Select
                      value={selectedAttributes[attr.name] || ""}
                      onValueChange={(value) => {
                        setSelectedAttributes(prev => ({ ...prev, [attr.name]: value }));
                      }}
                    >
                      <SelectTrigger className="w-full" data-testid={`select-trigger-${label.toLowerCase()}`}>
                        <SelectValue placeholder={`Choose ${label}`} />
                      </SelectTrigger>
                      <SelectContent>
                        {attr.options.map((opt) => (
                          <SelectItem key={opt} value={opt} data-testid={`select-option-${opt.toLowerCase().replace(/\s+/g, '-')}`}>
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                );
              })}
            </div>
          )}

          {displayStockStatus === "outofstock" ? (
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
