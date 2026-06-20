import { galleryMoments } from "@/data/invitation";
import { SectionHeader } from "./SectionHeader";

export function Gallery() {
  return (
    <section className="section gallery-section" id="gallery">
      <SectionHeader
        eyebrow="Signal gallery"
        title="A few lights from the journey"
        text="Short snapshots from the story guests are gathering to celebrate."
      />
      <div className="gallery-grid">
        {galleryMoments.map((moment, index) => (
          <article className="gallery-card reveal" key={moment.title}>
            <div className={`gallery-art gallery-art-${index + 1}`} aria-hidden="true">
              <span />
            </div>
            <div className="gallery-copy">
              <span>{moment.label}</span>
              <h3>{moment.title}</h3>
              <p>{moment.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
