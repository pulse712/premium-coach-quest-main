import { Link } from "@tanstack/react-router";

const socials = [
  {
    name: "WhatsApp",
    href: "https://wa.me/447700900123",
    path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.464 3.488",
  },
  {
    name: "Facebook",
    href: "https://facebook.com/albioncoach",
    path: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@albioncoach",
    path: "M23.495 6.204a3.008 3.008 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.008 3.008 0 0 0 .527 6.204C0 8.094 0 12 0 12s0 3.906.527 5.796a3.008 3.008 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.008 3.008 0 0 0 2.088-2.088C24 15.906 24 12 24 12s0-3.906-.505-5.796zM9.609 15.601V8.408l6.264 3.602z",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/albioncoach",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    name: "Twitter",
    href: "https://twitter.com/albioncoach",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    name: "Instagram",
    href: "https://instagram.com/albioncoach",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z",
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-midnight text-ivory">
      <div className="container-luxe py-20">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-champagne text-champagne font-display text-2xl">
                A
              </div>
              <div>
                <div className="font-display text-2xl tracking-wide">Albion</div>
              </div>
            </div>
            <p className="mt-8 max-w-md text-ivory/70 leading-relaxed">
              The standard for executive group transport across the United
              Kingdom. Crafted journeys, immaculate fleet, chauffeurs trained
              to private aviation protocol.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-[0.65rem] tracking-[0.25em] uppercase text-ivory/50">
              <span>VOSA Approved</span>
              <span className="text-champagne">·</span>
              <span>O-Licence PG2089543</span>
              <span className="text-champagne">·</span>
              <span>ISO 9001:2015</span>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="eyebrow text-champagne mb-5">Explore</div>
            <ul className="space-y-3 text-sm text-ivory/75">
              <li><Link to="/fleet" className="hover:text-champagne">Fleet</Link></li>
              <li><Link to="/services" className="hover:text-champagne">Services</Link></li>
              <li><Link to="/team" className="hover:text-champagne">Our Team</Link></li>
              <li><Link to="/reviews" className="hover:text-champagne">Reviews</Link></li>
              <li><Link to="/quote" className="hover:text-champagne">Get a Quote</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="eyebrow text-champagne mb-5">Services</div>
            <ul className="space-y-3 text-sm text-ivory/75">
              <li>Airport Transfers</li>
              <li>Corporate Travel</li>
              <li>Wedding & Events</li>
              <li>Private Tours</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="eyebrow text-champagne mb-5">Concierge</div>
            <ul className="space-y-3 text-sm text-ivory/75">
              <li>
                <a href="tel:+442045771234" className="hover:text-champagne">
                  +44 20 4577 1234
                </a>
              </li>
              <li>
                <a href="mailto:concierge@albioncoach.co.uk" className="hover:text-champagne">
                  concierge@albioncoach.co.uk
                </a>
              </li>
              <li className="pt-2 text-ivory/55">
                12 Berkeley Square<br />
                Mayfair, London W1J 6BR
              </li>
              <li className="text-champagne text-xs tracking-[0.25em] uppercase pt-2">
                Available 24 / 7
              </li>
              <li className="pt-4">
                <div className="flex gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      className="flex h-10 w-10 items-center justify-center border border-ivory/20 text-ivory/70 hover:border-champagne hover:text-champagne transition-colors"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d={s.path} />
                      </svg>
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-ivory/10 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between text-xs text-ivory/50">
          <div>© {new Date().getFullYear()} Albion Ltd. All rights reserved.</div>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-champagne">Privacy</Link>
            <Link to="/terms" className="hover:text-champagne">Terms</Link>
            <Link to="/cookies" className="hover:text-champagne">Cookies</Link>
            <Link to="/gdpr" className="hover:text-champagne">GDPR</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
