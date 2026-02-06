import { Link } from "wouter";
import { Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white/90">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-semibold text-lg mb-4 text-white">Grillo Services</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Family-run yard in Milford serving homeowners, contractors, municipalities, and trade customers across Connecticut since 1993.
            </p>
            <p className="text-sm text-white/50 mt-4">CT DEEP Permitted Organic Recycling Facility</p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-white">Shop by Category</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/category/soils-compost" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-soils">Soils & Compost</Link></li>
              <li><Link href="/category/mulch" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-mulch">Mulch</Link></li>
              <li><Link href="/category/sands-aggregates" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-sand">Sand & Aggregates</Link></li>
              <li><Link href="/category/decorative-stone" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-stone">Decorative Stone</Link></li>
              <li><Link href="/category/winter-products" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-winter">Winter Products</Link></li>
              <li><Link href="/shop" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-all">All Products</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/prices" className="text-white/70 hover:text-white transition-colors">Prices</Link></li>
              <li><Link href="/dumpster-rental" className="text-white/70 hover:text-white transition-colors">Dumpster Rental</Link></li>
              <li><a href="https://www.grilloservices.com/bulk-soil-mulch-delivery-ct/" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">Bulk Loads & Volume Orders</a></li>
              <li><a href="https://www.grilloservices.com/service-rates/" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">Delivery Rates</a></li>
              <li><Link href="/contact" className="text-white/70 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-white">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <a href="tel:2038775070" className="text-white/70 hover:text-white transition-colors">(203) 877-5070</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <span className="text-white/70">Milford, CT</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <span className="text-white/70">Mon-Sat: Call for hours</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm text-white/40">
          <p>&copy; {new Date().getFullYear()} Grillo Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
