import { useEffect, useState } from "react";
import { Phone, MessageCircle, X } from "lucide-react";

export function ConciergeCTA() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 print:hidden">
      {open ? (
        <div className="bg-ink text-ivory shadow-2xl w-[300px] p-6 border border-champagne/40">
          <div className="flex items-start justify-between">
            <div>
              <div className="eyebrow text-champagne text-[0.6rem]">Concierge</div>
              <div className="font-display text-xl mt-2">At your service.</div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close" className="text-ivory/60 hover:text-ivory">
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="text-ivory/70 text-xs leading-relaxed mt-3">
            Speak with our Mayfair desk — twenty-four hours, every day.
          </p>
          <div className="mt-5 space-y-2">
            <a
              href="tel:+442045771234"
              className="flex items-center gap-3 bg-champagne text-ink px-4 py-3 text-[0.7rem] tracking-[0.2em] uppercase hover:bg-ivory transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              +44 20 4577 1234
            </a>
            <a
              href="https://wa.me/447700900123"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 border border-ivory/30 px-4 py-3 text-[0.7rem] tracking-[0.2em] uppercase hover:bg-ivory hover:text-ink transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp Concierge
            </a>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          aria-label="Concierge"
          className="group flex items-center gap-3 bg-ink text-ivory pl-5 pr-6 py-4 shadow-2xl border border-champagne/40 hover:bg-midnight transition-colors"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-champagne opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-champagne" />
          </span>
          <span className="text-[0.7rem] tracking-[0.25em] uppercase">Concierge</span>
        </button>
      )}
    </div>
  );
}
