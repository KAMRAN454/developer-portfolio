import { useEffect, useRef, useState } from "react"; import "./CustomCursor.css";
import cursor from "./cursor.svg";


const CustomCursor = () => {

    const cursorRef = useRef(null);
    const [hover, setHover] = useState(false);
    const [clicked, setClicked] = useState(false);

    const mouse = useRef({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
    });

    const position = useRef({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
    });

    useEffect(() => {
        const handleDown = () => setClicked(true);
        const handleUp = () => setClicked(false);

        window.addEventListener("mousedown", handleDown);
        window.addEventListener("mouseup", handleUp);

        const move = (e) => {

            mouse.current.x = e.clientX;

            mouse.current.y = e.clientY;

        };

        window.addEventListener("mousemove", move);
        const hoverTargets = document.querySelectorAll(
            "button,a,.skill-icon,.project-card"
        );

        hoverTargets.forEach((item) => {

            item.addEventListener("mouseenter", () => {
                setHover(true);
            });

            item.addEventListener("mouseleave", () => {
                setHover(false);
            });

        });

        let animationFrame;

        const animate = () => {

            position.current.x += (mouse.current.x - position.current.x) * 0.18;

            position.current.y += (mouse.current.y - position.current.y) * 0.18;

            cursorRef.current.style.transform =
                `translate(${position.current.x - 4}px, ${position.current.y - 4}px)
 scale(${clicked ? 0.9 : hover ? 1.25 : 1})`;
            animationFrame = requestAnimationFrame(animate);

        };

        animate();

        return () => {

            window.removeEventListener("mousemove", move);

            window.removeEventListener("mousedown", handleDown);

            window.removeEventListener("mouseup", handleUp);

            cancelAnimationFrame(animationFrame);

        };

    }, [hover, clicked]);

    return (
        <div
            ref={cursorRef}
            className={`custom-cursor ${hover ? "cursor-hover" : ""}`}
        >
            <img
                src={cursor}
                alt="cursor"
            />
        </div>
    );
};

export default CustomCursor;