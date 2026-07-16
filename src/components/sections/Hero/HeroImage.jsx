import { motion } from "framer-motion";
import profile from "../../../assets/images/profile/profile.png";

const HeroImage = () => {
  return (
    <motion.div
      className="hero-image"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        delay: 0.2,
        duration: 0.8,
        ease: "easeOut",
      }}
    >
      <div className="image-ring"></div>

      <img
        src={profile}
        alt="Md Kamran"
        className="profile-image"
      />
    </motion.div>
  );
};

export default HeroImage;