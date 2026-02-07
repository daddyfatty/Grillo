import { useState } from "react";
import { Link } from "wouter";
import { Phone, Navigation, MapPin, Clock, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-[#23211F] text-white/90 w-full">
      <div className="bg-[#312F2D]">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white" data-testid="text-footer-cta-heading">
              Order materials fast — or schedule a dumpster.
            </h2>
            <p className="text-sm text-white/50 mt-0.5">
              Mulch, soils, compost, sand, stone + dumpster rentals. Pickup or delivery.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Link href="/shop">
              <Button className="bg-primary text-white font-semibold" data-testid="footer-btn-shop">Shop</Button>
            </Link>
            <Link href="/category/dumpsters">
              <Button variant="outline" className="border-white/20 text-white bg-transparent" data-testid="footer-btn-dumpsters">Dumpsters</Button>
            </Link>
            <a href="https://www.grilloservices.com/service-rates/" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="border-white/20 text-white bg-transparent" data-testid="footer-btn-prices">Prices</Button>
            </a>
            <a href="tel:2038775070">
              <Button variant="outline" className="border-white/20 text-white bg-transparent" data-testid="footer-btn-call">Call (203) 877-5070</Button>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-5" data-testid="text-footer-contact-heading">Contact & Hours</h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <a href="tel:2038775070" className="text-white/80 hover:text-white transition-colors">(203) 877-5070</a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <div className="text-white/70 leading-relaxed">
                  1183 Oronoque Road<br />
                  Milford, CT 06460
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <div className="text-white/70 leading-relaxed">
                  Mon–Fri: 7:00am–4:30pm<br />
                  Sat (Winter): 7:00am–12:00pm
                </div>
              </div>
              <div className="border border-white/10 rounded-md p-3 mt-2">
                <p className="text-xs text-white/60"><span className="text-white/90 font-semibold">CT DEEP permitted</span> organic recycling facility.</p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {["Brush", "Logs", "Stumps", "Leaves", "Grass"].map((item) => (
                    <span key={item} className="text-[10px] px-2 py-0.5 rounded-full border border-white/10 text-white/50">{item}</span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-4 pt-1">
                <a href="https://www.google.com/maps/dir//1183+Oronoque+Rd,+Milford,+CT+06460" target="_blank" rel="noopener noreferrer" className="text-white/90 text-sm font-medium hover:text-primary transition-colors">Directions</a>
                <a href="https://www.grilloservices.com/contact/" target="_blank" rel="noopener noreferrer" className="text-white/90 text-sm font-medium hover:text-primary transition-colors">Contact</a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-5" data-testid="text-footer-order-heading">Order Online</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/shop" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-shop">Shop Online</Link></li>
              <li><a href="https://www.grilloservices.com/service-rates/" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">View Prices</a></li>
              <li><Link href="/shop" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-all">All Products</Link></li>
              <li className="pt-1 border-t border-white/5" />
              <li><Link href="/category/soils-compost" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-soils">Soils & Compost</Link></li>
              <li><Link href="/category/mulch" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-mulch">Mulch</Link></li>
              <li><Link href="/category/sands-aggregates" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-sand">Sand & Aggregates</Link></li>
              <li><Link href="/category/decorative-stone" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-stone">Decorative Stone</Link></li>
              <li className="pt-1 border-t border-white/5" />
              <li><a href="https://www.grilloservices.com/bulk-soil-mulch-delivery-ct/" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors flex items-center gap-1">Bulk Order (20 Yards+) <ExternalLink className="w-3 h-3" /></a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-5" data-testid="text-footer-delivery-heading">Delivery & Dumpsters</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/category/dumpsters" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-dumpster">Dumpster Rental</Link></li>
              <li><a href="https://www.grilloservices.com/dumpster-rental-terms/" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">Dumpster Terms</a></li>
              <li><a href="https://www.grilloservices.com/service-rates/" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">Delivery Rates</a></li>
              <li><a href="https://www.grilloservices.com/service-rates/" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">Material Pricing</a></li>
            </ul>
            <div className="mt-6 border border-white/10 rounded-md p-3">
              <p className="text-sm text-white/60 leading-relaxed">
                Not sure what to order? Call and we'll confirm the right product + quantity.
              </p>
              <div className="flex items-center gap-4 mt-3">
                <a href="tel:2038775070" className="text-white/90 text-sm font-medium hover:text-primary transition-colors">Call Now</a>
                <a href="https://www.grilloservices.com/contact/" target="_blank" rel="noopener noreferrer" className="text-white/90 text-sm font-medium hover:text-primary transition-colors">Contact</a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-5" data-testid="text-footer-calc-heading">Yardage Calculator</h3>
            <YardageCalculator />
          </div>
        </div>
      </div>

      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            <div className="relative w-full h-56 md:h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3007.5!2d-73.0647!3d41.2226!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e87d3a1e04c7f7%3A0x54e27b2dfc29f7f0!2s1183%20Oronoque%20Rd%2C%20Milford%2C%20CT%2006460!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Grillo Services Location"
                data-testid="iframe-google-map"
              />
            </div>
            <div className="bg-[#312F2D] px-6 py-6 flex flex-col justify-center">
              <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4" data-testid="text-footer-findus">Find Us</h3>
              <p className="text-sm text-white/80 leading-relaxed">
                1183 Oronoque Road<br />
                Milford, CT 06460
              </p>
              <div className="mt-3 text-sm text-white/60 space-y-0.5">
                <p><span className="text-white/80 font-medium">Mon–Fri:</span> 7:00–4:30</p>
                <p><span className="text-white/80 font-medium">Sat (Winter):</span> 7:00–12:00</p>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                <a href="https://www.google.com/maps/dir//1183+Oronoque+Rd,+Milford,+CT+06460" target="_blank" rel="noopener noreferrer">
                  <Button className="bg-primary text-white font-semibold gap-1.5" data-testid="footer-btn-directions">
                    <Navigation className="w-3.5 h-3.5" /> Directions
                  </Button>
                </a>
                <a href="tel:2038775070">
                  <Button variant="outline" className="border-white/20 text-white bg-transparent gap-1.5" data-testid="footer-btn-call-bottom">
                    <Phone className="w-3.5 h-3.5" /> Call
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/8 py-5">
        <div className="max-w-7xl mx-auto px-6 text-center text-xs text-white/30">
          <p>&copy; {new Date().getFullYear()} Grillo Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function YardageCalculator() {
  const [length, setLength] = useState("20");
  const [width, setWidth] = useState("10");
  const [depth, setDepth] = useState("3");
  const [waste, setWaste] = useState("10");
  const [roundTo, setRoundTo] = useState("0.25");

  const depthFt = parseFloat(depth) / 12;
  const cubicFt = parseFloat(length || "0") * parseFloat(width || "0") * depthFt;
  const rawYards = cubicFt / 27;
  const wasteMultiplier = 1 + parseFloat(waste || "0") / 100;
  const yardsWithWaste = rawYards * wasteMultiplier;
  const roundUnit = parseFloat(roundTo);
  const rounded = roundUnit > 0 ? Math.ceil(yardsWithWaste / roundUnit) * roundUnit : yardsWithWaste;
  const coverage = depthFt > 0 ? 27 / depthFt : 0;

  const inputClass = "w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm text-white focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-colors";

  return (
    <div className="space-y-3">
      <div>
        <label className="text-[11px] text-white/40 uppercase tracking-wider block mb-1">Shape</label>
        <div className="bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm text-white/70">Rectangle (L x W)</div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div>
          <label className="text-[11px] text-white/40 uppercase tracking-wider block mb-1">Length (ft)</label>
          <input type="number" value={length} onChange={(e) => setLength(e.target.value)} className={inputClass} data-testid="input-calc-length" />
        </div>
        <div>
          <label className="text-[11px] text-white/40 uppercase tracking-wider block mb-1">Width (ft)</label>
          <input type="number" value={width} onChange={(e) => setWidth(e.target.value)} className={inputClass} data-testid="input-calc-width" />
        </div>
        <div>
          <label className="text-[11px] text-white/40 uppercase tracking-wider block mb-1">Depth (in)</label>
          <input type="number" value={depth} onChange={(e) => setDepth(e.target.value)} className={inputClass} data-testid="input-calc-depth" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-[11px] text-white/40 uppercase tracking-wider block mb-1">Waste / settling (%)</label>
          <input type="number" value={waste} onChange={(e) => setWaste(e.target.value)} className={inputClass} data-testid="input-calc-waste" />
        </div>
        <div>
          <label className="text-[11px] text-white/40 uppercase tracking-wider block mb-1">Round up to</label>
          <select value={roundTo} onChange={(e) => setRoundTo(e.target.value)} className={inputClass} data-testid="select-calc-round">
            <option value="0.25">0.25 yd</option>
            <option value="0.5">0.5 yd</option>
            <option value="1">1 yd</option>
          </select>
        </div>
      </div>
      <div className="border-t border-white/8 pt-3 space-y-2 text-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="text-white/50">Yards (with waste)</span>
          <span className="text-white font-semibold tabular-nums" data-testid="text-calc-yards-waste">{yardsWithWaste.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-white/50">Rounded order</span>
          <span className="text-white font-semibold tabular-nums" data-testid="text-calc-rounded">{rounded.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-white/50">Coverage / yd at depth</span>
          <span className="text-white font-semibold tabular-nums" data-testid="text-calc-coverage">{coverage.toFixed(0)} sq ft</span>
        </div>
      </div>
      <p className="text-xs text-white/40 pt-1">Quick check? Call (203) 877-5070.</p>
    </div>
  );
}
