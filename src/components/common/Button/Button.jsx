import "./Button.css";

const Button = ({
  children,
  variant = "primary",
  onClick
}) => {
  return (
    <button
      onClick={onClick} className={`btn ${variant}`}>
      <span>{children}</span>
    </button>
  );
};

export default Button;