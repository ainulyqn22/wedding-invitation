import { flightPlan } from "@/data/invitation";
import { SectionHeader } from "./SectionHeader";

export function FlightPlan() {
  return (
    <section className="section" id="schedule">
      <SectionHeader
        eyebrow="Flight plan"
        title="The wedding day sequence"
        text="A smooth route from arrival to reception, with enough time to enjoy each moment."
      />
      <div className="plan-list">
        {flightPlan.map((item) => {
          const Icon = item.icon;
          return (
            <article className="plan-item reveal" key={item.title}>
              <div className="plan-time">{item.time}</div>
              <div className="plan-icon">
                <Icon size={22} aria-hidden="true" />
              </div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
