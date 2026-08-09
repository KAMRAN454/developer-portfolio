import "./Contact.css";

import { contact } from "../../../data/contact";

import {
    FaEnvelope,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaGithub,
    FaLinkedin
} from "react-icons/fa";

import Button from "../../common/Button/Button";

const Contact = () => {
    return (
        <section
            className="contact"
            id="contact"
        >
            <div className="section-header">
                <span className="section-tag">
                    CONTACT
                </span>
                <h2>
                    Let's Work Together
                </h2>
                <p>
                    I'm always open to discussing new opportunities, freelance work and exciting projects.
                </p>
            </div>
            <div className="contact-container">
                <div className="contact-info">
                    <div className="contact-card">
                        <FaEnvelope />
                        <div>
                            <h4>Email</h4>
                            <p>{contact.email}</p>
                        </div>
                    </div>
                    <div className="contact-card">
                        <FaPhoneAlt />
                        <div>
                            <h4>Phone</h4>
                            <p>{contact.phone}</p>
                        </div>
                    </div>
                    <div className="contact-card">
                        <FaMapMarkerAlt />
                        <div>
                            <h4>Location</h4>
                            <p>{contact.location}</p>
                        </div>
                    </div>
                    <div className="social-links">
                        <a
                            href={contact.github}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <FaGithub />
                        </a>
                        <a
                            href={contact.linkedin}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <FaLinkedin />
                        </a>
                    </div>
                </div>
                <form className="contact-form">
                    <input
                        type="text"
                        placeholder="Your Name"
                    />
                    <input
                        type="email"
                        placeholder="Your Email"
                    />
                    <textarea
                        rows="6"
                        placeholder="Your Message"
                    />
                    <Button>
                        Send Message →
                    </Button>
                </form>
            </div>
        </section>
    );
};
export default Contact;