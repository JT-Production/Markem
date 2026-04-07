"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import market from  "../public/images/Analytics.webp"
import influence from  "../public/images/Influencer.webp"
import campaign from  "../public/images/Content.webp"
import brand from  "../public/images/Brand.webp"

export default function ImageCarousel() {
  const [current, setCurrent] = useState(0)

const slides = [
  {
    image: market,
    title: "Marketing Analysis",
    tag: "REVENUE GROWTH",
  },
  {
    image: influence,
    title: "Influencer Marketing",
    tag: "CAMPAIGN PERFORMANCE",
  },
  {
    image: campaign,
    title: "Campaign Perform",
    tag: "CUSTOMER INSIGHTS",
  },
  {
    image:brand,
    title: "Brand Strategy",
    tag: "AWARENESS",
  },
  {
    image:brand,
    title: "Brand Strategy",
    tag: "AWARENESS",
  },
]


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="w-full overflow-hidden py-20 md:px-20 px-10">
      <div
        className="flex gap-14 transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 60}%)` }}
      >
        {slides.map((slide, index) => {
          const isActive = index === current

          return (
            <div
              key={index}
              className={`
                shrink-0 w-[85vw] md:w-[60vw] lg:w-[50vw]
                transition-all duration-500
                ${isActive ? "opacity-100" : "opacity-40"}
              `}
            >
              {/* IMAGE */}
              <div
                className={`
                  relative h-[280px] md:h-[340px] lg:h-[380px]
                  transition-transform duration-500
                  ${isActive ? "scale-100" : "scale-95"}
                `}
              >
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover "
                />
              </div>

              {/* TEXT BELOW IMAGE */}
              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h3
                    className={`
                      text-xl md:text-2xl font-medium
                      ${isActive ? "text-slate-900" : "text-slate-400"}
                    `}
                  >
                    {slide.title}
                  </h3>
                  <ArrowUpRight
                    className={`w-8 h-8 transition-opacity text-indigo-600
                      ${isActive ? "opacity-100" : "opacity-0"}
                    `}
                  />
                </div>

                <span
                  className={`
                    text-xs tracking-widest uppercase
                    ${isActive ? "text-slate-500" : "text-slate-300"}
                  `}
                >
                  {slide.tag}
                </span>
              </div>

              {/* underline */}
              <div className="mt-4 h-px w-full bg-slate-200" />
            </div>
          )
        })}
      </div>
    </div>
  )
}
