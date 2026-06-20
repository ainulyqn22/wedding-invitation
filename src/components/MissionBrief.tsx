import { missionStats, wedding } from "@/data/invitation";
import { SectionHeader } from "./SectionHeader";

export function MissionBrief() {
  return (
    <section className="section" id="details">
      <SectionHeader
        eyebrow="Mission brief"
        title="A clear path to the celebration"
        text="Everything guests need first: date, time, location, and the love story's starting point."
      />
      <div className="stat-grid">
        {missionStats.map((item) => {
          const Icon = item.icon;
          return (
            <article className="stat-card reveal" key={item.label}>
              <Icon size={24} aria-hidden="true" />
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </article>
          );
        })}
      </div>
      <div className="brief-panel reveal">
        <p>
          From their first meeting in {wedding.since} to this wedding launch,
          Romeo and Juliet have stayed in the same orbit. Now they are ready to
          celebrate with the people who helped light the way.
        </p>
      </div>
    </section>
  );
}
