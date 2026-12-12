// Register-interest sign-ups go to Supabase (project srcpowraoguulsunusku, eu-west-1), the same list the QR page writes to.
// The browser can only call public.register_interest(): it checks the name and email, keeps one row per email,
// and the publishable key gives no read access to the table. The key is meant to be public; it is not a secret.
const SUPABASE_URL = 'https://srcpowraoguulsunusku.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_JkKIzDOZ8J8BpSuw9A4nhQ_4BemX1H-';

export async function registerInterest({ name, email, consent, source }) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/register_interest`, {
    method: 'POST',
    headers: { apikey: SUPABASE_PUBLISHABLE_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_name: name, p_email: email, p_marketing_consent: Boolean(consent), p_source: source }),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const error = new Error(body.message || `Sign-up failed (${res.status})`);
    error.userFacing = body.code === '22023'; // the function's own "Please enter…" messages
    throw error;
  }
}
