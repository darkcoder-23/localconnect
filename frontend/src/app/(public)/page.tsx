
import HeroSection from "@/components/home/HeroSection";
import PopularServices from "@/components/home/PopularServices";
import HowItWorks from "@/components/home/HowItWorks";
import BrokerBanner from "@/components/home/BrokerBanner";
import FeaturedProfessionals from "@/components/home/FeaturedProfessionals";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <PopularServices />
      <HowItWorks />
      <BrokerBanner />
      <FeaturedProfessionals />
    </main>
  );
}
