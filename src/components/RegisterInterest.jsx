import { useId, useState } from 'react';
import emailjs from 'emailjs-com';

const EMAILJS = { service: 'service_ap61j8c', template: 'template_17h6xit', key: 'QwWzmNgXcYEaZX4L1' };
const OFFER = 'Register interest: free match analysis + 50% off (squash)';

// The squash page styles this form with its sq- classes; site pages pass skin="site" for the site's own form styles.
const SKINS = {
  squash: (variant) => ({ form: `sq-form sq-form-${variant}`, fields: 'sq-fields', field: 'sq-field', btn: 'sq-btn solid', note: 'sq-form-note' }),
  site: () => ({ form: 'form', fields: 'form-fields', field: 'form-field', btn: 'form-btn', note: 'form-note' }),
};

export default function RegisterInterest({ variant = 'hero', source, skin = 'squash' }) {
  const c = SKINS[skin](variant);
  const id = useId();
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [name, setName] = useState('');

  const submit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setName(String(data.get('name')).trim().split(' ')[0]);
    setStatus('sending');
    emailjs.send(EMAILJS.service, EMAILJS.template, {
      name: data.get('name'),
      email: data.get('email'),
      message: `${OFFER}\nSource: ${source || variant}\nPage: ${window.location.href}`,
    }, EMAILJS.key)
      .then(() => { setStatus('done'); form.reset(); })
      .catch(() => setStatus('error'));
  };

  if (status === 'done') {
    return <div className={`${c.form} is-done`} role="status" tabIndex={-1} ref={(el) => el?.focus({ preventScroll: true })}>
      <div><strong>Thanks for registering{name ? `, ${name}` : ''}! You’re on the waitlist.</strong><p>We’ll email you about the launch. Sign up with this address and you get one match analyzed free and 50% off.</p></div>
    </div>;
  }

  return <form className={c.form} onSubmit={submit} aria-label="Register your interest">
    <div className={c.fields}>
      <label className={c.field}><span>Name</span><input id={`${id}-name`} name="name" type="text" autoComplete="name" autoCapitalize="words" enterKeyHint="next" placeholder="Your name" required /></label>
      <label className={c.field}><span>Email</span><input id={`${id}-email`} name="email" type="email" autoComplete="email" inputMode="email" autoCapitalize="none" spellCheck="false" enterKeyHint="send" placeholder="Your email" required /></label>
      <button className={c.btn} type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Registering…' : 'Register interest'}</button>
    </div>
    {status === 'error'
      ? <p className={`${c.note} is-error`} role="alert">That didn’t go through. Please try again, or email <a href="mailto:contact@motiondynamics.ai?subject=Register%20interest">contact@motiondynamics.ai</a>.</p>
      : <p className={c.note}><b>Free match analysis</b> + <b>50% off</b> when we launch. No payment needed.</p>}
  </form>;
}
