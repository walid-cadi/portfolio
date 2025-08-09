import DarkVeil from "./Bits/DarkVeil";
import { motion } from "framer-motion";
import ProfileCard from "./Bits/ProfileCard";
import TextType from "./Bits/TextType";
import { Github, Linkedin } from "lucide-react";
import BlurText from "./Bits/BlurText";

const Hero = () => {
  return (
    <div
      id="hero"
      className=" relative w-full min-h-[200vh] md:min-h-screen flex  text-white"
    >
      <DarkVeil />
      <div className="absolute z-10 w-full flex flex-col gap-y-5 gap-x-7 items-center lg:items-start md:flex-row md:justify-between  px-[5vw] md:px-[2vw] lg:px-[8vw] pt-[14vh]">
        <div className="lg:w-[35vw]  flex flex-col  gap-y-5 pt-[7vh]">
          <motion.h1
            className="text-5xl font-bold"
            initial={{ filter: "blur(10px)", opacity: 0 }}
            animate={{ filter: "blur(0px)", opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {" "}
            Hi, I'm <span className="">WALID CADI</span>
          </motion.h1>
          <motion.h2 className="text-3xl font-semibold ">
            <TextType
              text={["FULL STACK DEVELOPER", "FULL STACK DEVELOPER"]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor={true}
              cursorCharacter="_"
            />
          </motion.h2>
          <motion.p className="text-lg">
            <BlurText
              text="I craft beautiful, functional, and user-focused digital experiences.
            Driven by passion, I turn ideas into reality with clean code and
            creative design."
              delay={150}
              animateBy="words"
              direction="top"
              className=""
            />
          </motion.p>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="md:flex grid grid-cols-2   md:items-center gap-5"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#12041e] px-5 py-1.5 rounded-2xl shadow-lg shadow-purple-900/30 transition-all"
            >
              React
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#12041e] px-5 py-1.5 rounded-2xl shadow-lg shadow-purple-900/30 transition-all"
            >
              JavaScript
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#12041e] px-5 py-1.5 rounded-2xl shadow-lg shadow-purple-900/30 transition-all"
            >
              laravel
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#12041e] px-5 py-1.5 rounded-2xl shadow-lg shadow-purple-900/30 transition-all"
            >
              Node.js
            </motion.button>
          </motion.div>
          <motion.a
            href="#projects"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block w-fit self-center md:self-start px-8 py-3 cursor-pointer rounded-md bg-gradient-to-r from-purple-600 to-red-600 text-white font-medium shadow-lg shadow-purple-900/30 hover:shadow-purple-900/50 transition-all"
          >
            View My Work
          </motion.a>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex items-center justify-center md:justify-start gap-x-4"
          >
            <motion.a
              href="https://github.com/walid-cadi"
              target="_blank"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#12041e] px-5 py-3 rounded-2xl shadow-lg shadow-purple-900/30 transition-all"
            >
              <Github size={20} />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/walid-cadi-532b38236/"
              target="_blank"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#12041e] px-5 py-3 rounded-2xl shadow-lg shadow-purple-900/30 transition-all"
            >
              <Linkedin size={20} />
            </motion.a>
          </motion.div>
        </div>
        <ProfileCard
          showUserInfo={true}
          enableTilt={true}
          enableMobileTilt={false}
          contactText="Contact Me"
          onContactClick={() => console.log("Contact clicked")}
        />
      </div>
    </div>
  );
};

export default Hero;
