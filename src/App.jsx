import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import TechStack from "./components/TechStack";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero/>
      <TechStack/>
      <About/>
      <Skills/>
      <Projects/>
      <Contact/>
      <Footer/>
      
      {/* Other sections will go here */}
    </>
  );
}

export default App;