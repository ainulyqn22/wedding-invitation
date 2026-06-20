"use client";

import { FormEvent, useState } from "react";
import { MailCheck } from "lucide-react";
import { wedding } from "@/data/invitation";
import { SectionHeader } from "./SectionHeader";

export function Rsvp() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="section rsvp-section" id="rsvp">
      <SectionHeader
        eyebrow="RSVP"
        title="Confirm your seat on board"
        text={`Please respond by ${wedding.rsvpBy}. This form is ready for a future RSVP endpoint.`}
      />
      <form className="rsvp-form reveal" onSubmit={handleSubmit}>
        <label>
          Full name
          <input name="name" type="text" placeholder="Your name" required />
        </label>
        <label>
          Attendance
          <select name="attendance" defaultValue="" required>
            <option value="" disabled>
              Select response
            </option>
            <option value="attending">Joyfully attending</option>
            <option value="not-attending">Sending love from afar</option>
          </select>
        </label>
        <label>
          Message
          <textarea name="message" placeholder="Leave a note for Romeo and Juliet" rows={4} />
        </label>
        <button className="button primary" type="submit">
          <MailCheck size={18} aria-hidden="true" />
          Send RSVP
        </button>
        {submitted ? (
          <p className="rsvp-confirmation" role="status">
            Transmission drafted. Connect this form to an RSVP endpoint when one is ready.
          </p>
        ) : null}
      </form>
    </section>
  );
}
