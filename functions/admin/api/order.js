// Admin: save the order of pages inside a category ("Arrange pages").
import { db, json, handleError, HttpError } from '../../_lib/db.js';
import { CATEGORIES } from '../../_lib/page.js';

export async function onRequestPost({ request, env, data }) {
  try {
    if (!(request.headers.get('Content-Type') || '').includes('application/json')) {
      throw new HttpError(415, 'Expected JSON');
    }
    const body = await request.json().catch(() => null) || {};
    const { category, ids } = body;
    if (!CATEGORIES.includes(category)) throw new HttpError(400, 'Unknown category');
    if (!Array.isArray(ids) || ids.length > 500 || !ids.every(id => typeof id === 'string' && /^[a-z0-9-]{1,80}$/.test(id))) {
      throw new HttpError(400, 'Invalid page list');
    }
    const now = new Date().toISOString();
    await (await db(env)).prepare(
      `INSERT INTO wiki_order (category, ids, updated_at, updated_by) VALUES (?, ?, ?, ?)
       ON CONFLICT(category) DO UPDATE SET ids = excluded.ids, updated_at = excluded.updated_at, updated_by = excluded.updated_by`
    ).bind(category, JSON.stringify([...new Set(ids)]), now, data.admin.email).run();
    return json({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}
