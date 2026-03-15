import { useEffect, useState } from "react";
import { Menu, MessageSquare, X } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Plans", href: "#pricing" },
  { label: "GamePanel", href: "https://panel.plutocloud.online" },
  { label: "Status", href: "https://status.plutocloud.online" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2">
          <img 
            src="/logo.png" 
            alt="PlutoCloud Logo" 
            className="w-10 h-10 object-contain drop-shadow-[0_0_10px_hsla(var(--cyan-glow)/0.5)]"
          />
          <span className="text-xl font-bold tracking-tighter uppercase text-primary">
            Pluto Cloud
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          {links.map((l) => (
            <a 
              key={l.href} 
              href={l.href} 
              target={l.href.startsWith("http") && !l.href.includes("web.plutocloud") ? "_blank" : undefined}
              rel={l.href.startsWith("http") && !l.href.includes("web.plutocloud") ? "noopener noreferrer" : undefined}
              className="hover:text-primary transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-t border-border px-6 pb-6 space-y-4">
          {links.map((l) => (
            <a 
              key={l.href} 
              href={l.href} 
              onClick={() => setOpen(false)} 
              target={l.href.startsWith("http") && !l.href.includes("web.plutocloud") ? "_blank" : undefined}
              rel={l.href.startsWith("http") && !l.href.includes("web.plutocloud") ? "noopener noreferrer" : undefined}
              className="block py-2 text-muted-foreground hover:text-primary transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
