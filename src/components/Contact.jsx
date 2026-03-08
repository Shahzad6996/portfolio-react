import React, { useState } from "react";
import { motion } from "framer-motion";
import { AiOutlineMail, AiFillGithub, AiFillLinkedin } from "react-icons/ai";

const contacts = [
  {
    name: "Email",
    icon: <AiOutlineMail />,
    link: "m.shahzadshaikh786@gmail.com", // Your email
    color: "#f97316",
  },
  {
    name: "GitHub",
    icon: <AiFillGithub />,
    link: "https://github.com/yourusername",
  },
  {
    name: "LinkedIn",
    icon: <AiFillLinkedin />,
    link: "https://linkedin.com/in/yourusername",
  },
];

const Contact = () => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Encode message for mailto
    const mailtoLink = `mailto:${contacts[0].link}?subject=${encodeURIComponent(
      "Message from Portfolio Website"
    )}&body=${encodeURIComponent(message)}`;

    window.location.href = mailtoLink;
    setMessage(""); // Reset after opening mail client
  };

  return (
    <section id="contact" className="py-20 text-gray-900 bg-gray-100 dark:bg-slate-950 dark:text-white">
      <div className="max-w-6xl px-6 mx-auto text-center">
        <h2 className="mb-2 text-4xl font-bold">Get In Touch</h2>
        <p className="mb-12 text-gray-600 dark:text-gray-400">
          Connect with me via social links or send a message directly using the form below.
        </p>

        {/* Social Cards */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {contacts.map((contact, index) => {
            const href = contact.name === "Email" ? `mailto:${contact.link}` : contact.link;
            const iconClasses =
              contact.name === "Email"
                ? ""
                : "text-gray-900 dark:text-white"; // Auto theme for GitHub & LinkedIn

            return (
              <motion.a
                key={index}
                href={href}
                target={contact.name === "Email" ? "_self" : "_blank"}
                rel="noopener noreferrer"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 + index * 0.5, ease: "easeInOut" }}
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center justify-center p-6 transition-transform duration-300 shadow-lg rounded-xl w-28 h-28"
                style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
              >
                <motion.div
                  className={`mb-2 text-4xl ${iconClasses}`}
                  style={{ color: contact.color || "" }}
                  whileHover={{ scale: 1.3, rotate: 10 }}
                >
                  {contact.icon}
                </motion.div>
                <span className="text-sm text-gray-500 dark:text-gray-300">{contact.name}</span>
              </motion.a>
            );
          })}
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col max-w-2xl gap-6 mx-auto text-left"
        >
          <textarea
            name="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Your Message"
            className="w-full p-4 text-gray-900 bg-white border border-gray-300 rounded-md resize-none dark:text-white dark:bg-gray-800 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
            rows={6}
            required
          />

          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            className="px-6 py-3 font-bold text-white transition-all duration-300 rounded-lg shadow-lg bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 hover:brightness-110"
          >
            Send Message
          </motion.button>
        </form>
      </div>
    </section>
  );
};

export default Contact;