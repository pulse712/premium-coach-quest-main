import { useEffect, useMemo, useState, lazy, Suspense } from "react";
import { ArrowRight, ArrowLeft, MapPin, Calendar, Users, Plane, Briefcase, Sparkles, Crown, Wifi, Snowflake, Coffee, ShieldCheck, Loader2 } from "lucide-react";
import "leaflet/dist/leaflet.css";

// react-leaflet is client-only; lazy load to avoid SSR issues
const RouteMap = lazy(() => import("./RouteMap"));

type JourneyType = "airport" | "corporate" | "event" | "private";

const JOURNEY_TYPES: { id: JourneyType; label: string; icon: typeof Plane; tag: string }[] = [
  { id: "airport", label: "Airport", icon: Plane, tag: "Transfer" },
  { id: "corporate", label: "Corporate", icon: Briefcase, tag: "Business" },
  { id: "event", label: "Event", icon: Sparkles, tag: "Occasion" },
  { id: "private", label: "Private", icon: Crown, tag: "Bespoke" },
];

// London-area locations with coords (lat, lng) for mock routing
const LOCATIONS: Record<string, [number, number]> = {
  "Mayfair, London": [51.5074, -0.1469],
  "Heathrow Airport": [51.4700, -0.4543],
  "Gatwick Airport": [51.1537, -0.1821],
  "City of London": [51.5155, -0.0922],
  "Canary Wharf": [51.5054, -0.0235],
  "Manchester": [53.4808, -2.2426],
  "Edinburgh": [55.9533, -3.1883],
  "Birmingham": [52.4862, -1.8904],
  "Oxford": [51.7520, -1.2577],
  "Cambridge": [52.2053, 0.1218],
};

function haversine([lat1, lng1]: [number, number], [lat2, lng2]: [number, number]) {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

interface VehicleMatch {
  name: string;
  capacity: string;
  tag: string;
  perks: { icon: typeof Wifi; label: string }[];
  basePerKm: number;
}

function recommendVehicle(passengers: number, journey: JourneyType): VehicleMatch {
  if (passengers <= 8) {
    return {
      name: "V-Class Privé",
      capacity: "6 — 8 guests",
      tag: journey === "corporate" ? "Executive" : "Privé",
      perks: [
        { icon: Wifi, label: "5G WiFi" },
        { icon: Snowflake, label: "Climate" },
        { icon: Coffee, label: "Refreshments" },
      ],
      basePerKm: 4.2,
    };
  }
  if (passengers <= 23) {
    return {
      name: "Royal Suite Coach",
      capacity: "19 — 23 guests",
      tag: "Flagship",
      perks: [
        { icon: Wifi, label: "5G WiFi" },
        { icon: Snowflake, label: "Climate" },
        { icon: Coffee, label: "Bar service" },
        { icon: ShieldCheck, label: "TAPA-certified" },
      ],
      basePerKm: 5.8,
    };
  }
  return {
    name: "Setra Touring",
    capacity: "49 — 53 guests",
    tag: "Touring",
    perks: [
      { icon: Wifi, label: "5G WiFi" },
      { icon: Snowflake, label: "Climate" },
      { icon: Coffee, label: "Refreshments" },
    ],
    basePerKm: 3.6,
  };
}

interface SmartTripBuilderProps {
  variant?: "hero" | "page";
}

export function SmartTripBuilder({ variant = "hero" }: SmartTripBuilderProps) {
  const [step, setStep] = useState(0);
  const [journey, setJourney] = useState<JourneyType | null>(null);
  const [pickup, setPickup] = useState("Mayfair, London");
  const [dropoff, setDropoff] = useState("Heathrow Airport");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(8);
  const [calculating, setCalculating] = useState(false);

  // Default a date one week out
  useEffect(() => {
    if (!date) {
      const d = new Date();
      d.setDate(d.getDate() + 7);
      setDate(d.toISOString().slice(0, 10));
    }
  }, [date]);

  const pickupCoord = LOCATIONS[pickup];
  const dropoffCoord = LOCATIONS[dropoff];
  const distanceKm = useMemo(
    () => (pickupCoord && dropoffCoord ? haversine(pickupCoord, dropoffCoord) : 0),
    [pickupCoord, dropoffCoord],
  );

  const vehicle = useMemo(
    () => recommendVehicle(passengers, journey ?? "private"),
    [passengers, journey],
  );

  const priceLow = Math.round((distanceKm * vehicle.basePerKm + 180) / 10) * 10;
  const priceHigh = Math.round((priceLow * 1.35) / 10) * 10;
  const travelMinutes = Math.max(20, Math.round(distanceKm / 0.95));
  const availability = distanceKm > 200 ? "Limited availability" : "High availability";
  const availabilityHigh = availability === "High availability";

  const next = () => {
    if (step === 1) {
      setCalculating(true);
      setTimeout(() => {
        setCalculating(false);
        setStep(2);
      }, 900);
      return;
    }
    setStep((s) => Math.min(2, s + 1));
  };
  const prev = () => setStep((s) => Math.max(0, s - 1));

  const isHero = variant === "hero";
  const wrapperClass = isHero
    ? "glass-light text-ink rounded-sm shadow-luxe overflow-hidden"
    : "bg-card border border-border shadow-card overflow-hidden";

  return (
    <div className={wrapperClass}>
      {/* Step indicator */}
      <div className="flex items-center justify-between px-6 md:px-8 pt-6 pb-4 border-b border-border/60">
        <div className="flex items-center gap-3">
          <span className="eyebrow text-champagne-deep">Smart Trip Builder</span>
        </div>
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`h-[2px] transition-all duration-500 ${
                i <= step ? "w-8 bg-champagne-deep" : "w-4 bg-border"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-6 md:p-8">
        {/* STEP 0: Journey Type */}
        {step === 0 && (
          <div className="fade-up">
            <h3 className="font-display text-2xl md:text-3xl text-ink leading-tight">
              What type of journey is this?
            </h3>
            <p className="text-muted-foreground text-sm mt-2">
              Tell us the occasion — we'll tailor everything to it.
            </p>
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
              {JOURNEY_TYPES.map((j) => {
                const Icon = j.icon;
                const active = journey === j.id;
                return (
                  <button
                    key={j.id}
                    onClick={() => setJourney(j.id)}
                    className={`group flex flex-col items-start gap-3 p-5 border text-left transition-all ${
                      active
                        ? "border-champagne-deep bg-champagne/15"
                        : "border-border hover:border-champagne hover:bg-champagne/5"
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 ${active ? "text-champagne-deep" : "text-ink/70"}`}
                      strokeWidth={1.4}
                    />
                    <div>
                      <div className="font-display text-lg text-ink">{j.label}</div>
                      <div className="text-[0.6rem] tracking-[0.25em] uppercase text-muted-foreground mt-1">
                        {j.tag}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 1: Trip Details */}
        {step === 1 && (
          <div className="fade-up">
            <h3 className="font-display text-2xl md:text-3xl text-ink leading-tight">
              Your journey, briefly.
            </h3>
            <p className="text-muted-foreground text-sm mt-2">
              Four details. We handle every other thread.
            </p>

            <div className="mt-6 grid md:grid-cols-2 gap-4">
              <Field label="Pickup" icon={MapPin}>
                <select
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="w-full bg-transparent text-ink font-medium outline-none cursor-pointer"
                >
                  {Object.keys(LOCATIONS).map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </Field>

              <Field label="Destination" icon={MapPin}>
                <select
                  value={dropoff}
                  onChange={(e) => setDropoff(e.target.value)}
                  className="w-full bg-transparent text-ink font-medium outline-none cursor-pointer"
                >
                  {Object.keys(LOCATIONS).map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </Field>

              <Field label="Date" icon={Calendar}>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-transparent text-ink font-medium outline-none"
                />
              </Field>

              <Field label="Passengers" icon={Users}>
                <input
                  type="number"
                  min={1}
                  max={70}
                  value={passengers}
                  onChange={(e) => setPassengers(Math.max(1, Math.min(70, Number(e.target.value) || 1)))}
                  className="w-full bg-transparent text-ink font-medium outline-none"
                />
              </Field>
            </div>
          </div>
        )}

        {/* STEP 2: Magic Result */}
        {step === 2 && (
          <div className="fade-up grid md:grid-cols-5 gap-6">
            {/* Map */}
            <div className="md:col-span-2 relative h-[260px] md:h-[340px] rounded-sm overflow-hidden border border-border bg-secondary">
              <Suspense
                fallback={
                  <div className="absolute inset-0 grid place-items-center text-muted-foreground">
                    <Loader2 className="h-5 w-5 animate-spin" />
                  </div>
                }
              >
                {pickupCoord && dropoffCoord && (
                  <RouteMap from={pickupCoord} to={dropoffCoord} fromLabel={pickup} toLabel={dropoff} />
                )}
              </Suspense>
              <div className="absolute top-3 left-3 z-[400] bg-ivory/90 backdrop-blur px-3 py-1.5 text-[0.6rem] tracking-[0.25em] uppercase text-ink border border-champagne-deep/40">
                Live route
              </div>
            </div>

            {/* Result */}
            <div className="md:col-span-3 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <span
                  className={`h-2 w-2 rounded-full ${availabilityHigh ? "bg-emerald-500" : "bg-amber-500"} animate-pulse`}
                />
                <span className="text-[0.65rem] tracking-[0.25em] uppercase text-muted-foreground">
                  {availability}
                </span>
              </div>

              <div className="text-[0.6rem] tracking-[0.3em] uppercase text-champagne-deep">
                Recommended · {vehicle.tag}
              </div>
              <h4 className="font-display text-3xl md:text-4xl text-ink mt-2 leading-tight">
                {vehicle.name}
              </h4>
              <div className="text-sm text-muted-foreground mt-1">{vehicle.capacity}</div>

              <div className="mt-5 flex flex-wrap gap-2">
                {vehicle.perks.map((p) => {
                  const Icon = p.icon;
                  return (
                    <span
                      key={p.label}
                      className="inline-flex items-center gap-1.5 text-[0.65rem] tracking-[0.15em] uppercase px-2.5 py-1 border border-border text-ink/75"
                    >
                      <Icon className="h-3 w-3 text-champagne-deep" strokeWidth={1.5} />
                      {p.label}
                    </span>
                  );
                })}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-5">
                <div>
                  <div className="text-[0.6rem] tracking-[0.25em] uppercase text-muted-foreground">
                    Estimated price
                  </div>
                  <div className="font-display text-2xl md:text-3xl text-ink mt-1">
                    £{priceLow.toLocaleString()} — £{priceHigh.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-[0.6rem] tracking-[0.25em] uppercase text-muted-foreground">
                    Travel time
                  </div>
                  <div className="font-display text-2xl md:text-3xl text-ink mt-1">
                    {Math.floor(travelMinutes / 60) > 0 && `${Math.floor(travelMinutes / 60)}h `}
                    {travelMinutes % 60}m
                  </div>
                </div>
              </div>

              <div className="text-xs text-muted-foreground mt-3">
                {distanceKm.toFixed(0)} km · indicative range; final quote within 30 seconds.
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="px-6 md:px-8 pb-6 md:pb-8 flex items-center justify-between gap-4">
        <button
          onClick={prev}
          disabled={step === 0 || calculating}
          className="flex items-center gap-2 text-xs tracking-[0.25em] uppercase text-muted-foreground hover:text-ink disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back
        </button>

        {step < 2 ? (
          <button
            onClick={next}
            disabled={(step === 0 && !journey) || calculating}
            className="group flex items-center gap-3 bg-ink text-ivory px-7 py-4 text-xs tracking-[0.25em] uppercase hover:bg-midnight disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            {calculating ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Matching vehicle…
              </>
            ) : step === 0 ? (
              <>
                Continue
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </>
            ) : (
              <>
                Build my journey
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        ) : (
          <a
            href="/quote"
            className="group flex items-center gap-3 gold-gradient text-ink px-7 py-4 text-xs tracking-[0.25em] uppercase hover:brightness-105 transition-all shadow-luxe"
          >
            Get exact quote · 30s
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
          </a>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon: typeof MapPin;
  children: React.ReactNode;
}) {
  return (
    <label className="group flex flex-col gap-1.5 p-4 border border-border bg-background/60 hover:border-champagne-deep/60 transition-colors cursor-pointer">
      <div className="flex items-center gap-2 text-[0.6rem] tracking-[0.25em] uppercase text-muted-foreground">
        <Icon className="h-3 w-3 text-champagne-deep" strokeWidth={1.5} />
        {label}
      </div>
      {children}
    </label>
  );
}
