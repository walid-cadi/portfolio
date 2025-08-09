import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all  duration-300 ${
        isScrolled ? "backdrop-blur-md shadow-lg shadow-purple-900/20" : ""
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="container mx-auto px-4 py-4"
      >
        <div className="flex items-center justify-between">
          <a href="#hero" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#5b0fd8] to-red-500 flex items-center justify-center">
              <span className="text-white font-bold text-xl">WC</span>
            </div>
            <span className="text-xl font-bold bg-clip-text bg-gradient-to-r text-white">
              Walid Cadi
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLinks />
            <div className="flex items-center space-x-4">
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-300 hover:text-purple-400 transition-colors"
              >
                <Github size={20} />
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-300 hover:text-purple-400 transition-colors"
              >
                <Linkedin size={20} />
              </motion.a>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-300 hover:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden  backdrop-blur-md"
        >
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <NavLinks mobile onClick={() => setIsMenuOpen(false)} />
            <div className="flex items-center space-x-4 pt-2 border-t border-gray-700">
              <a
                href="https://github.com/walid-cadi"
                target="_blank"
                className="text-gray-300 hover:text-[#5b0fd8] transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/walid-cadi-532b38236/"
                target="_blank"
                className="text-gray-300 hover:text-[#5b0fd8] transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
}

function NavLinks({ mobile = false, onClick = () => {} }) {
  const links = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div
      className={
        mobile ? "flex flex-col space-y-4" : "flex items-center space-x-8"
      }
    >
      {links.map((link) => (
        <motion.a
          key={link.name}
          href={link.href}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`text-gray-300 text-lg font-semibold  transition-colors relative group ${
            mobile ? "text-lg py-2" : ""
          }`}
          onClick={onClick}
        >
          {link.name}
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#5b0fd8] to-red-500 transition-all duration-300 group-hover:w-full" />
        </motion.a>
      ))}
    </div>
  );
}
