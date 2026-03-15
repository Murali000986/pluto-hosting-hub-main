import { MessageSquare } from "lucide-react";

export default function DiscordFloat() {
  return (
    <a
      href="https://discord.gg/ZDHQRDaFrk"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-discord rounded-2xl flex items-center justify-center shadow-[0_10px_30px_hsla(var(--discord)/0.4)] hover:scale-110 active:scale-95 transition-all group"
    >
      <MessageSquare className="w-8 h-8 text-foreground group-hover:rotate-12 transition-transform" />
      <span className="absolute right-full mr-4 px-4 py-2 bg-background text-foreground text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-border">
        Join Community
      </span>
    </a>
  );
}
