/* GET /api/verify?reference=<Paystack reference>
   Called by the return page after Paystack sends the buyer back. Asks
   Paystack directly, so the page never trusts the address bar. */
import { json, env, confirmWithPaystack } from './_ama.js';

export const config = { runtime: 'edge' };

export default async function handler(req) {
  if (req.method !== 'GET') return json({ error: 'Method not allowed' }, 405);
  if (!env('PAYSTACK_SECRET_KEY') || !env('AMA_CONFIRM_SECRET')) return json({ state: 'not_configured' }, 503);
  const reference = new URL(req.url).searchParams.get('reference') || '';
  if (!/^AMA-[0-9A-F]{8}\.[a-z0-9]{1,20}$/.test(reference)) return json({ state: 'bad_reference' }, 400);
  const r = await confirmWithPaystack(reference);
  return json({ state: r.state, ref: r.ref || null, status: r.status || null });
}
