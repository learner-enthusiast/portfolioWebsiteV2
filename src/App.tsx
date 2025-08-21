import "./App.css";
import SolarSystemFooter from "./components/common/Footer";
import Header from "./components/common/Header";
import HeroSection from "./components/common/HeroSection";
import Skills from "./components/common/Skills";
import FeaturedProjects from "./pages/FeaturedProjects";

function App() {
  return (
    <>
      <div className="min-h-screen bg-[#000204] px-6 text-white sm:p-0">
        <Header />
        <HeroSection />
        <Skills />
        <FeaturedProjects />
        <SolarSystemFooter />
      </div>
    </>
  );
}

export default App;
