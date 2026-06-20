import Image from "next/image";
import { CalendarHeart, Send } from "lucide-react";
import { wedding } from "@/data/invitation";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="star-field" aria-hidden="true" />
      <div className="hero-copy reveal">
        <p className="eyebrow">Wedding transmission received</p>
        <h1>{wedding.couple}</h1>
        <p className="hero-lede">
          Request the honor of your presence as they launch their next orbit
          together in a celebration of love, starlight, and forever.
        </p>
        <div className="hero-actions" aria-label="Invitation actions">
          <a className="button primary" href="#rsvp">
            <Send size={18} aria-hidden="true" />
            RSVP
          </a>
          <a className="button secondary" href="#details">
            <CalendarHeart size={18} aria-hidden="true" />
            View Details
          </a>
        </div>
      </div>

      <div className="hero-visual reveal delay-1" aria-label="Spaceship wedding artwork">
        <Image
          src="/space-wedding.svg"
          alt="A wedding spaceship traveling through stars toward a glowing planet"
          fill
          priority
          sizes="(max-width: 900px) 92vw, 46vw"
        />
      </div>

      <div className="hero-date reveal delay-2">
        <span>{wedding.dateTime}</span>
        <strong>{wedding.location}</strong>
      </div>
    </section>
  );
}
