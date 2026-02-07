import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Truck, TreePine, Mountain, Snowflake, Shovel, Leaf, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ProductCard from "@/components/product-card";
import ProductGridSkeleton from "@/components/product-grid-skeleton";
import type { WooProduct } from "@shared/schema";
import heroSpring from "@/assets/images/hero-spring.png";

const categories = [
  { name: "Soils & Compost", slug: "soils-compost", icon: Leaf, description: "Screened topsoil, compost, garden mixes, and lawn-focused blends." },
  { name: "Mulch", slug: "mulch", icon: TreePine, description: "Mulch products from recycled logs and woodchips." },
  { name: "Sand & Aggregates", slug: "sands-aggregates", icon: Mountain, description: "Sand, gravel, and base materials for hardscape prep." },
  { name: "Decorative Stone", slug: "decorative-stone", icon: Shovel, description: "Stone and gravels for walkways and landscape design." },
  { name: "Winter Products", slug: "winter-products", icon: Snowflake, description: "Salt, ice melt, and sand/salt for storm readiness." },
];

const stats = [
  { label: "Since 1993", sub: "Established in CT" },
  { label: "20+ Acres", sub: "Milford yard" },
  { label: "CT DEEP Permitted", sub: "Organic recycling" },
  { label: "Full Fleet", sub: "Tri-axles + walking floors" },
];

export default function HomePage() {
  const { data: featuredProducts, isLoading: productsLoading } = useQuery<WooProduct[]>({
    queryKey: ["/api/products?featured=true&per_page=8"],
  });

  const { data: winterProducts, isLoading: winterLoading } = useQuery<WooProduct[]>({
    queryKey: ["/api/products?category_slug=winter-products&per_page=4"],
  });

  return (
    <div className="flex flex-col">
      <section className="relative bg-gradient-to-br from-[#1a3a2a] to-[#0d1f15] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PHBhdGggZD0iTTAgMGg2MHY2MEgweiIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjMwIiBjeT0iMzAiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjYSkiLz48L3N2Zz4=')] opacity-40" />
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4" data-testid="text-hero-title">
              Bulk Topsoil, Mulch, Compost & Aggregates in Connecticut
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed" data-testid="text-hero-subtitle">
              Family-run yard in Milford serving homeowners, contractors, municipalities, and trade customers since 1993.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/shop">
                <Button size="lg" className="gap-2" data-testid="button-shop-online">
                  Shop Online <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <a href="tel:2038775070">
                <Button size="lg" variant="outline" className="gap-2 bg-white/5 backdrop-blur border-white/20 text-white" data-testid="button-call-hero">
                  <Phone className="w-4 h-4" /> Call (203) 877-5070
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full">
        <img
          src={heroSpring}
          alt="Beautiful spring landscape with lush greenery and landscape supplies"
          className="w-full h-auto block"
          data-testid="img-hero-spring"
        />
      </section>

      <section className="max-w-7xl mx-auto px-4 py-6 w-full">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center py-3" data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
              <p className="font-bold text-lg text-primary">{stat.label}</p>
              <p className="text-sm text-muted-foreground">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-b from-blue-50/50 to-background dark:from-blue-950/20 dark:to-background">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <Snowflake className="w-6 h-6 text-blue-500" />
            <h2 className="text-2xl font-bold" data-testid="text-winter-heading">Winter Products in Stock</h2>
          </div>
          <p className="text-muted-foreground mb-6" data-testid="text-winter-description">
            Get storm-ready with <strong>bulk salt</strong>, <strong>bagged salt</strong>, <strong>Magic Melt</strong>, and <strong>sand/salt</strong>.
            Order online in minutes — delivery available across Connecticut.
          </p>

          {winterLoading ? (
            <ProductGridSkeleton count={4} />
          ) : winterProducts && winterProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {winterProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <Snowflake className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground" data-testid="text-winter-empty">Winter products will appear here once connected to your WooCommerce store.</p>
              <Link href="/shop">
                <Button variant="outline" className="mt-4" data-testid="button-browse-shop">Browse All Products</Button>
              </Link>
            </Card>
          )}

          <div className="mt-6 text-center">
            <Link href="/category/winter-products">
              <Button variant="outline" className="gap-2" data-testid="button-shop-winter">
                Shop Winter Products <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12 w-full">
        <h2 className="text-2xl font-bold mb-2" data-testid="text-categories-heading">Shop by Category</h2>
        <p className="text-muted-foreground mb-6" data-testid="text-categories-description">Core categories we supply every day — from small homeowner projects to contractor installs.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Link key={cat.slug} href={`/category/${cat.slug}`}>
              <Card className="p-5 hover-elevate flex items-start gap-4 h-full" data-testid={`card-category-${cat.slug}`}>
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                  <cat.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1">{cat.name}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{cat.description}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-4 text-center">
          <Link href="/shop">
            <Button variant="outline" className="gap-2" data-testid="button-view-all-products">
              View All Products <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12 w-full">
        <h2 className="text-2xl font-bold mb-2" data-testid="text-featured-heading">Featured Products</h2>
        <p className="text-muted-foreground mb-6" data-testid="text-featured-description">Popular items from our yard in Milford, CT.</p>

        {productsLoading ? (
          <ProductGridSkeleton count={8} />
        ) : featuredProducts && featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <Truck className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="font-medium mb-1" data-testid="text-products-loading">Products Loading</p>
            <p className="text-sm text-muted-foreground">Connect your WooCommerce API keys to display products from your store.</p>
          </Card>
        )}
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h2 className="text-2xl font-bold mb-3" data-testid="text-bulk-heading">Built for 1 Yard or 20,000 Yards</h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-6" data-testid="text-bulk-description">
            We can deliver a single yard of topsoil for a small lawn fix — or support major commercial and state work
            with material volumes measured in the tens of thousands of yards.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="https://www.grilloservices.com/bulk-soil-mulch-delivery-ct/" target="_blank" rel="noopener noreferrer" data-testid="link-bulk-delivery">
              <Button variant="outline" className="bg-white/10 backdrop-blur border-white/20 text-white gap-2">
                <Truck className="w-4 h-4" /> Bulk Delivery Info
              </Button>
            </a>
            <a href="tel:2038775070" data-testid="link-volume-pricing">
              <Button variant="outline" className="bg-white/10 backdrop-blur border-white/20 text-white gap-2">
                <Phone className="w-4 h-4" /> Call for Volume Pricing
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12 w-full">
        <h2 className="text-2xl font-bold mb-6 text-center" data-testid="text-who-we-serve">Who We Serve</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 text-center" data-testid="card-homeowners">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Shovel className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Homeowners</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Fresh mulch for planting beds, topsoil for a new lawn, or garden soil for your veggies — we have what you need.
            </p>
          </Card>
          <Card className="p-6 text-center" data-testid="card-contractors">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Truck className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Contractors</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We work with contractors of every size — from 5 yards of mulch to 10,000 yards of topsoil for major projects.
            </p>
          </Card>
          <Card className="p-6 text-center" data-testid="card-municipalities">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <TreePine className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Municipalities</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We handle green waste for multiple municipalities — leaves become compost, wood waste becomes mulch.
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
}
