// US Junior Open match analysis. Everything that is not yet confirmed comes from src/data/event.js and shows
// as "To be confirmed" until it is set. Until bookings open, the button leads to an interest form.
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import { SitePage } from '../components/site/Chrome';
import { Corners, usePageMeta, useLock, useReveal } from '../components/site/media';
import BookingInterest from '../components/BookingInterest';
import { event, eventPath } from '../data/event';

const TBC = 'To be confirmed';

function Details() {
  const rows = [
    ['Dates', `${event.dates} · ${event.city}`],
    ['Check-in', event.checkIn],
    ['Price per match', event.priceUsd != null ? `$${event.priceUsd}` : null],
    ['Courts covered', event.courts],
    ['Delivery', event.delivery],
  ];
  return <dl className="details">{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd className={value ? undefined : 'tbc'}>{value ?? TBC}</dd></div>)}</dl>;
}

export function EventPage() {
  usePageMeta(`Book match analysis at the ${event.name} · Motion Dynamics`, `Full match video, edited highlights and a personalised performance report from the ${event.name}, using the same tracking seen on SquashTV.`);
  const root = useReveal();
  const film = useLock();
  const book = event.bookingsOpen && event.bookingUrl
    ? { href: event.bookingUrl }
    : { href: '#book' };
  return <SitePage cta={{ label: 'Book your analysis', to: `${eventPath}#book` }}>
    <div ref={root}>
      <section className="page-hero ev-hero" aria-labelledby="page-title">
        <div className="wrap page-hero-grid">
          <div>
            <img className="lockup-img" src="/brand/lockup-squash-black.svg" alt="Motion Dynamics Squash" width="155" height="55" />
            <p className="kick">{event.name} · {event.dates}</p>
            <h1 className="display" id="page-title">Make every match count at the {event.name}.</h1>
            <p className="lede">See which shots to practise next with your coach. Get the full match video, edited highlights and a personalised performance report on your phone, using the same tracking seen on SquashTV{event.discountAgreed ? ', and get a special discount' : ''}.</p>
            <div className="acts">
              <a className="btn coral" {...book}>Book your analysis now<FiArrowRight aria-hidden="true" /></a>
              <span className="mono">Parents and guardians can book on behalf of a player.</span>
            </div>
          </div>
          <figure>
            <div ref={film} className="film"><img className="fill" src="/media/services/tracked-rally.webp" alt="A squash rally on a glass court with a box following each player and the ball’s bounces marked" width="1280" height="800" fetchpriority="high" /><span className="tag"><i aria-hidden="true" />As seen on SquashTV</span><Corners /></div>
          </figure>
        </div>
      </section>

      <section className="sec white" aria-labelledby="get-title">
        <div className="wrap feature">
          <div>
            <p className="kick" data-rv>What you get</p>
            <h2 className="h2" id="get-title" data-rv style={{ marginTop: 18 }}>Every match, <em>analysed like the pros.</em></h2>
            <ul className="ticks" data-rv>
              <li><span><b>Full match video</b> <span>Every rally, ready to watch back on your phone.</span></span></li>
              <li><span><b>Edited highlights</b> <span>The points that decided the match, cut for you.</span></span></li>
              <li><span><b>Personalised performance report</b> <span>Movement, shots and what to work on next with your coach.</span></span></li>
            </ul>
          </div>
          <div data-rv><Details /></div>
        </div>
      </section>

      <section className="sec" id="book" aria-labelledby="book-title">
        <div className="wrap feature">
          <div>
            <p className="kick" data-rv>{event.bookingsOpen ? 'Book now' : 'Bookings open soon'}</p>
            <h2 className="h2" id="book-title" data-rv style={{ marginTop: 18 }}>{event.bookingsOpen ? 'Book your analysis now.' : 'Be first to book.'}</h2>
            <p className="lede" data-rv style={{ marginTop: 16 }}>{event.bookingsOpen
              ? 'Tell us the player and fixture, then pay securely. If the draw is pending, we’ll match your booking to it.'
              : 'Leave your details and we’ll email you the moment bookings open, with prices, courts and delivery times.'}</p>
            <div className="flow" data-rv style={{ marginTop: 32, gridTemplateColumns: '1fr' }}>
              <div><span className="mono">01 · Before the match</span><b>Pick the player and fixture</b><p>Courts, dates, price per match and delivery time shown before you pay.</p></div>
              <div><span className="mono">02 · On the day</span><b>We film and track the match</b><p>The same tracking seen on SquashTV, on the covered courts.</p></div>
              <div><span className="mono">03 · After</span><b>Video and report on your phone</b><p>A confirmation email with how to open your footage and report.</p></div>
            </div>
          </div>
          <div data-rv>{event.bookingsOpen && event.bookingUrl
            ? <div className="sq-form"><p className="lede" style={{ color: 'var(--ink)' }}>Bookings are open.</p><a className="btn coral" style={{ marginTop: 18, width: '100%' }} href={event.bookingUrl}>Book your analysis now<FiArrowRight aria-hidden="true" /></a></div>
            : <BookingInterest />}</div>
        </div>
      </section>
    </div>
  </SitePage>;
}

export function EventConfirmed() {
  usePageMeta(`Booking confirmed · ${event.name} · Motion Dynamics`);
  return <SitePage>
    <section className="sec lost" aria-labelledby="page-title">
      <div className="wrap">
        <span className="chip" style={{ marginBottom: 24 }}><FiCheck aria-hidden="true" />Booking confirmed</span>
        <h1 className="display" id="page-title">You’re booked in.</h1>
        <p className="lede" style={{ marginTop: 20 }}>We’ve emailed your confirmation with the player, the match details and how to open the footage and report.</p>
        <div className="acts"><Link className="btn" to="/">Back to Motion Dynamics<FiArrowRight aria-hidden="true" /></Link></div>
      </div>
    </section>
  </SitePage>;
}
