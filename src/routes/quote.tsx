import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ConciergeCTA } from "@/components/ConciergeCTA";
import { ConciergeAssistant } from "@/components/ConciergeAssistant";

export const Route = createFileRoute("/quote")({
  head: () => ({
    meta: [
      { title: "Concierge Booking — Albion" },
      { name: "description", content: "A guided, intelligent booking experience for luxury coach hire. Smart vehicle matching, live availability, visual journey planning, and adaptive transparent pricing." },
      { property: "og:title", content: "Concierge Booking — Albion" },
      { property: "og:description", content: "Booking a coach, reimagined as a private aviation experience — smart matching, live availability, real-time pricing." },
    ],
  }),
  component: QuotePage,
});

function QuotePage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <section className="pt-40 pb-12">
        <div className="container-luxe max-w-3xl text-center">
          <span className="eyebrow">The Concierge Assistant</span>
          <h1 className="display-lg mt-6 fade-up">
            Book like you would a <span className="italic-accent">private jet</span>.
          </h1>
          <p className="mt-6 text-muted-foreground text-lg fade-up fade-up-delay-1">
            Four guided steps. We'll recommend the most suitable vehicle, show
            you live fleet availability, visualise your route, and adapt
            pricing as you refine. No callbacks. No forms in triplicate.
          </p>

          {/* Feature pills */}
          <div className="mt-8 flex flex-wrap gap-2 fade-up fade-up-delay-2">
            {[
              "Smart vehicle match",
              "Live availability",
              "Visual journey",
              "Adaptive pricing",
            ].map((f) => (
              <span
                key={f}
                className="text-[0.65rem] tracking-[0.25em] uppercase px-3 py-1.5 border border-border bg-card text-muted-foreground"
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-32">
        <div className="container-luxe">
          <ConciergeAssistant variant="page" />
        </div>
      </section>

      <SiteFooter />
      <ConciergeCTA />
    </div>
  );
}
