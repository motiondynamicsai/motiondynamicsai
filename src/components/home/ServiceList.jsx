import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { services } from '../../data/services';

export default function ServiceList() {
  return <section className="sec white" id="services" aria-labelledby="services-title">
    <div className="wrap">
      <div className="sec-head split">
        <p className="kick" data-rv>Services</p>
        <h2 className="h2" id="services-title" data-rv>The same tracking. <em>Wherever you need it.</em></h2>
        <p className="lede" data-rv>For a coach, a venue, a broadcaster or a product team: pick the way in that fits.</p>
      </div>
      <div className="svc-list">{services.map((item, i) => <Link key={item.to} className="svc-item" to={item.to} data-rv>
        <span className="n">0{i + 1}</span>
        <span className="pic"><img src={item.img} alt={item.alt} width="960" height="720" loading="lazy" decoding="async" />{item.note && <span className="chip">{item.note}</span>}</span>
        <h3>{item.name}</h3>
        <p>{item.text}</p>
        <span className="arrow-link">{item.cta}<FiArrowRight aria-hidden="true" /></span>
      </Link>)}</div>
    </div>
  </section>;
}
