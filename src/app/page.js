import About from "@/components/About";
import CaseStudies from "@/components/CaseStudies";
import ContactSection from "@/components/ContactSection";
import Hero from "@/components/Hero";
import ProcessSection from "@/components/Process";
import Services from "@/components/Services";
import ServicesPillarsSection from "@/components/ServicesPillars";
import StatsSection from "@/components/StatsSection";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";
import WhyDifferent from "@/components/WhyDifferent";
// import WorkProcess from "@/components/WorkProcess";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <Hero/>
        <About/>
        <Services/>
        <WhyDifferent/>
        <ProcessSection/>
        <ServicesPillarsSection/>
        <CaseStudies/>
        <StatsSection/>
        <ContactSection/> 
        <WhyChooseUs/>
        {/* <WorkProcess/> */}
        <Testimonials/>
    </div>
  );
}
