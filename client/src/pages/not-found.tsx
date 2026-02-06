import { Link } from "wouter";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 flex items-center justify-center">
      <Card className="w-full max-w-md">
        <CardContent className="pt-6 text-center">
          <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-xl font-semibold mb-2" data-testid="text-404-title">Page Not Found</h1>
          <p className="text-sm text-muted-foreground mb-6">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="flex flex-col gap-2">
            <Link href="/">
              <Button className="w-full gap-2" data-testid="button-go-home">
                <ArrowLeft className="w-4 h-4" /> Back to Home
              </Button>
            </Link>
            <Link href="/shop">
              <Button variant="outline" className="w-full" data-testid="button-go-shop">
                Browse Products
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
