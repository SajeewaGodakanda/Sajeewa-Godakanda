"use client";

import { motion } from "framer-motion";

export default function About() {
  const skills = [
    {
      title: "SAP ABAP Development",
      description: "Building robust custom reports and modules. Expertise in optimizing purchasing data retrieval using standard parameters like ekorg.",
      icon: "⚙️",
    },
    {
      title: "Software Engineering",
      description: "Full-stack development using modern web technologies to create scalable and responsive applications.",
      icon: "💻",
    },
    {
      title: "UI/UX Design",
      description: "Crafting intuitive, user-centric interfaces with a focus on modern aesthetics and smooth interactions.",
      icon: "🎨",
    },
  ];

  return (
    <section id="about" className="py-24 px-6 bg-slate-950 relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl font-bold text-white mb-4">About & Expertise</h2>
          <div className="h-1 w-20 bg-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Glassmorphic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="p-8 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-emerald-500/50 transition-colors group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{skill.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-3">{skill.title}</h3>
              <p className="text-slate-400 leading-relaxed">{skill.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}