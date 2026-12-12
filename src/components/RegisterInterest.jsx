import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import emailjs from 'emailjs-com';
import { registerInterest } from '../lib/signups';

const EMAILJS = { service: 'service_ap61j8c', template: 'template_17h6xit', key: 'QwWzmNgXcYEaZX4L1' };
const OFFER = 'Register interest: official launch (squash)';

// The squash page styles this form with its sq- classes; site pages pass skin="site" for the site's own form styles.
const SKINS = {
  squash: (variant) => ({ form: `sq-form sq-form-${variant}`, fields: 'sq-fields', field: 'sq-field', btn: 'sq-btn solid', note: 'sq-form-note', consent: 'sq-consent' }),
  site: () => ({ form: 'form', fields: 'form-fields', field: 'form-field', btn: 'form-btn', note: 'form-note', consent: 'form-consent' }),
};

export default function RegisterInterest({ variant = 'hero', source, skin = 'squash' }) {
  const c = SKINS[skin](variant);
  const id = useId();
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [error, setError] = useState('');
  const [name, setName] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const entry = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      consent: data.get('consent') === 'yes',
      source: `web-${source || variant}`,
    };
    setName(entry.name.split(' ')[0]);
    setError('');
    if (data.get('company')) { setStatus('done'); form.reset(); return; } // a hidden field only bots fill in: drop it quietly
    setStatus('sending');

    // The database is the record. The email to our inbox is a notification copy, and still catches a sign-up if Supabase is down.
    const [saved, emailed] = await Promise.allSettled([
      registerInterest(entry),
      emailjs.send(EMAILJS.service, EMAILJS.template, {
        name: entry.name,
        email: entry.email,
        message: `${OFFER}\nNews and updates: ${entry.consent ? 'yes' : 'no'}\nSource: ${entry.source}\nPage: ${window.location.href}`,
      }, EMAILJS.key),
    ]);
    if (saved.status === 'rejected' && saved.reason?.userFacing) { setError(saved.reason.message); setStatus('error'); return; }
    if (saved.status === 'fulfilled' || emailed.status === 'fulfilled') { setStatus('done'); form.reset(); return; }
    setStatus('error');
  };

  if (status === 'done') {
    return <div className={`${c.form} is-done`} role="status" tabIndex={-1} ref={(el) => el?.focus({ preventScroll: true })}>
      <div><strong>Thanks for registering{name ? `, ${name}` : ''}! You’re on the waitlist.</strong><p>We’ll email you when we launch.</p></div>
    </div>;
  }

  return <form className={c.form} onSubmit={submit} aria-label="Register your interest">
    <div className={c.fields}>
      <label className={c.field}><span>Name</span><input id={`${id}-name`} name="name" type="text" autoComplete="name" autoCapitalize="words" enterKeyHint="next" placeholder="Your name" maxLength={100} required /></label>
      <label className={c.field}><span>Email</span><input id={`${id}-email`} name="email" type="email" autoComplete="email" inputMode="email" autoCapitalize="none" spellCheck="false" enterKeyHint="send" placeholder="Your email" maxLength={254} required /></label>
      <button className={c.btn} type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Registering…' : 'Register interest'}</button>
    </div>
    <input className="hp-field" type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <div className={c.consent}>
      <label><input type="checkbox" name="consent" value="yes" /><span>Also send me news and updates</span></label>
      <Link to="/privacy">Privacy notice</Link>
    </div>
    {status === 'error'
      ? <p className={`${c.note} is-error`} role="alert">{error || <>That didn’t go through. Please try again, or email <a href="mailto:contact@motiondynamics.ai?subject=Register%20interest">contact@motiondynamics.ai</a>.</>}</p>
      : <p className={c.note}><b>Official launch coming soon.</b> We’ll email you when we launch. No payment needed.</p>}
  </form>;
}
