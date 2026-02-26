import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import ParticlesBg from "./ParticlesBg";

export default function Hero() {
  const texts = [
    "Frontend Developer",
    "Software Engineer",
  ];

  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let i = 0;
    const typing = setInterval(() => {
      setText(texts[index].slice(0, i));
      i++;
      if (i > texts[index].length) {
        clearInterval(typing);
        setTimeout(() => {
          setIndex((prev) => (prev + 1) % texts.length);
        }, 1500);
      }
    }, 80);

    return () => clearInterval(typing);
  }, [index]);

  return (
    <section className="h-screen flex items-center justify-center text-center px-6 relative overflow-hidden">

      {/* PARTICLES ONLY HERO */}
      <ParticlesBg />

      {/* Floating Neon Orb */}
      <div className="absolute w-[400px] h-[400px] bg-cyan-500/20 blur-[120px] rounded-full animate-pulse" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10"
      >
        <h1 className="text-6xl md:text-7xl font-bold">
          Hi, I'm <span className="text-cyan-400 glow">James Farhan</span>
        </h1>

        <p className="mt-6 text-xl text-gray-400 h-8">
          {text}
          <span className="animate-pulse">|</span>
        </p>

        <div className="flex gap-4 justify-center mt-10">
  <button className="bg-cyan-500 px-6 py-3 rounded-xl hover:scale-105 transition">
    View Work
  </button>
  <button className="border border-cyan-400 px-6 py-3 rounded-xl hover:bg-cyan-400/10 transition">
    Contact
  </button>
</div>

{/* TEXT BELOW BUTTON */}
<p className="mt-8 text-gray-400 max-w-xl mx-auto text-sm">
  I design and build modern, scalable software focused on performance,
  usability, and future-ready innovation.
</p>
      </motion.div>
    </section>
  );
}