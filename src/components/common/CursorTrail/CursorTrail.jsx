import { useEffect, useRef } from "react";
import "./CursorTrail.css";

import useCursorTrail from "./useCursorTrail";
import { createGradient } from "./gradient";
import { renderRibbon } from "./ribbonRenderer";
import config from "./config";

const CursorTrail = () => {
  const canvasRef = useRef(null);

  const mouse = useCursorTrail();

  const points = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();

    window.addEventListener("resize", resize);

    const animate = () => {

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      points.current.unshift({
        x: mouse.current.x,
        y: mouse.current.y
      });

      if (points.current.length > config.trailLength) {
        points.current.pop();
      }

      const gradient = createGradient(ctx, canvas.width);

      renderRibbon(
        ctx,
        points.current,
        gradient
      );

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
    };

  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="cursor-trail"
    />
  );
};

export default CursorTrail;