import { portfolio } from "../../../data/portfolio";
import HeroButtons from "./HeroButtons";

const HeroContent = () => {
  return (
    <div className="hero-content">

      <span className="hero-small">
        👋 Hello, I'm
      </span>

      <h1 className="hero-title">
        {portfolio.personal.name}
      </h1>

      <h2 className="hero-subtitle">
        {portfolio.personal.role}
      </h2>

      <p className="hero-description">
        {portfolio.personal.tagline}
      </p>

      <HeroButtons />

    </div>
  );
};

export default HeroContent;