import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Message:", form);
    setSent(true);

    setForm({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });

    setTimeout(() => setSent(false), 3000);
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
    <section id="contact" className="px-8 py-24 max-w-6xl mx-auto relative">

      {/* floating glow background */}
      <div className="absolute w-[350px] h-[350px] bg-cyan-500/20 blur-[120px] rounded-full -top-10 left-1/2 -translate-x-1/2" />

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-4xl font-bold text-center mb-16 relative z-10"
      >
        Contact Me
      </motion.h2>

      {/* ✅ GRID FADE IN */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-12 items-start relative z-10"
      >

        {/* LEFT INFO */}
        <motion.div variants={item} className="grid gap-6">

          {/* EMAIL */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="glow-card bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
          >
            <p className="text-cyan-400 font-semibold">Email</p>
            <p className="text-gray-400 mt-1">farhanah16@gmail.com</p>
          </motion.div>

          {/* LOCATION */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="glow-card bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
          >
            <p className="text-cyan-400 font-semibold">Location</p>
            <p className="text-gray-400 mt-1">Indonesia</p>
          </motion.div>

          {/* AVAILABILITY */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="glow-card bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
          >
            <p className="text-cyan-400 font-semibold">Availability</p>
            <p className="text-gray-400 mt-1">
              Open for Freelance & Collaboration
            </p>
          </motion.div>

        </motion.div>

        {/* RIGHT FORM */}
        <motion.form
          variants={item}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="glow-card bg-slate-900 border border-white/10 p-8 rounded-2xl space-y-6"
        >

          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="w-full p-3 bg-slate-800 rounded-lg outline-none focus:ring-2 focus:ring-cyan-400 transition"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              className="w-full p-3 bg-slate-800 rounded-lg outline-none focus:ring-2 focus:ring-cyan-400 transition"
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full p-3 bg-slate-800 rounded-lg outline-none focus:ring-2 focus:ring-cyan-400 transition"
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
              className="w-full p-3 bg-slate-800 rounded-lg outline-none focus:ring-2 focus:ring-cyan-400 transition"
            />
          </div>

          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            className="w-full p-3 bg-slate-800 rounded-lg outline-none focus:ring-2 focus:ring-cyan-400 transition"
            rows="5"
            required
          />

          <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.03 }}
            type="submit"
            className="w-full bg-cyan-500 py-3 rounded-xl hover:bg-cyan-400 transition font-semibold"
          >
            Send Message
          </motion.button>

          {sent && (
            <p className="text-center text-cyan-400">
              Message sent! (demo only)
            </p>
          )}
        </motion.form>
      </motion.div>
    </section>
  );
}