import { useId, useState } from 'react';
import emailjs from 'emailjs-com';

const EMAILJS = { service: 'service_ap61j8c', template: 'template_17h6xit', key: 'QwWzmNgXcYEaZX4L1' }; // the same inbox as Register interest

// The contact form that closes the home page and each service page. `topic` says which page the enquiry came from.
export default function Enquiry({ topic = 'General enquiry', button = 'Send enquiry', prompt = 'What would you like to measure?' }) {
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
      message: `Enquiry: ${topic}\n\n${data.get('message') || '(no message)'}\n\nPage: ${window.location.href}`,
    }, EMAILJS.key)
      .then(() => { setStatus('done'); form.reset(); })
      .catch(() => setStatus('error'));
  };

  if (status === 'done') {
    return <div className="sq-form sq-form-panel is-done" role="status" tabIndex={-1} ref={(el) => el?.focus({ preventScroll: true })}>
      <div><strong>Thanks{name ? `, ${name}` : ''}. Your message is with us.</strong><p>We’ll reply to the email address you gave.</p></div>
    </div>;
  }

  return <form className="sq-form sq-form-panel" onSubmit={submit} aria-label="Get in touch">
    <div className="sq-fields">
      <label className="sq-field"><span>Name</span><input id={`${id}-name`} name="name" type="text" autoComplete="name" autoCapitalize="words" enterKeyHint="next" placeholder="Your name" required /></label>
      <label className="sq-field"><span>Email</span><input id={`${id}-email`} name="email" type="email" autoComplete="email" inputMode="email" autoCapitalize="none" spellCheck="false" enterKeyHint="next" placeholder="Your email" required /></label>
      <label className="sq-field"><span>Message</span><textarea id={`${id}-message`} name="message" rows="4" placeholder={prompt} /></label>
      <button className="sq-btn solid" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : button}</button>
    </div>
    {status === 'error' && <p className="sq-form-note is-error" role="alert">That didn’t go through. Please try again, or email <a href={`mailto:contact@motiondynamics.ai?subject=${encodeURIComponent(topic)}`}>contact@motiondynamics.ai</a>.</p>}
  </form>;
}
