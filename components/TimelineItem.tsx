"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { StaticImageData } from "next/image";

type Props = {
  index: string;
  title: string;
  description: string;
  image: StaticImageData;
  reverse?: boolean;
};

export default function TimelineItem({
  index,
  title,
  description,
  image,
  reverse = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={ref}
      className="grid md:grid-cols-[1fr_40px_1fr] gap-12 min-h-[50vh] items-center "
    >
      {/* IMAGE */}
      <div
        className={
          reverse
            ? "md:order-3 flex justify-center"
            : "order-1 flex justify-center"
        }
      >
        <Image
          src={image}
          alt={title}
          width={600}
          height={450}
          className=" object-cover"
        />
      </div>

      {/* TIMELINE LINE */}
      <div className="order-2 relative flex justify-center h-full">
        {/* Static grey line */}
        <div className="absolute w-[1.5px] h-full bg-gray-300" />

        {/* Animated black line */}
        <motion.div
          style={{ height: lineHeight }}
          className="absolute top-0 w-[1.5px] bg-black"
        />

        {/* Dot */}
        <div className="absolute top-0 w-3 h-3 rounded-full md:bg-black " />
      </div>

      {/* TEXT */}
      <div
        className={
          reverse ? "order-1 text-right ml-auto max-w-md" : "order-3 max-w-md"
        }
      >
        <span className="text-lg text-gray-500">— {index}</span>
        <h3 className="text-3xl  mt-2">{title}</h3>
        <p className="mt-4 text-gray-600">{description}</p>
      </div>
    </section>
  );
}
