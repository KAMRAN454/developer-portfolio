import "./Orbit.css";
import SkillIcon from "../SkillIcon/SkillIcon";

const Orbit = ({ skills }) => {
  const radius = 260;

  return (
    <div className="orbit">
      {skills.map((skill, index) => {
        const angle = (360 / skills.length) * index;

        return (
          <div
            key={skill.id}
            className="orbit-node"
            style={{
              transform: `rotate(${angle}deg)`
            }}
          >
            <div
              className="orbit-icon"
              style={{
                transform: `translateY(-${radius}px) rotate(-${angle}deg)`
              }}
            >
              <SkillIcon {...skill} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Orbit;