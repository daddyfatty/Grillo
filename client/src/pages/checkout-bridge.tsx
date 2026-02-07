import { useEffect } from "react";
import { useLocation } from "wouter";
import { Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function CheckoutBridge() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLocation("/cart");
    }, 1500);
    return () => clearTimeout(timer);
  }, [setLocation]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="p-8 max-w-md w-full text-center">
        <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
        <h2 className="text-lg font-semibold mb-2">Redirecting...</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Taking you back to your cart.
        </p>
        <Button onClick={() => setLocation("/cart")} data-testid="button-back-to-cart">
          Go to Cart
        </Button>
      </Card>
    </div>
  );
}
