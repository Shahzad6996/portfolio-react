import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Portfolio Website",
    description:
      "A responsive React portfolio with dark mode, animations, and smooth scrolling.",
    image: "https://picsum.photos/id/1015/800/600",
    github: "#",
    demo: "#",
    tag1: "React",
    tag2: "Tailwind",
  },
  {
    title: "E-commerce App",
    description:
      "A full-stack e-commerce application with cart, checkout, and authentication.",
    image: "https://picsum.photos/id/1016/800/600",
    github: "#",
    demo: "#",
    tag1: "Node.js",
    tag2: "MongoDB",
  },
  {
    title: "Blog Platform",
    description:
      "A blogging platform with markdown support, comments, and profiles.",
    image: "https://picsum.photos/id/1018/800/600",
    github: "#",
    demo: "#",
    tag1: "Next.js",
    tag2: "API",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen px-6 py-20 text-gray-900 bg-gray-100 md:px-20 dark:bg-gray-900 dark:text-gray-100"
    >
      {/* Section Title */}
      <h2 className="mb-16 text-4xl font-bold text-center font-poppins">
        My Projects
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">

        {projects.map((project, idx) => (

          <motion.div
            key={idx}
            className="relative overflow-hidden shadow-2xl rounded-3xl group h-[450px]"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: idx * 0.2 }}
            viewport={{ once: true }}
          >

            {/* Image */}
            <img
              src={project.image}
              alt={project.title}
              className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">

              <h3 className="text-2xl font-bold">{project.title}</h3>

              <p className="mt-2 text-sm text-white/90">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex gap-2 mt-3">
                <span className="px-3 py-1 text-xs rounded-full bg-white/20 backdrop-blur-md">
                  {project.tag1}
                </span>

                <span className="px-3 py-1 text-xs rounded-full bg-white/20 backdrop-blur-md">
                  {project.tag2}
                </span>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 mt-4">

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm font-medium text-black transition bg-white rounded-full hover:bg-gray-200"
                >
                  Live Demo
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm font-medium transition border border-white rounded-full hover:bg-white hover:text-black"
                >
                  GitHub
                </a>

              </div>

            </div>

          </motion.div>

        ))}

      </div>
    </section>
  );
};

export default Projects;