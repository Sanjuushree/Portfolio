import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-border bg-background">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-foreground">Sanjushree R</span>
          <span>— AI &amp; Data Science Portfolio</span>
        </div>
        <div className="flex items-center gap-1">
          Built with <Heart className="w-3.5 h-3.5 text-primary fill-primary mx-1" /> for Thiranex Internship
        </div>
        <div>Trichy, Tamil Nadu · 2025</div>
      </div>
    </footer>
  );
}
