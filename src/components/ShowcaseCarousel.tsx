import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
// Real vehicle photos so the carousel images match the labels.
import toyotaRav4 from "@/assets/vehicles/toyota-rav4-trd.png";
import hondaAccord from "@/assets/vehicles/honda-accord-sport.avif";
import jeepGrandCherokee from "@/assets/vehicles/jeep-grand-cherokee.png";

const slides = [
  {
    image: toyotaRav4,
    alt: "2022 Toyota RAV4 TRD Off-Road",
    category: "Compact SUV",
    title: "2022 Toyota RAV4 TRD Off-Road",
    subtitle: "From $24,990",
    desc: "38k miles · AWD · Certified",
    cta1: "See Details",
    cta2: "Schedule Test Drive",
  },
  {
    image: hondaAccord,
    alt: "2021 Honda Accord Sport",
    category: "Sport Sedan",
    title: "2021 Honda Accord Sport",
    subtitle: "From $21,495",
    desc: "32k miles · 1 owner",
    cta1: "See Details",
    cta2: "Schedule Test Drive",
  },
  {
    image: jeepGrandCherokee,
    alt: "2022 Jeep Grand Cherokee 4xe",
    category: "Midsize SUV",
    title: "2022 Jeep Grand Cherokee 4xe",
    subtitle: "From $31,990",
    desc: "29k miles · 4WD · Loaded",
    cta1: "See Details",
    cta2: "Schedule Test Drive",
  },
];

export function ShowcaseCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = useCallback(
    (dir: 1 | -1) => {
      setDirection(dir);
      setCurrent((p) => (p + dir + slides.length) % slides.length);
    },
    [],
  );

  useEffect(() => {
    const id = setInterval(() => go(1), 6000);
    return () => clearInterval(id);
  }, [go]);

  const slide = slides[current];

  return (
    <section className="relative w-full overflow-hidden contain-layout bg-background">
      {/* MOBILE LAYOUT — image on top, content below in a clean band */}
      <div className="md:hidden">
        <div className="relative w-full aspect-[4/3] bg-gradient-to-b from-muted to-background overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.img
              key={`m-${current}`}
              src={slide.image}
              alt={slide.alt}
              width={1920}
              height={1080}
              className="absolute inset-0 w-full h-full object-contain object-center transform-gpu"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            />
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.p
              key={`m-cat-${current}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute top-5 left-6 text-xs italic text-foreground/60"
            >
              {slide.category}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="px-6 pt-6 pb-10 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`m-c-${current}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                {slide.title}
              </h2>
              <p className="mt-2 text-base font-medium text-foreground/80">
                {slide.subtitle}
              </p>
              <p className="mt-1 text-sm text-foreground/60">{slide.desc}</p>
              <div className="mt-6 flex flex-col gap-3 max-w-xs mx-auto">
                <Button variant="brand" size="lg" className="w-full">
                  {slide.cta1}
                </Button>
                <Button variant="outline" size="lg" className="w-full">
                  {slide.cta2}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Mobile pagination dots */}
          <div className="mt-8 flex items-center justify-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > current ? 1 : -1);
                  setCurrent(i);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-8 bg-foreground"
                    : "w-3 bg-foreground/20 hover:bg-foreground/40"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* DESKTOP LAYOUT — full-bleed overlay, original Tesla style */}
      <div className="hidden md:flex relative h-[85vh] items-end justify-center bg-muted">
        <AnimatePresence initial={false}>
          <motion.img
            key={`d-${current}`}
            src={slide.image}
            alt={slide.alt}
            width={1920}
            height={1080}
            className="absolute inset-0 w-full h-full object-cover object-center transform-gpu bg-muted"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        <AnimatePresence mode="wait">
          <motion.p
            key={`d-cat-${current}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute top-6 left-8 z-10 text-sm italic text-white/80 drop-shadow-md"
          >
            {slide.category}
          </motion.p>
        </AnimatePresence>

        <div className="relative z-10 w-full px-8 pb-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={`d-c-${current}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <h2 className="text-6xl font-bold tracking-tight text-white drop-shadow-lg">
                {slide.title}
              </h2>
              <p className="mt-1 text-lg font-medium text-white/90 drop-shadow-md">
                {slide.subtitle}
              </p>
              <p className="mt-1 text-sm text-white/70 drop-shadow-sm">{slide.desc}</p>
              <div className="mt-5 flex items-center gap-3">
                <Button variant="brand" size="lg">
                  {slide.cta1}
                </Button>
                <Button variant="outline" size="lg" className="border-white/40 text-white hover:bg-white/10 hover:text-white">
                  {slide.cta2}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-16 right-8 flex items-center gap-3">
            <button
              onClick={() => go(-1)}
              className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white/70 hover:text-white hover:border-white/60 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-8 bg-white"
                      : "w-3 bg-white/30 hover:bg-white/50"
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white/70 hover:text-white hover:border-white/60 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
