import { visibleQuotes } from '../../data/quotes';

// Renders nothing in production until a quote is cleared (see src/data/quotes.js).
export default function PartnerQuotes() {
  if (!visibleQuotes.length) return null;
  return <section className="sec" aria-labelledby="quotes-title">
    <div className="wrap">
      <div className="sec-head">
        <p className="kick" data-rv>In our partners’ words</p>
        <h2 className="h2" id="quotes-title" data-rv>From the people <em>who have used it.</em></h2>
      </div>
      <div className="quotes">{visibleQuotes.map((quote) => <figure key={quote.id} className="quote" data-rv>
        <p className="kick">{quote.sector}{!quote.cleared && <span className="chip warn">Uncleared · dev only</span>}</p>
        <blockquote>{quote.text}</blockquote>
        <footer><img src={quote.img} alt={quote.alt} width="64" height="64" loading="lazy" /><span><b>{quote.speaker}</b><span>{quote.role}</span></span></footer>
      </figure>)}</div>
    </div>
  </section>;
}
