import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Phone, Search, ShoppingCart, Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCart } from "@/lib/cart";
import logoImage from "@/assets/images/grillo-header-logo.png";

const orderOnlineItems = [
  { label: "All Products", href: "/shop" },
  { label: "Soils & Compost", href: "/category/soils-compost" },
  { label: "Mulch", href: "/category/mulch" },
  { label: "Sand & Aggregates", href: "/category/sands-aggregates" },
  { label: "Decorative Stone", href: "/category/decorative-stone" },
  { label: "Winter Products", href: "/category/winter-products" },
  { label: "Grass Seed & Hay", href: "/category/hay" },
  { label: "Organic Fertilizer", href: "/category/organic-fertilizer" },
  { label: "Firewood", href: "/category/fire" },
];

const productItems = [
  { label: "Topsoil & Compost", href: "/topsoil-and-compost" },
  { label: "Mulch Products", href: "/mulch-products" },
  { label: "Sand & Gravel", href: "/sand-and-gravel" },
  { label: "Decorative Gravels", href: "/decorative-gravels" },
  { label: "Custom Soil Blends", href: "/custom-soil" },
];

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
          <Link href="/" data-testid="link-home-logo">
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
            <Link href="/">
              <Button variant="ghost" className="text-sm font-medium" data-testid="nav-home">
                Home
              </Button>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-sm font-medium gap-1" data-testid="nav-order-online">
                  Order Online <ChevronDown className="w-3 h-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                {orderOnlineItems.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link href={item.href} data-testid={`nav-order-${item.label.toLowerCase().replace(/\s+/g, '-')}`}>
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <a href="https://www.grilloservices.com/dumpster-rental-ct/" data-testid="nav-dumpster">
              <Button variant="ghost" className="text-sm font-medium">
                Dumpster Rental
              </Button>
            </a>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-sm font-medium gap-1" data-testid="nav-products">
                  Products <ChevronDown className="w-3 h-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                {productItems.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link href={item.href}>
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/prices">
              <Button variant="ghost" className="text-sm font-medium" data-testid="nav-prices">
                Prices
              </Button>
            </Link>

            <Link href="/contact">
              <Button variant="ghost" className="text-sm font-medium" data-testid="nav-contact">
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
                className={`relative flex items-center gap-1.5 px-3 py-2 rounded-md transition-colors hover:bg-accent/50 ${bounce ? "animate-cart-bounce" : ""}`}
                data-testid="button-cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {itemCount > 0 && (
                  <span
                    className="flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold leading-none"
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
                    <Link href="/" className="px-4 py-3 border-b text-sm font-medium">Home</Link>
                    <div className="border-b">
                      <p className="px-4 pt-3 pb-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Order Online</p>
                      {orderOnlineItems.map((item) => (
                        <Link key={item.href} href={item.href} className="block px-6 py-2 text-sm">
                          {item.label}
                        </Link>
                      ))}
                    </div>
                    <a href="https://www.grilloservices.com/dumpster-rental-ct/" className="block px-4 py-3 border-b text-sm font-medium">Dumpster Rental</a>
                    <div className="border-b">
                      <p className="px-4 pt-3 pb-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Products</p>
                      {productItems.map((item) => (
                        <Link key={item.href} href={item.href} className="block px-6 py-2 text-sm">
                          {item.label}
                        </Link>
                      ))}
                    </div>
                    <Link href="/prices" className="px-4 py-3 border-b text-sm font-medium">Prices</Link>
                    <Link href="/contact" className="px-4 py-3 border-b text-sm font-medium">Contact Us</Link>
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
