/* Shared server helpers for the Ama shop. Files starting with "_" are not
   endpoints.

   Server settings (Vercel project, Settings, Environment Variables):
     PAYSTACK_SECRET_KEY   sk_test_... while testing, sk_live_... once approved
     AMA_CONFIRM_SECRET    the connection key made in Admin, Settings, Payment connection

   The database URL and publishable key are public by design (the browser uses
   them too); the database functions decide what each caller may do. */

export const SUPABASE_URL = 'https://avrozsavlflppnxubagu.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_rP_mG_exVd2st-PAYX_9gA_rdrWurcL';
export const REF_RE = /^AMA-[0-9A-F]{8}$/;

export const env = name => ((globalThis.process && process.env[name]) || '').trim();

export function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), {
    status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...extra }
  });
}

async function bounded(url, init, ms = 12000) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try { return await fetch(url, { ...init, signal: ctl.signal }); }
  finally { clearTimeout(t); }
}

// Calls a database function as the public (anon) caller.
export async function rpc(name, args) {
  const r = await bounded(`${SUPABASE_URL}/rest/v1/rpc/${name}`, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args)
  });
  const data = await r.json().catch(() => null);
  return { ok: r.ok, status: r.status, data };
}

export async function paystack(path, { method = 'GET', body } = {}) {
  try {
    const r = await bounded('https://api.paystack.co' + path, {
      method,
      headers: { Authorization: `Bearer ${env('PAYSTACK_SECRET_KEY')}`, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined
    });
    const data = await r.json().catch(() => null);
    return { ok: r.ok && !!(data && data.status), status: r.status, data };
  } catch (e) {
    return { ok: false, status: 0, data: null };
  }
}

export async function hmacSha512Hex(key, message) {
  const enc = new TextEncoder();
  const k = await crypto.subtle.importKey('raw', enc.encode(key), { name: 'HMAC', hash: 'SHA-512' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', k, enc.encode(message));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, '0')).join('');
}

export function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// Our order reference: from the metadata, or the part of Paystack's reference before the dot.
export function orderRef(tx) {
  const ref = (tx && tx.metadata && tx.metadata.ama_ref) || String((tx && tx.reference) || '').split('.')[0];
  return REF_RE.test(ref) ? ref : null;
}

/* Asks Paystack itself whether a transaction succeeded, then records it.
   Used by both the webhook and the return page, so a payment counts only
   when Paystack's own API says so. */
export async function confirmWithPaystack(paystackReference) {
  const v = await paystack('/transaction/verify/' + encodeURIComponent(paystackReference));
  if (!v.ok) return { state: 'unverified' };
  const tx = v.data.data || {};
  const ref = orderRef(tx);
  if (!ref) return { state: 'not_ours' };
  if (tx.status !== 'success') return { state: tx.status || 'pending', ref };
  const c = await rpc('ama_payment_confirm', {
    p_secret: env('AMA_CONFIRM_SECRET'), p_ref: ref, p_amount_cents: tx.amount,
    p_currency: tx.currency, p_provider_ref: String(tx.id || tx.reference)
  });
  if (!c.ok) return { state: 'db_error', ref };
  return { state: c.data && c.data.ok ? 'paid' : (c.data && c.data.reason) || 'problem', ref, status: c.data && c.data.status };
}
