import { motion } from "framer-motion";

export default function About() {
  const handleGlow = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  // 🔥 animation variant
  const gridVariant = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // muncul satu per satu
      },
    },
  };

  const cardVariant = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="about"
      className="py-24 px-6 relative z-10 max-w-7xl mx-auto"
    >
      {/* TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center"
      >
        About Me
      </motion.h2>

      {/* CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-12"
      >
        {/* DESKRIPSI */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gray-400 leading-relaxed">
            I am a dedicated Web Developer with a strong focus on building modern,
            scalable, and high-performance web applications.
          </p>

          <p className="text-gray-400 mt-4">
            My goal is to deliver clean, efficient, and innovative web solutions.
          </p>
        </div>

        {/* 🔥 GRID FADE IN */}
        <motion.div
          variants={gridVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-12 grid md:grid-cols-2 gap-8"
        >
          {/* EXPERIENCE */}
          <motion.div
            variants={cardVariant}
            onMouseMove={handleGlow}
            className="glow-card bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-lg"
          >
            <h3 className="text-xl font-semibold text-cyan-400">
              Experience
            </h3>

            <ul className="mt-4 space-y-3 text-gray-400">
              <li>🏭 Internship at DAC Indonesia</li>
              <li>💻 Junior Web Development Training</li>
              <li>🌐 Built & Deployed Web Projects</li>
              <li>🚀 Responsive & Interactive Websites</li>
            </ul>
          </motion.div>

          {/* QUICK INFO */}
          <motion.div
            variants={cardVariant}
            onMouseMove={handleGlow}
            className="glow-card bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-lg"
          >
            <h3 className="text-xl font-semibold text-cyan-400">
              Quick Info
            </h3>

            <ul className="mt-4 space-y-2 text-gray-400">
              <li>🚀 Frontend Developer</li>
              <li>🌐 Fullstack Enthusiast</li>
              <li>⚡ React, PHP, Java</li>
              <li>🌍 Indonesia</li>
            </ul>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}