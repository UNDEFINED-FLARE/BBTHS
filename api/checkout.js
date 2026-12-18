/* POST /api/checkout  { items: [{id, size, qty}], customer: {...}, delivery }
   Creates the order in the database (which sets every price itself) and
   starts a Paystack payment for exactly the total the database returned. */
import { json, rpc, paystack, env } from './_ama.js';

export const config = { runtime: 'edge' };

export default async function handler(req) {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  if (!env('PAYSTACK_SECRET_KEY') || !env('AMA_CONFIRM_SECRET')) {
    return json({ error: 'Online payment is not set up yet. Please try again later.' }, 503);
  }
  let body;
  try { body = await req.json(); } catch { return json({ error: 'Bad request' }, 400); }
  const items = Array.isArray(body && body.items)
    ? body.items.slice(0, 20).map(i => ({ id: String(i.id || ''), size: String(i.size || ''), qty: Number(i.qty) || 0 }))
    : [];
  const c = body && typeof body.customer === 'object' && body.customer ? body.customer : {};
  const customer = {};
  for (const k of ['name', 'phone', 'email', 'address', 'city', 'postal_code']) customer[k] = String(c[k] || '').slice(0, 200);

  const o = await rpc('ama_create_order', { p_items: items, p_customer: customer, p_delivery: String(body.delivery || '') });
  if (!o.ok) {
    const msg = o.data && o.data.message;
    // Messages from the database checks are written for buyers; anything else is not shown.
    return json({ error: o.status === 400 && msg ? msg : 'Could not create your order. Please try again.' }, o.status === 400 ? 400 : 502);
  }
  const order = o.data;
  const origin = new URL(req.url).origin;
  const p = await paystack('/transaction/initialize', {
    method: 'POST',
    body: {
      email: order.email,
      amount: order.total_cents,
      currency: 'ZAR',
      reference: `${order.ref}.${Date.now().toString(36)}`,
      callback_url: `${origin}/order.html?ref=${order.ref}`,
      metadata: { ama_ref: order.ref, cancel_action: `${origin}/bag.html` }
    }
  });
  if (!p.ok || !p.data.data || !p.data.data.authorization_url) {
    return json({ error: 'The payment page could not be opened. Please try again.', ref: order.ref }, 502);
  }
  return json({ ref: order.ref, url: p.data.data.authorization_url });
}
