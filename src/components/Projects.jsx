import { motion } from "framer-motion";

const projects = [
  {
    title: "PAS05 Football System",
    desc: "Digital hub for football team management and match schedules",
    image: "/projects/pas05.png",
  },
  {
    title: "Among Us",
    desc: "Among Us 3D Game Project",
    image: "/projects/blender.jpeg",
  },
  {
    title: "GIS Mapping System",
    desc: "Spatial web application",
    image: "/projects/gis.png",
  },
];

export default function Projects() {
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
    <section id="projects" className="px-8 py-24">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-4xl font-bold text-center mb-14"
      >
        Featured Projects
      </motion.h2>

      {/* ✅ GRID FADE IN */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto"
      >
        {projects.map((p, i) => (
          <motion.div
            key={i}
            variants={item}
            whileHover={{ scale: 1.05, rotateX: 5, rotateY: 5 }}
            transition={{ type: "spring" }}
            className="glow-card bg-slate-900 border border-white/10 rounded-2xl p-6 relative overflow-hidden group"
          >
            {/* IMAGE */}
            <div className="h-40 rounded-xl mb-4 overflow-hidden">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            <h3 className="text-xl font-bold">{p.title}</h3>
            <p className="text-gray-400">{p.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}