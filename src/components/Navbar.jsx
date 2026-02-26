import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastScroll = 0;

    const handleScroll = () => {
      const currentScroll = window.scrollY;

      // blur navbar
      setScrolled(currentScroll > 20);

      // auto hide navbar
      if (currentScroll > lastScroll && currentScroll > 100) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      lastScroll = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{
          y: hidden ? -120 : 0,
          opacity: hidden ? 0 : 1,
        }}
        transition={{ duration: 0.4 }}
        className="fixed top-6 w-full flex justify-center z-50"
      >
        <div
          className={`w-[92%] max-w-7xl px-6 py-3 rounded-2xl border transition-all duration-500 
          ${
            scrolled
              ? "bg-slate-900/80 backdrop-blur-xl border-cyan-400/10 shadow-lg"
              : "bg-slate-900/60 backdrop-blur-lg border-white/10"
          }`}
        >
          <div className="flex items-center justify-between">

            {/* LOGO */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                <span className="text-black font-bold">FA</span>
              </div>
              <h1 className="font-semibold text-lg">
                Farhan<span className="text-cyan-400">_Ah</span>
              </h1>
            </div>

            {/* DESKTOP MENU */}
            <div className="hidden md:flex gap-10 text-sm text-gray-300">
              <a href="#about" className="hover:text-white">About</a>
              <a href="#projects" className="hover:text-white">Projects</a>
              <a href="#certifications" className="hover:text-white">Certifications</a>
              <a href="#contact" className="hover:text-white">Contact</a>
            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-3">
              <button className="hidden md:block bg-cyan-400 hover:bg-cyan-300 text-black px-5 py-2 rounded-xl font-medium transition">
                Hire Me
              </button>

              {/* HAMBURGER */}
              <button
                onClick={() => setOpen(!open)}
                className="md:hidden flex flex-col gap-1.5"
              >
                <span className={`w-6 h-0.5 bg-white transition ${open && "rotate-45 translate-y-2"}`} />
                <span className={`w-6 h-0.5 bg-white transition ${open && "opacity-0"}`} />
                <span className={`w-6 h-0.5 bg-white transition ${open && "-rotate-45 -translate-y-2"}`} />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-24 left-0 w-full z-40 px-6 md:hidden"
        >
          <div className="bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col gap-6 text-center shadow-xl">
            <a href="#about" onClick={() => setOpen(false)}>About</a>
            <a href="#projects" onClick={() => setOpen(false)}>Projects</a>
            <a href="#certifications" onClick={() => setOpen(false)}>Certifications</a>
            <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
          </div>
        </motion.div>
      )}
    </>
  );
}