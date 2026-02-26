import { motion } from "framer-motion";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const certifications = [
  {
    title: "Data Engineering Profesional",
    org: "Rapidminer",
    year: "2025",
    image: "/certification/data.jpg",
  },
  {
    title: "Junior Web Developer",
    org: "Digitalent Scholarship (Kominfo)",
    year: "2024",
    image: "/certification/jwd.jpg",
  },
  {
    title: "IOT",
    org: "CISCO Networking Academy",
    year: "2025",
    image: "/certification/IOT.jpg",
  },
  {
    title: "Database Programming with SQL",
    org: "ORACLE Academy",
    year: "2024",
    image: "/certification/sql.jpg",
  },
];

export default function Certifications() {
  const slider = useRef();

  const scrollLeft = () => {
    slider.current.scrollBy({ left: -400, behavior: "smooth" });
  };

  const scrollRight = () => {
    slider.current.scrollBy({ left: 400, behavior: "smooth" });
  };

  /* ✅ Fade + stagger animation */
  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section id="certifications" className="py-28 relative">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-4xl font-bold text-center mb-14"
      >
        Certifications
      </motion.h2>

      {/* BUTTON */}
      <div className="absolute right-10 top-28 hidden md:flex gap-3 z-10">
        <button
          onClick={scrollLeft}
          className="p-3 rounded-xl bg-slate-800 hover:bg-cyan-400 hover:text-black transition"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={scrollRight}
          className="p-3 rounded-xl bg-slate-800 hover:bg-cyan-400 hover:text-black transition"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* ✅ SLIDER FADE IN */}
      <motion.div
        ref={slider}
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="flex gap-8 overflow-x-auto scrollbar-custom"
      >
        {certifications.map((c, i) => (
          <motion.div
            key={i}
            variants={item}
            whileHover={{ scale: 1.03 }}
            className="min-w-[280px] md:min-w-[340px] glow-card snap-start 
            bg-slate-900 border border-white/10 rounded-2xl overflow-hidden"
          >
            {/* IMAGE */}
            <div className="h-44 overflow-hidden">
              <img
                src={c.image}
                alt={c.title}
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>

            {/* CONTENT */}
            <div className="p-5">
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="text-gray-400 text-sm mt-1">
                {c.org} • {c.year}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}