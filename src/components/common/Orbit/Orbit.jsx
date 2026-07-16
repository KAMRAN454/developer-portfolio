import "./Orbit.css";
const Orbit = ({
    radius,
    duration,
    delay = 0,
    children
}) => {
    return (
        <div
            className="orbit"
            style={{
                width: radius,
                height: radius,
                animationDuration: duration,
                animationDelay: delay
            }}
        >
            <div className="orbit-item">
                {children}
            </div>
        </div>
    );
};
export default Orbit;