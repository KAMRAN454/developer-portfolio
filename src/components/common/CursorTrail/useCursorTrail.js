import { useEffect, useRef } from "react";

const useCursorTrail = () => {
    const mouse = useRef({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
    });

    useEffect(() => {

        const handleMouseMove = (e) => {

            mouse.current.x = e.clientX;
            mouse.current.y = e.clientY;

        };

        window.addEventListener("mousemove", handleMouseMove);

        return () => {

            window.removeEventListener("mousemove", handleMouseMove);

        };

    }, []);

    return mouse;

};

export default useCursorTrail;