import { useState, useRef } from "react";
import { MapPin } from "lucide-react";
import { pricingCategories, addons } from "@/data/pricingData";
import PricingCard from "./PricingCard";

const billingOptions = [
  { label: "mo", key: "monthly", multiplier: 1, display: "Monthly" },
  { label: "qtr", key: "quarterly", multiplier: 2.85, display: "Quarterly" },
  { label: "yr", key: "yearly", multiplier: 9.6, display: "Yearly" },
];

type Direction = "left" | "right";

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

export default function PricingSection() {
  const [activeTab, setActiveTab] = useState("minecraft");
  const [billingIdx, setBillingIdx] = useState(0);
  const [current, setCurrent] = useState(0);
  const [sliding, setSliding] = useState(false);
  const [dir, setDir] = useState<Direction | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const category = pricingCategories.find((c) => c.id === activeTab)!;
  const billing = billingOptions[billingIdx];
  const plans = category.plans;
  const total = plans.length;

  const prev = mod(current - 1, total);
  const next = mod(current + 1, total);

  const go = (direction: Direction) => {
    if (sliding) return;
    setSliding(true);
    setDir(direction);

    timeoutRef.current = setTimeout(() => {
      setCurrent((c) => (direction === "right" ? mod(c + 1, total) : mod(c - 1, total)));
      setDir(null);
      setTimeout(() => setSliding(false), 50);
    }, 420);
  };

  const switchTab = (id: string) => {
    setActiveTab(id);
    setCurrent(0);
    setDir(null);
    setSliding(false);
  };

  // Compute per-card transform based on slide animation state
  // Positions: prev=-1, center=0, next=1
  // On slide right: everything shifts one step left (right card → center)
  // On slide left: everything shifts one step right (left card → center)

  const getStyle = (pos: -1 | 0 | 1): React.CSSProperties => {
    // Default positions
    let x = pos === -1 ? -105 : pos === 1 ? 105 : 0;
    let scale = pos === 0 ? 1 : 0.78;
    let opacity = pos === 0 ? 1 : 0.55;
    let zIndex = pos === 0 ? 10 : 2;
    let blurVal = pos === 0 ? 0 : 3;
    let rotateY = pos === -1 ? 15 : pos === 1 ? -15 : 0;

    if (sliding && dir === "right") {
      // Slide right → cards move left
      x = pos === -1 ? -210 : pos === 0 ? -105 : 0;
      scale = pos === 1 ? 1 : 0.78;
      opacity = pos === 1 ? 1 : pos === 0 ? 0.55 : 0;
      zIndex = pos === 1 ? 10 : pos === 0 ? 2 : 1;
      blurVal = pos === 1 ? 0 : 3;
      rotateY = pos === 0 ? 15 : 0;
    } else if (sliding && dir === "left") {
      // Slide left → cards move right
      x = pos === 1 ? 210 : pos === 0 ? 105 : 0;
      scale = pos === -1 ? 1 : 0.78;
      opacity = pos === -1 ? 1 : pos === 0 ? 0.55 : 0;
      zIndex = pos === -1 ? 10 : pos === 0 ? 2 : 1;
      blurVal = pos === -1 ? 0 : 3;
      rotateY = pos === 0 ? -15 : 0;
    }

    return {
      transform: `translateX(${x}%) scale(${scale}) perspective(900px) rotateY(${rotateY}deg)`,
      opacity,
      zIndex,
      filter: `blur(${blurVal}px)`,
      transition: sliding
        ? "transform 0.42s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.42s ease, filter 0.42s ease"
        : "none",
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      pointerEvents: pos === 0 ? "auto" : "auto",
    };
  };

  return (
    <>
      <section id="pricing" className="py-24 bg-card relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="reveal-element text-4xl md:text-6xl font-bold mb-4">
              Performance <span className="text-primary">Plans</span>
            </h2>
            <p className="reveal-element text-muted-foreground">
              Select a service to see our performance-optimized pricing tiers.
            </p>

            {/* Billing toggle */}
            <div className="reveal-element flex items-center justify-center gap-3 mt-10 flex-wrap">
              {billingOptions.map((b, i) => (
                <button
                  key={b.key}
                  onClick={() => setBillingIdx(i)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                    billingIdx === i
                      ? "bg-primary text-primary-foreground shadow-[0_0_15px_hsla(var(--cyan-glow)/0.3)]"
                      : "bg-muted/30 text-muted-foreground border border-border hover:bg-muted/50"
                  }`}
                >
                  {b.display}
                  {b.key === "yearly" && <span className="ml-1 text-xs opacity-80">(SAVE 20%)</span>}
                </button>
              ))}
            </div>

            {/* Service tabs */}
            <div className="reveal-element mt-10 flex flex-wrap justify-center gap-2">
              {pricingCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => switchTab(cat.id)}
                  className={`tab-button ${activeTab === cat.id ? "active" : ""}`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category info */}
          <div className="reveal-element text-center mb-10">
            <h3 className="text-2xl font-bold mb-1">{category.heading}</h3>
            <p className="text-muted-foreground text-sm">
              📍 {category.location} &nbsp;|&nbsp; 🖥️ {category.panel}
            </p>
          </div>

          {/* Plan name label */}
          <p className="text-center text-xs text-muted-foreground font-mono tracking-widest mb-6 uppercase">
            Plan {current + 1} / {total} &nbsp;—&nbsp; {plans[current].name}
          </p>

          {/* Book-style 3-card carousel */}
          <div className="relative mx-auto" style={{ maxWidth: 400, height: 520 }}>
            {/* Previous card (left peek) — click to go back */}
            <div
              style={getStyle(-1)}
              className="w-full"
              onClick={() => !sliding && go("left")}
            >
              <div className="pointer-events-none">
                <PricingCard
                  {...plans[prev]}
                  billingMultiplier={billing.multiplier}
                  billingLabel={billing.label}
                />
              </div>
              {/* Left arrow hint */}
              <div className="absolute inset-0 flex items-center justify-center rounded-2xl book-side-hint">
                <span className="text-white text-3xl font-bold opacity-0 group-hover:opacity-80">‹</span>
              </div>
            </div>

            {/* Next card (right peek) — click to advance */}
            <div
              style={getStyle(1)}
              className="w-full"
              onClick={() => !sliding && go("right")}
            >
              <div className="pointer-events-none">
                <PricingCard
                  {...plans[next]}
                  billingMultiplier={billing.multiplier}
                  billingLabel={billing.label}
                />
              </div>
              {/* Right arrow hint */}
              <div className="absolute inset-0 flex items-center justify-center rounded-2xl book-side-hint">
                <span className="text-white text-3xl font-bold opacity-0 group-hover:opacity-80">›</span>
              </div>
            </div>

            {/* Center (active) card */}
            <div style={getStyle(0)} className="w-full">
              <PricingCard
                {...plans[current]}
                billingMultiplier={billing.multiplier}
                billingLabel={billing.label}
              />
            </div>
          </div>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {plans.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to plan ${i + 1}`}
                onClick={() => {
                  if (i !== current && !sliding) {
                    go(i > current ? "right" : "left");
                  }
                }}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-6 h-2 bg-primary shadow-[0_0_8px_hsla(var(--cyan-glow)/0.6)]"
                    : "w-2 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                }`}
              />
            ))}
          </div>

          <p className="text-center text-xs text-muted-foreground mt-4 tracking-widest uppercase animate-pulse">
            ← Click side cards or swipe to browse →
          </p>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="reveal-element text-3xl font-bold mb-2">
                Optional <span className="text-primary">Add-ons</span>
              </h2>
              <p className="reveal-element text-muted-foreground">
                Expand your hosting capabilities with these affordable extras.
              </p>
            </div>
            <div className="reveal-element px-6 py-3 bg-primary/10 border border-primary/20 rounded-xl text-primary font-bold flex items-center gap-2">
              <MapPin className="w-4 h-4" /> Proudly Hosted in India , Singapore
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {addons.map((a) => (
              <div
                key={a.name}
                className="reveal-element p-6 rounded-xl glass-card flex justify-between items-center hover:bg-muted/20 transition-all"
              >
                <div>
                  <p className="font-bold">{a.name}</p>
                  <p className="text-xs text-muted-foreground">{a.desc}</p>
                </div>
                <span className="text-primary font-bold whitespace-nowrap ml-4">{a.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
