
import Header from "@/components/layout/Header";
import HeroSection from "@/components/home/HeroSection";
import PopularServices from "@/components/home/PopularServices";
import HowItWorks from "@/components/home/HowItWorks";
import FeaturedProfessionals from "@/components/home/FeaturedProfessionals";
import CommunityStories from "@/components/home/CommunityStories";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <>
      <Header home />
      <main>
        <HeroSection />
        <HowItWorks />
        <PopularServices />
        <CommunityStories />
        <FeaturedProfessionals />
      </main>
      <Footer />
    </>
  );
}
