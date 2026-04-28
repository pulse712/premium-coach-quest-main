import { Link } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { citySlug } from "@/data/hire-cities";

const nav = [
  { to: "/", label: "Home" },
  { to: "/fleet", label: "Fleet" },
] as const;

const servicesNav = [
  { to: "/services", hash: "private-charter", label: "Private Charter Bus Hire" },
  { to: "/services", hash: "day-trips", label: "Day Trips & Tours" },
  { to: "/services", hash: "school", label: "School Coach Hire" },
  { to: "/services", hash: "airport", label: "Airport Transfers" },
  { to: "/services", hash: "corporate", label: "Corporate Coach Hire" },
  { to: "/services", hash: "wedding", label: "Wedding Coach Hire" },
  { to: "/services", hash: "minibus", label: "Minibus Hire" },
  { to: "/services", hash: "wheelchair", label: "Wheelchair Accessible Coach Hire" },
  { to: "/services", hash: "festival", label: "Festival Coach Hire" },
  { to: "/services", hash: "funeral", label: "Funeral Coach Hire" },
] as const;

const hireNav = [
  { label: "Belfast" },
  { label: "Birmingham" },
  { label: "Bradford" },
  { label: "Bristol" },
  { label: "Cardiff" },
  { label: "Edinburgh" },
  { label: "Glasgow" },
  { label: "Leeds" },
  { label: "Liverpool" },
  { label: "London" },
  { label: "Manchester" },
  { label: "Newcastle" },
  { label: "Sheffield" },
  { label: "UK Inbound Tours" },
  { label: "Other Locations" },
] as const;

const aboutNav = [
  { to: "/team", label: "Our team" },
  { to: "/reviews", label: "Customer Reviews" },
  { to: "/conditions", label: "Conditions" },
  { to: "/blog", label: "Blog" },
] as const;

export function SiteHeader({ dark = false }: { dark?: boolean } = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hireOpen, setHireOpen] = useState(false);
  const aboutRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const hireRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeServicesTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeHireTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (aboutRef.current && !aboutRef.current.contains(e.target as Node)) setAboutOpen(false);
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) setServicesOpen(false);
      if (hireRef.current && !hireRef.current.contains(e.target as Node)) setHireOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const onDark = true;

  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setAboutOpen(true);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setAboutOpen(false), 150);
  };

  const openServices = () => {
    if (closeServicesTimer.current) clearTimeout(closeServicesTimer.current);
    setServicesOpen(true);
  };
  const scheduleCloseServices = () => {
    if (closeServicesTimer.current) clearTimeout(closeServicesTimer.current);
    closeServicesTimer.current = setTimeout(() => setServicesOpen(false), 150);
  };

  const openHire = () => {
    if (closeHireTimer.current) clearTimeout(closeHireTimer.current);
    setHireOpen(true);
  };
  const scheduleCloseHire = () => {
    if (closeHireTimer.current) clearTimeout(closeHireTimer.current);
    closeHireTimer.current = setTimeout(() => setHireOpen(false), 150);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-midnight/90 backdrop-blur-md border-b border-ivory/10"
          : "bg-midnight/70 backdrop-blur-sm border-b border-ivory/10"
      }`}
    >
      <div className="container-luxe flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="flex h-9 w-9 items-center justify-center border border-champagne text-champagne-deep font-display text-xl">
            A
          </div>
          <div className={`leading-none ${onDark ? "text-ivory" : ""}`}>
            <div className="font-display text-xl tracking-wide">Albion</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={`text-base font-bold tracking-wide transition-colors relative ${
                onDark ? "text-ivory/75 hover:text-ivory" : "text-foreground/80 hover:text-foreground"
              }`}
              activeProps={{
                className: `${onDark ? "text-ivory" : "text-foreground"} after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:right-0 after:h-px after:bg-champagne-deep`,
              }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}

          {/* Services dropdown */}
          <div
            ref={servicesRef}
            className="relative"
            onMouseEnter={openServices}
            onMouseLeave={scheduleCloseServices}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((o) => !o)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1.5 text-base font-bold tracking-wide transition-colors ${
                onDark ? "text-ivory/75 hover:text-ivory" : "text-foreground/80 hover:text-foreground"
              }`}
            >
              Services
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
            </button>

            <div
              className={`absolute left-0 top-full pt-4 min-w-[260px] transition-all duration-200 ${
                servicesOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1"
              }`}
            >
              <div className="bg-midnight border border-ivory/10 shadow-xl py-2">
                {servicesNav.map((s) => (
                  <Link
                    key={s.label}
                    to={s.to}
                    hash={s.hash}
                    onClick={() => setServicesOpen(false)}
                    className="block px-5 py-2.5 text-sm text-ivory/75 hover:text-ivory hover:bg-ivory/5 transition-colors"
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Hire dropdown */}
          <div
            ref={hireRef}
            className="relative"
            onMouseEnter={openHire}
            onMouseLeave={scheduleCloseHire}
          >
            <button
              type="button"
              onClick={() => setHireOpen((o) => !o)}
              aria-expanded={hireOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1.5 text-base font-bold tracking-wide transition-colors ${
                onDark ? "text-ivory/75 hover:text-ivory" : "text-foreground/80 hover:text-foreground"
              }`}
            >
              Hire
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${hireOpen ? "rotate-180" : ""}`} />
            </button>

            <div
              className={`absolute left-0 top-full pt-4 min-w-[360px] transition-all duration-200 ${
                hireOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1"
              }`}
            >
              <div className="bg-midnight border border-ivory/10 shadow-xl py-2">
                <div className="grid grid-cols-2">
                  {hireNav.map((h) => (
                    <Link
                      key={h.label}
                      to="/hire/$city"
                      params={{ city: citySlug(h.label) }}
                      onClick={() => setHireOpen(false)}
                      className="px-5 py-2.5 text-sm text-ivory/75 hover:text-ivory hover:bg-ivory/5 transition-colors"
                    >
                      {h.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div
            ref={aboutRef}
            className="relative"
            onMouseEnter={openMenu}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              onClick={() => setAboutOpen((o) => !o)}
              aria-expanded={aboutOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1.5 text-base font-bold tracking-wide transition-colors ${
                onDark ? "text-ivory/75 hover:text-ivory" : "text-foreground/80 hover:text-foreground"
              }`}
            >
              About us
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${aboutOpen ? "rotate-180" : ""}`} />
            </button>

            <div
              className={`absolute right-0 top-full pt-4 min-w-[220px] transition-all duration-200 ${
                aboutOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1"
              }`}
            >
              <div className="bg-midnight border border-ivory/10 shadow-xl py-2">
                {aboutNav.map((a) => (
                  <Link
                    key={a.to}
                    to={a.to}
                    onClick={() => setAboutOpen(false)}
                    className="block px-5 py-3 text-sm text-ivory/75 hover:text-ivory hover:bg-ivory/5 transition-colors"
                    activeProps={{ className: "block px-5 py-3 text-sm text-champagne-deep bg-ivory/5" }}
                  >
                    {a.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            to="/contact"
            className={`text-base font-bold tracking-wide transition-colors relative ${
              onDark ? "text-ivory/75 hover:text-ivory" : "text-foreground/80 hover:text-foreground"
            }`}
            activeProps={{
              className: `${onDark ? "text-ivory" : "text-foreground"} after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:right-0 after:h-px after:bg-champagne-deep`,
            }}
          >
            Contact
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+442045771234"
            className={`flex items-center gap-2 text-sm ${
              onDark ? "text-ivory/75 hover:text-ivory" : "text-foreground/80 hover:text-foreground"
            }`}
          >
            <Phone className="h-3.5 w-3.5 text-champagne-deep" />
            +44 20 4577 1234
          </a>
          <Link
            to="/quote"
            className={`px-6 py-3 text-xs tracking-[0.2em] uppercase transition-colors ${
              onDark ? "bg-champagne-deep text-midnight hover:bg-champagne" : "bg-ink text-ivory hover:bg-midnight"
            }`}
          >
            Instant Quote
          </Link>
        </div>

        <button
          aria-label="Menu"
          className={`lg:hidden p-2 ${onDark ? "text-ivory" : ""}`}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 bg-ivory border-b border-border ${
          open ? "max-h-[90vh]" : "max-h-0"
        }`}
      >
        <div className="container-luxe py-8 flex flex-col gap-5">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="font-display text-3xl">
              {n.label}
            </Link>
          ))}
          <div className="hairline my-2" />
          <div className="text-[0.65rem] tracking-[0.25em] uppercase text-champagne-deep">Services</div>
          {servicesNav.map((s) => (
            <Link
              key={s.label}
              to={s.to}
              hash={s.hash}
              onClick={() => setOpen(false)}
              className="font-display text-xl pl-3"
            >
              {s.label}
            </Link>
          ))}
          <div className="hairline my-2" />
          <div className="text-[0.65rem] tracking-[0.25em] uppercase text-champagne-deep">Hire</div>
          {hireNav.map((h) => (
            <Link
              key={h.label}
              to="/hire/$city"
              params={{ city: citySlug(h.label) }}
              onClick={() => setOpen(false)}
              className="font-display text-xl pl-3"
            >
              {h.label}
            </Link>
          ))}
          <div className="hairline my-2" />
          <div className="text-[0.65rem] tracking-[0.25em] uppercase text-champagne-deep">About us</div>
          {aboutNav.map((a) => (
            <Link key={a.to} to={a.to} onClick={() => setOpen(false)} className="font-display text-2xl pl-3">
              {a.label}
            </Link>
          ))}
          <div className="hairline my-2" />
          <Link to="/contact" onClick={() => setOpen(false)} className="font-display text-3xl">
            Contact
          </Link>
          <Link
            to="/quote"
            onClick={() => setOpen(false)}
            className="bg-ink text-ivory px-6 py-4 text-xs tracking-[0.2em] uppercase text-center mt-2"
          >
            Instant Quote
          </Link>
          <a href="tel:+442045771234" className="text-sm text-foreground/80">
            +44 20 4577 1234
          </a>
        </div>
      </div>
    </header>
  );
}
