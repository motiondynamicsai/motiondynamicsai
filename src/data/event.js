// The US Junior Open booking window. Every switch below is a commit and a deploy, so flip them deliberately.
// Fields left null show as "To be confirmed" on the booking page.
export const event = {
  name: 'US Junior Open',
  short: 'US Junior Open',
  dates: '19–23 Dec 2026',
  checkIn: 'Player check-in opens 18 December',
  city: 'Philadelphia',
  bookingsOpen: false, // false: "Match analysis details" + interest form. true: "Book match analysis" + checkout link.
  closed: false, // true after the event: hides the strip, the phone button and the footer link
  priceUsd: null, // the earlier $40 figure is provisional; stays null until confirmed
  discountAgreed: false, // adds "and get a special discount" to the advance wording
  courts: null, // e.g. 'Courts 1–4'
  delivery: null, // e.g. 'Within 48 hours of the match'
  bookingUrl: null, // external checkout, once a provider is chosen
};

export const eventPath = '/us-junior-open';
export const eventLabel = event.bookingsOpen ? 'Book match analysis' : 'Match analysis details';

// the search description changes once the booking window closes
export const siteDescription = event.closed
  ? 'AI-powered video analysis for athletes, coaches and broadcasters. As seen on SquashTV. Explore our work in squash, golf and cricket.'
  : 'AI-powered video analysis for athletes, coaches and broadcasters. As seen on SquashTV. Book match analysis at the US Junior Open.';
