import { SitePage } from '../components/site/Chrome';
import { usePageMeta } from '../components/site/media';

const CONTACT = <a href="mailto:contact@motiondynamics.ai">contact@motiondynamics.ai</a>;

export function PrivacyPage() {
  usePageMeta('Privacy notice · Motion Dynamics', 'What Motion Dynamics collects when you register your interest or contact us, why, and how to have it deleted.');
  return <SitePage>
    <section className="page-hero" aria-labelledby="page-title">
      <div className="wrap legal">
        <p className="kick">Privacy notice</p>
        <h1 className="display" id="page-title" style={{ marginTop: 18 }}>Your details, in plain English.</h1>

        <h2>Who we are</h2>
        <p>Motion Dynamics runs motiondynamics.ai. If you have any question about your details, email {CONTACT}.</p>

        <h2>What we collect</h2>
        <p>When you register your interest, we keep:</p>
        <ul>
          <li>your name and email address</li>
          <li>whether you ticked “Also send me news and updates”</li>
          <li>which form you used, and when</li>
        </ul>
        <p>When you send us a message through a contact or booking form, we receive what you type into it.</p>
        <p>This website does not use cookies, advertising or tracking tools.</p>

        <h2>Why we use it</h2>
        <ul>
          <li>To email you when we launch, because you asked us to.</li>
          <li>To send you news and updates, only if you ticked the box. You can change your mind at any time.</li>
          <li>To reply to a message you sent us.</li>
        </ul>
        <p>We do not sell your details or share them with anyone for their own marketing.</p>

        <h2>Where it is kept</h2>
        <p>Sign-ups are stored in a database run for us by Supabase, on servers in the European Union (Ireland). A copy of each form is also emailed to our company inbox, sent through EmailJS.</p>

        <h2>How long we keep it</h2>
        <p>We keep your sign-up until you ask us to delete it, or for up to two years after we last emailed you, whichever comes first.</p>

        <h2>Your rights</h2>
        <p>You can ask us for a copy of your details, to correct them, or to delete them. You can stop news emails at any time. Email {CONTACT} and we will act on it within a month.</p>
        <p>If you are unhappy with how we have handled your details, you can complain to the UK Information Commissioner’s Office at <a href="https://ico.org.uk/make-a-complaint/" rel="noreferrer">ico.org.uk</a>.</p>

        <p style={{ marginTop: 40, color: 'var(--mute)' }}>Last updated December 2026.</p>
      </div>
    </section>
  </SitePage>;
}
