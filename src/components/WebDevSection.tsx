import { Layout, ShoppingBag, Hash, Building2 } from "lucide-react";

const cards = [
  { icon: Layout, title: "Portfolios", text: "Fast, SEO-optimized personal websites for professionals and creators." },
  { icon: ShoppingBag, title: "E-Commerce", text: "Scalable online stores with secure payment integration and management." },
  { icon: Hash, title: "Discord Dashboards", text: "Custom web interfaces to manage your Discord bots and community data." },
  { icon: Building2, title: "Corporate Sites", text: "Professional, high-conversion landing pages for your business or startup." },
];

const stack = ["React", "Node.js", "TypeScript", "Tailwind", "MongoDB"];

export default function WebDevSection() {
  return (
    <section id="webdev" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="reveal-element text-4xl md:text-6xl font-bold mb-6">
            Web Development <span className="text-primary">India</span>
          </h2>
          <p className="reveal-element text-muted-foreground text-lg">
            Expert web development in India. From high-conversion portfolios to complex Discord dashboards and e-commerce applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {cards.map((c) => (
            <div key={c.title} className="reveal-element p-10 rounded-3xl glass-card hover:border-primary/30 transition-all group">
              <c.icon className="w-12 h-12 text-primary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold mb-4">{c.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>

        <div className="reveal-element flex flex-wrap justify-center gap-8 opacity-50 hover:opacity-100 transition-all duration-700">
          {stack.map((s) => (
            <span key={s} className="text-xl font-bold">{s}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
