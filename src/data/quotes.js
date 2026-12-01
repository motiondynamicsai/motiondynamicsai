// Partner quotes. Neither is cleared for the website yet: a quote with `cleared: false` never renders in a
// production build (it shows with an "Uncleared" tag in `npm run dev` only). Flip `cleared` once the speaker,
// credit and context are confirmed.
export const quotes = [
  {
    id: 'psa',
    sector: 'Professional squash',
    text: 'It’s something that we’ve never done, but it’s going to be the future of the game.',
    speaker: 'Professional Squash Association', // confirm the named speaker and role
    role: 'On live tracking at PSA events',
    img: '/media/services/big-screen.webp',
    alt: 'A crowd watching a performance analytics graphic on the big screen at the British Open',
    cleared: false,
  },
  {
    id: 'belfry',
    sector: 'Golf',
    text: 'We were able to get data pretty quickly to influence the person in front of us.',
    speaker: 'Lewis Clarke', // confirm his preferred credit
    role: 'Golf test at The Belfry',
    img: '/media/golf/golf-3d-model.webp',
    alt: 'A 3D model of a golfer’s swing with rotation measurements beside it',
    cleared: false,
  },
];

export const visibleQuotes = quotes.filter((quote) => quote.cleared || import.meta.env.DEV);
