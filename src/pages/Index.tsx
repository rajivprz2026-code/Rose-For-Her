import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingHeart from "@/components/LoadingHeart";
import FallingPetals from "@/components/FallingPetals";
import HeroSection from "@/components/HeroSection";
import BloomingRose from "@/components/BloomingRose";
import PickARose from "@/components/PickARose";
import WaterTheRose from "@/components/WaterTheRose";
import MusicPlayer from "@/components/MusicPlayer";
import Footer from "@/components/Footer";

interface RoseSelection {
  color: string;
  name: string;
}

const Index = () => {
  const [loading, setLoading] = useState(true);
  const [selectedRose, setSelectedRose] = useState<RoseSelection | null>(null);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  const handleRosePicked = useCallback((color: string, name: string) => {
    setSelectedRose({ color, name });
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingHeart onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      {!loading && (
        <>
          <FallingPetals />
          <main className="relative">
            <HeroSection />
            <BloomingRose />
            <div id="pick">
              <PickARose onRosePicked={handleRosePicked} />
            </div>
            <div id="water">
              <WaterTheRose roseColor={selectedRose?.color} roseName={selectedRose?.name} />
            </div>
            <Footer />
          </main >
        </>
      )}
    </>
  );
};

export default Index;
