"use client";

import { motion, type Easing } from "framer-motion";
import { projects } from "@/data/projects";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as Easing },
  },
};

export default function PortfolioGrid() {
  return (
    <section id="projects" className="relative py-32 px-6 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <span className="text-amber-500 text-sm font-medium tracking-widest uppercase">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent font-display">
            Featured Projects
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-amber-500 to-transparent rounded-full mt-6" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative cursor-pointer"
            >
              <a
                href={project.link}
                target={project.link.startsWith("http") ? "_blank" : undefined}
                rel={
                  project.link.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="block h-full"
              >
                <div
                  className={`relative overflow-hidden rounded-2xl border ${project.border} bg-gradient-to-br ${project.gradient} backdrop-blur-sm p-8 min-h-[320px] flex flex-col justify-end transition-all duration-500 h-full ${
                    project.featured
                      ? "ring-1 ring-amber-500/30 glow-gold"
                      : ""
                  }`}
                >
                  {/* Background shine on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/90 via-transparent to-transparent" />

                  {/* Featured badge */}
                  {project.featured && (
                    <motion.div
                      initial={{ x: -100 }}
                      animate={{ x: 0 }}
                      transition={{ delay: 0.5, duration: 0.6 }}
                      className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 backdrop-blur-sm"
                    >
                      <svg
                        className="w-3.5 h-3.5 text-amber-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="text-amber-400 text-xs font-semibold">
                        Featured
                      </span>
                    </motion.div>
                  )}

                  <div className="relative z-10">
                    <span className="text-xs text-white/40 uppercase tracking-wider">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-bold text-white mt-2 group-hover:text-amber-400 transition-colors font-display">
                      {project.title}
                    </h3>

                    {project.description && (
                      <p className="text-sm text-white/40 mt-3 leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    )}

                    <motion.div
                      initial={{ width: 0 }}
                      whileHover={{ width: "40%" }}
                      className="h-[2px] bg-amber-500 mt-4 rounded-full"
                    />

                    <motion.span
                      whileHover={{ x: 5 }}
                      className="mt-6 text-sm text-white/40 group-hover:text-amber-400 transition-colors flex items-center gap-2"
                    >
                      {project.link.startsWith("http")
                        ? "Visit Project"
                        : "View Project"}
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </motion.span>
                  </div>

                  {/* Decorative corner accent for featured */}
                  {project.featured && (
                    <>
                      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-amber-500/20 to-transparent rounded-bl-3xl" />
                      <div className="absolute top-2 right-2 w-3 h-3 bg-amber-500 rounded-full animate-glow-pulse" />
                    </>
                  )}
                </div>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
