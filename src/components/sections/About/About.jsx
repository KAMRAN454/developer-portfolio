import { useEffect, useState } from "react";
import "./About.css";
import reactLogo from "../../../assets/icons/react.svg";
import djangoLogo from "../../../assets/icons/django.svg";
import capLogo from "../../../assets/icons/graduation-cap.svg";
import projectLogo from "../../../assets/icons/projects.svg";
import Button from "../../common/Button/Button";
import { motion } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";


const About = () => {

    const [count, setCount] = useState(0);

    useEffect(() => {

        let current = 0;

        const interval = setInterval(() => {

            current++;

            setCount(current);

            if (current >= 15) {

                clearInterval(interval);

            }

        }, 100);

        return () => clearInterval(interval);

    }, []);
    return (
        <section className="about" id="about">

            <div className="about-left">

                <span className="section-tag">
                    About Me
                </span>

                <h2>

                    Passionate  <span className="gradient-text">Python Full Stack</span> Developer
                </h2>

                <p>
                    I enjoy building modern, scalable web applications using Python,
                    Django and React. I love solving real-world problems through clean,
                    responsive and user-friendly interfaces.
                </p>
                <div className="about-buttons">

                    <Button
                        onClick={() =>
                            window.open("/Md_Kamran_CV.pdf", "_blank")
                        }
                    >

                         <Download strokeWidth={2.4} />

                        Download Resume

                    </Button>

                    <Button
                        variant="secondary"
                        onClick={() =>
                            document
                                .getElementById("projects")
                                .scrollIntoView({
                                    behavior: "smooth"
                                })
                        }
                    >
                        <span>View My Work</span>
                        <ArrowRight size={18} />
                    </Button>

                </div>

            </div>

            <div className="about-right">
                <motion.div
                    onMouseMove={(e) => {

                        const rect = e.currentTarget.getBoundingClientRect();

                        e.currentTarget.style.setProperty(
                            "--x",
                            `${e.clientX - rect.left}px`
                        );

                        e.currentTarget.style.setProperty(
                            "--y",
                            `${e.clientY - rect.top}px`
                        );

                    }}
                    className="about-card"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 0.6,
                        delay: 0.5,
                    }}
                >
                    <img
                        src={projectLogo}
                        className="about-logo projects-logo"
                        alt="Projects"
                    />
                    <h3>{count}+</h3>
                    <p>Projects Built</p>
                </motion.div>

                <motion.div
                    onMouseMove={(e) => {

                        const rect = e.currentTarget.getBoundingClientRect();

                        e.currentTarget.style.setProperty(
                            "--x",
                            `${e.clientX - rect.left}px`
                        );

                        e.currentTarget.style.setProperty(
                            "--y",
                            `${e.clientY - rect.top}px`
                        );

                    }}
                    className="about-card"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 0.6,
                        delay: 1,
                    }}
                >
                    <img
                        src={capLogo}
                        className="about-logo cap-logo"
                        alt="Graduate"
                    />
                    <h3>2025</h3>
                    <p>B.Tech Graduate</p>
                </motion.div>

                <motion.div
                    onMouseMove={(e) => {

                        const rect = e.currentTarget.getBoundingClientRect();

                        e.currentTarget.style.setProperty(
                            "--x",
                            `${e.clientX - rect.left}px`
                        );

                        e.currentTarget.style.setProperty(
                            "--y",
                            `${e.clientY - rect.top}px`
                        );

                    }}
                    className="about-card"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 0.6,
                        delay: 1.5,
                    }}
                >
                    <img
                        src={reactLogo}
                        className="about-logo react-logo"
                        alt="React"
                    />
                    <h3>React</h3>
                    <p>Frontend</p>
                </motion.div>

                <motion.div
                    onMouseMove={(e) => {

                        const rect = e.currentTarget.getBoundingClientRect();

                        e.currentTarget.style.setProperty(
                            "--x",
                            `${e.clientX - rect.left}px`
                        );

                        e.currentTarget.style.setProperty(
                            "--y",
                            `${e.clientY - rect.top}px`
                        );

                    }}
                    className="about-card"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 0.6,
                        delay: 2,
                    }}
                >
                    <img
                        src={djangoLogo}
                        className="about-logo django-logo"
                        alt="Django"
                    />
                    <h3>Django</h3>
                    <p>Backend</p>
                </motion.div>

            </div>

        </section>
    );
};

export default About;