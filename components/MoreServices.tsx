"use client"
import Link from "next/link";
import React from "react";
import { IoIosArrowRoundForward } from "react-icons/io";

export default function MoreServices() {
    const [current, setCurrent] = React.useState(0);
  const services = [
    {
      title: "Social Media Marketing",
      description:
        "Lorem ipsum dolor sit amet consectetur In orci tempus in potenti ac lectus duis aliquet vel quis commodo scelerisque sociis",
    },
    {
      title: "Search Engine Optimization",
      description:
        "Lorem ipsum dolor sit amet consectetur In orci tempus in potenti ac lectus duis aliquet vel quis commodo scelerisque sociis",
    },
    {
      title: "Pay Per Click Advertising",
      description:
        "Lorem ipsum dolor sit amet consectetur In orci tempus in potenti ac lectus duis aliquet vel quis commodo scelerisque sociis",
    },
  ];
  return (
    <div className="md:px-20 px-4">
      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-5">
          <p className="md:text-5xl max-w-2/3">We collaborate with brands and businesses</p>
          <p className="max-w-3/4 text-lg">
            Lorem ipsum dolor sit amet consectetur In orci tempus in potenti ac
            lectus duis aliquet vel quis commodo scelerisque sociis
          </p>
          <Link href={"#"} className=" text-white py-3 flex items-center place-self-end">
          <span className="bg-white text-black py-5 px-4 border border-indigo-500">
            <IoIosArrowRoundForward className="text-2xl " />
          </span>
          <span className="bg-indigo-500 py-5.5 px-8 hover:bg-indigo-700 text-sm uppercase">
            More Services
          </span>
        </Link>
        </div>
        <div>
            {services.map((service, index) => (
                <div className="border-b border-zinc-200 py-10 mb-5 flex flex-wrap gap-5 items-center relative" key={index} onMouseEnter={()=> setCurrent(index)} onMouseLeave={()=>setCurrent(0)}>
                    <h3 className="text-4xl mb-2 max-w-50 w-full">{service.title}</h3>
                   <IoIosArrowRoundForward className="text-2xl max-w-30 w-full text-indigo-500" />
                    <p className=" text-black/60">{service.description}</p>
                    <div className={`bg-indigo-500  absolute bottom-0 h-[1px] transition-all duration-700 ease-in-out ${current === index ? "w-full" : "w-0"}`} ></div>

                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
