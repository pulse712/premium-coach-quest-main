import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ConciergeCTA } from "@/components/ConciergeCTA";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { useState } from "react";
import contactHero from "@/assets/contact-mayfair.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Albion" },
      { name: "description", content: "Speak with our 24/7 Mayfair concierge. Call, email, WhatsApp or visit us at 12 Berkeley Square, London." },
      { property: "og:title", content: "Contact Albion" },
      { property: "og:description", content: "Speak with our Mayfair concierge — 24 hours a day." },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <section className="relative pt-40 pb-16 min-h-[70svh] flex items-end overflow-hidden">
        <img
          src={contactHero}
          alt="A luxury chauffeured car waiting outside a Mayfair townhouse at golden hour"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ivory via-ivory/70 to-ivory/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ivory/80 via-transparent to-transparent" />
        <div className="container-luxe relative z-10 text-center">
          <span className="eyebrow">Get In Touch</span>
          <h1 className="display-lg mt-6 max-w-3xl fade-up text-ink mx-auto">
            The concierge,
            <br />
            <span className="italic-accent">at your service</span>.
          </h1>
          <p className="mt-6 text-muted-foreground leading-relaxed max-w-2xl mx-auto fade-up fade-up-delay-1">
            Available 24 hours a day, 7 days a week. Whether you need an instant quote, 
            wish to discuss a bespoke itinerary, or require assistance with your journey — 
            our Mayfair-based team is here to help.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-luxe grid lg:grid-cols-12 gap-12">
          <aside className="lg:col-span-4 space-y-10">
            <ContactItem
              icon={<Phone className="h-4 w-4" />}
              label="By Telephone"
              value="+44 20 4577 1234"
              href="tel:+442045771234"
              note="24 hours · 7 days"
            />
            <ContactItem
              icon={<MessageCircle className="h-4 w-4" />}
              label="WhatsApp Concierge"
              value="+44 7700 900123"
              href="https://wa.me/447700900123"
              note="Typically replies in 2 minutes"
            />
            <ContactItem
              icon={<Mail className="h-4 w-4" />}
              label="By Email"
              value="concierge@albioncoach.co.uk"
              href="mailto:concierge@albioncoach.co.uk"
              note="Replies within the hour"
            />
            <ContactItem
              icon={<MapPin className="h-4 w-4" />}
              label="The Atelier"
              value="12 Berkeley Square"
              note="Mayfair, London W1J 6BR"
            />
          </aside>

          <div className="lg:col-span-8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="bg-card border border-border p-8 md:p-12"
            >
              <h2 className="font-display text-3xl">Send a message</h2>
              <p className="text-muted-foreground mt-2 text-sm">
                Or use the live quote engine for an instant price estimate.
              </p>

              <div className="grid sm:grid-cols-2 gap-6 mt-10">
                <Field label="Full name" required>
                  <input type="text" required maxLength={100} className="input-luxe" placeholder="John Smith" />
                </Field>
                <Field label="Email" required>
                  <input type="email" required maxLength={255} className="input-luxe" placeholder="john@example.com" />
                </Field>
                <Field label="Phone">
                  <input type="tel" maxLength={20} className="input-luxe" placeholder="+44 20 1234 5678" />
                </Field>
                <Field label="Date of journey">
                  <input type="date" className="input-luxe" />
                </Field>
              </div>

              <div className="mt-6">
                <Field label="How may we help?" required>
                  <textarea
                    rows={5}
                    required
                    maxLength={1500}
                    className="input-luxe resize-none"
                    placeholder="Tell us about your journey, group size and any preferences."
                  />
                </Field>
              </div>

              <button
                type="submit"
                className="mt-8 bg-ink text-ivory px-8 py-4 text-xs tracking-[0.25em] uppercase hover:bg-midnight transition-colors disabled:opacity-50"
                disabled={sent}
              >
                {sent ? "Message received — thank you" : "Send to concierge"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-ink">
        <iframe
          title="Albion — Mayfair"
          src="https://www.google.com/maps?q=Berkeley+Square+Mayfair+London&output=embed"
          width="100%"
          height="480"
          style={{ border: 0, filter: "grayscale(0.4) contrast(1.05)" }}
          loading="lazy"
        />
      </section>

      <SiteFooter />
      <ConciergeCTA />

      <style>{`
        .input-luxe {
          width: 100%;
          background: transparent;
          border: 0;
          border-bottom: 1px solid var(--color-border);
          padding: 0.65rem 0;
          font-size: 1rem;
          outline: none;
          transition: border-color 0.2s;
          color: var(--color-foreground);
        }
        .input-luxe:focus {
          border-bottom-color: var(--champagne-deep);
        }
      `}</style>
    </div>
  );
}

function ContactItem({
  icon,
  label,
  value,
  href,
  note,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  note?: string;
}) {
  const inner = (
    <div>
      <div className="eyebrow flex items-center gap-2 text-champagne-deep">
        {icon}
        {label}
      </div>
      <div className="font-display text-2xl mt-3">{value}</div>
      {note && <div className="text-xs text-muted-foreground mt-1 tracking-wide">{note}</div>}
    </div>
  );
  return href ? (
    <a href={href} className="block hover:opacity-80 transition-opacity">
      {inner}
    </a>
  ) : (
    inner
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="eyebrow mb-2">
        {label}
        {required && <span className="text-champagne-deep ml-1">·</span>}
      </div>
      {children}
    </label>
  );
}
