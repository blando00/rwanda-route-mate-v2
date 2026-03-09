import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Bus } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <Bus className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">Kigali<span className="text-secondary">Go</span></span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          <a href="#routes" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Routes</a>
          <a href="#agencies" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Agencies</a>
          <a href="#tracking" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Live Tracking</a>
          <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">How It Works</a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm">Sign In</Button>
          <Button size="sm">Book Now</Button>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-foreground">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background border-b border-border px-4 py-4 space-y-3">
          <a href="#routes" className="block text-sm font-medium text-muted-foreground">Routes</a>
          <a href="#agencies" className="block text-sm font-medium text-muted-foreground">Agencies</a>
          <a href="#tracking" className="block text-sm font-medium text-muted-foreground">Live Tracking</a>
          <a href="#how-it-works" className="block text-sm font-medium text-muted-foreground">How It Works</a>
          <div className="flex gap-2 pt-2">
            <Button variant="ghost" size="sm" className="flex-1">Sign In</Button>
            <Button size="sm" className="flex-1">Book Now</Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
