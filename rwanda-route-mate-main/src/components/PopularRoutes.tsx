import { motion } from "framer-motion";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const routes = [
  { from: "Kigali", to: "Musanze", duration: "2h 30m", price: "3,500 RWF", departures: "Every 30min", agencies: 5 },
  { from: "Kigali", to: "Butare (Huye)", duration: "2h 45m", price: "3,200 RWF", departures: "Every 45min", agencies: 4 },
  { from: "Kigali", to: "Gisenyi (Rubavu)", duration: "3h 15m", price: "4,500 RWF", departures: "Every 1hr", agencies: 3 },
  { from: "Kigali", to: "Rwamagana", duration: "1h", price: "1,500 RWF", departures: "Every 20min", agencies: 6 },
  { from: "Kigali", to: "Rusizi", duration: "5h", price: "6,000 RWF", departures: "Every 2hr", agencies: 2 },
  { from: "Kigali", to: "Nyagatare", duration: "3h", price: "4,000 RWF", departures: "Every 1hr", agencies: 3 },
];

const PopularRoutes = () => {
  return (
    <section id="routes" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-semibold text-secondary uppercase tracking-wider">Popular Routes</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mt-2">Most Traveled Routes</h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Find the best bus connections across Rwanda with competitive prices and frequent departures.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {routes.map((route, i) => (
            <motion.div
              key={i}
              className="group bg-card rounded-xl border border-border p-5 hover:shadow-[var(--shadow-card)] transition-all duration-300 hover:border-primary/20 cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-2 text-foreground font-bold">
                  <MapPin className="w-4 h-4 text-primary" />
                  {route.from}
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground" />
                <div className="flex items-center gap-2 text-foreground font-bold">
                  <MapPin className="w-4 h-4 text-destructive" />
                  {route.to}
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{route.duration}</span>
                <span>{route.departures}</span>
                <span>{route.agencies} agencies</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-lg font-extrabold text-primary">{route.price}</span>
                <Button size="sm" variant="outline" className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Book Now
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularRoutes;
