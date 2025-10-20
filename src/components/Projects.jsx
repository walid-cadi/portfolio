import React from "react";
import { motion } from "framer-motion";
import TiltedCard from "./Bits/TiltedCard";
import lions from "../assets/images/projectsimg/lionsgeek.png";
import yes from "../assets/images/projectsimg/yes.png";
import casa from "../assets/images/projectsimg/casa.png";
import eaneer from "../assets/images/projectsimg/eaneer.png";
const Projects = () => {
  const projects = [
    {
      titledCard: "LionsGeek",
      cardLink: "https://lionsgeek.ma/",
      imageSrc: lions,
    },
    {
      titledCard: "Yes Africa",
      cardLink: "https://youthempowermentsummit.africa/",
      imageSrc: yes,
    },
    {
      titledCard: "CasaTourat",
      cardLink: "https://casatourat.ma/",
      imageSrc: casa,
    },
    {
      titledCard: "eaneer",
      cardLink: "https://www.eaneer.com/",
      imageSrc: eaneer,
    },
  ];
  return (
    <div
      id="projects"
      className="w-full h-min-screen bg-gradient-to-b from-black to-[#0f0317] flex flex-col  justify-center items-center  gap-12 text-white px-4 md:py-20 py-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center "
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Featured{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-red-500">
            Projects
          </span>
        </h2>
        <div className="w-30 h-1 bg-gradient-to-r from-purple-500 to-red-500 mx-auto" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20 items-center justify-center"
      >
        {projects.map((project, index) => (
          <TiltedCard
            key={index}
            imageSrc={project.imageSrc}
            tiltedCard={project.titledCard}
            cardLink={project.cardLink}
            containerHeight="330px"
            containerWidth="330px"
            imageHeight="330px"
            imageWidth="330px"
            rotateAmplitude={12}
            scaleOnHover={1.2}
            showMobileWarning={false}
            showTooltip={true}
            displayOverlayContent={true}
            overlayContent={<p className="tilted-card-demo-text"></p>}
          />
        ))}
      </motion.div>
    </div>
  );
};

export default Projects;
