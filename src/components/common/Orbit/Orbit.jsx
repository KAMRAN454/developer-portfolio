import "./Orbit.css";

const Orbit = ({ size, duration, children }) => {
  return (
    <div
      className="orbit"
      style={{
        width: size,
        height: size,
        animationDuration: duration,
      }}
    >
      {children}
    </div>
  );
};

export default Orbit;