import React from "react";
import { motion } from "framer-motion";
// Optional: import your image if ready
// import aboutImg from "../assets/about.jpg";

const About = ({ imageSrc }) => {
  return (
    <section
      id="about"
      className="min-h-screen px-6 md:px-20 py-20 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col md:flex-row items-center"
    >
      {/* Left: Text */}
      <motion.div
        className="md:flex-1 max-w-xl md:pr-10"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold mb-6 font-poppins select-none">
          About Me
        </h2>
        <p className="mb-4 text-lg font-inter leading-relaxed">
          I am a passionate Full Stack Developer specializing in building
          modern, responsive, and high-performance web applications. I enjoy
          crafting seamless user experiences and writing clean, maintainable
          code.
        </p>
        <p className="mb-4 text-lg font-inter leading-relaxed">
          I work with technologies like React, Tailwind CSS, Node.js, and more,
          and I love contributing to open-source projects. My goal is to build
          applications that are not only functional but also visually appealing.
        </p>
      </motion.div>

      {/* Right: Image (Optional) */}
      {imageSrc && (
        <motion.div
          className="md:flex-1 mt-12 md:mt-0 flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="w-80 h-80 md:w-96 md:h-96 rounded-2xl overflow-hidden shadow-2xl bg-white/5 flex items-center justify-center">
            <img
              src={imageSrc}
              alt="About"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default About;