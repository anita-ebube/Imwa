import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Mission from "./components/Mission";
import ImpactStats from "./components/ImpactStats";
import Projects from "./components/Projects";
import Founder from "./components/Founder";
import Testimonies from "./components/Testimonies";
import Gallery from "./components/Gallery";
import Timeline from "./components/Timeline";
import Donate from "./components/Donate";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Mission />
      <ImpactStats />
      <Projects />
      <Founder />
      <Testimonies />
      <Gallery />
      <Timeline />
      <Donate />
      <Contact />
      <Footer />
    </div>
  );
}
