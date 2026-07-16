import HeroButtons from "./HeroButtons";

const HeroContent = () => {
  return (
    <div className="hero-content">

      <p className="hero-small">
        👋 Hello, I'm
      </p>

      <h1 className="hero-title">
        MD KAMRAN
      </h1>

      <h2 className="hero-subtitle">
        Python Full Stack Developer
      </h2>

      <p className="hero-description">
        Building scalable web applications using Django,
        React and modern web technologies.
      </p>

      <HeroButtons />

    </div>
  );
};

export default HeroContent;