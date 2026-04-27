import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Wrench, Camera, ShieldCheck, Droplets, Gauge, Car, ClipboardCheck, Sparkles } from "lucide-react";
import { dealership } from "@/data/dealership";
import serviceImg from "@/assets/service-center.jpg";

export const Route = createFileRoute("/service")({
  head: () => ({
    meta: [
      { title: "Our Reconditioning Process | Price Pro Maumee" },
      { name: "description", content: "How every Price Pro Maumee vehicle is inspected, photographed, and reconditioned before it hits the lot." },
      { property: "og:title", content: "Reconditioning Process | Price Pro Maumee" },
      { property: "og:description", content: "Inspection, documentation, and reconditioning — the Price Pro standard." },
    ],
  }),
  component: ServicePage,
});

const process = [
  { icon: Camera, title: "150-point inspection", desc: "Every system — engine, transmission, electrical, brakes, suspension — checked and photographed by our certified tech." },
  { icon: ClipboardCheck, title: "Documented imperfections", desc: "Every scratch, ding, scuff, and quirk photographed and logged. It goes on the listing before the price." },
  { icon: Wrench, title: "Reconditioning", desc: "Safety repairs completed to factory spec. Fluids topped, brakes checked, tires replaced if below our threshold." },
  { icon: Droplets, title: "Detail + sanitization", desc: "Interior and exterior detailed. Carpets shampooed. Engine bay cleaned. Every vehicle goes out showroom-ready." },
  { icon: Gauge, title: "Road test", desc: "One more drive by a different tech to catch anything the first inspection missed. Only then is it available for sale." },
  { icon: Sparkles, title: "Listed with zero surprises", desc: "You see the photos, the imperfections, the service record, and the price — before you ever pick up the phone." },
];

function ServicePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <img src={serviceImg} alt="Reconditioning bay" width={1920} height={800} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/20" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 pb-12 w-full">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold tracking-tight">
            How we prep every car.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-3 text-lg text-muted-foreground max-w-xl">
            Before it's a car you can buy, it's a car we've inspected, photographed, and reconditioned. No exceptions.
          </motion.p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {process.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] as const }}
              className="flex gap-5 p-6 rounded-2xl border border-border bg-card hover:shadow-md hover:border-pricepro-red/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-pricepro-red/10 flex items-center justify-center shrink-0">
                <s.icon className="w-5 h-5 text-pricepro-red" />
              </div>
              <div>
                <h3 className="font-bold tracking-tight">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Promise panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto mt-12 p-6 md:p-8 rounded-2xl bg-surface border border-border flex flex-col md:flex-row gap-6 items-start md:items-center"
        >
          <ShieldCheck className="w-10 h-10 text-pricepro-red flex-shrink-0" />
          <div>
            <p className="text-[10px] uppercase tracking-widest text-pricepro-red font-bold">Price Pro Promise</p>
            <h3 className="mt-1 text-xl font-bold tracking-tight">No catfish. Ever.</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-2xl">
              If the vehicle doesn't match the photos and inspection report when you arrive, we'll make it right — or refund your deposit and send you home. That's not marketing; that's our playbook.
            </p>
          </div>
        </motion.div>

        <div className="mt-12 text-center">
          <a href={dealership.sales.tel}>
            <Button variant="brand" size="xl">Call {dealership.sales.phone}</Button>
          </a>
          <p className="mt-4 text-sm text-muted-foreground">
            Questions about a specific vehicle's history? Ask — we'll send you the file.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
