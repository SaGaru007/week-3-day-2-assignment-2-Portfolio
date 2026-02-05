import Navbar from "./components/navbar";
import Hero from "./components/hero";
import About from "./components/about";
import Education from "./components/Education";
import ExperienceProjects from "./components/ExperienceProjects";
import Skills from "./components/skills";
import Certifications from "./components/Certifications";
import Contact from "./components/contact";
import Footer from "./components/footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Education />
      <ExperienceProjects />
      <Skills />
      <Certifications />
      <Contact />
      <Footer />
    </>
  );
}
