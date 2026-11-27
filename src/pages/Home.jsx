import { Link } from 'react-router-dom';
import { Navigation, SiteFooter } from '../components/SiteChrome';
import { ContactSection, PageHero, PsaEvents, usePageTitle } from '../components/SitePage';
import { TileVideo } from '../components/MoreSections';
import { services } from '../data/services';

export default function Home() {
  usePageTitle('Motion Dynamics · Sports video into player data', 'Motion Dynamics turns sports video into player data: an analytics platform for players and coaches, high-performance labs, live broadcast services and an API for other apps.');
  return <>
    <Navigation />
    <main id="main" className="sq md">
      <PageHero
        gold="We turn sports video"
        white="into player data."
        sub="Tracking and analytics for players and coaches, performance labs, live broadcast, and the apps built on our platform."
        action={{ label: 'See what we do', to: '/#services' }}
        trust={{ lead: 'Working with', items: ['PSA World Tour', 'SquashTV', 'Teknik'] }}
        caption="Player and ball tracking on PSA World Tour footage."
      >
        <TileVideo src="/media/template/assets/squash-open-2026-womens.mp4" poster="/media/services/tracked-rally.webp" label="A squash rally on a glass court, with a box following each player and dots marking the ball’s path and bounces" />
      </PageHero>

      <section className="sq-after md-sec" id="services" aria-labelledby="services-title">
        <div className="kick">Services</div>
        <h2 id="services-title">The same tracking. <em>Wherever you need it.</em></h2>
        <div className="md-svc-grid">{services.map((item) => <Link key={item.to} to={item.to}>
          <img src={item.img} alt={item.alt} width="960" height="720" loading="lazy" decoding="async" />
          <h3>{item.name}</h3>
          <p>{item.text}</p>
          <span className="more">Learn more</span>
        </Link>)}</div>
      </section>

      <PsaEvents />

      <ContactSection
        title="Tell us what you want to measure."
        lede={<><b>A sport, a venue or a product.</b> Send us a few lines and we’ll tell you how we can help.</>}
        topic="General enquiry (home page)"
      />
    </main>
    <SiteFooter />
  </>;
}
