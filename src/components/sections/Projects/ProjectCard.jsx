import "./Projects.css";
import Button from "../../common/Button/Button";

const ProjectCard = ({ project }) => {
    return (
        <article
            className={`project-card ${project.featured ? "featured" : ""}`}
            onMouseMove={handleMove}
        >
            <div className={`project-image ${project.featured ? "featured-image" : ""}`}>
                {project.featured && (
                    <span className="featured-badge">
                        ★ Featured Project
                    </span>
                )}
                <div className="browser-window">
                    <div className="browser-top">
                        <div className="browser-buttons">
                            <span className="red"></span>
                            <span className="yellow"></span>
                            <span className="green"></span>
                        </div>
                    </div>
                    <img
                        src={project.image}
                        alt={project.title}
                        className="project-preview"
                    />
                </div>
            </div>

            <div className={`project-content ${project.featured ? "featured-content" : ""}`}>

                <h3>{project.title}</h3>
                <h4>{project.subtitle}</h4>
                <p>{project.description}</p>
                <div className="tech-stack">

                    {project.technologies.map((tech) => (

                        <span key={tech}>
                            {tech}
                        </span>

                    ))}

                </div>

                <div className="project-buttons">

                    <Button>
                        Live Demo
                    </Button>
                    <Button variant="secondary">
                        GitHub
                    </Button>

                </div>

            </div>

        </article>
    );
};
const handleMove = (e) => {

    const rect = e.currentTarget.getBoundingClientRect();

    e.currentTarget.style.setProperty(
        "--x",
        `${e.clientX - rect.left}px`
    );

    e.currentTarget.style.setProperty(
        "--y",
        `${e.clientY - rect.top}px`
    );

};

export default ProjectCard;