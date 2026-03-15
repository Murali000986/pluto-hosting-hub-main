import { MessageSquare } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="p-12 md:p-20 rounded-[40px] bg-gradient-to-br from-primary to-secondary text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
          <h2 className="reveal-element text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
            Ready to start your Project?
          </h2>
          <p className="reveal-element text-primary-foreground/70 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Get a free consultation and custom quote for your digital project. We're available 24/7 on Discord.
          </p>
          <a
            href="https://discord.gg/ZDHQRDaFrk"
            className="reveal-element inline-flex items-center gap-3 px-10 py-5 bg-background text-foreground font-bold rounded-2xl hover:scale-105 transition-all shadow-2xl"
          >
            <MessageSquare /> Contact on Discord
          </a>
        </div>
      </div>
    </section>
  );
}
