import Background from "../components/sections/Background/Background";
import CursorGlow from "../components/common/CursorGlow/CursorGlow";
import Navbar from "../components/layout/Navbar/Navbar";
import Hero from "../components/sections/Hero/Hero";
import CustomCursor from "../components/common/CustomCursor/CustomCursor";
import SplashCursor from "../components/SplashCursor";
import Projects from "../components/sections/Projects/Projects";
import About from "../components/sections/About/About";
import Skills from "../components/sections/Skills/Skills";
import Timeline from "../components/sections/Timeline/Timeline";
import Contact from "../components/sections/Contact/Contact";

const Home = () => {
  return (
    <>
      <Background />
      <CursorGlow />
      <SplashCursor />
      <CustomCursor />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Timeline />
      <Projects />
      <Contact />
    </>
  );
};

export default Home;