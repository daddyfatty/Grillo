import { useEffect, useState, useRef } from "react";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface CartItem {
  product_id: number;
  quantity: number;
  variation_id?: number;
  add_url: string;
}

export default function CheckoutBridge() {
  const [status, setStatus] = useState<"loading" | "adding" | "redirecting" | "error">("loading");
  const [currentItem, setCurrentItem] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    const dataStr = sessionStorage.getItem("checkout_items");
    const wpUrl = sessionStorage.getItem("checkout_wp_url");
    const checkoutUrl = sessionStorage.getItem("checkout_url");

    if (!dataStr || !wpUrl || !checkoutUrl) {
      setStatus("error");
      return;
    }

    const items: CartItem[] = JSON.parse(dataStr);
    setTotalItems(items.length);

    async function processCheckout() {
      const iframe = iframeRef.current;
      if (!iframe) {
        setStatus("error");
        return;
      }

      function loadIframe(url: string): Promise<void> {
        return new Promise((resolve) => {
          const onLoad = () => {
            iframe!.removeEventListener("load", onLoad);
            resolve();
          };
          iframe!.addEventListener("load", onLoad);
          iframe!.src = url;
          setTimeout(resolve, 5000);
        });
      }

      try {
        setStatus("adding");

        await loadIframe(`${wpUrl}/cart/?empty-cart`);
        await new Promise(r => setTimeout(r, 500));

        for (let i = 0; i < items.length; i++) {
          setCurrentItem(i + 1);
          await loadIframe(items[i].add_url);
          await new Promise(r => setTimeout(r, 800));
        }

        setStatus("redirecting");
        sessionStorage.removeItem("checkout_items");
        sessionStorage.removeItem("checkout_wp_url");
        sessionStorage.removeItem("checkout_url");

        await new Promise(r => setTimeout(r, 500));
        window.location.href = checkoutUrl!;
      } catch {
        setStatus("error");
      }
    }

    processCheckout();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="p-8 max-w-md w-full text-center">
        {status === "loading" && (
          <>
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
            <h2 className="text-lg font-semibold mb-2">Preparing Checkout</h2>
            <p className="text-sm text-muted-foreground">Setting up your order...</p>
          </>
        )}
        {status === "adding" && (
          <>
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
            <h2 className="text-lg font-semibold mb-2">Adding Items to Cart</h2>
            <p className="text-sm text-muted-foreground">
              Item {currentItem} of {totalItems}...
            </p>
          </>
        )}
        {status === "redirecting" && (
          <>
            <CheckCircle className="w-8 h-8 mx-auto mb-4 text-primary" />
            <h2 className="text-lg font-semibold mb-2">Redirecting to Checkout</h2>
            <p className="text-sm text-muted-foreground">Taking you to the secure checkout page...</p>
          </>
        )}
        {status === "error" && (
          <>
            <AlertCircle className="w-8 h-8 mx-auto mb-4 text-destructive" />
            <h2 className="text-lg font-semibold mb-2">Checkout Error</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Something went wrong. Please try again or call us at (203) 877-5070.
            </p>
            <Button onClick={() => window.location.href = "/cart"} data-testid="button-back-to-cart">
              Back to Cart
            </Button>
          </>
        )}
      </Card>
      <iframe
        ref={iframeRef}
        style={{ position: "absolute", width: 0, height: 0, border: "none", opacity: 0, pointerEvents: "none" }}
        title="Checkout bridge"
      />
    </div>
  );
}
