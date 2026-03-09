import { motion } from "framer-motion";
import { Search, CreditCard, MapPin, CheckCircle } from "lucide-react";

const steps = [
  { icon: Search, title: "Search Route", desc: "Enter your origin, destination, and travel date to find available buses." },
  { icon: MapPin, title: "Choose Bus", desc: "Compare agencies, prices, and departure times. Pick your seat." },
  { icon: CreditCard, title: "Pay Securely", desc: "Pay via Mobile Money (MTN, Airtel) or card. Get instant confirmation." },
  { icon: CheckCircle, title: "Travel", desc: "Track your bus in real-time and board with your digital ticket." },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-semibold text-secondary uppercase tracking-wider">Simple Process</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mt-2">How It Works</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="text-center relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 mx-auto mb-4 flex items-center justify-center">
                <step.icon className="w-7 h-7 text-primary" />
              </div>
              <span className="text-xs font-bold text-secondary mb-1 block">Step {i + 1}</span>
              <h3 className="text-base font-bold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
