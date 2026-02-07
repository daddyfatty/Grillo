import { useState } from "react";
import { Link } from "wouter";
import { Minus, Plus, Trash2, ShoppingCart, ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/lib/cart";
import { decodeHtml } from "@/lib/utils-html";

function formatPrice(num: number) {
  return `$${num.toFixed(2)}`;
}

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, getSubtotal } = useCart();
  const subtotal = getSubtotal();
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutStatus, setCheckoutStatus] = useState("");
  const { toast } = useToast();

  async function handleCheckout() {
    setCheckingOut(true);
    setCheckoutStatus("Preparing checkout...");

    const popup = window.open("about:blank", "grillo_cart", "width=150,height=150,left=0,top=0");

    if (!popup || popup.closed) {
      toast({
        title: "Pop-up blocked",
        description: "Please allow pop-ups for this site to complete checkout, then try again.",
        variant: "destructive",
      });
      setCheckingOut(false);
      setCheckoutStatus("");
      return;
    }

    try {
      popup.document.write(
        "<html><body style='font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;background:#f5f5f5'><p style='color:#666;font-size:12px'>Setting up cart...</p></body></html>"
      );
    } catch (_e) {}

    try {
      const orderItems = items.map((item) => ({
        product_id: item.product.id,
        quantity: item.quantity,
        variation_id: item.variation_id,
      }));

      const response = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: orderItems }),
      });

      if (!response.ok) {
        throw new Error("Failed to prepare checkout");
      }

      const data = await response.json();
      const allItems = data.all_items;
      const checkoutUrl = data.checkout_url;

      for (let i = 0; i < allItems.length; i++) {
        if (popup.closed) {
          throw new Error("Checkout window was closed. Your cart is still intact — please try again.");
        }
        setCheckoutStatus(`Adding item ${i + 1} of ${allItems.length} to cart...`);
        popup.location = allItems[i].add_url;
        await delay(i === 0 ? 3000 : 2000);
      }

      if (popup.closed) {
        throw new Error("Checkout window was closed. Your cart is still intact — please try again.");
      }

      setCheckoutStatus("Redirecting to checkout...");
      await delay(500);
      try { popup.close(); } catch (_e) {}

      clearCart();
      window.location.href = checkoutUrl;
    } catch (error: any) {
      try { popup.close(); } catch (_e) {}
      toast({
        title: "Checkout Error",
        description: error?.message || "Something went wrong. Please try again or call us at (203) 877-5070.",
        variant: "destructive",
      });
      setCheckingOut(false);
      setCheckoutStatus("");
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h1 className="text-xl font-semibold mb-2" data-testid="text-cart-empty">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-6">Add products from our shop to get started.</p>
        <Link href="/shop">
          <Button className="gap-2" data-testid="button-continue-shopping">
            <ArrowLeft className="w-4 h-4" /> Continue Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
        <h1 className="text-2xl font-bold" data-testid="text-cart-title">Shopping Cart</h1>
        <Button
          variant="ghost"
          size="sm"
          className="text-destructive"
          onClick={clearCart}
          data-testid="button-clear-cart"
        >
          <Trash2 className="w-4 h-4 mr-1" /> Clear Cart
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {items.map((item) => {
            const image = item.product.images?.[0];
            const price = parseFloat(item.product.price || "0");
            const lineTotal = price * item.quantity;
            const itemKey = item.variation_id ? `${item.product.id}-${item.variation_id}` : `${item.product.id}`;

            return (
              <Card key={itemKey} className="p-4" data-testid={`card-cart-item-${item.product.id}`}>
                <div className="flex gap-4">
                  <Link href={`/product/${item.product.slug}`} data-testid={`link-cart-product-${item.product.id}`}>
                    <div className="w-20 h-20 rounded-md overflow-hidden bg-muted shrink-0">
                      {image ? (
                        <img src={image.src} alt={image.alt || item.product.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">No img</div>
                      )}
                    </div>
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link href={`/product/${item.product.slug}`} data-testid={`link-cart-item-name-${item.product.id}`}>
                      <h3 className="font-medium text-sm truncate" data-testid={`text-cart-item-name-${item.product.id}`}>
                        {decodeHtml(item.product.name)}
                      </h3>
                    </Link>
                    {item.variation_attributes && Object.keys(item.variation_attributes).length > 0 && (
                      <p className="text-xs text-muted-foreground">
                        {Object.entries(item.variation_attributes).map(([k, v]) => `${k.replace(/:$/, '')}: ${v}`).join(", ")}
                      </p>
                    )}
                    <p className="text-sm text-muted-foreground" data-testid={`text-cart-item-price-${item.product.id}`}>{formatPrice(price)} each</p>

                    <div className="flex items-center justify-between mt-2 gap-2 flex-wrap">
                      <div className="flex items-center border rounded-md">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.variation_id)}
                          data-testid={`button-cart-decrease-${item.product.id}`}
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-8 text-center text-sm" data-testid={`text-cart-qty-${item.product.id}`}>
                          {item.quantity}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.variation_id)}
                          data-testid={`button-cart-increase-${item.product.id}`}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-sm" data-testid={`text-cart-line-total-${item.product.id}`}>
                          {formatPrice(lineTotal)}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive"
                          onClick={() => removeItem(item.product.id, item.variation_id)}
                          data-testid={`button-cart-remove-${item.product.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div>
          <Card className="p-5 sticky top-24">
            <h2 className="font-semibold text-lg mb-4" data-testid="text-order-summary">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Subtotal ({items.length} items)</span>
                <span className="font-medium" data-testid="text-subtotal">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-muted-foreground text-xs" data-testid="text-shipping">Calculated at checkout</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Tax</span>
                <span className="text-muted-foreground text-xs" data-testid="text-tax">Calculated at checkout</span>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="flex justify-between gap-4 mb-4">
              <span className="font-semibold">Estimated Total</span>
              <span className="font-bold text-lg" data-testid="text-estimated-total">{formatPrice(subtotal)}</span>
            </div>

            <Button
              className="w-full gap-2"
              size="lg"
              onClick={handleCheckout}
              disabled={checkingOut}
              data-testid="button-proceed-checkout"
            >
              {checkingOut ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> {checkoutStatus || "Preparing Checkout..."}
                </>
              ) : (
                <>
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>

            {checkingOut && (
              <p className="text-xs text-amber-600 dark:text-amber-400 text-center mt-2" data-testid="text-checkout-popup-notice">
                A small window will open briefly to set up your cart. Please don't close it.
              </p>
            )}

            <p className="text-xs text-muted-foreground text-center mt-3" data-testid="text-checkout-note">
              You'll complete shipping, scheduling, and payment on our secure checkout page.
            </p>

            <Separator className="my-4" />

            <Link href="/shop">
              <Button variant="outline" className="w-full gap-2" data-testid="button-continue-shopping-summary">
                <ArrowLeft className="w-4 h-4" /> Continue Shopping
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
}
