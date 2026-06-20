import { Coordinates } from "@/components/Coordinates";
import { FlightPlan } from "@/components/FlightPlan";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { LoveOrbit } from "@/components/LoveOrbit";
import { MissionBrief } from "@/components/MissionBrief";
import { Rsvp } from "@/components/Rsvp";

export default function Home() {
  return (
    <main>
      <Hero />
      <MissionBrief />
      <LoveOrbit />
      <FlightPlan />
      <Gallery />
      <Coordinates />
      <Rsvp />
    </main>
  );
}
