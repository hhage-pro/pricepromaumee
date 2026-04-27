import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { dealership, sisterLocation } from "@/data/dealership";
import dealershipImg from "@/assets/dealership-exterior.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Price Pro Maumee" },
      { name: "description", content: "Learn about Price Pro Maumee — no-haggle pricing, every imperfection photo-documented, and a handshake you can trust." },
      { property: "og:title", content: "About Price Pro Maumee" },
      { property: "og:description", content: "Your trusted pre-owned dealer in Maumee, Ohio." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <img src={dealershipImg} alt="Price Pro Maumee" width={1920} height={800} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/20" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 pb-12 w-full">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold tracking-tight">About Us</motion.h1>
          <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-3 text-lg text-muted-foreground max-w-xl">
            The pre-owned lot Northwest Ohio actually trusts.
          </motion.p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
            className="space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              <strong className="text-foreground">Price Pro Maumee</strong> is an independently-owned pre-owned dealership serving Northwest Ohio and Southern Michigan. We carry a rotating lineup of inspected vehicles — Ford, Chevy, Toyota, Honda, Jeep, Ram, and more — all priced to move and disclosed in full before you ever set foot on the lot.
            </p>
            <p>
              Our process is different from most used-car lots, and on purpose. No-haggle pricing. One salesperson from start to finish. Every imperfection photographed and documented in the listing before the vehicle goes live. If we missed something — you tell us, and we make it right.
            </p>
            <p>
              Every vehicle gets the <strong className="text-foreground">Price Pro Promise</strong>: transparent pricing, a thorough multi-point inspection, and every scratch, ding, and quirk disclosed up front. No catfish. No "surprise" fees at the table. No pressure.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="p-6 rounded-2xl border border-border bg-card">
              <MapPin className="w-5 h-5 text-pricepro-red mb-3" />
              <h3 className="font-bold text-sm">Location</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {dealership.address.street}<br />
                {dealership.address.city}, {dealership.address.state} {dealership.address.zip}
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-border bg-card">
              <Phone className="w-5 h-5 text-pricepro-red mb-3" />
              <h3 className="font-bold text-sm">Contact</h3>
              <p className="text-sm text-muted-foreground mt-1">
                <a href={dealership.sales.tel} className="hover:text-pricepro-red transition-colors">{dealership.sales.phone}</a>
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-border bg-card">
              <Clock className="w-5 h-5 text-pricepro-red mb-3" />
              <h3 className="font-bold text-sm">Hours</h3>
              <div className="text-sm text-muted-foreground mt-1 space-y-0.5">
                {dealership.hours.sales.map((h) => (
                  <p key={h.days}>
                    {h.days} {h.open}{h.close ? `–${h.close}` : ""}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Sister location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
            className="mt-10 p-6 md:p-8 rounded-2xl bg-surface border border-border flex flex-col md:flex-row gap-6 items-start md:items-center justify-between"
          >
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-pricepro-red">Our Sister Store</p>
              <h3 className="mt-1 text-xl font-bold tracking-tight">{sisterLocation.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground max-w-md">{sisterLocation.description}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                {sisterLocation.address.full} · <a href={sisterLocation.tel} className="text-pricepro-red hover:underline">{sisterLocation.phone}</a>
              </p>
            </div>
            <a href={sisterLocation.website} target="_blank" rel="noopener">
              <Button variant="outline" size="default">
                Visit priceproford.com
                <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </a>
          </motion.div>

          <div className="mt-10 text-center">
            <a href={dealership.address.mapsUrl} target="_blank" rel="noopener">
              <Button variant="brand" size="lg">Get Directions</Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
