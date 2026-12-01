// The four service pages. Each one runs claim, how it works, proof, then one way to get in touch.
import { SitePage } from '../components/site/Chrome';
import { LoopVideo, usePageMeta, useReveal } from '../components/site/media';
import { Feature, PageHero, Steps } from '../components/site/Sections';
import Contact from '../components/site/Contact';
import RegisterInterest from '../components/RegisterInterest';
import { psaEvents } from '../data/services';

const matchStats = [ // one match from the film room, as the platform reports it
  { label: 'Time in front', unit: '%', a: 51.0, b: 49.0, max: 100, digits: 1 },
  { label: 'Distance covered', unit: ' m', a: 2716, b: 2936, max: 3200, digits: 0 },
  { label: 'Good length', unit: '%', a: 65.0, b: 64.2, max: 100, digits: 1 },
];
const figure = (value, digits) => value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });

function Pics({ items, n = items.length }) {
  return <div className="pics" style={{ '--n': n }}>{items.map((item) => <figure key={item.title} className={item.soon ? 'soon' : undefined} data-rv>
    {item.video ? <LoopVideo src={item.video} poster={item.img} label={item.alt} /> : item.img ? <img src={item.img} alt={item.alt} loading="lazy" decoding="async" /> : <div className="blank" aria-hidden="true" />}
    {item.soon && <span className="chip">{item.soon}</span>}
    <figcaption><b>{item.title}</b>{item.text && <span>{item.text}</span>}</figcaption>
  </figure>)}</div>;
}

function Section({ id, kick, title, lede, tone = '', children }) {
  return <section className={`sec ${tone}`.trim()} id={id} aria-labelledby={`${id}-title`}>
    <div className="wrap">
      <div className={`sec-head${lede ? ' split' : ''}`}>
        <p className="kick" data-rv>{kick}</p>
        <h2 className="h2" id={`${id}-title`} data-rv>{title}</h2>
        {lede && <p className="lede" data-rv>{lede}</p>}
      </div>
      {children}
    </div>
  </section>;
}

export function PlatformPage() {
  usePageMeta('Sports analytics platform · Motion Dynamics', 'Turn footage from a phone or venue camera into player stats, shot maps and actionable insights to improve your game.');
  const root = useReveal();
  return <SitePage cta={{ label: 'Register interest', to: '/services/analytics-platform#register' }}>
    <div ref={root}>
      <PageHero
        kick="Sports analytics platform"
        title={<>Film the match. <span className="hl">Get the stats.</span></>}
        lede="Turn footage from a phone or venue camera into player stats, shot maps and actionable insights to improve your game."
        action={{ label: 'Register interest', to: '/services/analytics-platform#register' }}
        secondary={{ label: 'See it on a pro rally', to: '/squash' }}
        tag="Film room"
      >
        <LoopVideo className="fill" src="/media/squash/film-room-clip.mp4" poster="/media/squash/film-room-clip-poster.webp"
          label="The film room: a coach filters a match to one player’s unforced errors and plays each clip back to back" fit="contain" />
      </PageHero>

      <Steps id="how" kick="How it works" title={<>One camera in. <em>A full match report out.</em></>} steps={[
        { title: 'Film', text: 'Record the match on a phone, or let the cameras installed at your venue do it.' },
        { title: 'Track', text: 'We follow both players and the ball through every rally. Nobody tags anything by hand.' },
        { title: 'Review', text: 'Stats, shot maps and every clip are waiting in the platform, for each player.' },
      ]} />

      <Section id="numbers" kick="The numbers" title={<>Every match, measured. <em>Both players, side by side.</em></>} tone="ink">
        <div className="stats">{matchStats.map((stat) => <div key={stat.label} data-rv>
          <h3>{stat.label}</h3>
          <p className="p1"><b>{figure(stat.a, stat.digits)}<small>{stat.unit}</small></b><span className="meter"><i style={{ width: `${(stat.a / stat.max) * 100}%` }} /></span></p>
          <p className="p2"><b>{figure(stat.b, stat.digits)}<small>{stat.unit}</small></b><span className="meter"><i style={{ width: `${(stat.b / stat.max) * 100}%` }} /></span></p>
        </div>)}</div>
        <p className="key" data-rv><span>Player 1</span><span className="p2">Player 2</span>Real figures from one match in the film room.</p>
      </Section>

      <Feature id="squash" kick="Squash · live on the PSA World Tour" title={<>Proven on the pro tour. <em>Now for juniors, parents and coaches.</em></>}
        lede="Shot maps and heatmaps, movement tracking, what to work on next, and a profile that builds over time."
        action={{ label: 'See it on a pro rally', to: '/squash' }} tone="white">
        <LoopVideo className="fill" src="/media/home/sport-squash.mp4" poster="/media/home/sport-squash-poster.webp" fit="contain"
          label="A pro squash match labelled as it is played: ball path, both players, every shot and bounce" />
      </Feature>

      <Section id="cricket" kick="Cricket · in the nets" title={<>Feedback on every ball. <em>Before the next one.</em></>}
        lede="Every delivery is logged as it is faced, with head and balance, control and bat speed on screen for the coach.">
        <Pics n={3} items={[
          { img: '/media/cricket/cricket-live-session.webp', title: 'Batting dashboard', text: 'Scores for each delivery, a pose overlay and a phase strip.', alt: 'The live batting dashboard from a net session, with scores for each delivery, a pose overlay and a phase strip' },
          { img: '/media/cricket/cricket-ball-tracking.webp', title: 'Side-on ball tracking', text: 'The ball followed from the bowler to the bat, and where it met the bat.', alt: 'A net session filmed side-on with the ball circled and its path traced down the pitch' },
          { img: '/media/cricket/cricket-bowling.webp', title: 'Bowling', text: 'Run-up, action and release, live in the nets.', alt: 'A bowler in delivery stride at Edgbaston', soon: 'Coming soon' },
        ]} />
      </Section>

      <Section id="golf" kick="Golf · in development" title={<>The full swing. <em>Frame by frame, in 3D.</em></>} tone="white"
        lede="Step through one swing and see the golfer’s rotation through impact.">
        <Pics n={3} items={[
          { img: '/media/golf/golf-swing-strobe.webp', video: '/media/golf/golf-swing-strobe.mp4', title: 'Swing capture', text: 'Every club position layered over the player.', alt: 'A strobe of one golf swing, every club position layered over the player' },
          { img: '/media/golf/golf-3d-model.webp', video: '/media/home/sport-golf-3d.mp4', title: '3D swing model', text: 'Forward tilt, X-factor, pelvis rotation and wrist speed.', alt: 'A 3D skeleton of a golfer with forward tilt, X-factor, pelvis rotation and wrist speed beside it' },
          { title: 'Range sessions', text: 'Analysis for every ball on the range.', soon: 'Coming soon' },
        ]} />
      </Section>

      <section className="sec sand" id="register" aria-labelledby="register-title">
        <div className="wrap contact-grid">
          <div>
            <p className="kick" data-rv>Founding offer</p>
            <h2 className="h2" id="register-title" data-rv style={{ marginTop: 18 }}>Register your interest.</h2>
            <p className="lede" data-rv><b>One match analysed free</b>, and <b>50% off</b> when we launch. Just your name and email. Nothing to pay.</p>
          </div>
          <div data-rv><RegisterInterest variant="panel" source="analytics-platform-page" /></div>
        </div>
      </section>
    </div>
  </SitePage>;
}

const lab = [
  { img: '/media/lab/lab-projected-lines.webp', title: 'Projected test zones', text: 'Ceiling projectors draw each test zone, and any sport’s lines, to official size.', alt: 'A test boundary projected from the truss around six force plates' },
  { img: '/media/lab/lab-3d-coaching.webp', title: '3D coaching', text: 'Turn the athlete in 3D and see the force under each foot.', alt: 'A coach and athlete reviewing a 3D tennis forehand on a screen' },
  { img: '/media/lab/lab-booth.webp', title: 'Live analysis booth', text: 'Joint angles, speeds and force traces as each rep lands.', alt: 'Analysts in a booth reviewing a 3D forehand while a player hits in the hall' },
  { img: '/media/lab/lab-body-scan.webp', title: 'Athlete body scans', text: 'An opt-in 3D body scan for every athlete, as a later step.', alt: 'An athlete standing in a ring of scanning cameras' },
];

export function LabPage() {
  usePageMeta('High-performance lab · Motion Dynamics', 'Bring movement testing to your venue. Optical tracking cameras and force plates show how an athlete moves and the force they produce.');
  const root = useReveal();
  return <SitePage cta={{ label: 'Get in touch', to: '/services/performance-lab#contact' }}>
    <div ref={root}>
      <PageHero
        kick="High-performance lab"
        title={<>Movement testing, <span className="hl">at your venue.</span></>}
        lede="We install optical tracking cameras and force plates so your team can see how an athlete moves and the force they produce."
        action={{ label: 'Talk to us about a lab', to: '/services/performance-lab#contact' }}
        caption="Concept render."
        tag="Concept render"
      >
        <img className="fill" src="/media/lab/lab-projected-lines.webp" alt="An athlete on six force plates inside a projected test zone, under a ceiling truss of tracking cameras" width="1600" height="907" fetchpriority="high" />
      </PageHero>

      <Steps id="build" kick="What we build" title={<>The whole lab. <em>Designed, installed and calibrated.</em></>} steps={[
        { title: 'Optical tracking', text: 'Cameras on a ceiling truss capture the whole body in 3D, with markers only when a test needs them.' },
        { title: 'Force plates', text: 'Set flush with the floor under the capture zone, so athletes move as they do in play.' },
        { title: 'Live analysis', text: 'Joint angles, speeds and force traces on screen as each rep lands.' },
        { title: 'Fast to set up', text: 'One room or several sites. Every lab runs the same system, so we can build yours quickly.' },
      ]} />

      <Section id="inside" kick="Inside the lab" title={<>Built around the athlete. <em>Every team baselined each season.</em></>} lede="Images are concept renders.">
        <Pics n={4} items={lab} />
      </Section>

      <Contact kick="Plan a lab" title="Plan a lab with us." lede="Tell us about your venue and your athletes. We’ll come back with what a lab there could look like."
        topic="High-performance lab" prompt="Your venue, your sport and what you want to test" />
    </div>
  </SitePage>;
}

const onAir = [
  { img: '/media/services/tracked-rally.webp', title: 'Tracking on the picture', text: 'Both players and the ball, followed through every rally and drawn on the feed.', alt: 'A squash rally on a glass court with a box following each player and the ball’s bounces marked' },
  { img: '/media/services/big-screen.webp', title: 'Stats for the audience', text: 'Our performance analytics graphic on the big screen at the British Open 2026.', alt: 'A crowd watching a performance analytics graphic on a large screen at the British Open' },
  { img: '/media/services/production-desk.webp', title: 'On site with production', text: 'We work beside the broadcast team at the venue, on their camera feeds.', alt: 'The production room at a squash event, with rows of desks and monitors' },
];

export function BroadcastPage() {
  usePageMeta('Broadcast services · Motion Dynamics', 'Bring audiences closer to the action: live graphics on every move, and key moments replayed from a new angle in 3D. On air with SquashTV.');
  const root = useReveal();
  return <SitePage cta={{ label: 'Discuss an event', to: '/services/broadcast#contact' }}>
    <div ref={root}>
      <PageHero
        kick="Broadcast services"
        title={<>Bring audiences <span className="hl">closer to the action.</span></>}
        lede="Show the details of every move with live graphics, then replay key moments from a new angle in 3D. On air at premium SquashTV events."
        action={{ label: 'Discuss an event', to: '/services/broadcast#contact' }}
        tag="Live on SquashTV"
      >
        <LoopVideo className="fill" src="/media/services/broadcast-live.mp4" poster="/media/services/broadcast-live-poster.webp"
          label="A squash rally on the U.S. Open glass court, with a player’s speed, movement and balance drawn on the picture" />
      </PageHero>

      <Steps id="deliver" kick="What we deliver" title="Ready while the match is still on." steps={[
        { title: 'Real-time analytics', text: 'Distance covered, time in play, winners and errors, updated as the match is played.' },
        { title: 'Data-led graphics', text: 'Graphics driven by live tracking of the players and the ball, not drawn by hand.' },
        { title: '3D reconstructions', text: 'Any rally rebuilt in 3D, to replay from an angle no camera had.' },
      ]} />

      <Feature id="replay" kick="3D reconstruction" title={<>The rally, rebuilt. <em>Seen from any angle.</em></>} flip
        lede="Both players and the ball in 3D. Fly the camera around the court, follow the ball’s path and replay the moment the broadcast cameras could not reach.">
        <LoopVideo className="fill" src="/media/services/replay-3d.mp4" poster="/media/services/replay-3d-poster.webp"
          label="A 3D replay of a squash rally: two players on a glass court, the camera circling as the ball’s path is traced" />
      </Feature>

      <Section id="onair" kick="On air" title="From our desk to the screen." tone="white">
        <Pics items={onAir} />
      </Section>

      <Section id="proof" kick="On the PSA World Tour" title="The tracking behind PSA coverage." tone="ink">
        <div className="events" data-rv>{psaEvents.map((item) => <div key={item.name}><b>{item.name}</b><span>{item.note}</span></div>)}</div>
      </Section>

      <Contact kick="Bring it to your event" title="Bring it to your event." lede="Squash is where we started. Tell us your sport, your cameras and your dates."
        topic="Broadcast services" prompt="Your event, sport and dates" />
    </div>
  </SitePage>;
}

const serve = [ // the four phases and scores on the Teknik screen shown beside them
  { phase: 'Stance', key: 'stance', score: 85, at: '00:02' },
  { phase: 'Toss', key: 'toss', score: 54, at: '00:03' },
  { phase: 'Forward swing', key: 'forward_swing', score: 57, at: '00:03' },
  { phase: 'Follow through', key: 'follow_through', score: 27, at: '00:04' },
];
const beyond = [
  { img: '/media/services/platform.webp', title: 'Squash', text: 'Every rally, shot and bounce in a match, with the stats for both players.', alt: 'The squash film room, with a match filtered to one player’s errors' },
  { img: '/media/cricket/cricket-live-session.webp', title: 'Cricket', text: 'Each ball in the nets scored as it is faced: head and balance, control and bat speed.', alt: 'The live batting dashboard from a net session, with scores for each delivery' },
  { img: '/media/golf/golf-swing-strobe.webp', title: 'Golf', text: 'The full swing captured frame by frame, with every club position.', alt: 'A strobe of one golf swing, every club position layered over the player' },
];

function ApiHero() {
  return <div className="api-pair">
    <img className="phone" src="/media/services/teknik-app.webp" alt="The Teknik app’s technique breakdown, with a score for stance, toss, forward swing and follow through" width="590" height="1280" fetchpriority="high" />
    <div className="code" aria-label="An illustrative API response for one serve">
      <div className="code-bar"><i /><i /><i /><span>serve analysis</span><em>Illustrative response</em></div>
      <pre><code>{'{\n  '}<u>"sport"</u>{': '}<b>"tennis"</b>{',\n  '}<u>"action"</u>{': '}<b>"serve"</b>{',\n  '}<u>"phases"</u>{': [\n'}{serve.map((item, i) => <span key={item.key}>{'    { '}<u>"name"</u>{': '}<b>"{item.key}"</b>{', '}<u>"score"</u>{': '}<mark>{item.score}</mark>{' }'}{i < serve.length - 1 ? ',' : ''}{'\n'}</span>)}{'  ]\n}'}</code></pre>
    </div>
  </div>;
}

export function ApiPage() {
  usePageMeta('API service · Motion Dynamics', 'Give players feedback on their technique inside your app. Teknik uses our tracking to break a tennis serve into phases and show players where to focus.');
  const root = useReveal();
  return <SitePage cta={{ label: 'Get in touch', to: '/services/api#contact' }}>
    <div ref={root}>
      <PageHero
        kick="API service"
        title={<>Our tracking. <span className="hl">Inside your app.</span></>}
        lede="Give players feedback on their technique inside your app. Teknik uses our tracking to break a tennis serve into phases and show players where to focus."
        action={{ label: 'Talk to us about the API', to: '/services/api#contact' }}
        bare
      >
        <ApiHero />
      </PageHero>

      <Steps id="flow" kick="How it works" title={<>Video in. <em>Data out.</em></>} steps={[
        { title: 'Your app sends video', text: 'A clip from a phone, a fixed camera or a match feed.' },
        { title: 'Our platform tracks it', text: 'Players, ball and body movement, frame by frame.' },
        { title: 'Your app gets the data', text: 'Positions, events and metrics, ready to show your users in your own design.' },
      ]} />

      <Feature id="teknik" kick="In use · Teknik" title={<>Teknik Tennis Serve. <em>Powered by our platform.</em></>} raw
        lede="One phone video of a serve. Our tracking measures the movement. Teknik turns it into a score for each phase, the moment to watch back and what to work on next.">
        <div className="scores">
          <img src="/brand/lockup-tennis-black.svg" alt="Motion Dynamics Tennis" width="140" height="49" style={{ height: 40, width: 'auto', marginBottom: 18 }} />
          <div className="scores-head"><span>Serve technique breakdown</span><em>Scores from the Teknik app</em></div>
          {serve.map((item) => <div className="score-row" key={item.key}>
            <b>{item.score}</b>
            <span>{item.phase}<small>view {item.at}</small></span>
            <span className="meter"><i style={{ width: `${item.score}%` }} /></span>
          </div>)}
        </div>
      </Feature>

      <Section id="beyond" kick="Beyond tennis" title={<>The same API. <em>Every sport we track.</em></>} tone="white">
        <Pics items={beyond} />
      </Section>

      <Contact kick="Build on our platform" title="Build on our platform." lede="Tell us what your app does. We’ll show you what our tracking can add to it."
        topic="API service" prompt="Your app, your sport and what you want to measure" />
    </div>
  </SitePage>;
}

