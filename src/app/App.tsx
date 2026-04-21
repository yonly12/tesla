import { NavBar } from "./components/NavBar";
import { HeroSection } from "./components/HeroSection";
import { ModelsSection } from "./components/ModelsSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { TextMarquee } from "./components/TextMarquee";
import { SpotlightSection } from "./components/SpotlightSection";
import { TiltCardsSection } from "./components/TiltCardsSection";
import { HorizontalGallery } from "./components/HorizontalGallery";
import { MorphingTextSection } from "./components/MorphingTextSection";
import { ParallaxDepthSection } from "./components/ParallaxDepthSection";
import { FooterSection } from "./components/FooterSection";
import { SmoothCursor } from "./components/SmoothCursor";

export default function App() {
  return (
    <div className="bg-black" style={{ cursor: "none" }}>
      <SmoothCursor />
      <NavBar />
      <HeroSection />
      <TextMarquee />
      <ModelsSection />
      <FeaturesSection />
      <SpotlightSection />
      <TiltCardsSection />
      <HorizontalGallery />
      <MorphingTextSection />
      <ParallaxDepthSection />
      <FooterSection />
    </div>
  );
}
