import "./SkillIcon.css";

const SkillIcon = ({ Icon, name, style }) => {
  return (
    <div
      className="skill-icon"
      style={style}
      title={name}
    >
      <Icon size={32}/>
    </div>
  );
};

export default SkillIcon;