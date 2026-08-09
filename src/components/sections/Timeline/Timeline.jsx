import { motion } from "framer-motion";
import { timeline } from "../../../data/timeline";
import "./Timeline.css";
const Timeline = () => {
    return (
        <section
            className="timeline"
            id="timeline"
        >
            <div className="section-header">
                <span className="section-tag">
                    MY JOURNEY
                </span>
                <h2>
                    My Career Timeline
                </h2>
                <p>
                    A journey of continuous learning, building and improving.
                </p>
            </div>
            <div className="timeline-container">
                {
                    timeline.map((item, index) => (
                        <motion.div
                            key={item.id}
                            className="timeline-item"
                            initial={{
                                opacity: 0,
                                x: index % 2 === 0 ? -80 : 80
                            }}
                            whileInView={{
                                opacity: 1,
                                x: 0
                            }}
                            viewport={{
                                once: true
                            }}
                            transition={{
                                duration: .7,
                                delay: index * .25
                            }}
                        >
                            <div className="timeline-dot"></div>
                            <div className="timeline-card">
                                <span className="timeline-year">
                                    {item.year}
                                </span>
                                <h3>
                                    {item.title}
                                </h3>
                                <h4>
                                    {item.subtitle}
                                </h4>
                                <p>
                                    {item.description}
                                </p>
                            </div>
                        </motion.div>
                    ))
                }
            </div>
        </section>
    );
};
export default Timeline;