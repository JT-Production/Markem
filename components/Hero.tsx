"use client";
import React, { useEffect } from "react";
import Navbar from "./Navbar";
import hero1 from "../public/images/hero1.webp";
import hero2 from "../public/images/hero2.webp";
import hero3 from "../public/images/hero3.webp";
import Link from "next/link";
import { IoIosArrowRoundForward } from "react-icons/io";
import AOS from 'aos';


export default function Hero() {
  const HeroContent = [
    {
      title: "Transform Clicks into Conversions",
      imageUrl: hero1,
    },
    {
      title: "Smart Marketing Real Results",
      imageUrl: hero2,
    },
    {
      title: "Innovate the Future Go Digital",
      imageUrl: hero3,
    },
  ];
  useEffect(() => {
    AOS.init({
      once: true,
    });
  });
  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % HeroContent.length);
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(interval);
  }, []);
 return (
    <div className="relative h-[110vh] ">
      {/* Background layer (fills the hero and stays behind content) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* vertical guide lines */}
        <div>
          <div className="absolute top-0 left-1/4 w-px h-full bg-white opacity-30"></div>
          <div className="absolute top-0 left-1/2 w-px h-full bg-white opacity-30"></div>
          <div className="absolute top-0 left-3/4 w-px h-full bg-white opacity-30"></div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#170939] to-transparent opacity-80 blur-3xl"></div>

        <img
          src={HeroContent[currentIndex].imageUrl.src}
          alt={"hero"}
          className="object-cover w-full h-full transition-all duration-700 ease-in-out "
        />
      </div>

      {/* Content layer (above background) */}
      <div className="relative z-10 w-full h-full flex flex-col justify-center items-start px-12">
        <h1 className="text-white text-5xl md:w-1/3 md:text-7xl" data-aos="fade-up" data-aos-duration="1000">
          {HeroContent[currentIndex].title}
        </h1>
        <Link href={"#"} className=" text-white py-3 flex items-center ">
          <span className="bg-white text-black py-5 px-4">
            <IoIosArrowRoundForward className="text-2xl " />
          </span>
          <span className="bg-indigo-500 py-5.5 px-5 hover:bg-indigo-700 text-sm uppercase">
            Schedule a call
          </span>
        </Link>

        <div className="absolute -bottom-20 left-0 w-full overflow-hidden z-10 ">
          <div className="flex animate-scroll whitespace-nowrap">
            <p className="md:text-[250px] font-bol text-4xl text-white pr-8">
              Markem Marketing Agency
            </p>
            <p className="md:text-[250px] font-bol text-4xl text-white pr-8">
              Markem Marketing Agency
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 15s linear infinite;
        }
      `}</style>

      <Navbar />
    </div>
  );
}
