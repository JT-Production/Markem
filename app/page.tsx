import FallingPills from "@/components/FallingPills";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import ImageCarousel from "@/components/ImageCarousel";
import MoreServices from "@/components/MoreServices";
import Services from "@/components/Services";
import Testimonial from "@/components/Testimonial";
import Textreveal from "@/components/Textreveall";
import Textscroll from "@/components/Textscroll";
import Timeline from "@/components/Timeline";



export default function Home() {
  return (
  <div className="">
  <Hero/>
  <Textreveal/>
  {/* <Textscroll/> */}
  <Services/>
  <FallingPills/>
  <Timeline/>
  <ImageCarousel/>
  <MoreServices/>
  <Testimonial/>
  <Footer/>
  </div>
  );
}
