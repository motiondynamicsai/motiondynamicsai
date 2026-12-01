// The home page, in the order the story runs: a rally and how we analyse it, the four services,
// three sports, partners in their own words, then the team and a way to get in touch.
import { SitePage } from '../components/site/Chrome';
import { usePageMeta, useReveal } from '../components/site/media';
import Contact from '../components/site/Contact';
import Opening from '../components/home/Opening';
import ServiceList from '../components/home/ServiceList';
import SportsInAction from '../components/home/SportsInAction';
import PartnerQuotes from '../components/home/PartnerQuotes';
import { siteDescription } from '../data/event';

export default function Home() {
  usePageMeta('Motion Dynamics | The Future of Performance Analysis', siteDescription);
  const root = useReveal();
  return <SitePage>
    <div ref={root}>
      <Opening />
      <ServiceList />
      <SportsInAction />
      <PartnerQuotes />
      <Contact topic="Free demo (home page)" />
    </div>
  </SitePage>;
}
