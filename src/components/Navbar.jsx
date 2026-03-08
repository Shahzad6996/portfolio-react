import React, { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaBars, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Detect system dark mode
  useEffect(() => {
    const darkPref = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDark(darkPref.matches);
    document.documentElement.classList.toggle("dark", darkPref.matches);

    const listener = (e) => {
      setIsDark(e.matches);
      document.documentElement.classList.toggle("dark", e.matches);
    };
    darkPref.addEventListener("change", listener);
    return () => darkPref.removeEventListener("change", listener);
  }, []);

  // Highlight Home when at top of page
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 100) {
        setActiveSection("home");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Skills", to: "skills" },
    { name: "Projects", to: "projects" },
    { name: "Contact", to: "contact" },
  ];

  const socialLinks = [
    { icon: <FaGithub />, url: "https://github.com/yourusername", label: "GitHub" },
    { icon: <FaLinkedin />, url: "https://linkedin.com/in/yourusername", label: "LinkedIn" },
    { icon: <FaTwitter />, url: "https://twitter.com/yourusername", label: "Twitter" },
  ];

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="fixed z-50 w-full shadow-md bg-white/80 dark:bg-gray-900/80 backdrop-blur-md">
      <div className="flex items-center h-16 px-6 mx-auto max-w-7xl md:px-12">
        {/* Logo */}
        <div className="flex-shrink-0 text-2xl font-bold text-blue-600 cursor-pointer select-none font-poppins dark:text-blue-400">
          Shahzad
        </div>

        {/* Desktop nav links */}
        <div className="items-center justify-center flex-1 hidden space-x-8 text-gray-700 md:flex dark:text-gray-300 font-inter">
          {navLinks.map(({ name, to }) => (
            <ScrollLink
              key={name}
              to={to}
              smooth={true}
              duration={500}
              spy={true}
              offset={-64}
              onSetActive={() => setActiveSection(to)}
              className={`transition-colors cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 ${
                activeSection === to ? "text-blue-600 dark:text-blue-400 font-semibold" : ""
              }`}
            >
              {name}
            </ScrollLink>
          ))}
        </div>

        {/* Right: Social icons & mobile menu */}
        <div className="flex items-center ml-auto space-x-6 text-gray-700 dark:text-gray-300">
          <div className="hidden space-x-4 text-xl md:flex">
            {socialLinks.map(({ icon, url, label }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
              >
                {icon}
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={toggleMenu} aria-label="Toggle menu" className="text-2xl focus:outline-none">
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-white shadow-inner md:hidden dark:bg-gray-900"
          >
            <div className="flex flex-col px-6 py-4 space-y-4 text-gray-700 font-inter dark:text-gray-300">
              {navLinks.map(({ name, to }) => (
                <ScrollLink
                  key={name}
                  to={to}
                  smooth={true}
                  duration={500}
                  spy={true}
                  offset={-64}
                  onClick={closeMenu}
                  onSetActive={() => setActiveSection(to)}
                  className={`transition-colors cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 ${
                    activeSection === to ? "text-blue-600 dark:text-blue-400 font-semibold" : ""
                  }`}
                >
                  {name}
                </ScrollLink>
              ))}

              <div className="flex justify-center mt-4 space-x-6 text-2xl">
                {socialLinks.map(({ icon, url, label }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;