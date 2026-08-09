import { useEffect, useState } from "react";
import "./CursorGlow.css";

const CursorGlow = () => {
  const [position, setPosition] = useState({
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
  });

  useEffect(() => {
    let animationFrame;

    const handleMouseMove = (e) => {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(() => {
        setPosition({
          x: e.clientX,
          y: e.clientY,
        });
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div
      className="cursor-glow"
      style={{
        transform: `translate(${position.x - 200}px, ${position.y - 200}px)`,
      }}
    />
  );
};

export default CursorGlow;