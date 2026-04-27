import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { dealership, sisterLocation } from "@/data/dealership";
import logoDark from "@/assets/pricepro-logo-dark.png";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img src={logoDark} alt="Price Pro" className="h-8 w-auto object-contain" />
              <span aria-hidden className="w-px h-6 bg-background/20" />
              <span className="text-base font-medium tracking-wide uppercase">Maumee</span>
            </div>
            <p className="text-sm text-background/50 leading-relaxed">
              {dealership.tagline}
            </p>
            <div className="flex gap-3 mt-4">
              <a href={dealership.social.facebook} aria-label="Facebook" className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors text-xs font-bold">
                FB
              </a>
              <a href={dealership.social.instagram} aria-label="Instagram" className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors text-xs font-bold">
                IG
              </a>
            </div>

            {/* Sister location — Ford store */}
            <div className="mt-6 pt-5 border-t border-background/10">
              <p className="text-[10px] uppercase tracking-widest text-background/40 font-bold">Sister store</p>
              <a
                href={sisterLocation.website}
                target="_blank"
                rel="noopener"
                className="mt-2 inline-flex items-center gap-1.5 text-sm text-background/80 hover:text-background transition-colors"
              >
                {sisterLocation.name}
                <ExternalLink className="w-3 h-3" />
              </a>
              <p className="text-xs text-background/50 mt-1">{sisterLocation.address.city}, OH</p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-4 text-background/40">Shop</h4>
            <div className="flex flex-col gap-2.5">
              <Link to="/inventory" className="text-sm text-background/60 hover:text-background transition-colors">Browse Inventory</Link>
              <Link to="/specials" className="text-sm text-background/60 hover:text-background transition-colors">Specials</Link>
              <Link to="/finance" className="text-sm text-background/60 hover:text-background transition-colors">Get Financing</Link>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-4 text-background/40">Services</h4>
            <div className="flex flex-col gap-2.5">
              <a href="#" className="text-sm text-background/60 hover:text-background transition-colors">Value Your Trade</a>
              <Link to="/about" className="text-sm text-background/60 hover:text-background transition-colors">About Us</Link>
              <a href={dealership.sales.tel} className="text-sm text-background/60 hover:text-background transition-colors">Contact</a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-4 text-background/40">Visit Us</h4>
            <div className="flex flex-col gap-3">
              <a href={dealership.address.mapsUrl} target="_blank" rel="noopener" className="flex items-start gap-2 text-sm text-background/60 hover:text-background transition-colors">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                {dealership.address.full}
              </a>
              <a href={dealership.sales.tel} className="flex items-center gap-2 text-sm text-background/60 hover:text-background transition-colors">
                <Phone className="w-4 h-4 shrink-0" />
                {dealership.sales.phone}
              </a>
              <div className="flex items-start gap-2 text-sm text-background/60">
                <Clock className="w-4 h-4 mt-0.5 shrink-0" />
                <div>
                  {dealership.hours.sales.map((h) => (
                    <p key={h.days}>
                      {h.days} {h.open}{h.close ? `–${h.close}` : ""}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background/30">
            © {new Date().getFullYear()} Price Pro Maumee. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-background/30">
            <a href="#" className="hover:text-background/60 transition-colors">Privacy</a>
            <a href="#" className="hover:text-background/60 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
