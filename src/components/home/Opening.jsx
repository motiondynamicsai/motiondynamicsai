import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import DemoBeats from './DemoBeats';

// the brand wave, drawn once behind the opening as a single line, then filled faintly
export const WAVE_PATH = 'M0 2570.9C0 2570.9 637.139 1444.59 924.79 1474.71C1051.64 1487.97 1104.89 1742.64 1275.97 1764.59C1625.04 1809.46 1587.81 824.636 1787.21 845.531C2005.7 868.441 2298.02 1541.11 2732.04 2197.55L2781.47 2083C2356.04 1244.34 2020.03 41.6578 1706.81 1.35283C1315.22 -49.0284 1441.22 1324.74 1188.36 1292.28C1086.33 1279.13 1052.49 1140.82 938.26 1126.07C605.002 1083.22 0.106169 2570.8 0.106169 2570.8';

export function WaveLine({ className = 'wave-line' }) {
  return <svg className={className} viewBox="0 0 2782 2571" aria-hidden="true" focusable="false">
    <defs><linearGradient id="wave-fade" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#FF544D" stopOpacity="0" /><stop offset=".55" stopColor="#FF544D" /><stop offset="1" stopColor="#DF3030" /></linearGradient></defs>
    <path className="fillwave" d={WAVE_PATH} />
    <path d={WAVE_PATH} pathLength="1" />
  </svg>;
}

export default function Opening() {
  return <section className="opening" aria-labelledby="page-title">
    <WaveLine />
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
