import { useState } from "react";
import { Link } from "wouter";
import { Phone, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-[#1C2418] text-white/90 w-full">
      <div className="bg-[#2A3324] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg md:text-xl font-bold text-white" data-testid="text-footer-cta-heading">
              Order materials fast — or schedule a dumpster.
            </h2>
            <p className="text-sm text-white/60 mt-1">
              Mulch, soils, compost, sand, stone + dumpster rentals. Pickup or delivery.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/shop">
              <Button className="bg-primary text-white font-semibold" data-testid="footer-btn-shop">Shop</Button>
            </Link>
            <Link href="/category/dumpsters">
              <Button variant="outline" className="border-white/30 text-white bg-white/5 backdrop-blur" data-testid="footer-btn-dumpsters">Dumpsters</Button>
            </Link>
            <a href="https://www.grilloservices.com/service-rates/" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="border-white/30 text-white bg-white/5 backdrop-blur" data-testid="footer-btn-prices">Prices</Button>
            </a>
            <a href="tel:2038775070">
              <Button variant="outline" className="border-white/30 text-white bg-white/5 backdrop-blur" data-testid="footer-btn-call">Call (203) 877-5070</Button>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-white mb-4" data-testid="text-footer-contact-heading">Contact & Hours</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li><span className="text-white/50">Phone:</span> <a href="tel:2038775070" className="hover:text-white transition-colors">(203) 877-5070</a></li>
              <li>
                <span className="text-white/50">Address:</span><br />
                1183 Oronoque Road<br />
                Milford, CT 06460
              </li>
              <li className="pt-2">
                <span className="text-white font-medium">Hours</span><br />
                Mon–Fri: 7:00am–4:30pm<br />
                Sat (Winter): 7:00am–12:00pm
              </li>
              <li className="pt-3">
                <div className="bg-[#2A3324] rounded-md px-3 py-2 text-xs text-white/70">
                  <span className="text-white font-semibold">CT DEEP permitted</span> organic recycling facility.
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {["Brush", "Logs", "Stumps", "Leaves", "Grass"].map((item) => (
                    <span key={item} className="text-xs px-2 py-0.5 rounded bg-[#2A3324] text-white/70">{item}</span>
                  ))}
                </div>
              </li>
              <li className="pt-2 flex items-center gap-3">
                <a href="https://www.google.com/maps/dir//1183+Oronoque+Rd,+Milford,+CT+06460" target="_blank" rel="noopener noreferrer" className="text-white font-semibold text-sm hover:underline">Directions</a>
                <a href="https://www.grilloservices.com/contact/" target="_blank" rel="noopener noreferrer" className="text-white font-semibold text-sm hover:underline">Contact</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-white mb-4" data-testid="text-footer-order-heading">Order Online</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/shop" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-shop">Shop Online</Link></li>
              <li><a href="https://www.grilloservices.com/service-rates/" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">View Prices</a></li>
              <li><Link href="/shop" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-all">All Products</Link></li>
              <li><Link href="/category/soils-compost" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-soils">Soils & Compost</Link></li>
              <li><Link href="/category/mulch" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-mulch">Mulch</Link></li>
              <li><Link href="/category/sands-aggregates" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-sand">Sand & Aggregates</Link></li>
              <li><Link href="/category/decorative-stone" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-stone">Decorative Stone</Link></li>
              <li><a href="https://www.grilloservices.com/bulk-soil-mulch-delivery-ct/" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">Bulk Order (20 Yards+)</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-white mb-4" data-testid="text-footer-delivery-heading">Delivery & Dumpsters</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/category/dumpsters" className="text-white/70 hover:text-white transition-colors" data-testid="footer-link-dumpster">Dumpster Rental</Link></li>
              <li><a href="https://www.grilloservices.com/dumpster-rental-terms/" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">Dumpster Terms</a></li>
              <li><a href="https://www.grilloservices.com/service-rates/" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">Delivery Rates</a></li>
              <li><a href="https://www.grilloservices.com/service-rates/" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">Material Pricing</a></li>
            </ul>
            <div className="mt-6 text-sm text-white/70 leading-relaxed">
              Not sure what to order? Call and we'll confirm the right product + quantity.
            </div>
            <div className="flex items-center gap-3 mt-3">
              <a href="tel:2038775070" className="text-white font-semibold text-sm hover:underline">Call Now</a>
              <a href="https://www.grilloservices.com/contact/" target="_blank" rel="noopener noreferrer" className="text-white font-semibold text-sm hover:underline">Contact</a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-white mb-4" data-testid="text-footer-calc-heading">Yardage Calculator</h3>
            <p className="text-sm text-white/70 mb-3">
              Estimate how much material you need for your project. Enter your dimensions below.
            </p>
            <YardageCalculator />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            <div className="relative w-full h-64 md:h-72">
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
            <div className="bg-[#2A3324] px-6 py-8 flex flex-col justify-center">
              <h3 className="font-semibold text-sm uppercase tracking-wider text-white mb-4" data-testid="text-footer-findus">Find Us</h3>
              <p className="text-sm text-white/80 leading-relaxed">
                1183 Oronoque Road<br />
                Milford, CT 06460
              </p>
              <div className="mt-4 text-sm text-white/70">
                <p><span className="text-white font-medium">Mon–Fri:</span> 7:00–4:30</p>
                <p><span className="text-white font-medium">Sat (Winter):</span> 7:00–12:00</p>
              </div>
              <div className="flex flex-wrap gap-2 mt-5">
                <a href="https://www.google.com/maps/dir//1183+Oronoque+Rd,+Milford,+CT+06460" target="_blank" rel="noopener noreferrer">
                  <Button className="bg-primary text-white font-semibold gap-1" data-testid="footer-btn-directions">
                    <Navigation className="w-4 h-4" /> Directions
                  </Button>
                </a>
                <a href="tel:2038775070">
                  <Button variant="outline" className="border-white/30 text-white bg-white/5 backdrop-blur gap-1" data-testid="footer-btn-call-bottom">
                    <Phone className="w-4 h-4" /> Call
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-white/40">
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

  return (
    <div className="space-y-3">
      <div>
        <label className="text-xs text-white/50 block mb-1">Shape</label>
        <div className="bg-[#2A3324] rounded-md px-3 py-2 text-sm text-white/80">Rectangle (L x W)</div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div>
          <label className="text-xs text-white/50 block mb-1">Length (ft)</label>
          <input
            type="number"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="w-full bg-[#2A3324] rounded-md px-3 py-2 text-sm text-white border-0 focus:ring-1 focus:ring-primary outline-none"
            data-testid="input-calc-length"
          />
        </div>
        <div>
          <label className="text-xs text-white/50 block mb-1">Width (ft)</label>
          <input
            type="number"
            value={width}
            onChange={(e) => setWidth(e.target.value)}
            className="w-full bg-[#2A3324] rounded-md px-3 py-2 text-sm text-white border-0 focus:ring-1 focus:ring-primary outline-none"
            data-testid="input-calc-width"
          />
        </div>
        <div>
          <label className="text-xs text-white/50 block mb-1">Depth (in)</label>
          <input
            type="number"
            value={depth}
            onChange={(e) => setDepth(e.target.value)}
            className="w-full bg-[#2A3324] rounded-md px-3 py-2 text-sm text-white border-0 focus:ring-1 focus:ring-primary outline-none"
            data-testid="input-calc-depth"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-xs text-white/50 block mb-1">Waste / settling (%)</label>
          <input
            type="number"
            value={waste}
            onChange={(e) => setWaste(e.target.value)}
            className="w-full bg-[#2A3324] rounded-md px-3 py-2 text-sm text-white border-0 focus:ring-1 focus:ring-primary outline-none"
            data-testid="input-calc-waste"
          />
        </div>
        <div>
          <label className="text-xs text-white/50 block mb-1">Round up to</label>
          <select
            value={roundTo}
            onChange={(e) => setRoundTo(e.target.value)}
            className="w-full bg-[#2A3324] rounded-md px-3 py-2 text-sm text-white border-0 focus:ring-1 focus:ring-primary outline-none"
            data-testid="select-calc-round"
          >
            <option value="0.25">0.25 yd</option>
            <option value="0.5">0.5 yd</option>
            <option value="1">1 yd</option>
          </select>
        </div>
      </div>
      <div className="border-t border-white/10 pt-3 space-y-1.5 text-sm">
        <div className="flex justify-between">
          <span className="text-white/60">Yards (with waste)</span>
          <span className="text-white font-medium" data-testid="text-calc-yards-waste">{yardsWithWaste.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/60">Rounded order</span>
          <span className="text-white font-medium" data-testid="text-calc-rounded">{rounded.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/60">Coverage / yd at depth</span>
          <span className="text-white font-medium" data-testid="text-calc-coverage">{coverage.toFixed(0)} sq ft</span>
        </div>
      </div>
      <p className="text-xs text-white/50">Quick check? Call (203) 877-5070.</p>
    </div>
  );
}
