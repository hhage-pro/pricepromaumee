import { Link, useLocation } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { dealership } from "@/data/dealership";
import logoLight from "@/assets/pricepro-logo-light.png";
import logoDark from "@/assets/pricepro-logo-dark.png";

const navLinks = [
  { label: "Inventory", to: "/inventory" },
  { label: "Specials", to: "/specials" },
  { label: "Finance", to: "/finance" },
  { label: "About", to: "/about" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    if (isHome) {
      window.addEventListener("scroll", handleScroll, { passive: true });
      handleScroll();
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const isTransparent = isHome && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 will-change-[background-color,border-color] transition-[background-color,border-color] duration-300 ease-out ${
        isTransparent ? "bg-transparent border-b border-transparent" : "bg-background border-b border-border/50"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-6">
        <Link to="/" className="flex items-center gap-3">
          {/* PricePro brand logo — swaps between light/dark variant
              based on whether the header is transparent over the hero
              or sitting on the solid background after scroll. The image
              swap is crossfaded via CSS so the change is invisible. */}
          <span className="relative h-8 w-[100px]">
            <img
              src={logoDark}
              alt="Price Pro"
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${
                isTransparent ? "opacity-100" : "opacity-0"
              }`}
            />
            <img
              src={logoLight}
              alt="Price Pro"
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${
                isTransparent ? "opacity-0" : "opacity-100"
              }`}
            />
          </span>
          <span
            aria-hidden
            className={`hidden sm:inline-block w-px h-6 ${isTransparent ? "bg-white/30" : "bg-border"}`}
          />
          <span
            className={`text-base sm:text-lg font-medium tracking-wide uppercase ${
              isTransparent ? "text-white" : "text-foreground"
            }`}
          >
            Maumee
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3 py-2 text-sm rounded-lg transition-colors duration-200 ${
                isTransparent
                  ? "text-white/80 hover:text-white hover:bg-white/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              }`}
              activeProps={{ className: isTransparent ? "text-white bg-white/15 font-medium" : "text-foreground bg-accent font-medium" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={dealership.sales.tel}
            className={`flex items-center gap-1.5 text-sm transition-colors ${
              isTransparent ? "text-white/70 hover:text-white" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Phone className="w-3.5 h-3.5" />
            {dealership.sales.phone}
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden p-2 ${isTransparent ? "text-white" : "text-foreground"}`}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-t border-border overflow-hidden"
          >
            <nav className="flex flex-col py-4 px-6 gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-base text-foreground hover:text-muted-foreground transition-colors border-b border-border/50 last:border-0"
                >
                  {link.label}
                </Link>
              ))}
              <a href={dealership.sales.tel} className="py-3 text-base text-pricepro-red font-medium">
                Call {dealership.sales.phone}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
