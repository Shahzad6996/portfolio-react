import React from "react";
import { AiOutlineGithub, AiOutlineLinkedin } from "react-icons/ai";

const Footer = () => {
  return (
    <footer className="py-8 text-gray-900 bg-white dark:bg-slate-950 dark:text-gray-100">
      <div className="flex flex-col items-center justify-between max-w-6xl px-6 mx-auto md:flex-row">
        <p className="mb-4 text-sm text-gray-500 dark:text-gray-400 md:mb-0">
          &copy; {new Date().getFullYear()} My Portfolio. All rights reserved.
        </p>

        <div className="flex gap-6 text-2xl">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-300 hover:text-orange-500"
          >
            <AiOutlineGithub />
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-300 hover:text-blue-500"
          >
            <AiOutlineLinkedin />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;