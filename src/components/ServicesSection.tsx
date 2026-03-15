import { Gamepad2, Bot, Server, Code, ArrowRight } from "lucide-react";

const services = [
  { icon: Gamepad2, title: "GAME Hosting", text: "High-performance servers for Minecraft, SA-MP, and more with ultra-low latency.", link: "#pricing", linkText: "View Plans", color: "text-primary" },
  { icon: Bot, title: "BOT Hosting", text: "24/7 uptime for your Discord and game bots with instant deployment.", link: "#pricing", linkText: "View Plans", color: "text-secondary" },
  { icon: Server, title: "VPS Hosting", text: "Powerful KVM VPS with full root access in Mumbai and Singapore nodes.", link: "#pricing", linkText: "View Plans", color: "text-accent" },
  { icon: Code, title: "WEB Development", text: "Custom websites, dashboards, and full-stack solutions tailored for your needs.", link: "#webdev", linkText: "Explore Dev", color: "text-green-glow" },
];

export default function ServicesSection() {
  return (
    <section id="products" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="reveal-element text-3xl md:text-5xl font-bold mb-4">
            Services
          </h2>
          <div className="reveal-element w-20 h-1.5 bg-primary rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="reveal-element group p-8 rounded-2xl glass-card hover:border-primary/50 transition-all duration-500 hover:-translate-y-2"
            >
              <s.icon className={`w-12 h-12 ${s.color} mb-6`} />
              <h3 className="text-xl font-bold mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{s.text}</p>
              <a
                href={s.link}
                className={`${s.color} font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all`}
              >
                {s.linkText} <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
