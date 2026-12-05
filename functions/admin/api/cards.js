// Admin: edit a card on the Home page (kind "section") or the Portal / category pages (kind "category"):
// its name, description, icon and colour. { action: "reset" } drops the edit so the built-in card shows again.
import { db, json, handleError, HttpError } from '../../_lib/db.js';
import { CATEGORIES } from '../../_lib/page.js';

export const SECTIONS = ['portal', 'pos', 'integration', 'troubleshooting'];

function str(v, max) {
  return typeof v === 'string' ? v.replace(/\r\n/g, '\n').trim().slice(0, max) : '';
}

// Emoji (short text) or an image uploaded in the editor.
function iconValue(v) {
  const s = str(v, 60);
  return /^\/api\/img\/[a-z0-9]{6,32}$/.test(s) ? s : s.slice(0, 16);
}

export async function onRequestPost({ request, env, data }) {
  try {
    if (!(request.headers.get('Content-Type') || '').includes('application/json')) {
      throw new HttpError(415, 'Expected JSON');
    }
    const body = await request.json().catch(() => null) || {};
    const kind = body.kind;
    const id = str(body.id, 50);
    if (kind === 'section') { if (!SECTIONS.includes(id)) throw new HttpError(400, 'Unknown section'); }
    else if (kind === 'category') { if (!CATEGORIES.includes(id)) throw new HttpError(400, 'Unknown category'); }
    else throw new HttpError(400, 'Unknown card type');

    const DB = await db(env);
    if (body.action === 'reset') {
      await DB.prepare('DELETE FROM wiki_cards WHERE kind = ? AND id = ?').bind(kind, id).run();
      return json({ ok: true });
    }

    const card = {
      name: str(body.name, 60),
      description: str(body.description, 240),
      icon: iconValue(body.icon),
      color: /^#[0-9a-f]{6}$/i.test(body.color || '') ? body.color : ''
    };
    if (!card.name) throw new HttpError(400, 'Please enter a name');
    const now = new Date().toISOString();
    await DB.prepare(
      `INSERT INTO wiki_cards (kind, id, data, updated_at, updated_by) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(kind, id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at, updated_by = excluded.updated_by`
    ).bind(kind, id, JSON.stringify(card), now, data.admin.email).run();
    return json({ ok: true, card });
  } catch (e) {
    return handleError(e);
  }
}
