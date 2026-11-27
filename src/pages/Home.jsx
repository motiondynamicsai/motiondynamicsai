import { Link } from 'react-router-dom';
import { Navigation, SiteFooter } from '../components/SiteChrome';
import { ContactSection, PageHero, PsaEvents, usePageTitle, useReveal } from '../components/SitePage';
import { TileVideo } from '../components/MoreSections';
import { services } from '../data/services';

export default function Home() {
  usePageTitle('Motion Dynamics · Sports video into player data', 'Motion Dynamics turns sports video into player data: an analytics platform for players and coaches, high-performance labs, live broadcast services and an API for other apps.');
  const main = useReveal();
  return <>
    <Navigation over />
    <main id="main" className="sq md" ref={main}>
      <PageHero
        gold="We turn sports video"
        white="into player data."
        sub="Tracking and analytics for players and coaches, performance labs, live broadcast, and the apps built on our platform."
        action={{ label: 'See what we do', to: '/#services' }}
        trust={{ lead: 'Working with', items: ['PSA World Tour', 'SquashTV', 'Teknik'] }}
        immersive
        foot={<div className="md-hero-foot">{services.map((item) => <Link key={item.to} to={item.to}><b>{item.name}</b><span>{item.line}</span></Link>)}</div>}
      >
        <TileVideo src="/media/home/hero.mp4" poster="/media/home/hero-poster.webp" label="Squash rallies with live tracking drawn over them: player speed, movement, ball path and a 3D replay" />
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
