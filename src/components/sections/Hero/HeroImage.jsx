import { motion } from "framer-motion";
import profile from "../../../assets/images/profile/profile.png";
import { skills } from "../../../data/skills";
import Orbit from "../../common/Orbit/Orbit";

const HeroImage = () => {
  return (
    <motion.div
      className="hero-image"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.8,
        delay: 0.2
      }}
    >
      <div className="image-ring"></div>

      <img
        src={profile}
        alt="Md Kamran"
        className="profile-image"
      />

      <Orbit skills={skills} />
    </motion.div>
  );
};

export default HeroImage;