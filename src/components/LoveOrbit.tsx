import { storyTimeline } from "@/data/invitation";
import { SectionHeader } from "./SectionHeader";

export function LoveOrbit() {
  return (
    <section className="section orbit-section" id="story">
      <SectionHeader
        eyebrow="Love orbit"
        title="Their route through the stars"
        text="A short flight log from the first signal to the wedding day."
      />
      <div className="timeline">
        {storyTimeline.map((item) => (
          <article className="timeline-item reveal" key={item.title}>
            <span>{item.year}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
