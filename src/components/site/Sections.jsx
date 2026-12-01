// Building blocks the service pages share: the first screen and the numbered steps.
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { Corners, useLock } from './media';

// Words on the left, footage on the right in an ink panel. `bare` drops the panel for custom media.
export function PageHero({ kick, title, lede, action, secondary, caption, tag, bare, children }) {
  const film = useLock();
  return <section className="page-hero" aria-labelledby="page-title">
    <div className="wrap page-hero-grid">
      <div>
        <p className="kick">{kick}</p>
        <h1 className="display" id="page-title">{title}</h1>
        <p className="lede">{lede}</p>
        <div className="acts">
          <Link className="btn" to={action.to}>{action.label}<FiArrowRight aria-hidden="true" /></Link>
          {secondary && <Link className="arrow-link" to={secondary.to}>{secondary.label}<FiArrowRight aria-hidden="true" /></Link>}
        </div>
      </div>
      <figure>
        {bare ? children : <div ref={film} className="film">{children}{tag && <span className="tag"><i aria-hidden="true" />{tag}</span>}<Corners /></div>}
        {caption && <figcaption className="cap">{caption}</figcaption>}
      </figure>
    </div>
  </section>;
}

export function Steps({ id, kick, title, steps, tone = 'white' }) {
  return <section className={`sec ${tone}`} id={id} aria-labelledby={`${id}-title`}>
    <div className="wrap">
      <div className="sec-head">
        <p className="kick" data-rv>{kick}</p>
        <h2 className="h2" id={`${id}-title`} data-rv>{title}</h2>
      </div>
      <div className="steps" style={{ '--n': steps.length }}>{steps.map((step) => <div key={step.title} data-rv><b>{step.title}</b><span>{step.text}</span></div>)}</div>
    </div>
  </section>;
}

// Words beside footage. `raw` renders the media as given instead of inside an ink panel.
export function Feature({ id, kick, title, lede, action, flip, raw, tone = '', children }) {
  const film = useLock();
  return <section className={`sec ${tone}`.trim()} id={id} aria-labelledby={`${id}-title`}>
    <div className={`wrap feature${flip ? ' flip' : ''}`}>
      <div>
        <p className="kick" data-rv>{kick}</p>
        <h2 className="h2" id={`${id}-title`} data-rv style={{ marginTop: 18 }}>{title}</h2>
        {lede && <p className="lede" data-rv>{lede}</p>}
        {action && <div className="acts" data-rv><Link className="btn ghost" to={action.to}>{action.label}<FiArrowRight aria-hidden="true" /></Link></div>}
      </div>
      <div data-rv>{raw ? children : <div ref={film} className="film">{children}<Corners /></div>}</div>
    </div>
  </section>;
}
