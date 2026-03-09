import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PopularRoutes from "@/components/PopularRoutes";
import LiveTracking from "@/components/LiveTracking";
import Agencies from "@/components/Agencies";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <PopularRoutes />
      <LiveTracking />
      <Agencies />
      <HowItWorks />
      <Footer />
    </div>
  );
};

export default Index;
