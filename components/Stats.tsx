import React from "react";
import { BsArrowUp } from "react-icons/bs";

export default function Stats() {
  return (
    <div className="grid md:grid-cols-4 gap-8 p-16 ">
      <div className="space-y-10">
        <p className=" py-5 border-b-1 flex gap-2"> <BsArrowUp className="text-2xl" /><span className="text-7xl">125</span> <span className="text-indigo-600 text-7xl">+</span></p>
        <div className="space-y-5">
          <p className="uppercase text-lg ">Projects Completed</p>
          <p className="text-black/45">
            Lorem ipsum dolor amet consectetur Inorci tempus inmi potenti lectus
          </p>
        </div>
      </div> {/* 1st */}
      <div className="space-y-10">
        <p className=" py-5 border-b-1 flex gap-2"> <BsArrowUp className="text-2xl" /><span className="text-7xl">150</span> <span className="text-indigo-600 text-7xl">+</span></p>
        <div className="space-y-5">
          <p className="uppercase text-lg ">Awards winning</p>
          <p className="text-black/45">
            Lorem ipsum dolor amet consectetur Inorci tempus inmi potenti lectus
          </p>
        </div>
      </div> {/* 1st */}
      <div className="space-y-10">
        <p className=" py-5 border-b-1 flex gap-2"> <BsArrowUp className="text-2xl" /><span className="text-7xl">98</span> <span className="text-indigo-600 text-7xl">%</span></p>
        <div className="space-y-5">
          <p className="uppercase text-lg ">Client Satisfaction</p>
          <p className="text-black/45">
            Lorem ipsum dolor amet consectetur Inorci tempus inmi potenti lectus
          </p>
        </div>
      </div> {/* 1st */}
      <div className="space-y-10">
        <p className=" py-5 border-b-1 flex gap-2"> <BsArrowUp className="text-2xl" /><span className="text-7xl">30</span> <span className="text-indigo-600 text-7xl">+</span></p>
        <div className="space-y-5">
          <p className="uppercase text-lg">Years of experiences</p>
          <p className="text-black/45 ">
            Lorem ipsum dolor amet consectetur Inorci tempus inmi potenti lectus
          </p>
        </div>
      </div> {/* 1st */}
    </div>
  );
}
