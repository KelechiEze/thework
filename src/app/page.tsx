import Hero from "@/components/hero/Hero";
import Cta from "@/components/sections/Cta";
import Faq from "@/components/sections/Faq";
import Insights from "@/components/sections/Insights";
import LoopBack from "@/components/sections/LoopBack";
import Services from "@/components/sections/Services";
import Showcase from "@/components/sections/Showcase";
import Statement from "@/components/sections/Statement";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import StoryMotion from "@/components/stories/StoryMotion";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <StoryMotion />
        <Showcase />
        <Insights />
        <Services />
        <Statement />
        <Stats />
        <Testimonials />
        <Faq />
      </main>
      <Cta />
      <LoopBack />
    </>
  );
}
