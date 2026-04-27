import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AnimatePresence, motion, useInView, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ScheduleModal, type ScheduleMode } from "@/components/ScheduleModal";
import { PaymentEstimator } from "@/components/PaymentEstimator";
import {
  PlayCircle,
  Calendar,
  FileText,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Gauge,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Camera,
  X,
  Expand,
} from "lucide-react";
import { getVehicle, formatPrice, vehicles } from "@/data/vehicles";

export const Route = createFileRoute("/vehicle/$id")({
  loader: ({ params }) => {
    const vehicle = getVehicle(params.id);
    if (!vehicle) throw notFound();
    return { vehicle };
  },
  head: ({ loaderData }) => {
    const v = loaderData?.vehicle;
    if (!v) return { meta: [{ title: "Vehicle Not Found | Price Pro Maumee" }] };
    return {
      meta: [
        { title: `${v.year} ${v.name} | Price Pro Maumee` },
        { name: "description", content: `${v.year} ${v.name} for ${formatPrice(v.ourPrice)}. Transparent pricing, full condition report, and AutoCheck history.` },
        { property: "og:title", content: `${v.year} ${v.name} — ${formatPrice(v.ourPrice)}` },
        { property: "og:description", content: `Save ${formatPrice(v.marketPrice - v.ourPrice)} vs market. View condition report, AutoCheck, and schedule a test drive.` },
        { property: "og:image", content: v.image },
        { property: "twitter:image", content: v.image },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight">Vehicle not found</h1>
        <p className="mt-2 text-muted-foreground">It may have been sold. Browse our current inventory.</p>
        <Link to="/inventory" className="inline-block mt-6">
          <Button variant="brand" size="lg">Back to Inventory</Button>
        </Link>
      </div>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <p className="text-muted-foreground">Something went wrong: {error.message}</p>
    </div>
  ),
  component: VehicleDetailPage,
});

/* ------------------------------------------------------------------ */
/* Count-up hook: animates a number from 0 → target once `active`     */
/* is true. Used for the "you save" figure in the pricing panel.       */
/* ------------------------------------------------------------------ */
function useCountUp(target: number, active: boolean, durationMs = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / durationMs, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, durationMs]);
  return val;
}

/* ------------------------------------------------------------------ */
/* Full-screen lightbox for gallery + imperfection photos             */
/* ------------------------------------------------------------------ */
type LightboxState = { images: string[]; idx: number } | null;

function Lightbox({ state, onClose, onNav }: { state: LightboxState; onClose: () => void; onNav: (dir: -1 | 1) => void }) {
  useEffect(() => {
    if (!state) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNav(-1);
      if (e.key === "ArrowRight") onNav(1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [state, onClose, onNav]);

  return (
    <AnimatePresence>
      {state && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <button
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            aria-label="Close"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>
          {state.images.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); onNav(-1); }}
                aria-label="Previous"
                className="absolute left-4 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors z-10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); onNav(1); }}
                aria-label="Next"
                className="absolute right-4 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors z-10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
          <motion.img
            key={state.idx}
            src={state.images[state.idx]}
            alt=""
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="max-w-[92vw] max-h-[88vh] object-contain rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />
          {state.images.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-white/60 font-medium tracking-wider">
              {state.idx + 1} / {state.images.length}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Main VDP                                                           */
/* ------------------------------------------------------------------ */
function VehicleDetailPage() {
  const { vehicle } = Route.useLoaderData();
  const [scheduleMode, setScheduleMode] = useState<ScheduleMode | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxState>(null);

  const savings = vehicle.marketPrice - vehicle.ourPrice;
  const savingsPct = Math.round((savings / vehicle.marketPrice) * 100);
  const gallery = vehicle.gallery ?? [vehicle.image];

  // Count-up: trigger when pricing card enters viewport
  const priceRef = useRef<HTMLDivElement>(null);
  const priceInView = useInView(priceRef, { once: true, margin: "-80px" });
  const savingsCount = useCountUp(savings, priceInView);

  // Sticky mini-header: show after the hero scrolls out
  const { scrollY } = useScroll();
  const [sticky, setSticky] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setSticky(y > 560));

  const imperfectionPhotos = useMemo(
    () => vehicle.flaws.map((f) => f.photo).filter((p): p is string => Boolean(p)),
    [vehicle.flaws],
  );

  const openLightbox = (images: string[], idx: number) => setLightbox({ images, idx });
  const navLightbox = (dir: -1 | 1) => {
    setLightbox((s) => (s ? { ...s, idx: (s.idx + dir + s.images.length) % s.images.length } : s));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Sticky mini-header: vehicle + price + CTA, appears on scroll */}
      <AnimatePresence>
        {sticky && (
          <motion.div
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed top-16 left-0 right-0 z-40 bg-background/90 backdrop-blur-md border-b border-border"
          >
            <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">{vehicle.year}</p>
                <p className="text-sm font-bold tracking-tight truncate">{vehicle.name}</p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="text-lg font-bold text-pricepro-red">{formatPrice(vehicle.ourPrice)}</span>
                <Button variant="brand" size="sm" onClick={() => setScheduleMode("test-drive")} className="hidden sm:inline-flex">
                  <Calendar className="w-4 h-4 mr-1.5" /> Test Drive
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pt-24 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <Link to="/inventory" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ChevronLeft className="w-4 h-4" /> Back to Inventory
          </Link>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Gallery + content */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative aspect-[4/3] bg-muted rounded-2xl overflow-hidden group cursor-zoom-in"
                onClick={() => openLightbox(gallery, activeImage)}
              >
                <motion.img
                  layoutId={activeImage === 0 ? `vehicle-img-${vehicle.id}` : undefined}
                  key={activeImage}
                  src={gallery[activeImage]}
                  alt={`${vehicle.year} ${vehicle.name}`}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="w-full h-full object-contain"
                />
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-background/80 backdrop-blur-sm text-foreground px-3 py-1.5 rounded-full text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-3.5 h-3.5" /> Click to expand
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setScheduleMode("video-walkthrough");
                  }}
                  className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-foreground text-background px-4 py-2.5 rounded-full text-sm font-semibold hover:scale-105 transition-transform shadow-lg"
                >
                  <PlayCircle className="w-4 h-4" /> Video Walkthrough
                </button>
              </motion.div>

              {gallery.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto">
                  {gallery.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                        i === activeImage ? "border-pricepro-red" : "border-transparent hover:border-border"
                      }`}
                    >
                      <img src={img} alt={`view ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Specs */}
              <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="mt-10"
              >
                <h2 className="text-xl font-bold tracking-tight">Specifications</h2>
                <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { label: "Body", value: vehicle.bodyStyle },
                    { label: "Engine", value: vehicle.engine },
                    { label: "Transmission", value: vehicle.transmission },
                    { label: "Drivetrain", value: vehicle.drivetrain },
                    { label: "Fuel Economy", value: vehicle.mpg },
                    { label: "Exterior", value: vehicle.exterior },
                    { label: "Interior", value: vehicle.interior },
                    { label: "VIN", value: vehicle.vin },
                    { label: "Stock #", value: vehicle.stock },
                  ].map((s, i) => (
                    <motion.div
                      key={s.label}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.03, ease: "easeOut" }}
                      className="bg-card border border-border rounded-lg p-3"
                    >
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">{s.label}</p>
                      <p className="text-sm font-medium text-foreground mt-1">{s.value}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.section>

              {/* Payment estimator */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <PaymentEstimator vehiclePrice={vehicle.ourPrice} />
              </motion.div>

              {/* Current Condition Report */}
              <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="mt-10"
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h2 className="text-xl font-bold tracking-tight">Current Condition</h2>
                    <p className="text-sm text-muted-foreground mt-1">Honest, photo-documented inspection — every flaw disclosed upfront.</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 bg-pricepro-red/10 text-pricepro-red text-xs font-bold px-3 py-1.5 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5" /> {vehicle.condition}
                  </span>
                </div>

                <div className="mt-4 bg-card border border-border rounded-2xl p-6">
                  {vehicle.flaws.length === 0 ? (
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-pricepro-red mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-sm">No flaws documented</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          This vehicle passed our 150-point inspection with no notable cosmetic or mechanical issues.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                          <Camera className="w-3.5 h-3.5" /> Documented Imperfections · {vehicle.flaws.length}
                        </div>
                      </div>
                      <ul className="space-y-4">
                        {vehicle.flaws.map((f, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -12 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" }}
                            className="flex gap-4 pb-4 border-b border-border last:border-0 last:pb-0"
                          >
                            {f.photo ? (
                              <button
                                onClick={() => {
                                  const idx = imperfectionPhotos.indexOf(f.photo!);
                                  openLightbox(imperfectionPhotos, idx === -1 ? 0 : idx);
                                }}
                                className="relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden bg-muted group/photo"
                              >
                                <img src={f.photo} alt={f.area} className="w-full h-full object-cover transition-transform duration-300 group-hover/photo:scale-105" />
                                <div className="absolute inset-0 bg-black/0 group-hover/photo:bg-black/30 transition-colors flex items-center justify-center">
                                  <Expand className="w-4 h-4 text-white opacity-0 group-hover/photo:opacity-100 transition-opacity" />
                                </div>
                              </button>
                            ) : (
                              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                                f.severity === "minor" ? "bg-amber-500/10 text-amber-600" : "bg-orange-500/10 text-orange-600"
                              }`}>
                                <AlertCircle className="w-5 h-5" />
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-baseline gap-2 flex-wrap">
                                <p className="font-semibold text-sm">{f.area}</p>
                                <span className={`text-[10px] uppercase tracking-wider font-semibold px-1.5 py-0.5 rounded ${
                                  f.severity === "minor" ? "bg-amber-500/10 text-amber-600" : "bg-orange-500/10 text-orange-600"
                                }`}>{f.severity}</span>
                              </div>
                              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{f.description}</p>
                            </div>
                          </motion.li>
                        ))}
                      </ul>
                      <p className="mt-5 pt-4 border-t border-border text-xs text-muted-foreground italic">
                        Tap any photo to zoom in. Nothing hidden, nothing exaggerated — that's the Price Pro way.
                      </p>
                    </>
                  )}
                </div>
              </motion.section>

              {/* Features */}
              <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="mt-10"
              >
                <h2 className="text-xl font-bold tracking-tight">Key Features</h2>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {vehicle.features.map((f, i) => (
                    <motion.div
                      key={f}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.04, ease: "easeOut" }}
                      className="flex items-center gap-2 text-sm"
                    >
                      <CheckCircle2 className="w-4 h-4 text-pricepro-red flex-shrink-0" />
                      <span>{f}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            </div>

            {/* Sticky sidebar */}
            <aside className="lg:col-span-2">
              <div className="lg:sticky lg:top-24 space-y-4">
                <motion.div
                  ref={priceRef}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="bg-card border border-border rounded-2xl p-6"
                >
                  <p className="text-xs text-muted-foreground tracking-wider uppercase font-medium">{vehicle.year}</p>
                  <h1 className="text-2xl font-bold tracking-tight mt-1">{vehicle.name}</h1>
                  {vehicle.mileage && <p className="text-sm text-muted-foreground mt-1">{vehicle.mileage} miles</p>}

                  {/* Pricing block */}
                  <div className="mt-5 pt-5 border-t border-border">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Retail Market Price</span>
                      <span className="text-muted-foreground line-through">{formatPrice(vehicle.marketPrice)}</span>
                    </div>
                    <div className="mt-2 flex items-baseline justify-between gap-3">
                      <span className="text-sm font-semibold leading-tight">PricePro<br />Markdown Price</span>
                      <span className="text-3xl font-bold text-pricepro-red">{formatPrice(vehicle.ourPrice)}</span>
                    </div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={priceInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
                      className="mt-3 bg-pricepro-red/10 text-pricepro-red rounded-lg p-3 flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4 flex-shrink-0" />
                      <p className="text-sm font-bold">
                        You save {formatPrice(savingsCount)} ({savingsPct}% below market)
                      </p>
                    </motion.div>
                    {vehicle.leasePrice && (
                      <p className="text-xs text-muted-foreground mt-3 text-center">or lease from {vehicle.leasePrice}/mo</p>
                    )}
                  </div>

                  {/* CTAs */}
                  <div className="mt-5 space-y-2">
                    <Button variant="brand" size="lg" className="w-full" onClick={() => setScheduleMode("test-drive")}>
                      <Calendar className="w-4 h-4 mr-2" /> Schedule Test Drive
                    </Button>
                    <Button onClick={() => setScheduleMode("video-walkthrough")} variant="outline" size="lg" className="w-full">
                      <PlayCircle className="w-4 h-4 mr-2" /> Schedule Video Walkthrough
                    </Button>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <Button variant="outline" size="default" className="w-full text-xs">
                        <FileText className="w-3.5 h-3.5 mr-1.5" /> AutoCheck
                      </Button>
                      <Button variant="outline" size="default" className="w-full text-xs">
                        <Gauge className="w-3.5 h-3.5 mr-1.5" /> Current Condition
                      </Button>
                    </div>
                  </div>
                </motion.div>

                <div className="bg-surface rounded-2xl p-5 border border-border">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <ShieldCheck className="w-4 h-4 text-pricepro-red" /> The Price Pro Promise
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    Transparent pricing, 150-point inspection, and a 7-day money-back guarantee. No hidden fees, ever.
                  </p>
                </div>
              </div>
            </aside>
          </div>

          {/* More inventory */}
          <section className="mt-20">
            <h2 className="text-2xl font-bold tracking-tight">More from our lineup</h2>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {vehicles.filter((v) => v.id !== vehicle.id).slice(0, 3).map((v, i) => (
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" }}
                >
                  <Link
                    to="/vehicle/$id"
                    params={{ id: v.id }}
                    className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all block"
                  >
                    <div className="aspect-[16/10] bg-muted/30 overflow-hidden">
                      <img src={v.image} alt={v.name} className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300" />
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">{v.year}</p>
                      <p className="text-sm font-bold mt-0.5">{v.name}</p>
                      <p className="text-sm font-bold text-pricepro-red mt-1">{formatPrice(v.ourPrice)}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Scheduling modals — shared component, swaps mode for test-drive vs video */}
      <ScheduleModal
        open={scheduleMode !== null}
        onClose={() => setScheduleMode(null)}
        vehicleName={vehicle.name}
        mode={scheduleMode ?? "test-drive"}
      />

      {/* Full-screen lightbox for gallery + imperfection photos */}
      <Lightbox state={lightbox} onClose={() => setLightbox(null)} onNav={navLightbox} />

      <Footer />
    </div>
  );
}
