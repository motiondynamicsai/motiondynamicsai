import { useId, useState } from 'react';
import emailjs from 'emailjs-com';
import { event } from '../data/event';

const EMAILJS = { service: 'service_ap61j8c', template: 'template_17h6xit', key: 'QwWzmNgXcYEaZX4L1' }; // the same inbox as Enquiry

// Until bookings open, parents leave their details and we email them when they can book.
// Only what we need to match a booking: no date of birth, no club, nothing else about the player.
export default function BookingInterest() {
  const id = useId();
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [name, setName] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setName(String(data.get('name')).trim().split(' ')[0]);
    setStatus('sending');
    const source = new URLSearchParams(window.location.search).get('src') || 'web';
    emailjs.send(EMAILJS.service, EMAILJS.template, {
      name: data.get('name'),
      email: data.get('email'),
      message: `${event.name} match analysis: tell me when bookings open\nPlayer: ${data.get('player')}\nFixture or draw: ${data.get('fixture') || '(not known yet)'}\nSource: ${source}\nPage: ${window.location.href}`,
    }, EMAILJS.key)
      .then(() => { setStatus('done'); form.reset(); })
      .catch(() => setStatus('error'));
  };

  if (status === 'done') {
    return <div className="form is-done" role="status" tabIndex={-1} ref={(el) => el?.focus({ preventScroll: true })}>
      <strong>Thanks{name ? `, ${name}` : ''}. We’ll email you when bookings open.</strong>
      <p>We only use these details to arrange the match analysis.</p>
    </div>;
  }

  return <form className="form" onSubmit={submit} aria-label={`${event.name} match analysis`}>
    <div className="form-fields">
      <label className="form-field"><span>Your name <span className="hint">(parent or guardian)</span></span><input id={`${id}-name`} name="name" type="text" autoComplete="name" autoCapitalize="words" placeholder="Your name" required /></label>
      <label className="form-field"><span>Your email</span><input id={`${id}-email`} name="email" type="email" autoComplete="email" inputMode="email" autoCapitalize="none" spellCheck="false" placeholder="Your email" required /></label>
      <label className="form-field"><span>Player’s name</span><input id={`${id}-player`} name="player" type="text" autoComplete="off" autoCapitalize="words" placeholder="As entered for the tournament" required /></label>
      <label className="form-field"><span>Fixture <span className="hint">(optional)</span></span><input id={`${id}-fixture`} name="fixture" type="text" autoComplete="off" placeholder="Age group or match, if the draw is out" /></label>
      <button className="form-btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Tell me when bookings open'}</button>
    </div>
    {status === 'error'
      ? <p className="form-note is-error" role="alert">That didn’t go through. Please try again, or email <a href={`mailto:contact@motiondynamics.ai?subject=${encodeURIComponent(`${event.name} match analysis`)}`}>contact@motiondynamics.ai</a>.</p>
      : <p className="form-note">No payment now. If the draw isn’t out yet, we’ll match your booking to it once it is.</p>}
  </form>;
}
