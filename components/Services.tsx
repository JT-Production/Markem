"use client"
import React from "react";
import media from "../public/images/Media.webp";
import analytics from "../public/images/Analytics.webp";
import content from "../public/images/Content.webp";
import social from "../public/images/Social.webp";
import brand from "../public/images/Brand.webp";
import email from "../public/images/Email.webp";
import Image from "next/image";
import { BsArrowUp } from "react-icons/bs";
import { GoArrowUpRight } from "react-icons/go";

export default function Services() {
    const [index, setIndex] = React.useState(0);
  const Services = [
    {
      title: "Media Planning and Buying",
      image: media,
    },
    {
      title: "Analytics & Performance",
      image: analytics,
    },
    {
      title: "Content Marketing",
      image: content,
    },
    {
      title: "Social Media Marketing",
      image: social,
    },
    {
      title: "Branding & Identity",
      image: brand,
    },
    {
      title: "Email Marketing",
      image: email,
    },
  ];

  return (
    <div className="md:px-20 px-4 py-20">
      <div className="grid md:grid-cols-2 md:gap-10">
        <div className="flex justify-center items-cente ">
            <Image src={Services[index].image} alt={Services[index].title} width={1000} height={1000} className="object-cover md:w-4/5 md:h-1/2  md:mb-10 md:max-h-2/3"/>
        </div>
       <div className="">
         {Services.map((service, idx) => (
          <div
            key={idx}
            className={`p-4 py-8 border-b hover:py-12 transition-all duration-700 ease-in-out cursor-pointer flex items-center gap-6 ${idx === 0 && index === 0 ? "opacity-100" : index === idx ? "opacity-100": "opacity-30" }`}
            onMouseEnter={() => setIndex(idx)}
          >
            <GoArrowUpRight className={`text-4xl text-indigo-500 ${index === idx ? "block" : "hidden"} transition-all duration-700 ease-in-out`}  />
            <h3 className="md:text-[42px] text-2xl flex gap-4" >{service.title} <span className="text-[20px] text-indigo-500">0{idx +1}</span></h3>
          </div>
        ))}
       </div>
      </div>
    </div>
  );
}
