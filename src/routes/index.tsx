import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { VehicleCard } from "@/components/VehicleCard";
import { SearchBar } from "@/components/SearchBar";
import { ArrowRight, Shield, DollarSign, Repeat, Truck, RotateCcw, CreditCard, CheckCircle } from "lucide-react";
import { CustomerStories } from "@/components/CustomerStories";
import { ShowcaseCarousel } from "@/components/ShowcaseCarousel";
import { vehicles as catalog, formatPrice } from "@/data/vehicles";
import maumeeHeroVideo from "@/assets/maumee-hero.mp4";
import maumeeHeroPoster from "@/assets/maumee-hero-poster.jpg";
import typeTruck from "@/assets/type-truck.jpg";
import typeSuv from "@/assets/type-suv.jpg";
import typeHybrid from "@/assets/type-hybrid.jpg";
import typeElectric from "@/assets/type-electric.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Price Pro Maumee | Quality Pre-Owned Vehicles in Maumee, OH" },
      { name: "description", content: "Quality pre-owned vehicles at Price Pro Maumee. No-haggle pricing, every imperfection documented, and a handshake you can trust." },
      { property: "og:title", content: "Price Pro Maumee | Maumee, OH" },
      { property: "og:description", content: "Pre-owned vehicles with transparent pricing and an effortless buying experience." },
    ],
  }),
  component: Index,
});

const bodyTypes = [
  { label: "Trucks", image: typeTruck, count: "24" },
  { label: "SUVs", image: typeSuv, count: "31" },
  { label: "Hybrid", image: typeHybrid, count: "12" },
  { label: "Electric", image: typeElectric, count: "8" },
];

const steps = [
  { num: "1", icon: CheckCircle, title: "Browse & Choose", desc: "Browse our lot online. Every vehicle comes with a full condition report and photo-documented imperfections." },
  { num: "2", icon: CreditCard, title: "Finance Online", desc: "Get pre-approved in minutes across our lender network. See your real rate, no credit impact." },
  { num: "3", icon: Truck, title: "Pick Up or Deliver", desc: "Pick it up at our Maumee showroom, or we'll deliver it anywhere in Northwest Ohio and Southern Michigan." },
  { num: "4", icon: RotateCcw, title: "Love It or We'll Fix It", desc: "Every vehicle inspected, photographed, and disclosed. If reality doesn't match the listing, we make it right — that's the Price Pro promise." },
];

/**
 * Splits a string into characters and reveals them one-by-one with a
 * staggered fade-up. Preserves spaces. Used for the hero headline.
 */
function SplitHeadline({ text, className, style, delay = 0.2 }: { text: string; className?: string; style?: React.CSSProperties; delay?: number }) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <h1 className={className} style={style}>{text}</h1>;
  }
  return (
    <motion.h1
      aria-label={text}
      className={className}
      style={style}
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.028, delayChildren: delay } } }}
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          variants={{
            hidden: { opacity: 0, y: "0.5em", rotateX: -40 },
            show: { opacity: 1, y: 0, rotateX: 0, transition: { type: "spring", stiffness: 260, damping: 22 } },
          }}
          className="inline-block"
          aria-hidden="true"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.h1>
  );
}

/**
 * The hero section — layers three animations:
 *   1. Scroll-linked parallax: video drifts down + fades as you scroll past.
 *   2. Split-letter staggered reveal on the headline.
 *   3. Animated scroll cue at the bottom.
 * All respect prefers-reduced-motion.
 */
function Hero() {
  const reduce = useReducedMotion();

  // Scroll-linked parallax: video drifts down and fades as you scroll away.
  const { scrollY } = useScroll();
  const scrollImgY = useTransform(scrollY, [0, 800], [0, 220]);
  const scrollImgOpacity = useTransform(scrollY, [0, 700], [1, 0.3]);
  const scrollContentY = useTransform(scrollY, [0, 800], [0, -60]);

  return (
    <section className="relative h-[70vh] sm:h-[85vh] md:h-screen flex flex-col justify-between overflow-hidden contain-layout">
      {/* Video wrapper: scroll parallax only. Mouse-follow parallax removed.
          The video itself carries all the motion needed. */}
      <motion.div
        className="absolute inset-0"
        style={{ y: reduce ? 0 : scrollImgY, opacity: reduce ? 1 : scrollImgOpacity }}
      >
        <motion.video
          src={maumeeHeroVideo}
          poster={maumeeHeroPoster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Ford F-150 driving on a mountain pass"
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full object-cover object-center transform-gpu will-change-transform"
        />
      </motion.div>

      {/* Dual gradient: darken top-left for the headline, dim the bottom for
          the SearchBar without washing out the sky. */}
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.15)_45%,transparent_70%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70" />

      {/* Headline — top-left, scroll parallax only (mouse-follow removed) */}
      <div className="relative z-10 pt-24 md:pt-28 px-6 md:px-12">
        <motion.div
          className="max-w-7xl mx-auto"
          style={{ y: reduce ? 0 : scrollContentY }}
        >
          <SplitHeadline
            text="Protect Your Wallet."
            className="text-white font-black uppercase tracking-tight leading-[0.95] drop-shadow-lg [transform-style:preserve-3d]"
            style={{ fontSize: "clamp(2.25rem, 5.5vw, 4.75rem)" }}
            delay={0.25}
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.1 }}
            className="mt-5 text-base md:text-lg text-white/80 max-w-xl drop-shadow-md"
          >
            No-haggle pricing. Every imperfection documented. A handshake you can trust.
          </motion.p>
        </motion.div>
      </div>

      {/* Search + trust badges — bottom */}
      <motion.div
        className="relative z-10 w-full px-6 pb-14 md:pb-20"
        style={{ y: reduce ? 0 : scrollContentY }}
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.25 }}
          >
            <SearchBar />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 1.4 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/70"
          >
            <span className="flex items-center gap-1.5"><Shield className="w-4 h-4" /> 7-Day Returns</span>
            <span className="flex items-center gap-1.5"><Truck className="w-4 h-4" /> Home Delivery</span>
            <span className="flex items-center gap-1.5"><DollarSign className="w-4 h-4" /> No Hidden Fees</span>
          </motion.div>
        </div>
      </motion.div>

    </section>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <Hero />

      <section className="py-20 px-6 contain-layout">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="text-3xl md:text-4xl font-bold text-center tracking-tight">Browse by type</div>
            <p className="mt-3 text-center text-muted-foreground text-lg">Find the right vehicle for your lifestyle</p>
          </motion.div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {bodyTypes.map((type, i) => (
              <motion.div
                key={type.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: "easeOut" }}
              >
                <Link to="/inventory" className="group block bg-surface rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-foreground/5 transition-shadow duration-300 border border-border/50 hover:border-pricepro-red/30">
                  <div className="aspect-[4/3] overflow-hidden bg-white">
                    <img
                      src={type.image}
                      alt={type.label}
                      loading="lazy"
                      decoding="async"
                      width={800}
                      height={600}
                      className="w-full h-full object-cover transform-gpu group-hover:scale-[1.02] transition-transform duration-300 will-change-transform"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-foreground">{type.label}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{type.count} available</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ShowcaseCarousel />

      <section className="py-24 px-6 bg-surface contain-layout">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center tracking-tight">How it works</h2>
            <p className="mt-3 text-center text-muted-foreground text-lg max-w-xl mx-auto">Buying a used car should be honest. We made it that way.</p>
          </motion.div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.1, ease: "easeOut" }}
                className="text-center relative"
              >
                <div className="mx-auto w-16 h-16 rounded-2xl bg-pricepro-red/10 flex items-center justify-center mb-4">
                  <step.icon className="w-7 h-7 text-pricepro-red" />
                </div>
                <div className="text-xs font-bold text-pricepro-red mb-2 tracking-wider">STEP {step.num}</div>
                <h3 className="text-base font-bold tracking-tight">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 contain-layout">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex items-end justify-between mb-10"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Featured deals</h2>
              <p className="mt-2 text-muted-foreground">Hand-picked vehicles at the best prices.</p>
            </div>
            <Link to="/inventory" className="hidden md:flex items-center gap-1 text-sm text-pricepro-red font-semibold hover:underline">
              View all inventory <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {catalog.slice(0, 3).map((v, i) => (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.1, ease: "easeOut" }}
              >
                <VehicleCard
                  id={v.id}
                  name={v.name}
                  year={v.year}
                  image={v.image}
                  price={formatPrice(v.ourPrice)}
                  marketPrice={formatPrice(v.marketPrice)}
                  savings={formatPrice(v.marketPrice - v.ourPrice)}
                  leasePrice={v.leasePrice}
                  tag={v.tag}
                  mileage={v.mileage}
                  condition={v.condition}
                  flawCount={v.flaws.length}
                />
              </motion.div>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link to="/inventory"><Button variant="brand" size="lg">View All Inventory</Button></Link>
          </div>
        </div>
      </section>


      <CustomerStories />

      <section className="py-20 px-6 contain-layout">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">What our customers say</h2>
            <p className="mt-3 text-muted-foreground text-lg">Real reviews from real people on Google.</p>
          </motion.div>
          <div className="elfsight-app-6065a72d-175f-4c54-b6f9-a427aca5013e" data-elfsight-app-lazy></div>
        </div>
      </section>

      <section className="py-20 px-6 bg-surface contain-layout">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-card rounded-3xl border border-border p-10 md:p-16 text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-pricepro-red/10 mb-6">
              <Shield className="w-8 h-8 text-pricepro-red" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">The Price Pro Promise</h2>
            <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
              Every vehicle comes with transparent pricing, a thorough inspection, and a 7-day money-back guarantee. No surprises, no pressure — just a better way to buy.
            </p>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: DollarSign, label: "Upfront Pricing", sub: "No haggling, no games" },
                { icon: RotateCcw, label: "7-Day Returns", sub: "Full refund, no questions" },
                { icon: Repeat, label: "Easy Trade-Ins", sub: "Instant value online" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1, ease: "easeOut" }}
                  className="flex flex-col items-center"
                >
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center mb-3">
                    <item.icon className="w-5 h-5 text-foreground" />
                  </div>
                  <h4 className="font-bold text-sm">{item.label}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6 contain-layout">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Ready to get started?</h2>
          <p className="mt-4 text-lg text-muted-foreground">Browse online or visit us at 1671 Toll Gate Dr, Maumee, Ohio.</p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link to="/inventory"><Button variant="brand" size="xl">Shop Inventory</Button></Link>
            <Link to="/about"><Button variant="outline" size="xl">Visit Dealership</Button></Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
