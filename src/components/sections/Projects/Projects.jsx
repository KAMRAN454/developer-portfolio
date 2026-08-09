import "./Projects.css";
import { projects } from "../../../data/projects";
import ProjectCard from "./ProjectCard";

const Projects = () => {
    return (
        <section className="projects" id="projects">

            <div className="section-header">

                <span className="section-tag">
                    Portfolio
                </span>
                <h2>
                    Featured Projects
                </h2>
                <p>
                    A collection of full-stack applications and modern web experiences I've built.
                </p>

            </div>

            <div className="projects-list">

                {projects.map(project => (

                    <ProjectCard
                        key={project.id}
                        project={project}
                    />

                ))}

            </div>

        </section>
    );
};

export default Projects;