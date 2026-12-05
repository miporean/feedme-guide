// Admin: save an order set with "Arrange pages" (pages inside a category) or "Arrange cards"
// ("_home" = the Home page cards, "_portal" = the category cards on the Portal page).
import { db, json, handleError, HttpError } from '../../_lib/db.js';
import { isKnownCategory } from '../../_lib/page.js';

const CARD_LISTS = ['_home', '_portal'];

export async function onRequestPost({ request, env, data }) {
  try {
    if (!(request.headers.get('Content-Type') || '').includes('application/json')) {
      throw new HttpError(415, 'Expected JSON');
    }
    const body = await request.json().catch(() => null) || {};
    const { category, ids } = body;
    if (typeof category !== 'string') throw new HttpError(400, 'Unknown category');
    const DB = await db(env);
    if (!CARD_LISTS.includes(category) && !(await isKnownCategory(DB, category))) throw new HttpError(400, 'Unknown category');
    if (!Array.isArray(ids) || ids.length > 500 || !ids.every(id => typeof id === 'string' && /^[a-z0-9-]{1,80}$/.test(id))) {
      throw new HttpError(400, 'Invalid list');
    }
    const now = new Date().toISOString();
    await DB.prepare(
      `INSERT INTO wiki_order (category, ids, updated_at, updated_by) VALUES (?, ?, ?, ?)
       ON CONFLICT(category) DO UPDATE SET ids = excluded.ids, updated_at = excluded.updated_at, updated_by = excluded.updated_by`
    ).bind(category, JSON.stringify([...new Set(ids)]), now, data.admin.email).run();
    return json({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}
