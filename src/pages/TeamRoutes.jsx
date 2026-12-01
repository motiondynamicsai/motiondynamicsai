import { Link, Navigate, useParams } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { SitePage } from '../components/site/Chrome';
import { usePageMeta, useReveal } from '../components/site/media';
import { WaveLine } from '../components/home/Opening';
import { movedProfiles, team, teamSections } from '../data/team';

const byId = (id) => team.find((person) => person.id === id);

export function TeamPage() {
  usePageMeta('Our team · Motion Dynamics', 'The researchers, engineers and sports specialists behind Motion Dynamics.');
  const root = useReveal();
  return <SitePage>
    <div ref={root}>
      <section className="page-hero" aria-labelledby="page-title">
        <div className="wrap">
          <p className="kick">Our team</p>
          <h1 className="display" id="page-title">The people <span className="hl">behind the tracking.</span></h1>
          <p className="lede">Researchers, engineers and sports specialists turning movement into understanding.</p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }} aria-label="Team members">
        <div className="wrap">{teamSections.map((section) => <div className="team-group" key={section.title}>
          <h2 data-rv>{section.title}</h2>
          <div className="team-grid">{section.ids.map(byId).filter(Boolean).map((member) => <Link className="person" key={member.id} to={`/team/${member.id}`} data-rv>
            <div className="ph"><img src={member.image} alt="" loading="lazy" decoding="async" /></div>
            <h3>{member.name}</h3>
            <p>{member.title}</p>
            <span>{member.subtitle}</span>
          </Link>)}</div>
        </div>)}</div>
      </section>
      <section className="sec sand" aria-labelledby="join-title">
        <div className="wrap feature">
          <h2 className="h2" id="join-title" data-rv>Let’s build on <em>what moves us.</em></h2>
          <div data-rv><Link className="btn" to="/#contact">Get in touch<FiArrowRight aria-hidden="true" /></Link></div>
        </div>
      </section>
    </div>
  </SitePage>;
}

export function TeamMemberPage() {
  const { id } = useParams();
  const member = byId(id);
  usePageMeta(member ? `${member.name} · Motion Dynamics` : 'Page not found · Motion Dynamics', member?.title);
  if (movedProfiles[id]) return <Navigate to={`/team/${movedProfiles[id]}`} replace />;
  if (!member) return <NotFound />;
  return <SitePage>
    <section className="page-hero" aria-labelledby="page-title">
      <div className="wrap">
        <Link className="back" to="/team"><FiArrowLeft aria-hidden="true" />Back to our team</Link>
        <div className="profile">
          <div>
            <p className="kick">{member.group}</p>
            <h1 className="display" id="page-title" style={{ marginTop: 18 }}>{member.name}</h1>
            <p className="role">{member.title}</p>
            <span className="sub">{member.subtitle}</span>
            <p className="bio">{member.content}</p>
            <div className="acts" style={{ marginTop: 28 }}><Link className="btn" to="/#contact">Get in touch<FiArrowRight aria-hidden="true" /></Link></div>
          </div>
          <div className="ph"><img src={member.image} alt={member.name} /></div>
        </div>
      </div>
    </section>
  </SitePage>;
}

export function NotFound() {
  usePageMeta('Page not found · Motion Dynamics');
  return <SitePage>
    <section className="sec lost" aria-labelledby="page-title">
      <WaveLine />
      <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
        <span className="icon-colour" aria-hidden="true" />
        <p className="kick">Page not found</p>
        <h1 className="display" id="page-title" style={{ marginTop: 18 }}>This page is out of play.</h1>
        <div className="acts"><Link className="btn" to="/">Back to the home page<FiArrowRight aria-hidden="true" /></Link></div>
      </div>
    </section>
  </SitePage>;
}
