import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { VehicleCard } from "@/components/VehicleCard";
import { SearchBar } from "@/components/SearchBar";
import { vehicles as catalog, formatPrice } from "@/data/vehicles";

// Every vehicle at Price Pro Maumee is pre-owned, so this route mirrors
// /inventory. Kept as a separate route so old links and SEO don't 404.
export const Route = createFileRoute("/pre-owned")({
  head: () => ({
    meta: [
      { title: "Pre-Owned Vehicles | Price Pro Maumee" },
      { name: "description", content: "Certified pre-owned vehicles, inspected and photographed so you know exactly what you're buying." },
    ],
  }),
  component: PreOwnedPage,
});

function PreOwnedPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-24 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Pre-Owned</h1>
            <p className="mt-3 text-lg text-muted-foreground">Every vehicle inspected, photographed, and priced honestly.</p>
          </motion.div>
          <div className="mt-8">
            <SearchBar />
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {catalog.map((v, i) => (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: "easeOut" }}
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
        </div>
      </div>
      <Footer />
    </div>
  );
}
