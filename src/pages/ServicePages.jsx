// The four service pages. Each one runs claim, how it works, proof, then one way to get in touch.
import { Link } from 'react-router-dom';
import FilmRoom from '../components/FilmRoom';
import { CricketSection, SportPlaceholder, TileVideo, lab } from '../components/MoreSections';
import RegisterInterest from '../components/RegisterInterest';
import { Navigation, SiteFooter } from '../components/SiteChrome';
import { ContactSection, PageHero, PsaEvents, Rows, usePageTitle, useReveal } from '../components/SitePage';

const insights = ['Shot maps & heatmaps', 'Movement tracking', 'What to work on next', 'Build your profile over time'];

const matchStats = [ // one match from the film room, as the platform reports it
  { label: 'Time in front', unit: '%', a: 51.0, b: 49.0, max: 100, digits: 1 },
  { label: 'Distance covered', unit: ' m', a: 2716, b: 2936, max: 3200, digits: 0 },
  { label: 'Good length', unit: '%', a: 65.0, b: 64.2, max: 100, digits: 1 },
];
const figure = (value, digits) => value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });

export function PlatformPage() {
  usePageTitle('Sports analytics platform · Motion Dynamics', 'Film a match on a phone or on installed cameras and get stats, shot maps and clips for every player.');
  const main = useReveal();
  return <>
    <Navigation cta={{ label: 'Register interest', to: '/services/analytics-platform#register' }} />
    <main id="main" className="sq md" ref={main}>
      <PageHero
        tag="Sports analytics platform"
        gold="Film the match."
        white="Get the stats."
        sub="One video feed is all it takes: a phone on a tripod, or the cameras already installed at your venue."
        action={{ label: 'Register interest', to: '/services/analytics-platform#register' }}
        inset
      >
        <FilmRoom />
      </PageHero>

      <Rows id="how" tag="How it works" title={<>One camera in. <em>A full match report out.</em></>} rows={[
        { title: 'Film', text: 'Record the match on a phone, or let the cameras installed at your venue do it.' },
        { title: 'Track', text: 'We follow both players and the ball through every rally. Nobody tags anything by hand.' },
        { title: 'Review', text: 'Stats, shot maps and every clip are waiting in the platform, for each player.' },
      ]} />

      <section className="sq-after sq-lab md-sec" aria-labelledby="numbers-title">
        <div className="kick">The numbers</div>
        <h2 id="numbers-title">Every match, measured. <em>Both players, side by side.</em></h2>
        <div className="md-stats">{matchStats.map((stat) => <div key={stat.label}>
          <h3>{stat.label}</h3>
          <p className="p1"><b>{figure(stat.a, stat.digits)}<small>{stat.unit}</small></b><span className="md-bar"><i style={{ width: `${(stat.a / stat.max) * 100}%` }} /></span></p>
          <p className="p2"><b>{figure(stat.b, stat.digits)}<small>{stat.unit}</small></b><span className="md-bar"><i style={{ width: `${(stat.b / stat.max) * 100}%` }} /></span></p>
        </div>)}</div>
        <p className="md-key"><span className="p1">Player 1</span><span className="p2">Player 2</span>Real figures from one match in the film room.</p>
      </section>

      <section className="sq-after" id="insights" aria-labelledby="insights-title">
        <div className="sq-wrap">
          <div className="kick">What you get</div>
          <h2 id="insights-title">See what the pros see. <em>On your own matches.</em></h2>
          <div className="sq-insights">{insights.map((title) => <article key={title}><h3>{title}</h3></article>)}</div>
          <div className="sq-audience"><span>For</span><b>Players</b><b>Parents</b><b>Coaches & academies</b></div>
        </div>
      </section>

      <section className="sq-stack md-sec" aria-labelledby="squash-title">
        <div className="sq-wrap sq-stack-grid">
          <div>
            <div className="kick">Squash</div>
            <h2 id="squash-title">Proven on the PSA World Tour. <em>Now for juniors, parents, and coaches.</em></h2>
            <Link className="sq-btn" to="/squash">See it on a pro rally</Link>
          </div>
          <div className="md-pic"><TileVideo src="/media/squash/hero-reel-960.mp4" poster="/media/squash/hero-reel-poster.webp" label="A pro squash match labelled as it is played: ball path, both players, every shot and bounce, then the match report" /></div>
        </div>
      </section>

      <CricketSection />
      <SportPlaceholder id="golf" sport="Golf" title={<>Golf, in 3D. <em>The full swing, frame by frame.</em></>} tiles={[
        { title: 'Swing capture', img: '/media/golf/golf-swing-strobe.webp', video: '/media/golf/golf-swing-strobe.mp4', alt: 'A strobe of one golf swing, every club position layered over the player' },
        { title: '3D swing model', img: '/media/golf/golf-3d-model.webp', video: '/media/golf/golf-3d-model.mp4', alt: 'A 3D skeleton of a golfer with forward tilt, X-factor, pelvis rotation, and wrist speed beside it' },
        'Range sessions',
      ]} />

      <section className="sq-register" id="register" aria-labelledby="register-title">
        <div className="sq-wrap sq-register-grid">
          <div>
            <div className="kick">Founding offer</div>
            <h2 id="register-title">Register your interest.</h2>
            <div className="sq-deal sq-deal-reg"><span><b>Free</b>one match analyzed</span><span><b>50%</b>off when we launch</span></div>
            <ul className="sq-perks"><li><b>Just your name and email.</b><span className="sq-perk-rest"> Nothing to pay.</span></li></ul>
          </div>
          <RegisterInterest variant="panel" source="analytics-platform-page" />
        </div>
      </section>
    </main>
    <SiteFooter />
  </>;
}

export function LabPage() {
  usePageTitle('High-performance lab · Motion Dynamics', 'Optical tracking performance labs for institutions, businesses and clubs. University-grade motion capture, set up fast at your venue.');
  const main = useReveal();
  return <>
    <Navigation cta={{ label: 'Get in touch', to: '/services/performance-lab#contact' }} />
    <main id="main" className="sq md" ref={main}>
      <PageHero
        tag="High-performance lab"
        gold="A university-grade motion lab."
        white="Set up at your venue."
        sub="Optical tracking that has been reserved for university labs and top institutes, built for your athletes at the scale you need."
        action={{ label: 'Talk to us about a lab', to: '/services/performance-lab#contact' }}
        trust={{ lead: 'For', items: ['Institutions', 'Businesses', 'Clubs'] }}
        caption="Concept render."
      >
        <img src="/media/lab/lab-projected-lines.webp" alt="An athlete on six force plates inside a projected test zone, under a ceiling truss of tracking cameras" width="1600" height="907" fetchpriority="high" />
      </PageHero>

      <Rows id="capture" tag="What we build" title={<>The whole lab. <em>Designed, installed and calibrated.</em></>} rows={[
        { title: 'Optical tracking', text: 'Cameras on a ceiling truss capture the whole body in 3D, with markers only when a test needs them.' },
        { title: 'Force plates', text: 'Set flush with the floor under the capture zone, so athletes move as they do in play.' },
        { title: 'Live analysis', text: 'Joint angles, speeds, and force traces on screen as each rep lands.' },
        { title: 'Fast to set up', text: 'One room or several sites. Every lab runs the same system, so we can build yours quickly.' },
      ]} />

      <section className="sq-after sq-lab md-sec" id="lab" aria-labelledby="lab-title">
        <div className="sq-wrap">
          <div className="kick">Inside the lab</div>
          <h2 id="lab-title">Built around the athlete. <em>Every team baselined each season.</em></h2>
          <div className="sq-lab-grid">{lab.map((item) => <article key={item.title}><img src={item.img} alt={item.alt} loading="lazy" decoding="async" /><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
          <p className="sq-lab-note">Images are concept renders.</p>
        </div>
      </section>

      <ContactSection
        title="Plan a lab with us."
        lede={<><b>Tell us about your venue and your athletes.</b> We’ll come back with what a lab there could look like.</>}
        topic="High-performance lab"
        prompt="Your venue, your sport and what you want to test"
      />
    </main>
    <SiteFooter />
  </>;
}

const onAir = [
  { img: '/media/services/tracked-rally.webp', title: 'Tracking on the picture', text: 'Both players and the ball, followed through every rally and drawn on the feed.', alt: 'A squash rally on a glass court with a box following each player and the ball’s bounces marked' },
  { img: '/media/services/big-screen.webp', title: 'Stats for the audience', text: 'Our performance analytics graphic on the big screen at the British Open 2026.', alt: 'A crowd watching a performance analytics graphic on a large screen at the British Open' },
  { img: '/media/services/production-desk.webp', title: 'On site with production', text: 'We work beside the broadcast team at the venue, on their camera feeds.', alt: 'The production room at a squash event, with rows of desks and monitors' },
];

export function BroadcastPage() {
  usePageTitle('Broadcast services · Motion Dynamics', 'Real-time sports analytics, data-led visual effects and 3D reconstructions for live broadcast, on air at every premium SquashTV event.');
  const main = useReveal();
  return <>
    <Navigation over cta={{ label: 'Get in touch', to: '/services/broadcast#contact' }} />
    <main id="main" className="sq md" ref={main}>
      <PageHero
        tag="Broadcast services"
        gold="The data behind"
        white="the live broadcast."
        sub="Real-time analytics, data-led visual effects and 3D reconstructions for live sport. On air at every premium SquashTV event."
        action={{ label: 'Discuss an event', to: '/services/broadcast#contact' }}
        immersive
      >
        <TileVideo src="/media/services/broadcast-live.mp4" poster="/media/services/broadcast-live-poster.webp" label="A squash rally on the U.S. Open glass court, with a player’s speed, movement and balance drawn on the picture" />
      </PageHero>

      <Rows id="deliver" tag="What we deliver" title={<>Ready while the match is still on.</>} rows={[
        { title: 'Real-time analytics', text: 'Distance covered, time in play, winners and errors, updated as the match is played.' },
        { title: 'Data-led visual effects', text: 'Graphics driven by live tracking of the players and the ball, not drawn by hand.' },
        { title: '3D reconstructions', text: 'Any rally rebuilt in 3D, to replay from an angle no camera had.' },
      ]} />

      <section className="sq-stack md-sec" aria-labelledby="replay-title">
        <div className="sq-wrap sq-stack-grid">
          <div>
            <div className="kick">3D reconstruction</div>
            <h2 id="replay-title">The rally, rebuilt. <em>Seen from any angle.</em></h2>
            <p className="md-lede"><b>Both players and the ball, in 3D.</b> Fly the camera around the court, follow the ball’s path and replay the moment the broadcast cameras could not reach.</p>
          </div>
          <div className="md-pic"><TileVideo src="/media/services/replay-3d.mp4" poster="/media/services/replay-3d-poster.webp" label="A 3D replay of a squash rally: two players on a glass court, the camera circling as the ball’s path is traced" /></div>
        </div>
      </section>

      <section className="sq-after sq-lab md-sec" aria-labelledby="onair-title">
        <div className="kick">On air</div>
        <h2 id="onair-title">From our desk to the screen.</h2>
        <div className="md-svc-grid three">{onAir.map((item) => <article key={item.title}><img src={item.img} alt={item.alt} loading="lazy" decoding="async" /><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </section>

      <PsaEvents />

      <ContactSection
        title="Bring it to your event."
        lede={<><b>Squash is where we started.</b> Tell us your sport, your cameras and your dates.</>}
        topic="Broadcast services"
        button="Send enquiry"
        prompt="Your event, sport and dates"
      />
    </main>
    <SiteFooter />
  </>;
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

export function ApiPage() {
  usePageTitle('API service · Motion Dynamics', 'The Motion Dynamics tracking platform as an API for third-party apps. It already powers the Teknik tennis serve app.');
  const main = useReveal();
  return <>
    <Navigation cta={{ label: 'Get in touch', to: '/services/api#contact' }} />
    <main id="main" className="sq md" ref={main}>
      <PageHero
        tag="API service"
        gold="Our tracking."
        white="Inside your app."
        sub="The technology behind our own platform, available to yours. Teknik uses it to score every phase of a tennis serve from one phone video."
        action={{ label: 'Talk to us about the API', to: '/services/api#contact' }}
        trust={{ lead: 'Powering', items: ['Teknik Tennis Serve'] }}
        inset
      >
        <div className="md-api">
          <img className="md-api-phone" src="/media/services/teknik-app.webp" alt="The Teknik app’s technique breakdown, with a score for stance, toss, forward swing and follow through" width="590" height="1280" fetchpriority="high" />
          <div className="md-code" aria-label="An illustrative API response for one serve">
            <div className="md-code-bar"><i /><i /><i /><span>serve analysis</span><em>Illustrative response</em></div>
            <pre><code>{'{\n  '}<u>"sport"</u>{': '}<b>"tennis"</b>{',\n  '}<u>"action"</u>{': '}<b>"serve"</b>{',\n  '}<u>"phases"</u>{': [\n'}{serve.map((item, i) => <span key={item.key}>{'    { '}<u>"name"</u>{': '}<b>"{item.key}"</b>{', '}<u>"score"</u>{': '}<mark>{item.score}</mark>{' }'}{i < serve.length - 1 ? ',' : ''}{'\n'}</span>)}{'  ]\n}'}</code></pre>
          </div>
        </div>
      </PageHero>

      <Rows id="flow" tag="How it works" title={<>Video in. <em>Data out.</em></>} rows={[
        { title: 'Your app sends video', text: 'A clip from a phone, a fixed camera or a match feed.' },
        { title: 'Our platform tracks it', text: 'Players, ball and body movement, frame by frame.' },
        { title: 'Your app gets the data', text: 'Positions, events and metrics, ready to show your users in your own design.' },
      ]} />

      <section className="sq-stack md-sec" aria-labelledby="teknik-title">
        <div className="sq-wrap sq-stack-grid">
          <div>
            <div className="kick">In use · Teknik</div>
            <h2 id="teknik-title">Teknik Tennis Serve. <em>Powered by our platform.</em></h2>
            <p className="md-lede"><b>One phone video of a serve.</b> Our tracking measures the movement. Teknik turns it into a score for each phase, the moment to watch back and what to work on next.</p>
            <ul className="md-points">
              <li><b>A score for every phase</b> Stance, toss, forward swing and follow through</li>
              <li><b>Video highlights</b> Jump straight to the frame each phase happens</li>
              <li><b>Coaching feedback</b> What the player is doing well, and what to fix</li>
            </ul>
          </div>
          <div className="md-pic md-score">
            <div className="md-score-head"><span>Serve technique breakdown</span><em>Scores from the Teknik app</em></div>
            {serve.map((item) => <div className="md-score-row" key={item.key}>
              <b>{item.score}</b>
              <span>{item.phase}<small>view {item.at}</small></span>
              <span className="md-bar"><i style={{ width: `${item.score}%` }} /></span>
            </div>)}
          </div>
        </div>
      </section>

      <section className="sq-after md-sec" aria-labelledby="beyond-title">
        <div className="kick">Beyond tennis</div>
        <h2 id="beyond-title">The same API. <em>Every sport we track.</em></h2>
        <div className="md-svc-grid three">{beyond.map((item) => <article key={item.title}><img src={item.img} alt={item.alt} loading="lazy" decoding="async" /><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </section>

      <ContactSection
        title="Build on our platform."
        lede={<><b>Tell us what your app does.</b> We’ll show you what our tracking can add to it.</>}
        topic="API service"
        prompt="Your app, your sport and what you want to measure"
      />
    </main>
    <SiteFooter />
  </>;
}
