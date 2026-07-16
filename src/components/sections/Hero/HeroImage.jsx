import profile from "../../../assets/images/profile/profile.png";
import SkillIcon from "../../common/SkillIcon/SkillIcon";
import { skills } from "../../../data/skills";

const positions = [
  { top: "-35px", left: "50%" },
  { top: "20%", right: "-35px" },
  { bottom: "20%", right: "-35px" },
  { bottom: "-35px", left: "50%" },
  { bottom: "20%", left: "-35px" },
  { top: "20%", left: "-35px" },
];

const HeroImage = () => {
  return (
    <div className="hero-image">

      <div className="image-ring"></div>

      <img
        src={profile}
        alt="Md Kamran"
        className="profile-image"
      />

      {skills.map((skill, index) => (
        <SkillIcon
          key={skill.id}
          Icon={skill.icon}
          name={skill.name}
          color={skill.color}
          style={positions[index]}
        />
      ))}

    </div>
  );
};

export default HeroImage;