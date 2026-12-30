import GridBackground from "../components/GridBackground";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import PageSections from "../components/PageSection";

export default function Home() {
  return (
    <>
      <GridBackground />
      <Navbar />
      <HeroSection />
      <PageSections />
    </>
  );
}