

import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import profileImg from "../assets/images/profile.jpg"; // Your profile image

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex flex-col items-center justify-center min-h-screen px-6 py-20 text-gray-900 bg-gray-100 md:flex-row dark:bg-gray-900 md:px-20 dark:text-gray-100"
    >
      {/* Left: Text content */}
      <motion.div
        className="z-10 max-w-lg text-center md:flex-1 md:text-left"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="mb-4 text-5xl font-bold select-none font-poppins">
          Hi, I'm Shahzad!
        </h1>

        <div className="mb-6 text-2xl font-semibold font-inter">
          <TypeAnimation
            sequence={[
              "Full Stack Developer", 2000,
              "React & Tailwind Expert", 2000,
              "Open Source Enthusiast", 2000,
              () => {}
            ]}
            speed={50}
            wrapper="span"
            repeat={Infinity}
          />
        </div>

        <p className="mb-8 text-lg font-inter">
          I build scalable modern web applications with great user experiences.
        </p>

        <div className="flex justify-center space-x-6 md:justify-start">
          <a
            href="#projects"
            className="px-6 py-3 font-semibold text-white transition-transform bg-blue-500 rounded-lg shadow-lg hover:scale-105 hover:shadow-xl"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 font-semibold text-blue-500 transition-colors border-2 border-blue-500 rounded-lg hover:bg-blue-500 hover:text-white"
          >
            Contact Me
          </a>
        </div>
      </motion.div>

      {/* Right: Profile image */}
      <motion.div
        className="relative flex justify-center mt-12 md:flex-1 md:mt-0"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="relative w-full h-full md:w-96 md:h-100">
          <motion.img
            src={profileImg}
            alt="Profile"
            className="object-contain w-full h-full shadow-2xl  rounded-3xl opacity-95"
            animate={{
              y: [0, -10, 0], // subtle floating
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: "loop",
              ease: "easeInOut",
            }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;