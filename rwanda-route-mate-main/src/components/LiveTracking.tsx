import { motion } from "framer-motion";
import { Navigation, Clock, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";

const LiveTracking = () => {
  return (
    <section id="tracking" className="py-20 bg-primary text-primary-foreground overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold text-secondary uppercase tracking-wider">Real-Time GPS</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-6">Track Your Bus Live</h2>
            <p className="text-primary-foreground/70 text-lg mb-8 max-w-md">
              Know exactly where your bus is and when it'll arrive. No more guessing at the station.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { icon: Navigation, text: "Real-time GPS location on map" },
                { icon: Clock, text: "Accurate estimated arrival times" },
                { icon: Wifi, text: "Live updates every 10 seconds" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-secondary" />
                  </div>
                  <span className="font-medium text-primary-foreground/80">{item.text}</span>
                </div>
              ))}
            </div>

            <Button variant="hero" size="lg">
              Try Live Tracking
            </Button>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {/* Mock map UI */}
            <div className="bg-primary-foreground/5 rounded-2xl border border-primary-foreground/10 p-6 backdrop-blur-sm">
              <div className="aspect-[4/3] rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 flex items-center justify-center relative overflow-hidden">
                {/* Grid pattern */}
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: `linear-gradient(hsl(var(--primary-foreground) / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary-foreground) / 0.1) 1px, transparent 1px)`,
                  backgroundSize: '40px 40px'
                }} />
                
                {/* Animated bus dot */}
                <motion.div
                  className="w-4 h-4 rounded-full bg-secondary shadow-lg shadow-secondary/50"
                  animate={{ x: [0, 60, 120, 80, 40], y: [0, -30, 10, 50, 20] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Route line */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
                  <path d="M 80 200 Q 150 100 200 150 Q 250 200 320 100" fill="none" stroke="hsl(var(--secondary))" strokeWidth="2" strokeDasharray="8 4" opacity="0.5" />
                </svg>

                <div className="absolute bottom-4 left-4 bg-primary/80 backdrop-blur-sm rounded-lg px-3 py-2 text-xs">
                  <p className="font-bold text-primary-foreground">Volcano Express #42</p>
                  <p className="text-primary-foreground/60">Kigali → Musanze • ETA: 45 min</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LiveTracking;
