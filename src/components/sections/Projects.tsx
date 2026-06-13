"use client";

import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "Enterprise Intranet Portal",
      description: "A centralized company intranet portal developed to streamline internal communication and resource sharing.",
      techStack: ["Microsoft SharePoint", "React", "CSS"],
      link: "#",
    },
    {
      title: "Custom Purchasing Reports",
      description: "Developed complex SAP ABAP reports for materials management, enhancing data visibility across purchasing organizations.",
      techStack: ["SAP ABAP", "SQL", "ERP"],
      link: "#",
    },
    {
      title: "Portfolio Website",
      description: "A 3D interactive portfolio featuring a secure admin dashboard for content management.",
      techStack: ["Next.js", "Three.js", "Tailwind", "PostgreSQL"],
      link: "#",
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-slate-900 relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Featured Projects</h2>
          <div className="h-1 w-20 bg-sky-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 overflow-hidden hover:shadow-[0_0_30px_rgba(14,165,233,0.15)] transition-shadow"
            >
              {/* Image Placeholder */}
              <div className="h-48 bg-slate-800 flex items-center justify-center border-b border-white/10">
                <span className="text-slate-500 text-sm">Project Image Placeholder</span>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-400 mb-6 flex-1">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech, i) => (
                    <span key={i} className="px-3 py-1 text-xs font-medium rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <a href={project.link} className="inline-block text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">
                  View Project →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}