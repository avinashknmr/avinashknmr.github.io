import { Hero } from "@/components/Hero";
import { WorkEvents } from "@/components/WorkEvents";

export default function Home() {
  return (
    <div className="space-y-20">
      <Hero />
      <WorkEvents />
    </div>
  );
}
