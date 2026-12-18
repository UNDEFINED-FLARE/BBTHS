/* POST /api/paystack-webhook. Set in Paystack: Settings, API Keys & Webhooks,
   Webhook URL = https://<shop address>/api/paystack-webhook

   Edge runtime so the raw body is available for the signature check. A
   signed event is still double-checked with Paystack's verify API before the
   order is marked paid. */
import { json, env, hmacSha512Hex, safeEqual, orderRef, confirmWithPaystack } from './_ama.js';

export const config = { runtime: 'edge' };

export default async function handler(req) {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  const key = env('PAYSTACK_SECRET_KEY');
  // Not a 200: Paystack retries, so nothing is lost while settings are fixed.
  if (!key || !env('AMA_CONFIRM_SECRET')) return json({ error: 'Not configured' }, 503);

  const raw = await req.text();
  const expected = await hmacSha512Hex(key, raw);
  if (!safeEqual(expected, req.headers.get('x-paystack-signature') || '')) return json({ error: 'Invalid signature' }, 401);

  let evt;
  try { evt = JSON.parse(raw); } catch { return json({ error: 'Bad body' }, 400); }
  if (evt.event !== 'charge.success') return json({ ignored: true });
  const tx = evt.data || {};
  if (!orderRef(tx)) return json({ ignored: true });

  const r = await confirmWithPaystack(String(tx.reference || ''));
  // Database or Paystack unreachable: ask Paystack to retry later.
  if (r.state === 'db_error' || r.state === 'unverified') return json({ retry: true }, 503);
  return json({ received: true, state: r.state });
}
