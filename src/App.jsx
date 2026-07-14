import { useState, useEffect } from "react";
import Loader from "./components/Loader";
import ScrollProgress from "./components/ScrollProgress";
import CursorGlow from "./components/CursorGlow";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Sections
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Certificates from "./sections/Certificates";
import Contact from "./sections/Contact";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Lock scroll during loading state
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isLoading]);

  return (
    <>
      {/* Premium Loading Preloader */}
      <Loader isLoading={isLoading} finishLoading={() => setIsLoading(false)} />

      {!isLoading && (
        <div className="relative min-h-screen bg-primary selection:bg-accentPurple selection:text-white overflow-hidden">
          
          {/* Scroll progress indicator at top */}
          <ScrollProgress />

          {/* Mouse Glow Follower aura */}
          <CursorGlow />

          {/* Floating background noise/grid details */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(139,92,246,0.08),rgba(255,255,255,0))]" />

          {/* Navbar Header */}
          <Navbar />

          {/* Page Sections layout */}
          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Education />
            <Certificates />
            <Contact />
          </main>

          {/* Footer details */}
          <Footer />
        </div>
      )}
    </>
  );
}
