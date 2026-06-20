import { MapPinned } from "lucide-react";
import { guestNotes, wedding } from "@/data/invitation";
import { SectionHeader } from "./SectionHeader";

export function Coordinates() {
  return (
    <section className="section coordinates" id="coordinates">
      <SectionHeader
        eyebrow="Coordinates"
        title="Where the voyage begins"
        text="A destination designed for vows, dinner, dancing, and a sky full of witnesses."
      />
      <div className="coordinate-layout">
        <div className="map-panel reveal">
          <MapPinned size={42} aria-hidden="true" />
          <h3>{wedding.venue}</h3>
          <p>{wedding.location}</p>
          <div className="orbit-ring" aria-hidden="true" />
        </div>
        <div className="notes-panel reveal delay-1">
          <h3>Guest notes</h3>
          <ul>
            {guestNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
