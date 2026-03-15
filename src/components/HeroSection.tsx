import Particles from "./Particles";
import heroBg from "@/assets/hero-bg.jpg";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-start justify-center pt-32 overflow-hidden">
      {/* Video bg */}
      <div className="absolute inset-0 z-0">
        <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-40" poster={heroBg}>
          <source src="/assets/minecraft-bg.mp4" type="video/mp4" />
        </video>
        <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" style={{ zIndex: -1 }} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
      </div>

      <Particles />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="reveal-element inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          Premium Hosting in India 🇮🇳
        </div>

        <h1 className="reveal-element text-5xl md:text-8xl font-bold tracking-tight mb-6 leading-[1.1]">
          Fast <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">•</span> Secure{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">•</span> Affordable
        </h1>

        <p className="reveal-element text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          The best high-performance gaming server hosting in India. Experience ultra-low latency, 99.95% uptime, and 1Gbps uplink on our Mumbai, Singapore, and Germany nodes.
        </p>

        <div className="reveal-element flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#pricing"
            className="group relative px-8 py-4 bg-primary text-primary-foreground font-bold rounded-xl overflow-hidden transition-all hover:scale-105 active:scale-95"
          >
            <span className="relative z-10">Explore Plans</span>
            <div className="absolute inset-0 bg-foreground translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>
          <a
            href="https://discord.com/users/1329019785052160032"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-muted/30 border border-border hover:bg-muted/50 font-bold rounded-xl transition-all"
          >
            Enquire Now
          </a>
        </div>
      </div>
    </section>
  );
}
