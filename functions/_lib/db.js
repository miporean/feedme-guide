// D1 storage for wiki pages created in the browser editor.
// Tables are created on first use, so a fresh empty database works as-is.

let schemaReady = false;

export async function db(env) {
  if (!env.DB) throw new HttpError(500, 'Database not connected. Bind a D1 database named DB to this Pages project.');
  if (!schemaReady) {
    await env.DB.batch([
      env.DB.prepare(`CREATE TABLE IF NOT EXISTS wiki_pages (
        id TEXT PRIMARY KEY,
        category TEXT NOT NULL,
        title TEXT NOT NULL,
        data TEXT NOT NULL,
        published INTEGER NOT NULL DEFAULT 1,
        builtin INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL,
        created_by TEXT,
        updated_at TEXT NOT NULL,
        updated_by TEXT
      )`),
      // Pages and categories staff deleted. Nothing is erased, so the Staff
      // page can restore them.
      env.DB.prepare(`CREATE TABLE IF NOT EXISTS wiki_deleted (
        kind TEXT NOT NULL,
        id TEXT NOT NULL,
        title TEXT NOT NULL,
        deleted_at TEXT NOT NULL,
        deleted_by TEXT,
        PRIMARY KEY (kind, id)
      )`),
      // Page order inside each category, set with "Arrange pages".
      env.DB.prepare(`CREATE TABLE IF NOT EXISTS wiki_order (
        category TEXT PRIMARY KEY,
        ids TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        updated_by TEXT
      )`),
      // Staff edits to the cards on the Home and Portal pages (name, description,
      // icon, colour). kind = 'section' (Home cards) or 'category'.
      env.DB.prepare(`CREATE TABLE IF NOT EXISTS wiki_cards (
        kind TEXT NOT NULL,
        id TEXT NOT NULL,
        data TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        updated_by TEXT,
        PRIMARY KEY (kind, id)
      )`),
      // Categories added by staff ("+ Add new category"). section = 'portal' (card on the
      // Portal page) or 'home' (its own card on the Home page). data = {name, description, icon, color}.
      env.DB.prepare(`CREATE TABLE IF NOT EXISTS wiki_categories (
        id TEXT PRIMARY KEY,
        section TEXT NOT NULL,
        data TEXT NOT NULL,
        created_at TEXT NOT NULL,
        created_by TEXT,
        updated_at TEXT NOT NULL,
        updated_by TEXT
      )`),
      env.DB.prepare(`CREATE TABLE IF NOT EXISTS wiki_images (
        id TEXT PRIMARY KEY,
        mime TEXT NOT NULL,
        data BLOB NOT NULL,
        size INTEGER NOT NULL,
        created_at TEXT NOT NULL,
        created_by TEXT
      )`)
    ]);
    schemaReady = true;
  }
  return env.DB;
}

export class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

export function json(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers }
  });
}

export function handleError(e) {
  if (e instanceof HttpError) return json({ error: e.message }, e.status);
  console.error(e);
  return json({ error: 'Server error' }, 500);
}

export function randomId(len = 10) {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const bytes = crypto.getRandomValues(new Uint8Array(len));
  return Array.from(bytes, b => alphabet[b % alphabet.length]).join('');
}

// Page order per category: { "pos-setup": ["id1", "id2", …] }
export async function getOrder(DB) {
  const { results } = await DB.prepare('SELECT category, ids FROM wiki_order').all();
  const order = {};
  results.forEach(r => { try { order[r.category] = JSON.parse(r.ids); } catch (e) {} });
  return order;
}

// Card edits: { section: { portal: {name, description, icon, color} }, category: { hrm: {…} } }
export async function getCards(DB) {
  const { results } = await DB.prepare('SELECT kind, id, data FROM wiki_cards').all();
  const cards = { section: {}, category: {} };
  results.forEach(r => { try { if (cards[r.kind]) cards[r.kind][r.id] = JSON.parse(r.data); } catch (e) {} });
  return cards;
}

// Deleted pages and categories.
export async function getDeleted(DB) {
  const { results } = await DB.prepare('SELECT * FROM wiki_deleted ORDER BY deleted_at DESC').all();
  return {
    trash: results.map(r => ({ kind: r.kind, id: r.id, title: r.title, deletedAt: r.deleted_at, deletedBy: r.deleted_by })),
    pages: new Set(results.filter(r => r.kind === 'page').map(r => r.id)),
    categories: results.filter(r => r.kind === 'category').map(r => r.id),
    sections: results.filter(r => r.kind === 'section').map(r => r.id)
  };
}

// Categories added by staff: [{ id, section, name, description, icon, color }]
export async function getCustomCategories(DB) {
  const { results } = await DB.prepare('SELECT id, section, data FROM wiki_categories ORDER BY created_at').all();
  return results.map(r => { let d = {}; try { d = JSON.parse(r.data); } catch (e) {} return { id: r.id, section: r.section, ...d }; });
}

export function rowToPage(row) {
  const page = JSON.parse(row.data);
  return {
    ...page,
    id: row.id,
    category: row.category,
    title: row.title,
    published: !!row.published,
    builtin: !!row.builtin,
    updatedAt: row.updated_at,
    updatedBy: row.updated_by
  };
}
