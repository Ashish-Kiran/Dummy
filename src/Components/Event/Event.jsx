import React from 'react';
import './Event.css';
import { eventData } from './../../assets/EventData.js';

const EventCard = ({ title, description, img }) => (
  <article className="event-card">
    <img className="event-card__image" src={img} alt={title} />
    <div className="event-card__body">
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  </article>
);

const EventsSection = () => (
  <main className="events-page">
    <section className="events-glass-panel" aria-labelledby="events-title">
      <p className="events-eyebrow">ANARC · EVENTS</p>
      <h1 id="events-title">Student Orientation &amp; Registration Program (SOAR)</h1>
      <p className="events-intro">
        SOAR introduces freshers to our robotics club, its mentors, completed builds,
        and current projects. Explore our upcoming classes and workshops below.
      </p>

      <div className="events-grid">
        {eventData.map((event) => (
          <EventCard key={event.id} {...event} />
        ))}
      </div>
    </section>
  </main>
);

export default EventsSection;
