import { useState } from "react";
import { MapPin, Calendar, Users, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const cities = ["Kigali", "Butare (Huye)", "Gisenyi (Rubavu)", "Musanze", "Rwamagana", "Nyagatare", "Rusizi", "Muhanga", "Karongi"];

const RouteSearch = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-card rounded-2xl shadow-[var(--shadow-elevated)] p-2">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full h-12 pl-10 pr-4 rounded-xl bg-muted text-foreground text-sm font-medium focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer"
            >
              <option value="">From where?</option>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-destructive" />
            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full h-12 pl-10 pr-4 rounded-xl bg-muted text-foreground text-sm font-medium focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer"
            >
              <option value="">To where?</option>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="date"
              className="w-full h-12 pl-10 pr-4 rounded-xl bg-muted text-foreground text-sm font-medium focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
            />
          </div>

          <Button size="lg" className="h-12 rounded-xl text-sm font-bold gap-2">
            <Search className="w-4 h-4" />
            Search Buses
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-center gap-6 mt-6">
        {["20+ Agencies", "100+ Routes", "Real-Time GPS"].map((stat) => (
          <span key={stat} className="text-primary-foreground/50 text-sm font-medium">{stat}</span>
        ))}
      </div>
    </div>
  );
};

export default RouteSearch;
