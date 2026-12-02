import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { services } from '../../data/services';

export default function ServiceList() {
  return <section className="sec white" id="services" aria-labelledby="services-title">
    <div className="wrap">
      <div className="sec-head split">
        <p className="kick" data-rv>Services</p>
        <h2 className="h2" id="services-title" data-rv>The same tracking. <em>Wherever you need it.</em></h2>
        <p className="lede" data-rv>For coaches, venues, broadcasters and app makers.</p>
      </div>
      <div className="svc-list">{services.map((item, i) => <Link key={item.to} className={`svc-item${item.to === '/services/api' ? ' svc-api-compare' : ''}`} to={item.to} data-rv>
        <span className="pic"><img src={item.img} alt={item.alt} width={item.to === '/services/api' ? 1179 : 960} height={item.to === '/services/api' ? 2556 : 720} loading="lazy" decoding="async" />{item.note && <span className="chip">{item.note}</span>}</span>
        <h3>{item.name}</h3>
        <p>{item.text}</p>
        <span className="arrow-link">{item.cta}<FiArrowRight aria-hidden="true" /></span>
      </Link>)}</div>
    </div>
  </section>;
}
