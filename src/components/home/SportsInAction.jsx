// Three sports, each one click from a real piece of analysis. Wide screens: the list on the left opens a sport
// and the stage on the right shows its footage. Phones: the footage opens inside the list.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiPlus } from 'react-icons/fi';
import { Corners, LoopVideo, useLock } from '../site/media';

const SPORTS = [
  {
    id: 'squash', name: 'Squash', status: 'Live on tour',
    q: 'Who covered more ground in that rally?',
    text: 'Follow both players and the ball, then replay the point with their movement traced across the court.',
    link: { label: 'Watch the rally', to: '/squash' },
    cap: ['US Open 2026 · Asal v Makin', 'One camera, auto-labelled'],
  },
  {
    id: 'golf', name: 'Golf', status: 'In development',
    q: 'How far do the hips turn through impact?',
    text: 'Step through one swing, frame by frame, and see the golfer’s rotation in 3D.',
    link: { label: 'Preview the swing', to: '/services/analytics-platform#golf' },
    cap: ['Swing strobe · 3D swing model', 'In development'],
  },
  {
    id: 'cricket', name: 'Cricket', status: 'In the nets',
    q: 'Where was the batter’s head at contact?',
    text: 'Follow a delivery in the nets and use the batting dashboard to review balance and bat speed.',
    link: { label: 'See the batting analysis', to: '/services/analytics-platform#cricket' },
    cap: ['Side-on ball trace · Batting dashboard', 'Net session'],
  },
];

function SportMedia({ id }) {
  if (id === 'squash') return <LoopVideo className="fill" src="/media/home/sport-squash.mp4" poster="/media/home/sport-squash-poster.webp" fit="contain"
    label="A pro squash rally labelled as it is played: both players, the ball, every shot and bounce on a timeline" />;
  if (id === 'golf') return <div className="split">
    <div><LoopVideo src="/media/golf/golf-swing-strobe.mp4" poster="/media/golf/golf-swing-strobe.webp" label="A strobe of one golf swing with every club position layered over the player" /></div>
    <div><LoopVideo src="/media/home/sport-golf-3d.mp4" poster="/media/home/sport-golf-3d-poster.webp" label="A 3D model of the golfer turning through the swing, with rotation measurements" /></div>
  </div>;
  return <>
    <img className="layer" src="/media/cricket/cricket-ball-tracking.webp" alt="A net session filmed side-on, the ball circled and its path traced down the pitch to the bat" loading="lazy" decoding="async" />
    <img className="layer top" src="/media/cricket/cricket-live-session.webp" alt="The live batting dashboard: head and balance, control and bat speed for each delivery" loading="lazy" decoding="async" />
  </>;
}

function Stage({ sport }) {
  const film = useLock();
  return <figure className="sport-stage" data-rv>
    <div ref={film} className="film">
      <div key={sport.id} className={`stage-pane on${sport.id === 'cricket' ? ' cycle' : ''}`}><SportMedia id={sport.id} /></div>
      <span className="tag"><i aria-hidden="true" />{sport.name}</span>
      <Corners />
    </div>
    <figcaption className="stage-cap"><span>{sport.cap[0]}</span><span>{sport.cap[1]}</span></figcaption>
  </figure>;
}

export default function SportsInAction() {
  const [open, setOpen] = useState('squash');
  const sport = SPORTS.find((item) => item.id === open) ?? SPORTS[0];
  return <section className="sec ink sports" id="sports" aria-labelledby="sports-title">
    <div className="wrap">
      <div className="sec-head split">
        <p className="kick" data-rv>Sports in action</p>
        <h2 className="h2" id="sports-title" data-rv>One way of seeing. <em>Three sports.</em></h2>
        <p className="lede" data-rv>Pick a sport and see a real piece of analysis, filmed on court, on the range and in the nets.</p>
      </div>
      <div className="sports-grid">
        <div className="sport-tabs" data-rv>{SPORTS.map((item) => {
          const on = item.id === open;
          return <div key={item.id} className={`sport-tab${on ? ' on' : ''}`}>
            <button type="button" aria-expanded={on} aria-controls={`sport-${item.id}`} onClick={() => setOpen(item.id)}>
              <span className="t">{item.name}<small>{item.status}</small></span><FiPlus aria-hidden="true" />
            </button>
            <div className="sport-body" id={`sport-${item.id}`} role="region" aria-label={item.name} inert={on ? undefined : ''}>
              <div>
                {on && <div className="sport-inline"><div className="film lock"><div className={`stage-pane on${item.id === 'cricket' ? ' cycle' : ''}`}><SportMedia id={item.id} /></div><Corners /></div></div>}
                <p className="q">{item.q}</p>
                <p>{item.text}</p>
                <div className="row">
                  <Link className="btn ghost" to={item.link.to}>{item.link.label}<FiArrowRight aria-hidden="true" /></Link>
                  {item.id === 'golf' && <span className="chip">In development</span>}
                </div>
              </div>
            </div>
          </div>;
        })}</div>
        <Stage sport={sport} />
      </div>
    </div>
  </section>;
}
