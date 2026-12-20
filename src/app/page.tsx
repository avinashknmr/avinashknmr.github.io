import { Hero } from "@/components/Hero";
import { Highlights } from "@/components/home/Highlights";
import { FocusAreas } from "@/components/home/FocusAreas";
import { LeadershipJourney } from "@/components/home/LeadershipJourney";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { ContactCTA } from "@/components/home/ContactCTA";

export default function Home() {
  return (
    <div className="space-y-24">
      <Hero />
      <Highlights />
      <FocusAreas />
      <LeadershipJourney />
      <FeaturedWork />
      <ContactCTA />
    </div>
  );
}
