import Contact from "@/components/Contact";
import Driver from "@/components/Driver";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import JourneyNav from "@/components/JourneyNav";
import RoadLog from "@/components/RoadLog";
import RoadScene from "@/components/RoadScene";
import Stops from "@/components/Stops";
import Toolkit from "@/components/Toolkit";

export default function Home() {
  return (
    <>
      <RoadScene />
      <div className="grain" aria-hidden="true" />
      <JourneyNav />
      <main id="main" className="relative z-10">
        <Hero />
        <Driver />
        <Toolkit />
        <Stops />
        <RoadLog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
