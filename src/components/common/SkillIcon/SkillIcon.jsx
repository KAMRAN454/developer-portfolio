import "./SkillIcon.css";

const SkillIcon = ({ icon: Icon, color, name, className }) => {
  return (
    <div
      className={`skill-icon ${className}`}
      title={name}
    >
      <Icon size={30} color={color} />
    </div>
  );
};

export default SkillIcon;