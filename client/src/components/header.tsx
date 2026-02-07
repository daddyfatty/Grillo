import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Phone, Search, ShoppingCart, Menu, ChevronDown, Leaf, Trees, Mountain, Gem, Snowflake, Sprout, Flame, ShoppingBag, Wheat, Package, Truck, FlaskConical, Pickaxe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart";
import logoImage from "@/assets/images/grillo-header-logo.png";

const orderOnlineItems = [
  { label: "Soils & Compost", href: "/category/soils-compost", icon: Leaf },
  { label: "Mulch", href: "/category/mulch", icon: Trees },
  { label: "Sand & Aggregates", href: "/category/sands-aggregates", icon: Mountain },
  { label: "Decorative Stone", href: "/category/decorative-stone", icon: Gem },
  { label: "Winter Products", href: "/category/winter-products", icon: Snowflake },
  { label: "Grass Seed & Hay", href: "/category/hay", icon: Wheat },
  { label: "Organic Fertilizer", href: "/category/organic-fertilizer", icon: Sprout },
  { label: "Firewood", href: "/category/fire", icon: Flame },
  { label: "All Products", href: "/shop", icon: ShoppingBag },
];

const productItems = [
  { label: "Topsoil & Compost", href: "/topsoil-and-compost", icon: Leaf },
  { label: "Mulch Products", href: "/mulch-products", icon: Trees },
  { label: "Sand & Gravel", href: "/sand-and-gravel", icon: Pickaxe },
  { label: "Decorative Gravels", href: "/decorative-gravels", icon: Gem },
  { label: "Custom Soil Blends", href: "/custom-soil", icon: FlaskConical },
];

function HoverDropdown({ label, items, testId }: { label: string; items: typeof orderOnlineItems; testId: string }) {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleEnter() {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpen(true);
  }

  function handleLeave() {
    timeoutRef.current = setTimeout(() => setOpen(false), 150);
  }

  return (
    <div
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <Button variant="ghost" className="text-base font-medium gap-1 px-4 py-2" data-testid={testId}>
        {label} <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </Button>
      <div
        className={`absolute top-full left-0 z-50 min-w-[250px] bg-background border rounded-md shadow-lg overflow-hidden transition-all duration-200 origin-top ${
          open ? "opacity-100 scale-y-100 translate-y-0" : "opacity-0 scale-y-95 -translate-y-1 pointer-events-none"
        }`}
      >
        <div className="py-1">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-3 px-4 py-2.5 text-[15px] text-foreground/80 hover:bg-accent/50 transition-colors"
              data-testid={`nav-item-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setOpen(false)}
            >
              <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
              <span className="group-hover:text-foreground transition-colors">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();
  const { getItemCount } = useCart();
  const itemCount = getItemCount();
  const prevCountRef = useRef(itemCount);
  const [bounce, setBounce] = useState(false);

  useEffect(() => {
    if (itemCount > prevCountRef.current) {
      setBounce(true);
      const timer = setTimeout(() => setBounce(false), 500);
      return () => clearTimeout(timer);
    }
    prevCountRef.current = itemCount;
  }, [itemCount]);

  useEffect(() => {
    if (!bounce) {
      prevCountRef.current = itemCount;
    }
  }, [bounce, itemCount]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setSearchOpen(false);
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="bg-[#23211F] text-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2 gap-4">
          <Link
            href="/"
            data-testid="link-home-logo"
            onClick={(e) => {
              if (window.location.pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
          >
            <img
              src={logoImage}
              alt="Grillo Services"
              className="h-12 md:h-14 object-contain"
            />
          </Link>

          <div className="hidden md:flex items-center gap-3 flex-1 max-w-sm ml-auto">
            <form onSubmit={handleSearch} className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search Our Website"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-white/10 border-white/20 text-white placeholder:text-white/50 h-9"
                data-testid="input-search-desktop"
              />
            </form>
          </div>

          <a
            href="tel:2038775070"
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md font-semibold text-sm whitespace-nowrap"
            data-testid="link-phone"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">(203) 877-5070</span>
          </a>
        </div>
      </div>

      <nav className="bg-background border-b">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-0">
          <div className="hidden lg:flex items-center gap-1">
            <HoverDropdown label="Order Online" items={orderOnlineItems} testId="nav-order-online" />

            <Link href="/category/dumpsters">
              <Button variant="ghost" className="text-base font-medium px-4 py-2" data-testid="nav-dumpster">
                Dumpster Rental
              </Button>
            </Link>

            <HoverDropdown label="Products" items={productItems} testId="nav-products" />

            <Link href="/prices">
              <Button variant="ghost" className="text-base font-medium px-4 py-2" data-testid="nav-prices">
                Prices
              </Button>
            </Link>

            <Link href="/contact">
              <Button variant="ghost" className="text-base font-medium px-4 py-2" data-testid="nav-contact">
                Contact Us
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-2 ml-auto py-2">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setSearchOpen(!searchOpen)}
              data-testid="button-search-mobile"
            >
              <Search className="w-5 h-5" />
            </Button>

            <Link href="/cart">
              <button
                className={`relative flex items-center gap-2 px-4 py-2 rounded-md transition-colors hover:bg-accent/50 ${bounce ? "animate-cart-bounce" : ""}`}
                data-testid="button-cart"
              >
                <ShoppingCart className="w-6 h-6" />
                {itemCount > 0 && (
                  <span
                    className="flex items-center justify-center min-w-[24px] h-6 px-2 rounded-full bg-primary text-primary-foreground text-sm font-bold leading-none"
                    data-testid="text-cart-count"
                  >
                    {itemCount}
                  </span>
                )}
              </button>
            </Link>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden" data-testid="button-mobile-menu">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 p-0">
                <div className="flex flex-col py-6">
                  <div className="px-4 pb-4 border-b">
                    <form onSubmit={handleSearch} className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                        data-testid="input-search-mobile"
                      />
                    </form>
                  </div>
                  <nav className="flex flex-col">
                    <div className="border-b">
                      <p className="px-4 pt-3 pb-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Order Online</p>
                      {orderOnlineItems.map((item) => (
                        <Link key={item.href} href={item.href} className="flex items-center gap-2.5 px-4 py-2 text-sm">
                          <item.icon className="w-4 h-4 text-primary shrink-0" />
                          {item.label}
                        </Link>
                      ))}
                    </div>
                    <Link href="/category/dumpsters" className="flex items-center gap-2.5 px-4 py-3 border-b text-sm font-medium">
                      <Truck className="w-4 h-4 text-primary shrink-0" />
                      Dumpster Rental
                    </Link>
                    <div className="border-b">
                      <p className="px-4 pt-3 pb-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Products</p>
                      {productItems.map((item) => (
                        <Link key={item.href} href={item.href} className="flex items-center gap-2.5 px-4 py-2 text-sm">
                          <item.icon className="w-4 h-4 text-primary shrink-0" />
                          {item.label}
                        </Link>
                      ))}
                    </div>
                    <Link href="/prices" className="flex items-center gap-2.5 px-4 py-3 border-b text-sm font-medium">
                      <Package className="w-4 h-4 text-primary shrink-0" />
                      Prices
                    </Link>
                    <Link href="/contact" className="flex items-center gap-2.5 px-4 py-3 border-b text-sm font-medium">
                      <Phone className="w-4 h-4 text-primary shrink-0" />
                      Contact Us
                    </Link>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {searchOpen && (
          <div className="md:hidden border-t px-4 py-3">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
                autoFocus
                data-testid="input-search-expanded"
              />
            </form>
          </div>
        )}
      </nav>
    </header>
  );
}
