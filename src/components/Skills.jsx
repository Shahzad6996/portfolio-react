import React from "react";
import { motion } from "framer-motion";
import { 
  SiReact, 
  SiJavascript, 
  SiTypescript, 
  SiHtml5, 
  SiTailwindcss,   
  SiNodedotjs, 
  SiMongodb 
} from "react-icons/si";
import { DiCss3 } from "react-icons/di";

const skills = [
  { name: "React", icon: <SiReact />, level: 90 },
  { name: "JavaScript", icon: <SiJavascript />, level: 95 },
  { name: "TypeScript", icon: <SiTypescript />, level: 85 },
  { name: "HTML5", icon: <SiHtml5 />, level: 95 },
  { name: "CSS3", icon: <DiCss3 />, level: 90 },
  { name: "Tailwind", icon: <SiTailwindcss />, level: 85 },
  { name: "Node.js", icon: <SiNodedotjs />, level: 80 },
  { name: "MongoDB", icon: <SiMongodb />, level: 75 },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 text-gray-900 transition-colors duration-500 bg-gray-50 dark:bg-slate-900 dark:text-gray-100">
      {/* Header Section */}
      <div className="grid max-w-6xl px-6 mx-auto md:grid-cols-2 gap-14">
        <div>
          <h2 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
            My Professional <br />
            <span className="text-gray-600 dark:text-gray-400">
              Background Skills and Accomplishments
            </span>
          </h2>
          <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            Technologies and frameworks I utilize to build robust, modern, and 
            scalable web applications with a focus on performance and user experience.
          </p>
        </div>

        {/* Circular Skill Icons */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          {skills.slice(0, 4).map((skill, index) => (
            <div 
              key={index}
              className="flex flex-col items-center justify-center transition-colors duration-500 border rounded-full w-28 h-44 border-gray-300/30 dark:border-gray-700/50 bg-white/20 dark:bg-gray-800/20"
            >
              <div className="text-5xl text-blue-500 dark:text-blue-400 opacity-80">{skill.icon}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Bars */}
      <div className="grid max-w-6xl gap-12 px-6 mx-auto mt-20 md:grid-cols-2">
        {skills.map((skill, index) => (
          <div key={index} className="space-y-4">
            <div className="flex justify-between font-medium text-gray-700 dark:text-gray-300">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>
            <div className="relative h-1 bg-gray-300 rounded-full dark:bg-gray-700">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="relative h-full bg-blue-500 rounded-full dark:bg-blue-400"
              >
                {/* End-circle indicator */}
                <div className="absolute right-0 w-3 h-3 transition-colors duration-500 bg-blue-500 border-2 border-blue-500 rounded-full shadow-lg dark:bg-blue-400 dark:border-blue-400 -top-1 shadow-blue-500/50 dark:shadow-blue-400/50" />
              </motion.div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;