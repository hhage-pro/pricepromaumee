import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Heart } from "lucide-react";
import customer1 from "@/assets/customer-1.jpg";
import customer2 from "@/assets/customer-2.jpg";
import customer3 from "@/assets/customer-3.jpg";
import customer4 from "@/assets/customer-4.jpg";
import customer5 from "@/assets/customer-5.jpg";
import customer6 from "@/assets/customer-6.jpg";

const customers = [
  {
    image: customer1,
    name: "Sarah & Jake M.",
    vehicle: "2022 Jeep Grand Cherokee",
    quote: "We drove 2 hours to Price Pro because of the no-haggle pricing. Worth every mile — we were in and out in under an hour!",
    location: "Toledo, OH",
  },
  {
    image: customer2,
    name: "Marcus T.",
    vehicle: "2023 Chevrolet Silverado LT",
    quote: "My kids picked the color. The team made it feel like a family event, not a sales pitch. Best car-buying experience I've had.",
    location: "Perrysburg, OH",
  },
  {
    image: customer3,
    name: "Emily & Jess R.",
    vehicle: "2021 Honda Accord Sport",
    quote: "First car I bought on my own! The online financing was so easy — I was approved before I even walked in.",
    location: "Bowling Green, OH",
  },
  {
    image: customer4,
    name: "Robert K.",
    vehicle: "2022 Toyota RAV4 XLE",
    quote: "I've been buying cars for 40 years. This was the most transparent and respectful experience I've ever had at a dealership.",
    location: "Maumee, OH",
  },
  {
    image: customer5,
    name: "Diana L.",
    vehicle: "2023 Subaru Outback",
    quote: "They delivered it right to my apartment! I couldn't believe the convenience. Already recommended Price Pro to three friends.",
    location: "Sylvania, OH",
  },
  {
    image: customer6,
    name: "Chris & Maria S.",
    vehicle: "2022 Ram 1500 Laramie",
    quote: "We needed a car that fits our lifestyle — dog included. The team helped us find the perfect match. Duke approves! 🐾",
    location: "Maumee, OH",
  },
];

export function CustomerStories() {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = useCallback(() => setActiveIndex((i) => (i + 1) % customers.length), []);
  const prev = useCallback(() => setActiveIndex((i) => (i - 1 + customers.length) % customers.length), []);

  useEffect(() => {
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [next]);

  const active = customers[activeIndex];

  return (
    <section className="py-24 px-6 contain-layout">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-4"
        >
          <div className="inline-flex items-center gap-2 text-sm font-medium text-pricepro-red mb-3">
            <Heart className="w-4 h-4" />
            <span className="tracking-wider uppercase">Real customers, real stories</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">#MyPricePro</h2>
          <p className="mt-3 text-muted-foreground text-lg max-w-xl mx-auto">
            Join hundreds of happy owners who found their perfect ride with us.
          </p>
        </motion.div>

        {/* Featured story */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-square rounded-2xl overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeIndex}
                src={active.image}
                alt={`${active.name} with their ${active.vehicle}`}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
                width={800}
                height={800}
              />
            </AnimatePresence>
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-6">
              <p className="text-white font-bold text-lg">{active.name}</p>
              <p className="text-white/70 text-sm">{active.vehicle} · {active.location}</p>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
              >
                <Quote className="w-10 h-10 text-pricepro-red/30 mb-4" />
                <blockquote className="text-xl md:text-2xl font-medium leading-relaxed text-foreground">
                  "{active.quote}"
                </blockquote>
                <div className="mt-6">
                  <p className="font-bold text-foreground">{active.name}</p>
                  <p className="text-sm text-muted-foreground">{active.vehicle} · {active.location}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center gap-3">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors"
                aria-label="Previous story"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-1.5">
                {customers.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === activeIndex ? "bg-pricepro-red w-6" : "bg-border hover:bg-muted-foreground"
                    }`}
                    aria-label={`Go to story ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors"
                aria-label="Next story"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Thumbnail strip */}
        <div className="mt-10 grid grid-cols-3 md:grid-cols-6 gap-3">
          {customers.map((c, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`aspect-square rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                i === activeIndex
                  ? "border-pricepro-red shadow-lg shadow-pricepro-red/20 scale-[1.02]"
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <img
                src={c.image}
                alt={c.name}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
                width={200}
                height={200}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
