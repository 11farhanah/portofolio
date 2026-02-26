import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import ParticlesBg from "./components/ParticlesBg";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Cursor from "./components/Cursor";

export default function App() {
  const [dark, setDark] = useState(true);

  /* GLOBAL GLOW EFFECT */
  useEffect(() => {
    const handleMove = (e) => {
      document.querySelectorAll(".glow-card").forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--y", `${e.clientY - rect.top}px`);
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">

        {/* NAVBAR */}
        <Navbar dark={dark} setDark={setDark} />

        {/* MAIN CONTENT */}
        <main className="relative z-10">
          <Hero />
          <About />
          <Projects />
          <Certifications />
          <Contact />
        </main>

        {/* CURSOR */}
        <Cursor />
      </div>
    </div>
  );
}