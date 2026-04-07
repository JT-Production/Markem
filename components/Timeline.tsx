import TimelineItem from "./TimelineItem";
import influence from "../public/images/Influencer.webp";
import hash from "../public/images/Hashtag.webp";
import social from "../public/images/Social advert.webp";
import Link from "next/link";
import { IoIosArrowRoundForward } from "react-icons/io";

export default function Timeline() {
  return (
    <section className="relative bg-[#E5F1FE] overflow-hidden">
      
      {/* Top curve */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 w-full h-[120px]"
      >
        <path
          d="M0,80 C240,20 480,0 720,0 960,0 1200,20 1440,40 L1440,0 L0,0 Z"
          fill="#ffffff"
        />
      </svg>

      {/* Content */}
      <div className="px-6">
        <div className="max-w-7xl mx-auto py-32 space-y-10">
          <p className="text-5xl max-w-xl mx-auto text-center">
            Bring Your Brand to Life with Creative Social Content
          </p>

          <TimelineItem
            index="01"
            title="Influencer Marketing"
            description="Lorem ipsum dolor sit amet, consectetur Pellentesque rutrum in ante eget viverra. Nulla fermentum fermentum urna id viverra dui nec magna Lorem ipsum dolor sit consectetur adipi"
            image={influence}
          />

          <TimelineItem
            index="02"
            title="Campaign Strategy"
            description="Lorem ipsum dolor sit amet, consectetur Pellentesque rutrum in ante eget viverra. Nulla fermentum fermentum urna id viverra dui nec magna Lorem ipsum dolor sit consectetur adipi"
            image={hash}
            reverse
          />

          <TimelineItem
            index="03"
            title="Distribution & Growth"
            description="Lorem ipsum dolor sit amet, consectetur Pellentesque rutrum in ante eget viverra. Nulla fermentum fermentum urna id viverra dui nec magna Lorem ipsum dolor sit consectetur adipi"
            image={social}
          />
          <div className="grid md:grid-cols-2 gap-5 py-20  ">
            <p className="max-w-xl md:text-5xl text-3xl">Empowering Businesses to Achieve Goals with</p>
            {/* <div className=" place-self-end">button</div> */}
            <Link href={"#"} className=" text-white py-3 flex items-center place-self-end">
          <span className="bg-white text-black py-5 px-6 border border-indigo-500">
            <IoIosArrowRoundForward className="text-2xl " />
          </span>
          <span className="bg-indigo-500 py-5.5 px-10 hover:bg-indigo-700 text-sm uppercase">
            Join the Community
          </span>
        </Link>
        </div>
        </div>
        
      </div>
    </section>
  );
}
