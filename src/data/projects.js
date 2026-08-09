import nook from "../assets/images/projects/nookandnettle.png";
import portfolio from "../assets/images/projects/portfolio.png";
import jobportal from "../assets/images/projects/jobportal.png";
export const projects = [
  {
    id: 1,
    title: "Nook & Nettle",
    subtitle: "Luxury E-Commerce Platform",
    description:
      "A full-stack e-commerce platform featuring authentication, wishlist, cart, Razorpay integration, Shiprocket shipping, order management, and an admin dashboard.",
    image: nook,
    featured: true,
    live: "https://www.nookandnettle.com",
    github: "",
    technologies: [
      "Python",
      "Django",
      "React",
      "MySQL",
      "AWS"
    ]
  },

  {
    id: 2,
    title: "Developer Portfolio",
    subtitle: "Personal Portfolio",
    description:
      "Modern developer portfolio with premium animations, custom cursor, splash effects and responsive design.",
    image: portfolio,
    featured: false,
    live: "",
    github: "",
    technologies: [
      "React",
      "CSS",
      "Framer Motion"
    ]
  },

  {
    id: 3,
    title: "Job Portal",
    subtitle: "Recruitment Platform",
    description:
      "Full-stack job portal with authentication, employer dashboard, job applications and REST APIs.",
    image: jobportal,
    featured: false,
    live: "",
    github: "",
    technologies: [
      "Python",
      "Django",
      "MySQL"
    ]
  }
];