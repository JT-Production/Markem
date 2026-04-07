import React from "react";
import { TextReveal } from "@/components/ui/text-reveal";
import Image from "next/image";
import Link from "next/link";
import { IoIosArrowRoundForward } from "react-icons/io";
import Stats from "./Stats";
export default function Textreveall() {
  return (
    <div className="md:px- ">
      <TextReveal>
        Drive More Traffic, Boost Engagement, and Maximize Conversions – We
        Craft Data-Driven Digital Marketing Strategies that Deliver Measurable
        Results and Propel Your Business Forward.
      </TextReveal>
      <div className="grid md:grid-cols-2 gap-4 px-4">
        <div className="md:px-30 border-r-1 border-r-black/80">
          <Image
            src={"/images/videopic.webp"}
            alt="marketing"
            width={1000}
            height={1000}
            className="w-full h-auto"
          />
        </div>
        <div className="space-y-5 borde  px-5">
          <p className="text-2xl ">Multimedia Integration </p>
          <p className="w-3/4 text-black/40">
            Lorem ipsum dolor sit amet consectetur Inorci
            tempus inmi potenti ac lectus duis aliquet vel quis commodo
            scelerisque sociis sed Felis gravida turpis amet pretium Mus
            imperdiet justo aliquam tellus euismod nulla sed.
          </p>
           <Link href={"#"} className=" text-white py-3 flex items-center ">
          <span className="bg-white text-black py-5 px-4 border border-indigo-500">
            <IoIosArrowRoundForward className="text-2xl " />
          </span>
          <span className="bg-indigo-500 py-5.5 px-5 hover:bg-indigo-700 text-sm uppercase">
            Know More
          </span>
        </Link>
        </div>
      </div>
      <Stats/>
    </div>
  );
}
