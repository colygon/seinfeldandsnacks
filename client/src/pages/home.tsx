import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ScheduleSection from "@/components/schedule-section";
import EpisodesSection from "@/components/episodes-section";
import ActivitiesSection from "@/components/activities-section";
import MenuSection from "@/components/menu-section";
import RsvpSection from "@/components/rsvp-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ScheduleSection />
      <EpisodesSection />
      <ActivitiesSection />
      <MenuSection />
      <RsvpSection />
      <Footer />
    </div>
  );
}
