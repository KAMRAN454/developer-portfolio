import Button from "../../common/Button/Button";
import { portfolio } from "../../../data/portfolio";

const HeroButtons = () => {
  return (
    <div className="hero-buttons">

      <Button>
        {portfolio.buttons.primary}
      </Button>

      <Button variant="secondary">
        {portfolio.buttons.secondary}
      </Button>

    </div>
  );
};

export default HeroButtons;