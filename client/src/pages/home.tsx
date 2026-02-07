import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Truck, TreePine, Mountain, Shovel, Leaf, Sprout, Phone, Sun, Container, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ProductCard from "@/components/product-card";
import ProductGridSkeleton from "@/components/product-grid-skeleton";
import type { WooProduct } from "@shared/schema";
import { decodeHtml } from "@/lib/utils-html";
import heroEarlySpring from "@/assets/images/hero-early-spring.png";

const categories = [
  { name: "Soils & Compost", slug: "soils-compost", icon: Leaf, description: "Screened topsoil, compost, garden mixes, and lawn-focused blends." },
  { name: "Mulch", slug: "mulch", icon: TreePine, description: "Mulch products from recycled logs and woodchips." },
  { name: "Decorative Stone", slug: "decorative-stone", icon: Shovel, description: "Stone and gravels for walkways and landscape design." },
  { name: "Sand & Aggregates", slug: "sands-aggregates", icon: Mountain, description: "Sand, gravel, and base materials for hardscape prep." },
  { name: "Grass Seed & Hay", slug: "hay", icon: Sprout, description: "Quality grass seed mixes, landscape fabric, and hay for lawns and fields." },
  { name: "Dumpster Rental", slug: "dumpsters", icon: Container, description: "Roll-off dumpsters for cleanouts, construction, and brush. Delivery across CT." },
];

const stats = [
  { label: "Since 1993", sub: "Established in CT" },
  { label: "20+ Acres", sub: "Milford yard" },
  { label: "CT DEEP Permitted", sub: "Organic recycling" },
  { label: "Full Fleet", sub: "Tri-axles + walking floors" },
];

const springProductIds = [3720, 7266, 3732, 3745, 3744, 3862];

export default function HomePage() {
  const { data: featuredProducts, isLoading: productsLoading } = useQuery<WooProduct[]>({
    queryKey: ["/api/products?orderby=popularity&per_page=6"],
  });

  const { data: springProducts, isLoading: springLoading } = useQuery<WooProduct[]>({
    queryKey: [`/api/products?include=${springProductIds.join(",")}&per_page=${springProductIds.length}`],
  });

  return (
    <div className="flex flex-col">
      <section className="relative text-white overflow-hidden">
        <img
          src={heroEarlySpring}
          alt="Fresh mulch and topsoil being spread in a spring yard"
          className="absolute inset-0 w-full h-full object-cover"
          data-testid="img-hero-spring"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-emerald-300 mb-2 drop-shadow" data-testid="text-hero-eyebrow">
              Spring Is Here
            </p>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4 drop-shadow-lg" data-testid="text-hero-title">
              Get Your Yard Ready While the Weather's Warm
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed drop-shadow" data-testid="text-hero-subtitle">
              Fresh topsoil for new lawns, mulch for the beds, compost for the garden — everything you need to get a head start on spring. Bulk supplies from our family yard in Milford, CT.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/shop">
                <Button size="lg" className="gap-2" data-testid="button-shop-online">
                  Shop Spring Essentials <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <a href="tel:2038775070">
                <Button size="lg" variant="outline" className="gap-2 bg-white/10 backdrop-blur border-white/30 text-white" data-testid="button-call-hero">
                  <Phone className="w-4 h-4" /> Call (203) 877-5070
                </Button>
              </a>
            </div>
          </div>
        </div>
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

      <section className="bg-gradient-to-b from-emerald-100/70 to-emerald-50/30 dark:from-emerald-950/30 dark:to-background">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <Sun className="w-6 h-6 text-emerald-600" />
            <h2 className="text-2xl font-bold" data-testid="text-spring-heading">Spring Yard Essentials</h2>
          </div>
          <p className="text-muted-foreground mb-6" data-testid="text-spring-description">
            The ground is thawing and it's time to get outside. Start with <strong>screened topsoil</strong> for bare patches,
            <strong> fresh mulch</strong> for planting beds, and <strong>compost</strong> to feed your garden soil.
          </p>

          {springLoading ? (
            <ProductGridSkeleton count={6} />
          ) : springProducts && springProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {springProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <Sprout className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground" data-testid="text-spring-empty">Loading spring picks...</p>
              <Link href="/shop">
                <Button variant="outline" className="mt-4" data-testid="button-browse-shop">Browse All Products</Button>
              </Link>
            </Card>
          )}

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/category/soils-compost">
              <Button variant="outline" className="gap-2" data-testid="button-shop-soils">
                <Leaf className="w-4 h-4" /> Shop Soils & Compost
              </Button>
            </Link>
            <Link href="/category/mulch">
              <Button variant="outline" className="gap-2" data-testid="button-shop-mulch">
                <TreePine className="w-4 h-4" /> Shop Mulch
              </Button>
            </Link>
            <Link href="/category/hay">
              <Button variant="outline" className="gap-2" data-testid="button-shop-seed">
                <Sprout className="w-4 h-4" /> Shop Grass Seed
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
                  <h3 className="font-semibold text-sm mb-1">{decodeHtml(cat.name)}</h3>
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
        <h2 className="text-2xl font-bold mb-2" data-testid="text-featured-heading">Popular Products</h2>
        <p className="text-muted-foreground mb-6" data-testid="text-featured-description">Best sellers from our yard in Milford, CT.</p>

        {productsLoading ? (
          <ProductGridSkeleton count={6} />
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

      <section className="max-w-7xl mx-auto px-4 py-12 w-full">
        <Card className="p-6 md:p-8" data-testid="card-topsoil-video">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" />
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Screened Topsoil Production</span>
              </div>
              <h2 className="text-xl md:text-2xl font-bold mb-3" data-testid="text-video-heading">Screening Topsoil at Grillo Services</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4" data-testid="text-video-description">
                This video shows our crew screening topsoil on-site in Milford, CT — turning raw
                material into a consistent, easy-to-work product. With the scale of our yard and
                processing equipment, Grillo Services operates one of the <strong className="text-foreground">largest topsoil operations in
                the Northeast</strong>, supplying everyone from homeowners fixing a small lawn area to
                contractors and large-scale jobs that demand dependable volume.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-foreground">
                  <span className="text-primary font-semibold">Consistent:</span> screened finish
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-foreground">
                  <span className="text-primary font-semibold">Reliable:</span> repeatable quality
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-foreground">
                  <span className="text-primary font-semibold">Scale:</span> high-volume production
                </span>
              </div>
            </div>
            <div>
              <div className="relative w-full aspect-video rounded-md overflow-hidden">
                <iframe
                  src="https://www.youtube.com/embed/tk2NOtHQ_KU"
                  title="Screening Topsoil at Grillo Services"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                  data-testid="iframe-topsoil-video"
                />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between mt-4 pt-4 border-t flex-wrap gap-2">
            <p className="text-xs text-muted-foreground">
              Watch: Screening topsoil at Grillo Services
            </p>
            <a
              href="https://www.youtube.com/watch?v=tk2NOtHQ_KU"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-primary flex items-center gap-1"
              data-testid="link-youtube-video"
            >
              Open on YouTube <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </Card>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h2 className="text-2xl font-bold mb-3" data-testid="text-bulk-heading">Built for 1 Yard or 20,000 Yards</h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-6" data-testid="text-bulk-description">
            Whether you need a yard of topsoil for the weekend or you're running a commercial job —
            we deliver across Connecticut and Westchester County, NY.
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
