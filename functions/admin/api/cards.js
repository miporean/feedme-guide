// Admin: edit a card on the Home page (kind "section") or the Portal / category pages (kind "category"):
// its name, description, icon and colour. { action: "reset" } drops the edit so the built-in card shows again.
// For a category added by staff, the edit is saved on the category itself (there is no original to reset to).
import { db, json, handleError, HttpError } from '../../_lib/db.js';
import { CATEGORIES, SECTIONS, normalizeCard } from '../../_lib/page.js';

export async function onRequestPost({ request, env, data }) {
  try {
    if (!(request.headers.get('Content-Type') || '').includes('application/json')) {
      throw new HttpError(415, 'Expected JSON');
    }
    const body = await request.json().catch(() => null) || {};
    const kind = body.kind;
    const id = typeof body.id === 'string' ? body.id.slice(0, 80) : '';
    const DB = await db(env);
    const now = new Date().toISOString();
    const who = data.admin.email;

    let custom = false;
    if (kind === 'section') { if (!SECTIONS.includes(id)) throw new HttpError(400, 'Unknown section'); }
    else if (kind === 'category') {
      if (!CATEGORIES.includes(id)) {
        custom = !!(await DB.prepare('SELECT 1 AS ok FROM wiki_categories WHERE id = ?').bind(id).first());
        if (!custom) throw new HttpError(400, 'Unknown category');
      }
    } else throw new HttpError(400, 'Unknown card type');

    if (body.action === 'reset') {
      if (custom) throw new HttpError(400, 'This category was added by staff, so there is no original to reset to');
      await DB.prepare('DELETE FROM wiki_cards WHERE kind = ? AND id = ?').bind(kind, id).run();
      return json({ ok: true });
    }

    const card = normalizeCard(body);
    if (custom) {
      await DB.prepare('UPDATE wiki_categories SET data = ?, updated_at = ?, updated_by = ? WHERE id = ?')
        .bind(JSON.stringify(card), now, who, id).run();
    } else {
      await DB.prepare(
        `INSERT INTO wiki_cards (kind, id, data, updated_at, updated_by) VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(kind, id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at, updated_by = excluded.updated_by`
      ).bind(kind, id, JSON.stringify(card), now, who).run();
    }
    return json({ ok: true, card });
  } catch (e) {
    return handleError(e);
  }
}
