import { skills } from "../../../data/skills";
import "./Skills.css";
const Skills = () => {
    return (
        <section className="skills" id="skills">
            <div className="section-header">
                <span className="section-tag">
                    MY SKILLS
                </span>
                <h2>
                    Technologies I Use
                </h2>
                <p>
                    Building modern, scalable and production-ready web applications.
                </p>
            </div>
            <div className="skills-grid">

                {skills.map((skill) => {

                    const Icon = skill.icon;

                    return (

                        <div
                            key={skill.id}
                            className="skill-card"
                            style={{
                                "--glow": skill.color,
                            }}
                        >
                            <div className="skill-icon">
                                {skill.image ? (
                                    <img
                                        src={skill.image}
                                        alt={skill.name}
                                        className="skill-svg"
                                    />
                                ) : Icon ? (
                                    <Icon />
                                ) : null}
                            </div>

                            <h3>{skill.name}</h3>

                        </div>

                    );

                })}

            </div>
        </section>
    );
};
export default Skills;