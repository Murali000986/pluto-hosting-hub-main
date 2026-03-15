

export default function Footer() {
  return (
    <footer className="py-20 border-t border-border/30">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-6 hover:opacity-80 transition-opacity">
              <img src="/logo.png" alt="PlutoCloud Logo" className="w-8 h-8 object-contain" />
              <span className="text-xl font-bold tracking-tighter uppercase text-primary">
                Pluto Cloud
              </span>
            </a>
            <p className="text-muted-foreground max-w-sm leading-relaxed">
              High-frequency hosting for gamers, by gamers. Providing stable servers in India and beyond since inception.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-muted-foreground text-sm">
              <li><a href="#pricing" className="hover:text-primary transition-colors">GAME Hosting</a></li>
              <li><a href="#pricing" className="hover:text-primary transition-colors">BOT Hosting</a></li>
              <li><a href="#pricing" className="hover:text-primary transition-colors">VPS Hosting</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Links</h4>
            <ul className="space-y-4 text-muted-foreground text-sm">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#pricing" className="hover:text-primary transition-colors">Plans</a></li>
              <li><a href="https://panel.plutocloud.online" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">GamePanel</a></li>
              <li><a href="https://status.plutocloud.online" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Server Status</a></li>
              <li><a href="https://discord.com/users/990973427110273074" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">24/7 Contact Support</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-border/30 text-muted-foreground text-sm">
          <p>© 2026 Pluto Cloud Hosting. All rights reserved.</p>

        </div>
      </div>
    </footer>
  );
}
