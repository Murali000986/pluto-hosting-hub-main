import { useRef, useCallback } from "react";
import { Cpu, Zap, Database, Shield, Users } from "lucide-react";

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  cpu: Cpu, zap: Zap, database: Database, shield: Shield, users: Users,
};

interface Props {
  name: string;
  price: number;
  approx: string;
  popular?: boolean;
  specs: { label: string; value: string; icon: string }[];
  billingMultiplier: number;
  billingLabel: string;
}

export default function PricingCard({ name, price, approx, popular, specs, billingMultiplier, billingLabel }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }, []);

  const displayPrice = Math.round(price * billingMultiplier);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`group relative p-8 rounded-2xl glass-card transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_60px_-15px_hsla(var(--cyan-glow)/0.3)] ${
        popular
          ? "glass-card-popular scale-[1.03] z-20 shadow-[0_0_40px_hsla(var(--cyan-glow)/0.2)] bg-primary/5"
          : ""
      }`}
    >
      <div className="pricing-spotlight" />

      {popular && (
        <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-black px-3 py-1 rounded-bl-lg uppercase tracking-tighter z-10">
          Most Popular
        </div>
      )}

      <div className="relative z-10">
        <h4 className={`font-bold text-sm uppercase tracking-widest mb-8 ${popular ? "text-primary" : "text-muted-foreground"}`}>
          {name}
        </h4>
        <div className="flex items-baseline gap-1 mb-8">
          <span className={`text-3xl font-bold ${popular ? "glow-text" : ""}`}>₹{displayPrice.toLocaleString("en-IN")}</span>
          <span className="text-muted-foreground text-sm">/{billingLabel}</span>
        </div>


        <ul className="space-y-7 text-sm mb-12">
          {specs.map((s) => {
            const Icon = iconMap[s.icon] || Cpu;
            return (
              <li key={s.label} className="flex items-center gap-2 text-foreground font-bold">
                <Icon className="w-4 h-4 text-primary flex-shrink-0" />
                {s.value}
              </li>
            );
          })}
        </ul>

        <a
          href="https://discord.gg/ZDHQRDaFrk"
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center ${
            popular
              ? "bg-primary text-primary-foreground hover:bg-foreground hover:text-background shadow-[0_0_20px_hsla(var(--cyan-glow)/0.4)]"
              : "bg-muted/30 border border-border hover:bg-primary hover:text-primary-foreground"
          }`}
        >
          Order Now
        </a>
      </div>
    </div>
  );
}
