"use client";

import { motion, Variants } from "framer-motion";
import { useMemo } from "react";

type PillData = {
  text: string;
  rotate: number;
  x: number;
  y: number;
  scale: number;
  z: number;
};

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const pillVariants: Variants = {
  hidden: (custom: PillData) => ({
    y: -140,
    x: custom.x,
    rotate: custom.rotate,
    opacity: 0,
    scale: custom.scale,
  }),
  show: (custom: PillData) => ({
    y: custom.y,
    x: custom.x,
    rotate: custom.rotate,
    opacity: 1,
    scale: custom.scale,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 9,
      mass: 1.2,
    },
  }),
};

export default function FallingPills() {
  const items = [
    "BRANDING",
    "MARKETING",
    "DEVELOPMENT",
    "ANIMATION",
    "RESEARCH",
    "ILLUSTRATION",
    "DESIGN",
    "DISTRIBUTION",
  ];

  // generate randomness ONCE
  // const pills: PillData[] = items.map((text) => ({
  //   text,
  //   rotate: Math.random() * 50 - 20,     // -20° to +20°
  //   x: Math.random() * 90 - 40,           // left/right drift
  //   y: Math.random() * 20,                // uneven ground
  //   scale: Math.random() * 0.15 + 0.95,   // slight size diff
  // }));

  const pills = useMemo<PillData[]>(
    () =>
      items.map((text) => ({
        text,
        rotate: Math.random() * 50 - 20, // -20° to +20°
        x: Math.random() * 90 - 40, // left/right drift
        y: Math.random() * 20, // uneven ground
        scale: Math.random() * 0.15 + 0.95,
        z: Math.floor(Math.random() * 10),
      })),
    [],
  );

  return (
    <motion.div
      // variants={container}
      // initial="hidden"
      // animate="show"
      // whileInView="show"
      // viewport={{ once: true, amount: 0.4 }}
        variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      className="relative flex flex-wrap gap-2 items-end  justify-center items-center py-20"
    >
      {pills.map((pill) => (
        <motion.div
          key={pill.text}
          custom={pill}
          variants={pillVariants}
          className="pill bg-[#170939] rounded-full px-5 py-2 text-white  shadow-lg text-2xl"
          // style={{ zIndex: Math.floor(Math.random() * 10) }}
          style={{ zIndex: pill.z }}
        >
          {pill.text}
        </motion.div>
      ))}
    </motion.div>
  );
}
