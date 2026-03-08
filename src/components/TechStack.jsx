import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaGitAlt, FaHtml5, FaCss3Alt, FaJsSquare } from "react-icons/fa";

const techStack = [
  { icon: <FaReact />, name: "React", color: "text-cyan-400" },
  { icon: <FaJsSquare />, name: "JavaScript", color: "text-yellow-400" },
  { icon: <FaHtml5 />, name: "HTML5", color: "text-orange-500" },
  { icon: <FaCss3Alt />, name: "CSS3", color: "text-blue-500" },
  { icon: <FaNodeJs />, name: "Node.js", color: "text-green-500" },
  { icon: <FaGitAlt />, name: "Git", color: "text-red-500" },
];

const marqueeVariants = {
  animate: {
    x: ["0%", "-50%"],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 15,
        ease: "linear",
      },
    },
  },
};

const TechStack = () => {
  return (
    <section id="tech" className="py-20 bg-gray-50 dark:bg-slate-900">
      {/* Section Title */}
      <div className="max-w-6xl px-6 mx-auto mb-12 text-center">
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl dark:text-white">
          My Tech Stack
        </h2>
        <p className="mt-3 text-gray-600 dark:text-gray-400">
          Technologies I use to build modern web applications
        </p>
      </div>

      {/* Marquee Container */}
      <div className="relative overflow-hidden">
        {/* Optional gradient fade on left and right */}
        <div className="absolute top-0 left-0 z-10 w-20 h-full pointer-events-none bg-gradient-to-r from-gray-50 dark:from-slate-900 to-transparent"></div>
        <div className="absolute top-0 right-0 z-10 w-20 h-full pointer-events-none bg-gradient-to-l from-gray-50 dark:from-slate-900 to-transparent"></div>

        {/* Scrolling Row */}
        <motion.div
          className="flex gap-16 whitespace-nowrap"
          variants={marqueeVariants}
          animate="animate"
        >
          {/* Duplicate array for seamless scrolling */}
          {[...techStack, ...techStack].map((tech, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center justify-center min-w-[120px] cursor-pointer"
              whileHover={{ scale: 1.2, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className={`text-5xl ${tech.color} mb-2`}>{tech.icon}</div>
              <p className="text-gray-700 dark:text-gray-300">{tech.name}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;