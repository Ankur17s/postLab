"use client";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.4, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

// for the two heading lines
const headingContainer = {
  hidden: { opacity: 1 }, // keep wrapper visible; children control their own fade
  show: { opacity: 1, transition: { staggerChildren: 0.2 } },
};
const headingLine = item;

const Info = () => {
  return (
    <motion.div
      className="py-24 px-4 lg:px-8 flex flex-col gap-40 md:gap-48 lg:gap-56"
      variants={container}
      initial="hidden"
      whileInView="show"              // 👈 animate when scrolled into view
      viewport={{ once: true, amount: 0.35 }} // trigger when ~35% is visible
    >
      {/* Headings reveal line-by-line */}
      <motion.div variants={headingContainer}>
        <motion.h2 className="text-5xl lg:text-9xl" variants={headingLine}>
          What We're
        </motion.h2>
        <motion.h2 className="text-5xl lg:text-9xl" variants={headingLine}>
          Building
        </motion.h2>
      </motion.div>

      {/* Paragraphs reveal one after another */}
      <motion.p
        className="text-2xl lg:text-3xl px-4 sm:px-6 md:px-20 lg:pl-[15%] lg:pr-[40%]"
        variants={item}
      >
        Post Labs is building a homegrown platform designed for Canadians and
        the future of Canadian media.
      </motion.p>

      <motion.p
        className="text-2xl lg:text-3xl px-4 sm:px-6 md:px-20 lg:pl-[51%] lg:pr-[0%]"
        variants={item}
      >
        At its core is PostOS, our made-in-Canada publishing engine that
        connects local voices, communities, and trusted journalism in one
        seamless digital experience.
      </motion.p>

      <motion.p
        className="text-2xl lg:text-3xl px-4 sm:px-6 md:px-20 lg:pl-[15%] lg:pr-[40%]"
        variants={item}
      >
        Built by Canadians, for Canadians, PostOS is more than just technology —
        it’s a way to bring our stories home.
      </motion.p>
    </motion.div>
  );
};

export default Info;
