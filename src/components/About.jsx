import { motion } from "framer-motion";
import { File } from "lucide-react";

const About = () => {
  return (
    <div
      id="about"
      className="w-full  bg-gradient-to-b from-black to-[#0f0317] flex flex-col  justify-center items-center  gap-12 text-white px-4 md:py-20 py-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center "
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          About{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-red-500">
            Me
          </span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-red-500 mx-auto" />
      </motion.div>
      <div className="flex flex-col md:flex-row justify-center items-center  gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="lg:w-1/2 md:w-3/4 "
        >
          <h3 className="text-2xl font-bold text-center mb-6 text-purple-300">
            Passionate Full Stack Developer
          </h3>
          <p className="text-gray-300 mb-6 leading-relaxed text-center md:text-left  ">
            I'm Walid Cadi, a full-stack developer that loves to building
            advanced, responsive and interactive web applications. My method
            integrates technical capability with creative design in order to
            create solutions that are functional and aesthetically pleasing.
          </p>
          <p className="text-gray-300 mb-6 leading-relaxed text-center md:text-left ">
            My dedication to good design extends beyond my day job and you can
            see that on many of the below sites where I integrate cutting edge
            web technology with compelling, user-centered design. I think really
            great development is all around creating interfaces that users
            actually enjoy on a practical and emotional level.
          </p>
          <div className="flex justify-center space-x-4">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 rounded-md bg-gradient-to-r from-purple-600 to-red-600 text-white font-medium shadow-lg shadow-purple-900/30 hover:shadow-purple-900/50 transition-all"
            >
              Contact Me
            </motion.a>
            {/* <motion.a
              href="/assets/pdf/walid_resume.pdf"
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 flex items-center gap-2 rounded-md border border-purple-500 text-purple-300 font-medium hover:bg-purple-900/20 transition-all"
            >
              Resume <File size={17} />
            </motion.a> */}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
