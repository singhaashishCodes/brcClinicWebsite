import Image from "next/image";
import Hero from "./components/homeScreen";
import HowWeWork from "./components/howWeWork";
import OurTherapies from "./components/ourTherapy";
import OurProducts from "./components/ourProducts";
import OurServices from "./components/services";
import Testimonials from "./components/testinomials";

export default function Home() {
  return (
    <div className="">
     <Hero/>
     <HowWeWork/>
     <OurServices/>
     <OurTherapies/>
     <OurProducts/>
     {/* <Testimonials/> */}
    </div>
  );
}
