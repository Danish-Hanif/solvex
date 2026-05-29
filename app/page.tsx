import HeroSection from "@/components/hero/HeroSection";
import FeaturesBar from "@/components/features/FeaturesBar";
import NewArrivals from "@/components/products/NewArrivals";
import CollectionBanner from "@/components/collection/CollectionBanner";
import BrandLogos from "@/components/brands/BrandLogos";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f6f3ef] text-zinc-950">
      <main>
        <HeroSection />
        <FeaturesBar />
        <NewArrivals />
        <CollectionBanner />
        <BrandLogos />
      </main>
      <Footer />
    </div>
  );
}
