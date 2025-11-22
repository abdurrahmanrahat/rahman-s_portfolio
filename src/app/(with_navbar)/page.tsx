import AboutMe from "./_components/AboutMe/AboutMe";
import Contact from "./_components/Contact/Contact";
import Experiences from "./_components/Experiences/Experiences";
import HeroBanner from "./_components/HeroBanner/HeroBanner";
import Projects from "./_components/Projects/Projects";

const HomePage = async () => {
  return (
    <div>
      <HeroBanner />
      <AboutMe />
      <Projects />
      <Experiences />
      <Contact />
    </div>
  );
};

export default HomePage;
