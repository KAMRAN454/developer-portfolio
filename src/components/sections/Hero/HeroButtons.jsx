import { motion } from "framer-motion";
import Button from "../../common/Button/Button";
import { portfolio } from "../../../data/portfolio";

const HeroButtons = () => {
  return (
    <motion.div
      className="hero-buttons"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.5,
        duration: 0.7,
      }}
    >
      <Button>
        {portfolio.buttons.primary}
      </Button>

      <Button variant="secondary">
        {portfolio.buttons.secondary}
      </Button>
    </motion.div>
  );
};

export default HeroButtons;