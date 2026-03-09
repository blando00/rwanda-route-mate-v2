import { motion } from "framer-motion";
import { Star, Bus } from "lucide-react";

const agencies = [
  { name: "Volcano Express", routes: 18, rating: 4.7, color: "bg-primary" },
  { name: "Virunga Express", routes: 14, rating: 4.5, color: "bg-accent" },
  { name: "Horizon Express", routes: 22, rating: 4.6, color: "bg-secondary" },
  { name: "Stella Express", routes: 10, rating: 4.3, color: "bg-destructive" },
  { name: "Ritco Express", routes: 16, rating: 4.4, color: "bg-primary" },
  { name: "Yahoo Car Express", routes: 12, rating: 4.2, color: "bg-accent" },
];

const Agencies = () => {
  return (
    <section id="agencies" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-semibold text-secondary uppercase tracking-wider">Transport Partners</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mt-2">Trusted Agencies</h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">We partner with Rwanda's top transport operators to bring you safe, reliable, and comfortable journeys.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {agencies.map((agency, i) => (
            <motion.div
              key={i}
              className="bg-card rounded-xl border border-border p-5 text-center hover:shadow-[var(--shadow-card)] transition-all duration-300 cursor-pointer group"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <div className={`w-12 h-12 rounded-xl ${agency.color} mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <Bus className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-sm font-bold text-foreground mb-1 leading-tight">{agency.name}</h3>
              <p className="text-xs text-muted-foreground mb-2">{agency.routes} routes</p>
              <div className="flex items-center justify-center gap-1">
                <Star className="w-3 h-3 text-secondary fill-secondary" />
                <span className="text-xs font-semibold text-foreground">{agency.rating}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Agencies;
