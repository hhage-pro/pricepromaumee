import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Clock, Percent, TrendingDown } from "lucide-react";
import heroEscape from "@/assets/hero-escape.jpg";
import heroExplorer from "@/assets/hero-explorer.jpg";
import heroMustang from "@/assets/hero-mustang.jpg";
import typeTruck from "@/assets/type-truck.jpg";

export const Route = createFileRoute("/specials")({
  head: () => ({
    meta: [
      { title: "Weekly Specials | Price Pro Maumee" },
      { name: "description", content: "This week's deepest markdowns on inspected pre-owned vehicles. Limited-time pricing, every imperfection still documented." },
      { property: "og:title", content: "Weekly Specials | Price Pro Maumee" },
      { property: "og:description", content: "This week's deepest markdowns on inspected pre-owned vehicles." },
    ],
  }),
  component: SpecialsPage,
});

// Template placeholders — swap with real specials from the current inventory.
const specials = [
  {
    id: "rav4-2022",
    name: "2022 Toyota RAV4 XLE",
    image: heroEscape,
    was: "$26,990",
    now: "$24,990",
    savings: "Save $2,000",
    note: "AWD · 38k miles · 1 owner",
    endsIn: "4 days left",
  },
  {
    id: "accord-2021",
    name: "2021 Honda Accord Sport",
    image: heroMustang,
    was: "$23,495",
    now: "$21,495",
    savings: "Save $2,000",
    note: "32k miles · Apple CarPlay · Moonroof",
    endsIn: "This weekend only",
  },
  {
    id: "grandcherokee-2022",
    name: "2022 Jeep Grand Cherokee",
    image: heroExplorer,
    was: "$33,750",
    now: "$31,990",
    savings: "Save $1,760",
    note: "4WD · 29k miles · Loaded",
    endsIn: "Ends Sunday",
  },
  {
    id: "silverado-2023",
    name: "2023 Chevrolet Silverado LT",
    image: typeTruck,
    was: "$39,995",
    now: "$37,500",
    savings: "Save $2,495",
    note: "4WD · Crew Cab · 18k miles",
    endsIn: "Rolling over to next week",
  },
];

function SpecialsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-24 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 bg-pricepro-red/10 text-pricepro-red px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              <Percent className="w-4 h-4" /> This Week's Markdowns
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Weekly Specials</h1>
            <p className="mt-3 text-lg text-muted-foreground">Deeper discounts on select inspected vehicles — same transparency, lower price.</p>
          </motion.div>

          <div className="mt-12 space-y-6">
            {specials.map((deal, i) => (
              <motion.div
                key={deal.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] as const }}
                className="flex flex-col md:flex-row bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg hover:border-pricepro-red/30 transition-all duration-300"
              >
                <div className="md:w-1/2 aspect-[16/10] md:aspect-auto overflow-hidden">
                  <img src={deal.image} alt={deal.name} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-xs text-pricepro-red font-bold tracking-wider uppercase">
                    <Clock className="w-3.5 h-3.5" /> {deal.endsIn}
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight mt-2">{deal.name}</h2>
                  <p className="mt-1 text-xs text-muted-foreground">{deal.note}</p>
                  <div className="mt-5 flex items-baseline gap-3">
                    <p className="text-4xl font-bold text-pricepro-red">{deal.now}</p>
                    <p className="text-base text-muted-foreground line-through">{deal.was}</p>
                  </div>
                  <p className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-pricepro-red">
                    <TrendingDown className="w-3.5 h-3.5" /> {deal.savings}
                  </p>
                  <div className="mt-6 flex gap-3">
                    <Link to="/inventory"><Button variant="brand" size="lg">Claim Offer</Button></Link>
                    <Link to="/inventory"><Button variant="outline" size="lg">View Details</Button></Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
