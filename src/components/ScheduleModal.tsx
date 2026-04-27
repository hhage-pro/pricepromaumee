import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calendar, PlayCircle, CheckCircle2, X } from "lucide-react";

export type ScheduleMode = "test-drive" | "video-walkthrough";

type ScheduleModalProps = {
  open: boolean;
  onClose: () => void;
  vehicleName: string;
  mode: ScheduleMode;
};

const COPY: Record<ScheduleMode, { title: string; subtitle: (n: string) => string; submit: string; Icon: typeof Calendar; timingLabel: string; timingPlaceholder: string }> = {
  "test-drive": {
    title: "Schedule a Test Drive",
    subtitle: (n) => `Pick a time that works for you. We'll have the ${n} washed, fueled, and ready at our Maumee showroom.`,
    submit: "Request Test Drive",
    Icon: Calendar,
    timingLabel: "Preferred day & time",
    timingPlaceholder: "e.g. Saturday afternoon",
  },
  "video-walkthrough": {
    title: "Schedule a Video Walkthrough",
    subtitle: (n) => `One of our product specialists will call you on video and walk you through this ${n} — interior, exterior, engine, and every documented imperfection.`,
    submit: "Request Walkthrough",
    Icon: PlayCircle,
    timingLabel: "Best time to call",
    timingPlaceholder: "e.g. Weekdays after 5pm",
  },
};

export function ScheduleModal({ open, onClose, vehicleName, mode }: ScheduleModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const { title, subtitle, submit, Icon, timingLabel, timingPlaceholder } = COPY[mode];

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    // Lock body scroll
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  // Reset success state when modal reopens
  useEffect(() => {
    if (open) setSubmitted(false);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-6 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative w-full max-w-md bg-card rounded-2xl p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-center py-4"
              >
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.05 }}
                  className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-pricepro-red/10 mb-4"
                >
                  <CheckCircle2 className="w-7 h-7 text-pricepro-red" />
                </motion.div>
                <h3 className="text-xl font-bold tracking-tight">You're all set</h3>
                <p className="text-sm text-muted-foreground mt-2 max-w-sm mx-auto">
                  We'll reach out within one business hour to confirm. Keep an eye on your email and phone.
                </p>
                <div className="mt-6">
                  <Button variant="brand" size="lg" onClick={onClose}>Close</Button>
                </div>
              </motion.div>
            ) : (
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-pricepro-red/10 mb-4">
                  <Icon className="w-7 h-7 text-pricepro-red" />
                </div>
                <h3 className="text-xl font-bold tracking-tight">{title}</h3>
                <p className="text-sm text-muted-foreground mt-2 max-w-sm mx-auto leading-relaxed">{subtitle(vehicleName)}</p>

                <form
                  className="mt-6 space-y-3 text-left"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <div className="grid grid-cols-1 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Your name</label>
                      <input
                        type="text"
                        required
                        placeholder="Jane Driver"
                        className="mt-1 w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-pricepro-red/40 focus:border-pricepro-red transition-colors"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Email</label>
                        <input
                          type="email"
                          required
                          placeholder="jane@example.com"
                          className="mt-1 w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-pricepro-red/40 focus:border-pricepro-red transition-colors"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Phone</label>
                        <input
                          type="tel"
                          required
                          placeholder="(419) 555-0123"
                          className="mt-1 w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-pricepro-red/40 focus:border-pricepro-red transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{timingLabel}</label>
                      <input
                        type="text"
                        placeholder={timingPlaceholder}
                        className="mt-1 w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-pricepro-red/40 focus:border-pricepro-red transition-colors"
                      />
                    </div>
                  </div>
                  <Button variant="brand" size="lg" className="w-full mt-2" type="submit">
                    {submit}
                  </Button>
                  <p className="text-[10px] text-muted-foreground text-center mt-1 leading-relaxed">
                    By submitting, you agree to be contacted by Price Pro Maumee. No spam — we hate it too.
                  </p>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
