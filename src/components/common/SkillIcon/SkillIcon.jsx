import "./SkillIcon.css";

const SkillIcon = ({ Icon, name, color, style }) => {
  return (
    <div
      className="skill-icon"
      style={style}
      title={name}
    >
      <Icon
        size={32}
        color={color}
      />
    </div>
  );
};

export default SkillIcon;