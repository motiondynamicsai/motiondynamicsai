import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import Enquiry from '../Enquiry';
import { team, teamSections } from '../../data/team';

const core = teamSections[0].ids.map((id) => team.find((person) => person.id === id)).filter(Boolean);

// The block that closes the home page and each service page. `topic` says where the enquiry came from.
export default function Contact({
  kick = 'Get in touch',
  title = 'Learn more & book a free demo.',
  lede = 'Our team can show you how motion intelligence could accelerate your ambitions. Just tell us what your goals are, and we’ll be in touch.',
  topic, prompt = 'Tell us about your goals', button = 'Send enquiry',
}) {
  return <section className="sec sand" id="contact" aria-labelledby="contact-title">
    <div className="wrap contact-grid">
      <div>
        <p className="kick" data-rv>{kick}</p>
        <h2 className="h2" id="contact-title" data-rv style={{ marginTop: 18 }}>{title}</h2>
        <p className="lede" data-rv>{lede}</p>
        <div className="team-teaser" data-rv>
          <span className="faces">{core.map((person) => <img key={person.id} src={person.image} alt="" width="52" height="52" loading="lazy" />)}</span>
          <Link className="arrow-link" to="/team">Meet the team<FiArrowRight aria-hidden="true" /></Link>
        </div>
      </div>
      <div data-rv><Enquiry topic={topic} prompt={prompt} button={button} /></div>
    </div>
  </section>;
}
