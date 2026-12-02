import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import DemoBeats from './DemoBeats';

export default function Opening() {
  return <section className="opening" aria-labelledby="page-title">
    <div className="wrap opening-grid">
      <div>
        <p className="kick">Sports performance analysis</p>
        <h1 className="display" id="page-title">Raise your game with <span className="hl">pro‑level analytics.</span></h1>
        <p className="lede">Athletes and coaches get a clearer view of every performance, so they know what to work on next. Broadcasters can bring fans closer to the action by revealing the speed, timing and movement behind the moments that matter.</p>
        <div className="acts">
          <Link className="btn" to="/#services">Explore our services<FiArrowRight aria-hidden="true" /></Link>
          <Link className="arrow-link" to="/#sports">See it in three sports<FiArrowRight aria-hidden="true" /></Link>
        </div>
        <p className="proof"><img src="/media/partners/squashtv.png" alt="SquashTV" width="87" height="26" />Live tracking on SquashTV at the British Open.</p>
      </div>
      <DemoBeats />
    </div>
  </section>;
}
