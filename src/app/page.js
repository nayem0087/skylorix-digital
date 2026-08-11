import About from "@/components/About";
import CaseStudies from "@/components/CaseStudies";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import StatsSection from "@/components/StatsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import WorkProcess from "@/components/WorkProcess";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <Hero/>
        <Services/>
        <About/>
        <CaseStudies/>
        <StatsSection/>
        <WhyChooseUs/>
        <WorkProcess/>
    </div>
  );
}
