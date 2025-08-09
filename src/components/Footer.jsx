import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, Facebook, ArrowUp } from "lucide-react";
import { Links } from "react-router-dom";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-gradient-to-b from-black to-[#0f0317]">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0">
            <a href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-700 to-red-700 flex items-center justify-center">
                <span className="text-white font-bold text-xl">WC</span>
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-red-500">
                Walid Cadi
              </span>
            </a>
            <p className="text-gray-400 mt-4 max-w-md">
              Full Stack Developer specializing in creating immersive web
              experiences.
            </p>
          </div>

          <div className="flex md:flex-col justify-between w-full items-center md:items-end gap-6">
            <div className="flex space-x-4 ">
              <motion.a
                href="https://github.com/walid-cadi"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:text-purple-400 hover:bg-gray-700 transition-colors"
              >
                <Github size={20} />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/walid-cadi-532b38236/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:text-purple-400 hover:bg-gray-700 transition-colors"
              >
                <Linkedin size={20} />
              </motion.a>
              <motion.a
                href="https://www.instagram.com/ca_waliiid/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:text-purple-400 hover:bg-gray-700 transition-colors"
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a
                href="https://web.facebook.com/walid.cadi.107944?locale=fr_FR"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:text-purple-400 hover:bg-gray-700 transition-colors"
              >
                <Facebook size={20} />
              </motion.a>
            </div>

            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 cursor-pointer rounded-full bg-gradient-to-r from-purple-600 to-red-600 flex items-center justify-center text-white shadow-lg shadow-purple-900/30 hover:shadow-purple-900/50 transition-all"
            >
              <ArrowUp size={20} />
            </motion.button>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          {/* <p className="text-gray-400">
            © {new Date().getFullYear()} Walid Cadi. All rights reserved.
          </p> */}
        </div>
      </div>
    </footer>
  );
}
