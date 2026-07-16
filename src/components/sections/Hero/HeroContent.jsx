import { motion } from "framer-motion";
import { portfolio } from "../../../data/portfolio";
import HeroButtons from "./HeroButtons";

const HeroContent = () => {
  return (
    <motion.div
      className="hero-content"
      initial={{ opacity: 0, x: -80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
    >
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
    </motion.div>
  );
};

export default HeroContent;