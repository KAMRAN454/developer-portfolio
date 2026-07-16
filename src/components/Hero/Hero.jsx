import "./Hero.css";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import ScrollIndicator from "./ScrollIndicator";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <HeroContent />
        <HeroImage />
      </div>

      <ScrollIndicator />
    </section>
  );
};

export default Hero;