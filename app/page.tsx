import { Arch, ArchMark, Heading, Ornament, Photo, Verse } from "@/components/primitives";
import { Countdown, MotionController, Navigation, Schedule } from "@/components/interactions";
import { Opening } from "@/components/opening";
import { brideParty, guestEvents, milestones, navigation, photos, rsvp, verses, wedding } from "@/lib/wedding";

const counts = ["One day", "Two days", "Three days"];
const venuePhoto = (id: string) => `venue${id[0].toUpperCase()}${id.slice(1)}`;

// Server-side filter: events a guest isn't invited to never reach their phone.
export default async function Home({ searchParams }: { searchParams: Promise<{ i?: string | string[] }> }) {
  const events = guestEvents((await searchParams).i);
  const invited = events.length > 0;
  const main = events.find(e => e.id === "baraat") ?? events[0];
  // The bride's side is hidden from the base URL and from Walima-only combinations; the all-three invite sees it.
  const showParty = invited && (events.length === 3 || !events.some(e => e.id === "walima"));
  const hidden = [...(invited ? [] : ["events", "schedule", "venue", "contact"]), ...(showParty ? [] : ["party"])];
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <svg className="clip-definitions" aria-hidden="true"><defs><clipPath id="portrait-arch" clipPathUnits="objectBoundingBox"><path d="M0 1V.513C0 .205 .323 .103 .5 0C.677 .103 1 .205 1 .513V1Z" /></clipPath><clipPath id="landscape-arch" clipPathUnits="objectBoundingBox"><path d="M0 1V.667C0 .267 .323 .133 .5 0C.677 .133 1 .267 1 .667V1Z" /></clipPath><clipPath id="hero-arch" clipPathUnits="objectBoundingBox"><path d="M0 1V.633C0 .247 .318 .127 .5 0C.682 .127 1 .247 1 .633V1Z" /></clipPath></defs></svg>
    <Opening date={main?.date} /><Navigation links={navigation.filter(([id]) => !hidden.includes(id))} /><MotionController />
    <main id="main">
      <section id="hero" className="hero section-shell" aria-label="Wedding invitation">
        <div className="hero-image"><Photo id="hero" className="hero-photo" priority /></div>
        <div className="hero-copy center">
          <p className="arabic hero-enter delay-bismillah" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم</p>
          <div className="hero-enter delay-ornament"><Ornament /></div>
          <figure className="hero-couple" aria-hidden="true"><svg className="hero-couple-arch" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 100V63.3C0 24.7 31.8 12.7 50 0C68.2 12.7 100 24.7 100 63.3V100Z" /><path d="M4 100V64C4 28 34 16 50 4.5C66 16 96 28 96 64V100" /></svg><img src="/images/couple.webp" alt="" width={395} height={617} fetchPriority="high" /></figure>
          <h1><span className="mask"><span className="name-enter delay-bride">{wedding.bride}</span></span><em className="hero-enter delay-groom">&amp;</em><span className="mask"><span className="name-enter delay-groom">{wedding.groom}</span></span></h1>
          <p className="body hero-enter delay-intro">With the blessings of Allah, we invite you to join us as we begin our life together.</p>
          {main && <><p className="meta hero-enter delay-date">{main.date}<span className="inline-diamond" />{main.city ?? wedding.city}</p>
          <Countdown date={main.date} target={main.target} />
          <a className="btn btn-solid hero-enter delay-button" href="#events">View Events</a></>}        </div>
      </section>

      <section id="invitation" className="section invitation center">
        <div className="jaali" aria-hidden="true" /><Arch />
        <div className="invitation-copy center">
          <p className="greeting reveal">Assalam-o-Alaikum</p><Ornament />
          <p className="eyebrow reveal">Together with our families</p>
          <p className="body reveal">We request the honour of your presence<br />at the wedding celebration of</p>
          <h2 className="invitation-names reveal">{wedding.bride}<em>&amp;</em>{wedding.groom}</h2>
          <Verse verse={verses.invitation} className="reveal" />
        </div>
      </section>

      <section id="story" className="section story">
        <div className="story-copy"><Heading label="Our Story">Two families, one story</Heading><p className="body reveal">{wedding.story}</p>
          <div className="story-rail">{milestones.map(({ year, title, note }, i) => <div className="timeline-row reveal from-left" key={title} style={{ transitionDelay: `${i * 110}ms` }}><span className="timeline-time">{year === milestones[i - 1]?.year ? "" : year}</span><div className="timeline-copy"><h3>{title}</h3><p>{!invited && i === milestones.length - 1 ? wedding.city : note}</p></div></div>)}</div>
        </div>
      </section>

      {invited ? <section id="events" className="section events-section"><Heading label="The Celebrations">Wedding Events</Heading><p className="body section-intro reveal">{counts[events.length - 1]} of celebration. We would be honoured to have you{events.length > 1 ? " at each of them" : ""}.</p>
        <div className="event-grid">{events.map((event, i) => <article key={event.id} className={`event-card reveal ${event === main ? "main-event" : ""}`} style={{ transitionDelay: `${i * 180}ms` }}>{event === main && events.length > 1 && <p className="eyebrow">The Main Day</p>}<Photo id={event.id} className="landscape-arch" /><h3>{event.name}</h3><p className="meta">{event.short} · {event.time}</p><div className="short-rule" /><p className="event-venue">{event.venue} · {event.city ?? wedding.city}</p><p className="dress-code">Dress code: {event.dress}</p><p className="body">{event.description}</p><a href={`#venue-${event.id}`} className={`btn ${event === main ? "btn-gold" : "btn-outline"}`}>View Location</a></article>)}</div>
      </section> : <section id="events" className="section center"><Heading label="The Celebrations">Event details</Heading><p className="body reveal">Dates, venues and timings are in the personal invitation link we sent you.</p></section>}


      {showParty && <section id="party" className="section party"><Heading label="The Bride’s Side">Standing beside <em>her</em></Heading>
        {brideParty.map(group => <div className="party-group" key={group.label}>
          <div className="party-label reveal"><span className="short-rule" /><p className="eyebrow">{group.label}</p><span className="short-rule" /></div>
          {group.people.some(person => person.src)
            ? <div className="party-grid">{group.people.map((person, i) => <article className="party-card reveal settle" key={`${group.label}-${i}`} style={{ transitionDelay: `${i * 110}ms` }}><Photo photo={{ src: person.src ?? "", alt: person.alt ?? `${person.name}, portrait`, position: person.position, zoom: person.zoom }} className="portrait-arch" sizes="(min-width: 1100px) 275px, (min-width: 768px) 230px, 45vw" /><h3>{person.name}</h3><p>{person.role}</p></article>)}</div>
            : <p className="party-names reveal">{group.people.map((person, i) => <span className="party-name" key={`${group.label}-${i}`}>{person.name}</span>)}</p>}
        </div>)}
      </section>}

      {invited && <section id="schedule" className="section schedule"><Heading label={["On the Day", "Through Both Days", "Through the Three Days"][events.length - 1]}>Every moment, together</Heading><Schedule events={events} /></section>}

      {invited && <section id="venue" className="section venues"><Heading label="Venues & Directions">Where to find us</Heading><div className="venue-list">{events.map((event, i) => <article key={event.id} id={`venue-${event.id}`} className={`venue-block venue-${i}`}><div className={`venue-image reveal ${i === 1 ? "from-right" : "from-left"}`}>{!photos[venuePhoto(event.id)].src && event.mapQuery ? <iframe src={`https://maps.google.com/maps?q=${event.mapQuery}&z=15&output=embed`} loading="lazy" title={`${event.venue} map`} style={{ width: "100%", height: "100%", border: 0 }} /> : <Photo id={venuePhoto(event.id)} />}</div><div className={`venue-copy reveal ${i === 1 ? "from-left" : "from-right"}`}><p className="eyebrow">{event.name} · {event.date}</p><h3>{event.venue}</h3><div className="short-rule" /><p className="body">{event.address && <>{event.address}<br /></>}{event.city ?? wedding.city}, Pakistan</p><div className="venue-actions">{event.mapQuery ? <><a className="btn btn-solid" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.mapQuery)}`}>Open in Google Maps</a><a className="btn btn-outline" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(event.mapQuery)}`}>Get Directions</a></> : <p className="venue-pending">Location and directions will be shared here once confirmed.</p>}</div></div></article>)}</div></section>}


      <section id="rsvp" className="section rsvp center"><Heading>Looking <em>Forward</em></Heading>
        <p className="meta reveal">Muntazir · Awaiting you with love</p>
        <ul className="rsvp-actions reveal">{rsvp.names.map((n) => <li key={n}>{n}</li>)}</ul>
      </section>

      {invited && <section id="contact" className="section contact center"><Heading label="Contact">Get in <em>touch</em></Heading>
        <ul className="rsvp-contacts reveal">{rsvp.contacts.map(([n, tel]) => <li key={tel}>{n}<a href={`tel:+92${tel.slice(1)}`} aria-label={`Call ${n}`}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>{tel}</a></li>)}</ul>
      </section>}

      <section id="closing" className="closing"><div className="closing-background" data-parallax="40"><Photo id="closing" /><div className="closing-wash" /></div><Arch /><div className="closing-copy center"><p className="eyebrow reveal">Until then</p><h2 className="reveal">We can’t wait to<br /><em>celebrate</em> with you</h2><p className="body reveal">Your presence, prayers and duas mean the world to us.</p><Ornament /><p className="closing-names reveal">{wedding.bride}<em>&amp;</em>{wedding.groom}</p>{invited && <p className="meta reveal">{wedding.dateNumeric}</p>}<p className="hashtag reveal">{wedding.hashtags.map((tag, i) => <span key={tag}>{i > 0 && <span className="inline-diamond" />}#{tag}</span>)}</p></div><footer><a className="monogram" href="#hero"><ArchMark />{wedding.monogram}</a><p>With love, from our families to yours</p><a href="#hero">{wedding.city} · 2027 <span aria-hidden="true">↑</span></a></footer></section>
    </main>
  </>;
}
