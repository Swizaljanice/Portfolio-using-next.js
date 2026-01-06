import Header from "./components/Header";
import HomeSection from "./components/HomeSection";
import TechStackSection from "./components/TechStackSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";


export default function Home() {
  return (
    <div className="bg-pinkSoft pt-24">
      <Header />

      <HomeSection />
      <TechStackSection />
      <ProjectsSection />
      <ContactSection />

      <Footer />
    </div>
  );
}
