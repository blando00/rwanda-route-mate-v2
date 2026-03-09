import { Bus } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Bus className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">Kigali<span className="text-secondary">Go</span></span>
            </div>
            <p className="text-background/50 text-sm leading-relaxed">
              Rwanda's smart transport platform. Book tickets, track buses, and travel with confidence.
            </p>
          </div>

          {[
            { title: "Routes", links: ["Kigali - Musanze", "Kigali - Huye", "Kigali - Rubavu", "Kigali - Rusizi"] },
            { title: "Company", links: ["About Us", "Careers", "Press", "Contact"] },
            { title: "Support", links: ["Help Center", "Safety", "Terms", "Privacy"] },
          ].map((col, i) => (
            <div key={i}>
              <h4 className="font-bold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-background/50 hover:text-background transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-background/10 pt-8 text-center">
          <p className="text-sm text-background/40">© 2026 KigaliGo. Made with ❤️ in Rwanda.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
