// Admin: add a new category ("+ Add new category").
// section "portal" = a card on the Portal page; "home" = its own card on the Home page.
// Editing it later goes through /admin/api/cards; deleting through /admin/api/trash (restorable).
import { db, json, handleError, HttpError, randomId } from '../../_lib/db.js';
import { normalizeCard, slugify } from '../../_lib/page.js';

export async function onRequestPost({ request, env, data }) {
  try {
    if (!(request.headers.get('Content-Type') || '').includes('application/json')) {
      throw new HttpError(415, 'Expected JSON');
    }
    const body = await request.json().catch(() => null) || {};
    if (body.action !== 'create') throw new HttpError(400, 'Invalid action');
    const section = body.section;
    if (section !== 'portal' && section !== 'home') throw new HttpError(400, 'Choose where the category goes');
    const card = normalizeCard(body);

    const DB = await db(env);
    const { results } = await DB.prepare('SELECT COUNT(*) AS n FROM wiki_categories').all();
    if (results[0].n >= 50) throw new HttpError(400, 'Too many categories');
    const id = `${slugify(card.name).slice(0, 40)}-${randomId(4)}`;
    const now = new Date().toISOString();
    await DB.prepare(
      'INSERT INTO wiki_categories (id, section, data, created_at, created_by, updated_at, updated_by) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).bind(id, section, JSON.stringify(card), now, data.admin.email, now, data.admin.email).run();
    return json({ ok: true, category: { id, section, ...card } });
  } catch (e) {
    return handleError(e);
  }
}
