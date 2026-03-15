import { Globe2, Activity, Shield, Headphones } from "lucide-react";

const infra = [
  { icon: Globe2, title: "Global Locations", text: "Tier-3 Data Centers in Mumbai, Singapore, and Germany." },
  { icon: Activity, title: "99.95% Uptime", text: "Guaranteed network availability with SLA backing." },
  { icon: Shield, title: "DDoS Protection", text: "Advanced mitigation to keep your services online." },
  { icon: Headphones, title: "24/7 Support", text: "Expert assistance available whenever you need it." },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="reveal-element text-4xl font-bold mb-8">
              The Pluto Cloud <span className="text-primary">Vision</span>
            </h2>
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p className="reveal-element">
                Pluto Cloud is India's leading provider for high-performance game hosting. Our mission is to provide lag-free, reliable, and accessible servers for gaming communities across Asia and Europe.
              </p>
              <p className="reveal-element">
                Leveraging EPYC, XEON & Ryzen CPUs, we ensure that every gamming server, and Cloud VPS server operates with maximum efficiency and minimal downtime.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {infra.map((item) => (
              <div key={item.title} className="reveal-element p-8 rounded-2xl glass-card">
                <item.icon className="w-10 h-10 text-primary mb-4" />
                <h4 className="font-bold mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
