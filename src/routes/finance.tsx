import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { PaymentEstimator } from "@/components/PaymentEstimator";
import { ShieldCheck, Clock, CheckCircle2, TrendingUp, Fingerprint, ChevronDown } from "lucide-react";
import { dealership } from "@/data/dealership";

export const Route = createFileRoute("/finance")({
  head: () => ({
    meta: [
      { title: "Financing | Price Pro Maumee" },
      { name: "description", content: "Get pre-approved in minutes with no credit impact. Competitive rates across a network of prime and subprime lenders. Transparent, fast, and on your terms." },
      { property: "og:title", content: "Financing at Price Pro Maumee" },
      { property: "og:description", content: "Pre-qualify online in minutes. No credit score impact." },
    ],
  }),
  component: FinancePage,
});

const benefits = [
  { icon: Fingerprint, title: "No credit score impact", desc: "We use a soft pull to pre-qualify. Only a hard pull once you commit to a specific vehicle." },
  { icon: Clock, title: "Answer in minutes", desc: "Four quick questions, and you'll know your real rate — not a teaser." },
  { icon: TrendingUp, title: "Prime + subprime network", desc: "We work with credit unions, banks, and captive lenders across every credit tier. There's a deal for almost everyone." },
  { icon: ShieldCheck, title: "Transparent terms", desc: "No prepayment penalties, no hidden fees, no \"document\" surcharges at the table." },
];

const steps = [
  { num: "1", title: "Tell us about yourself", desc: "Name, address, income, employment. Standard stuff — it takes about three minutes." },
  { num: "2", title: "See your real rate", desc: "We run a soft credit pull (no score impact) and show you APR options across terms." },
  { num: "3", title: "Pick your vehicle", desc: "Shop with confidence — you already know exactly what you'll pay per month." },
  { num: "4", title: "Sign and drive", desc: "Finalize paperwork at the dealership or from your couch. We'll deliver the car." },
];

const faqs = [
  {
    q: "Will pre-qualifying hurt my credit score?",
    a: "No. Pre-qualification uses a soft pull, which has zero impact on your credit score. A hard pull only happens after you've picked a specific vehicle and decided to move forward.",
  },
  {
    q: "What credit score do I need?",
    a: "We work with customers across the credit spectrum — from excellent to rebuilding. We have lender partners for credit tiers most used lots won't touch. Lower scores will see higher APRs, but we'll show you the real numbers before you commit.",
  },
  {
    q: "Can I finance with a trade-in?",
    a: "Absolutely. Get an instant trade-in estimate online, or bring your vehicle in for an appraisal. The trade value is applied directly to your financed amount to lower your monthly payment.",
  },
  {
    q: "What if I'm upside-down on my current loan?",
    a: "It happens. We'll be upfront about how negative equity affects your next loan, and sometimes we can roll it into the new deal. If the math doesn't work, we'll tell you — not waste your afternoon.",
  },
  {
    q: "Do you finance vehicles I'd buy elsewhere?",
    a: "No — our lender network is tied to the vehicles on our lot. But we price aggressively and document every flaw, so you're comparing apples-to-apples when you shop us against any other used lot.",
  },
];

function FAQ({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 hover:bg-muted/30 transition-colors px-2 rounded-lg"
      >
        <span className="font-semibold text-foreground">{q}</span>
        <ChevronDown className={`w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="overflow-hidden"
      >
        <p className="px-2 pb-5 text-sm text-muted-foreground leading-relaxed">{a}</p>
      </motion.div>
    </div>
  );
}

function FinancePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden pt-24 pb-16 px-6 bg-gradient-to-b from-surface to-background">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-1.5 bg-pricepro-red/10 text-pricepro-red text-xs font-bold px-3 py-1.5 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" /> Soft credit pull — no score impact
            </span>
            <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Know your payment <span className="text-pricepro-red">before</span> you visit.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl leading-relaxed">
              Pre-qualify in three minutes. See your real APR, pick your term, and walk onto our lot already knowing what you can afford.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/inventory">
                <Button variant="brand" size="xl">Shop with a payment</Button>
              </Link>
              <a href={dealership.sales.tel}>
                <Button variant="outline" size="xl">Call a finance specialist</Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Financing, without the runaround.</h2>
            <p className="mt-3 text-muted-foreground max-w-xl">Most used-lot financing is opaque on purpose. We made ours the opposite.</p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: "easeOut" }}
                className="flex gap-5 p-6 rounded-2xl border border-border bg-card hover:border-pricepro-red/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-pricepro-red/10 flex items-center justify-center shrink-0">
                  <b.icon className="w-5 h-5 text-pricepro-red" />
                </div>
                <div>
                  <h3 className="font-bold tracking-tight">{b.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment estimator */}
      <section className="py-16 px-6 bg-surface">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-2"
          >
            <p className="text-[10px] uppercase tracking-widest text-pricepro-red font-bold">Try the numbers</p>
            <h2 className="mt-1 text-3xl md:text-4xl font-bold tracking-tight">Run an estimate on a sample vehicle.</h2>
            <p className="mt-3 text-muted-foreground max-w-xl">
              The same estimator lives on every vehicle detail page, pre-populated with that vehicle's markdown price.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          >
            <PaymentEstimator vehiclePrice={24990} />
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center">How it works</h2>
            <p className="mt-3 text-center text-muted-foreground">Four steps, three minutes, zero credit impact.</p>
          </motion.div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.1, ease: "easeOut" }}
                className="text-center"
              >
                <div className="mx-auto w-12 h-12 rounded-xl bg-pricepro-red/10 flex items-center justify-center mb-4 font-bold text-pricepro-red">
                  {step.num}
                </div>
                <h3 className="text-base font-bold tracking-tight">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-surface">
        <div className="max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-center"
          >
            Financing questions, straight answers.
          </motion.h2>
          <div className="mt-10 bg-card rounded-2xl border border-border p-4 md:p-6">
            {faqs.map((f) => <FAQ key={f.q} q={f.q} a={f.a} />)}
          </div>

          <div className="mt-10 text-center">
            <p className="text-sm text-muted-foreground">
              Still have questions? Call our finance team:{" "}
              <a href={dealership.sales.tel} className="text-pricepro-red font-semibold hover:underline">
                {dealership.sales.phone}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-pricepro-red/10 mb-5">
              <CheckCircle2 className="w-7 h-7 text-pricepro-red" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Ready to see your real rate?</h2>
            <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
              Call us and we'll have a pre-qualification ready the moment you walk in.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <a href={dealership.sales.tel}>
                <Button variant="brand" size="xl">Call {dealership.sales.phone}</Button>
              </a>
              <Link to="/inventory">
                <Button variant="outline" size="xl">Keep Shopping</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
