import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, Facebook, Send } from "lucide-react";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [flash, setFlash] = useState({ message: "", type: "" });

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    emailjs
      .sendForm("service_zuk974c", "template_cwx0rpr", form.current, {
        publicKey: "CqBGucgwbpNY7bKsf",
      })
      .then(
        () => {
          setFlash({ message: "Message sent successfully!", type: "success" });
          setIsSubmitting(false);
          form.current.reset();
          setTimeout(() => setFlash({ message: "", type: "" }), 4000);
        },
        () => {
          setFlash({
            message: "Failed to send message. Please try again.",
            type: "error",
          });
          setIsSubmitting(false);
          setTimeout(() => setFlash({ message: "", type: "" }), 4000);
        }
      );
  };

  return (
    <section
      id="contact"
      className="py-20 text-white bg-gradient-to-b from-[#0f0317] to-black relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-40 h-40 rounded-full bg-purple-700 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-60 h-60 rounded-full bg-red-700 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get In{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-red-500">
              Touch
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-red-500 mx-auto mb-8" />
          <p className="text-gray-300 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach
            out to me through the form below or via social media.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="md:w-1/2"
          >
            <h3 className="text-2xl font-bold mb-6 text-purple-300">
              Send Me a Message
            </h3>
            {flash.message && (
              <div
                className={`fixed top-24 right-6 z-50 flex items-center justify-between min-w-[260px] max-w-xs p-5 leading-normal shadow-lg rounded-lg transition-all duration-300
                  ${
                    flash.type === "success"
                      ? "bg-gradient-to-r from-purple-600 to-red-600 text-white"
                      : "bg-gradient-to-r from-red-700 to-purple-700 text-white"
                  }
                `}
                role="alert"
                style={{
                  boxShadow: "0 4px 24px 0 rgba(64,0,128,0.15)",
                  fontWeight: 600,
                }}
              >
                <span className="pr-4">{flash.message}</span>
              </div>
            )}
            <form ref={form} onSubmit={sendEmail} className="space-y-6">
              <div>
                <label
                  htmlFor="user_name"
                  className="block text-sm font-medium text-gray-300 mb-1"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="user_name"
                  name="user_name"
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-200"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-300 mb-1"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-200"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-300 mb-1"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-200"
                  placeholder="Hello, I'd like to talk about..."
                />
              </div>
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full cursor-pointer px-6 py-3 bg-gradient-to-r from-purple-600 to-red-600 text-white font-medium rounded-md shadow-lg shadow-purple-900/30 hover:shadow-purple-900/50 flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="md:w-1/2"
          >
            <h3 className="text-2xl font-bold mb-6 text-purple-300">
              Connect With Me
            </h3>
            <p className="text-gray-300 mb-8 leading-relaxed">
              Feel free to reach out through social media or email. I'm always
              open to discussing new projects, creative ideas, or opportunities
              to be part of your vision.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center">
                  <motion.a
                    href="https://github.com/walid-cadi"
                    target="_blank"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Github size={24} className="text-purple-400" />
                  </motion.a>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-200">
                    GitHub
                  </h4>
                  <a
                    href="https://github.com/walid-cadi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    github.com/walidcadi
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center">
                  <motion.a
                    href="https://www.linkedin.com/in/walid-cadi-532b38236/"
                    target="_blank"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Linkedin size={24} className="text-purple-400" />
                  </motion.a>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-200">
                    LinkedIn
                  </h4>
                  <a
                    href="https://www.linkedin.com/in/walid-cadi-532b38236/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    linkedin.com/in/walidcadi
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center">
                  <motion.a
                    href="https://www.instagram.com/ca_waliiid/"
                    target="_blank"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Instagram size={24} className="text-purple-400" />
                  </motion.a>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-200">
                    Instagram
                  </h4>
                  <a
                    href="https://www.instagram.com/ca_waliiid/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    instagram.com/walidcadi
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center">
                  <motion.a
                    href="https://web.facebook.com/walid.cadi.107944?locale=fr_FR"
                    target="_blank"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Facebook size={24} className="text-purple-400" />
                  </motion.a>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-200">
                    Facebook
                  </h4>
                  <a
                    href="https://web.facebook.com/walid.cadi.107944?locale=fr_FR"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    facebook.com/walidcadi
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
