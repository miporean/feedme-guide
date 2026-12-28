// FeedMe Wiki (created by MIPOS) — Main Application Logic
(function () {
  'use strict';

  const app = document.getElementById('app');
  const nav = document.getElementById('nav');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');

  // ===== ROUTING =====
  // The wiki lives at "/". If it was opened at any other address, fix the URL.
  if (location.pathname !== '/' && location.pathname !== '/index.html') {
    history.replaceState({}, '', '/' + location.search);
  }

  function getParams() {
    const params = new URLSearchParams(window.location.search);
    return {
      category: params.get('category'),
      article: params.get('article'),
      search: params.get('search')
    };
  }

  function navigate(params) {
    const url = new URL(window.location.href);
    url.pathname = '/';
    url.search = '';
    Object.entries(params).forEach(([key, val]) => {
      if (val) url.searchParams.set(key, val);
    });
    window.history.pushState({}, '', url.toString());
    arrange = null;
    render();
  }

  // Old page id → the page that replaced it (used by renderArticle).
  // POS v7 guide: all-in-one (2026-12-17) → one page per task → regrouped into 5 pages (2026-12-19).
  const MOVED_PAGES = {
    'pos-v7-daily-use': 'pos-v7-counter',
    'pos-v7-open-counter': 'pos-v7-counter',
    'pos-v7-close-counter': 'pos-v7-counter',
    'pos-v7-dine-in': 'pos-v7-order-payment',
    'pos-v7-takeaway': 'pos-v7-order-payment',
    'pos-v7-payment': 'pos-v7-order-payment',
    'pos-v7-void-item': 'pos-v7-void',
    'pos-v7-void-bill': 'pos-v7-void',
    'pos-v7-refund': 'pos-v7-transaction',
    'pos-v7-reprint': 'pos-v7-transaction',
    // old Connect loyalty placeholders (deleted by staff 19 Dec 2026), redone with screenshots
    'membership-tiers': 'loyalty-tier-experience',
    'create-title': 'loyalty-title',
    'point-program': 'loyalty-point-program',
    'cashback-program': 'loyalty-cashback',
    'spin-win-game': 'loyalty-spin-win',
    'mission-program': 'loyalty-mission',
    'points-redeem-reward': 'loyalty-points-redeem',
    // Promotion and Voucher guides merged into one page each (19 Dec 2026)
    'promotion-bill-discount': 'promotion-campaign',
    'promotion-item-discount': 'promotion-campaign',
    'voucher-campaign-bill': 'voucher-campaign',
    'voucher-code-campaign': 'voucher-campaign'
  };

  // ===== HELPERS =====
  function findCategory(id) {
    return SITE_DATA.categories.find(c => c.id === id);
  }

  function findArticle(articleId) {
    for (const cat of SITE_DATA.categories) {
      const article = cat.articles.find(a => a.id === articleId);
      if (article) return { article, category: cat };
    }
    return null;
  }

  function getTagClass(catId) {
    const map = {
      'menu-setup': 'tag-menu',
      'connect-setup': 'tag-connect',
      'restaurant-operation': 'tag-operations',
      'hrm': 'tag-hrm',
      'pos-setup': 'tag-connect',
      'pos-v8': 'tag-hrm',
      'integration-setup': 'tag-integration',
      'troubleshooting': 'tag-troubleshooting'
    };
    return map[catId] || 'tag-menu';
  }

  // Portal subcategory IDs
  const PORTAL_CATS = ['menu-setup', 'connect-setup', 'restaurant-operation', 'hrm'];

  const INTEGRATION_CATS = ['integration-setup'];
  const POS_CATS = ['pos-setup', 'pos-v8'];

  // Portal category = its section is "portal" (built-in or added by staff).
  function isPortalCategory(catId) {
    const cat = findCategory(catId);
    return cat ? cat.section === 'portal' : PORTAL_CATS.includes(catId);
  }

  function isIntegrationCategory(catId) {
    return INTEGRATION_CATS.includes(catId);
  }

  // POS category = its section is "pos" (POS V8, POS V7, or one added by staff).
  function isPosCategory(catId) {
    const cat = findCategory(catId);
    return cat ? cat.section === 'pos' : POS_CATS.includes(catId);
  }

  // ===== CARDS (Home sections + categories), editable by staff =====
  // Built-in look of the four Home cards. heroDesc = subtitle on that section's landing page.
  const SECTION_BASE = {
    portal: { name: 'FeedMe Portal', icon: '🖥️', color: '#FF6B35', bgColor: '#FFF0EB', description: 'Menu setup, inventory, promotions, operations, and HR management guides.', heroDesc: 'Setup guides for menu, promotions, operations, and HR management in FeedMe Portal.' },
    pos: { name: 'FeedMe POS', icon: '📱', color: '#4A6CF7', bgColor: '#EEF2FF', description: 'POS system setup and usage tutorials.', heroDesc: 'Setup guides and tutorials for FeedMe POS system.' },
    integration: { name: 'Integration Setup', icon: '🔌', color: '#10B981', bgColor: '#ECFDF5', description: 'E-invoicing and accounting software integration setup guides.', heroDesc: '' },
    troubleshooting: { name: 'Troubleshooting', icon: '🔧', color: '#F59E0B', bgColor: '#FFF8E1', description: 'Common issues and solutions for printers, connectivity, and more.', heroDesc: '' }
  };
  let cardEdits = { section: {}, category: {} }; // raw staff edits from D1
  let deletedSecs = new Set();                    // Home cards deleted by staff
  let cardOrder = {};                             // { _home: [ids], _portal: [ids] } from "Arrange cards"
  const isHex = c => /^#[0-9a-f]{6}$/i.test(c || '');

  // Sort items by a saved id list; items not in the list keep their place at the end.
  function inOrder(items, key) {
    const ids = cardOrder[key];
    if (!Array.isArray(ids)) return items;
    const pos = new Map(ids.map((id, i) => [id, i]));
    return items.map((it, i) => [it, pos.has(it.id) ? pos.get(it.id) : 1e6 + i]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
  }

  // Home page cards: the 4 sections (unless deleted / empty) + categories added with section "home".
  function homeItems() {
    const counts = {
      portal: sectionCats('portal').reduce((n, c) => n + c.articles.length, 0),
      pos: sectionCats('pos').reduce((n, c) => n + c.articles.length, 0),
      integration: sectionCats('integration').reduce((n, c) => n + c.articles.length, 0),
      troubleshooting: (findCategory('troubleshooting') || { articles: [] }).articles.length
    };
    const sections = Object.keys(SECTION_BASE)
      .filter(id => sectionCats(id).length)
      .map(id => Object.assign(sectionInfo(id), { kind: 'section', count: counts[id] }));
    const own = SITE_DATA.categories.filter(c => c.section === 'home')
      .map(c => ({ kind: 'category', id: c.id, name: c.name, description: c.description, icon: c.icon, color: c.color, bgColor: c.bgColor, count: c.articles.length }));
    return inOrder(sections.concat(own), '_home');
  }

  function portalItems() {
    return inOrder(SITE_DATA.categories.filter(c => c.section === 'portal'), '_portal');
  }

  // A Home section card with any staff edit applied (all text HTML-escaped).
  function sectionInfo(id) {
    const base = SECTION_BASE[id];
    const o = cardEdits.section[id] || {};
    const esc = WikiRender.esc;
    return {
      id,
      name: o.name ? esc(o.name) : base.name,
      description: o.description ? esc(o.description) : base.description,
      heroDesc: o.description ? esc(o.description) : base.heroDesc,
      icon: o.icon ? WikiRender.icon(o.icon) : base.icon,
      color: isHex(o.color) ? o.color : base.color,
      bgColor: isHex(o.color) ? o.color + '1A' : base.bgColor
    };
  }

  // Values shown in the card editor: the staff edit, or the built-in values.
  function rawCard(kind, id) {
    const custom = kind === 'category' && findCategory(id) && findCategory(id).custom;
    if (custom) return Object.assign({}, findCategory(id).raw);
    const o = cardEdits[kind][id];
    if (o) return { name: o.name || '', description: o.description || '', icon: o.icon || '', color: o.color || '' };
    const base = kind === 'section' ? SECTION_BASE[id] : CAT_BASE.get(id);
    const plain = s => String(s || '').replace(/&amp;/g, '&');
    return base ? { name: plain(base.name), description: plain(base.description), icon: base.icon || '', color: base.color || '' } : null;
  }

  // Staff-only "✏️ Edit" + "🗑" on a card (the card itself still opens on click).
  function editCardBtn(kind, id) {
    if (!admin) return '';
    const cat = kind === 'category' && findCategory(id);
    const edited = !!cardEdits[kind][id];
    const tag = cat && cat.custom ? ' <span class="wk-card-edited">new</span>' : edited ? ' <span class="wk-card-edited">edited</span>' : '';
    return `<span class="wk-card-tools">
      <button type="button" class="wk-card-edit" data-edit-card="${kind}:${id}" title="Edit this card (name, description, icon, colour)">✏️ Edit${tag}</button>
      <button type="button" class="wk-card-edit wk-card-del" data-card-delete="${kind}:${id}" title="Delete this card (you can restore it from the Staff page)">🗑</button>
    </span>`;
  }

  // Staff bar for "Arrange cards" on the Home / Portal page (key = "_home" | "_portal").
  function cardsBar(key, count) {
    if (!admin) return '';
    if (arrange && arrange.catId === key) return arrangeBar(key);
    return count > 1 ? `
        <div class="wk-admin-actions">
          <button type="button" class="wk-btn" data-arrange-start="${key}">${toolIcons.arrange}<span>Arrange cards</span></button>
        </div>` : '';
  }

  // "+ Add new category" card (section = "home" | "portal").
  function addCategoryCard(section, cls) {
    if (!admin) return '';
    return `
            <button type="button" class="${cls} wk-add-card" data-add-category="${section}">
              <span class="wk-add-plus">+</span>
              <span>Add new category</span>
              <small>${section === 'home' ? 'Shows as its own card on the Home page' : 'Shows as a card on this Portal page'} · only MIPOS staff can see this</small>
            </button>`;
  }

  // Categories inside each top-level section (home cards and top menu).
  function sectionCats(sectionId) {
    if (deletedSecs.has(sectionId)) return [];
    if (sectionId === 'troubleshooting') {
      const cat = findCategory('troubleshooting');
      return cat ? [cat] : [];
    }
    return SITE_DATA.categories.filter(c => c.section === sectionId);
  }

  // Top-nav section a category belongs to.
  function navSection(catId) {
    // POS V8 and POS V7 each have their own top-menu item (other POS categories light up POS V7)
    return isPortalCategory(catId) ? 'portal' : isIntegrationCategory(catId) ? 'integration' : isPosCategory(catId) ? (catId === 'pos-v8' ? 'pos-v8' : 'pos-setup') : catId;
  }

  // Breadcrumb link to the parent section (Portal / Integration / POS), if any.
  function parentCrumb(catId) {
    if (isPortalCategory(catId)) return `<a href="index.html?category=portal" data-category="portal">Portal</a><span>›</span>`;
    if (isIntegrationCategory(catId)) return `<a href="index.html?category=integration" data-category="integration">Integration</a><span>›</span>`;
    // POS V8 and POS V7 have their own top-menu items, so their pages go straight under Home
    return '';
  }

  function getCatLabel(catId) {
    const map = {
      'menu-setup': 'Menu',
      'connect-setup': 'Connect',
      'restaurant-operation': 'Operations',
      'hrm': 'HRM',
      'pos-setup': 'POS V7',
      'pos-v8': 'POS V8',
      'integration-setup': 'Integration',
      'troubleshooting': 'Troubleshooting'
    };
    return map[catId] || (findCategory(catId) || {}).name || catId;
  }

  function searchArticles(query) {
    if (!query || query.length < 2) return [];
    const q = query.toLowerCase();
    const results = [];
    SITE_DATA.categories.forEach(cat => {
      cat.articles.forEach(article => {
        const titleMatch = article.title.toLowerCase().includes(q);
        const descMatch = article.description.toLowerCase().includes(q);
        const tagMatch = article.tags.some(t => t.toLowerCase().includes(q));
        if (titleMatch || descMatch || tagMatch) {
          results.push({ article, category: cat, score: titleMatch ? 3 : descMatch ? 2 : 1 });
        }
      });
    });
    return results.sort((a, b) => b.score - a.score);
  }

  // ===== SVG ICONS =====
  const icons = {
    doc: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>',
    back: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>',
    search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>'
  };

  // Line icons for the staff tools (aria-hidden: the button text says what they do).
  const svg = body => `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const toolIcons = {
    pencil: svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>'),
    more: svg('<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>').replace('stroke-width="2"', 'stroke-width="2.6"'),
    restore: svg('<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>'),
    link: svg('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),
    arrange: svg('<polyline points="7 15 12 20 17 15"/><polyline points="7 9 12 4 17 9"/>'),
    trash: svg('<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>')
  };

  // ===== STAFF TOOLS ON THE BREADCRUMB LINE =====
  // Customers get the plain breadcrumb. Staff get the same breadcrumb with the page's tools on the
  // right: an optional Live / Hidden tag, one main button, and a "⋯" menu with the other actions.
  function crumbRow(crumbs, tools) {
    const crumb = `<div class="breadcrumb">${crumbs}</div>`;
    return admin && tools ? `<div class="wk-crumb-row">${crumb}${tools}</div>` : crumb;
  }

  // A "⋯" menu item. attr = the data-* attribute the click handlers look for.
  function menuItem(attr, value, icon, label, danger) {
    return `<button type="button" class="wk-menu-item${danger ? ' wk-menu-danger' : ''}" ${attr}="${value}">${icon}<span>${label}</span></button>`;
  }

  // items: menuItem() strings, '' (skipped) or '-' (a divider line).
  function staffTools({ status = '', primary = '', note = '', items = [] }) {
    const list = items.filter(Boolean)
      .filter((it, i, a) => it !== '-' || (i > 0 && i < a.length - 1 && a[i - 1] !== '-'));
    const menu = list.length ? `
          <div class="wk-more-wrap">
            <button type="button" class="wk-btn wk-more" data-more aria-expanded="false" aria-label="More actions" title="More actions">${toolIcons.more}</button>
            <div class="wk-menu" hidden>
              ${note ? `<div class="wk-menu-note">${note}</div>` : ''}
              ${list.map(it => it === '-' ? '<div class="wk-menu-sep" aria-hidden="true"></div>' : it).join('')}
            </div>
          </div>` : '';
    return `<div class="wk-tools">${status}${primary}${menu}</div>`;
  }

  const copyLinkItem = query => menuItem('data-copy-link', query, toolIcons.link, 'Copy page link');

  // Staff tools for a guide page: Live / Hidden tag, "Edit", then ⋯ Restore original / Copy page link / Delete page.
  function articleTools(article) {
    if (!admin) return '';
    const p = article.page || {};
    const when = p.updatedAt ? new Date(p.updatedAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '';
    const note = article.edited
      ? `Edited${when ? ' ' + when : ''}${p.updatedBy ? `<br><span>by ${WikiRender.esc(p.updatedBy)}</span>` : ''}`
      : '';
    return staffTools({
      status: article.draft
        ? '<span class="wk-chip wk-chip-hidden" title="Customers cannot see this page">Hidden</span>'
        : '<span class="wk-chip wk-chip-live" title="Customers can see this page">Live</span>',
      primary: `<button type="button" class="wk-btn" data-edit-page="${article.id}">${toolIcons.pencil}<span>Edit</span></button>`,
      note,
      items: [
        article.builtin && article.edited ? menuItem('data-restore-page', article.id, toolIcons.restore, 'Restore original') : '',
        copyLinkItem('?article=' + article.id),
        '-',
        menuItem('data-delete-page', article.id, toolIcons.trash, 'Delete page', true)
      ]
    });
  }

  // Save / Cancel bar shown while staff arrange the cards or pages (key = category id, "_home" or "_portal").
  function arrangeBar(key) {
    if (!admin || !arrange || arrange.catId !== key) return '';
    return `
        <div class="wk-admin-actions wk-arrange-bar">
          <span class="wk-arrange-hint">⇅ Drag the cards, or use ↑ ↓, then save.</span>
          <button type="button" class="wk-btn wk-btn-primary" data-arrange-save>✓ Save order</button>
          <button type="button" class="wk-btn" data-arrange-cancel>Cancel</button>
        </div>`;
  }

  // Staff tools for a category page: "Edit card", then ⋯ Arrange pages / Copy page link / Delete category.
  // cardTarget = the card "Edit card" opens: this category, or (POS page) the Home section card shown in the header.
  // pageId = the ?category= value of this page (for "Copy page link").
  function categoryTools(cat, cardTarget, pageId) {
    if (!admin || !cat || arrange) return '';
    return staffTools({
      primary: `<button type="button" class="wk-btn" data-edit-card="${cardTarget || 'category:' + cat.id}">${toolIcons.pencil}<span>Edit card</span></button>`,
      items: [
        cat.articles.length > 1 ? menuItem('data-arrange-start', cat.id, toolIcons.arrange, 'Arrange pages') : '',
        copyLinkItem('?category=' + (pageId || cat.id)),
        '-',
        menuItem('data-delete-category', cat.id, toolIcons.trash, 'Delete category', true)
      ]
    });
  }

  // ===== ARRANGE PAGES (staff) =====
  let arrange = null; // { catId, ids } while staff re-order a category

  function arrangeGrid(cat) {
    const byId = new Map(cat.articles.map(a => [a.id, a]));
    const list = arrange.ids.map(id => byId.get(id)).filter(Boolean);
    return `<div class="ts-grid wk-arranging">${list.map((article, i) => {
      const color = article.articleColor || cat.color;
      return `
            <div class="ts-card wk-arrange-card" draggable="true" data-arrange-id="${article.id}" style="--card-accent: ${color};">
              <div class="wk-arrange-tools">
                <span class="wk-arrange-num">${i + 1}</span>
                <span class="wk-arrange-grip" title="Drag to move">⠿</span>
                <button type="button" data-move="-1" data-id="${article.id}" title="Move earlier" ${i === 0 ? 'disabled' : ''}>↑</button>
                <button type="button" data-move="1" data-id="${article.id}" title="Move later" ${i === list.length - 1 ? 'disabled' : ''}>↓</button>
              </div>
              <div class="ts-card-header">
                <div class="ts-card-icon" style="background: ${color}15; color: ${color};">${article.articleIcon || cat.icon}</div>
              </div>
              <h3 class="ts-card-title">${article.title}${article.draft ? ' <span class="wk-draft-badge">Hidden</span>' : ''}</h3>
            </div>`;
    }).join('')}</div>`;
  }

  // "Arrange cards": the Home cards (key "_home") or the Portal category cards ("_portal").
  function cardItems(key) {
    return key === '_home' ? homeItems() : portalItems().map(c => ({ id: c.id, name: c.name, icon: c.icon, color: c.color, bgColor: c.bgColor }));
  }

  function cardsArrangeGrid(key) {
    const byId = new Map(cardItems(key).map(it => [it.id, it]));
    const list = arrange.ids.map(id => byId.get(id)).filter(Boolean);
    return `<div class="ts-grid wk-arranging">${list.map((it, i) => `
            <div class="ts-card wk-arrange-card" draggable="true" data-arrange-id="${it.id}" style="--card-accent: ${it.color};">
              <div class="wk-arrange-tools">
                <span class="wk-arrange-num">${i + 1}</span>
                <span class="wk-arrange-grip" title="Drag to move">⠿</span>
                <button type="button" data-move="-1" data-id="${it.id}" title="Move earlier" ${i === 0 ? 'disabled' : ''}>↑</button>
                <button type="button" data-move="1" data-id="${it.id}" title="Move later" ${i === list.length - 1 ? 'disabled' : ''}>↓</button>
              </div>
              <div class="ts-card-header">
                <div class="ts-card-icon" style="background: ${it.bgColor}; color: ${it.color};">${it.icon}</div>
              </div>
              <h3 class="ts-card-title">${it.name}</h3>
            </div>`).join('')}</div>`;
  }

  function redrawArrange() {
    const grid = app.querySelector('.wk-arranging') || app.querySelector('.ts-grid');
    if (!grid || !arrange) return;
    if (arrange.cards) { grid.outerHTML = cardsArrangeGrid(arrange.catId); return; }
    const cat = findCategory(arrange.catId);
    if (cat) grid.outerHTML = arrangeGrid(cat);
  }

  function moveArranged(id, toIndex) {
    const ids = arrange.ids;
    const from = ids.indexOf(id);
    if (from < 0) return;
    ids.splice(from, 1);
    ids.splice(Math.max(0, Math.min(ids.length, toIndex)), 0, id);
    redrawArrange();
  }

  async function saveArrange() {
    const btn = app.querySelector('[data-arrange-save]');
    if (btn) { btn.disabled = true; btn.textContent = 'Saving…'; }
    try {
      const res = await adminFetch('/admin/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category: arrange.catId, ids: arrange.ids })
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Save failed (' + res.status + ')');
      arrange = null;
      await reloadCustomPages();
      render();
    } catch (e) {
      staffError(e);
      if (btn) { btn.disabled = false; btn.textContent = '✓ Save order'; }
    }
  }

  // ⋯ menus on the staff breadcrumb line: open / close on click, close on Escape or a click elsewhere.
  // Capture phase, so the menu closes before the chosen action (e.g. a confirm box) runs.
  function closeMenus(except) {
    document.querySelectorAll('.wk-menu:not([hidden])').forEach(menu => {
      if (menu === except) return;
      menu.hidden = true;
      const btn = menu.parentElement.querySelector('[data-more]');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }
  document.addEventListener('click', e => {
    const toggle = e.target.closest('[data-more]');
    if (toggle) {
      const menu = toggle.parentElement.querySelector('.wk-menu');
      closeMenus(menu);
      menu.hidden = !menu.hidden;
      toggle.setAttribute('aria-expanded', String(!menu.hidden));
      return;
    }
    if (!e.target.closest('.wk-menu') || e.target.closest('.wk-menu-item')) closeMenus();
  }, true);
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = document.querySelector('.wk-menu:not([hidden])');
    if (!open) return;
    closeMenus();
    const btn = open.parentElement.querySelector('[data-more]');
    if (btn) btn.focus();
  });

  async function copyLink(url) {
    try {
      await navigator.clipboard.writeText(url);
      toast('Link copied: ' + url);
    } catch (e) {
      window.prompt('Copy this link:', url);
    }
  }

  // Small message at the bottom of the screen that fades after a few seconds.
  function toast(text) {
    let el = document.querySelector('.wk-toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'wk-toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add('wk-toast-show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove('wk-toast-show'), 2600);
  }

  // One set of listeners on the page body; arrange cards are redrawn often.
  let dragId = null;
  app.addEventListener('click', e => {
    const t = e.target.closest('button');
    if (!t || !admin) return;
    if (t.hasAttribute('data-arrange-start')) {
      const key = t.getAttribute('data-arrange-start');
      if (key === '_home' || key === '_portal') { arrange = { catId: key, cards: true, ids: cardItems(key).map(it => it.id) }; render(); return; }
      const cat = findCategory(key);
      if (cat) { arrange = { catId: cat.id, ids: cat.articles.map(a => a.id) }; render(); }
    } else if (t.hasAttribute('data-arrange-cancel')) {
      arrange = null;
      render();
    } else if (t.hasAttribute('data-arrange-save')) {
      saveArrange();
    } else if (t.hasAttribute('data-move') && arrange) {
      const id = t.getAttribute('data-id');
      moveArranged(id, arrange.ids.indexOf(id) + Number(t.getAttribute('data-move')));
    }
  });
  app.addEventListener('dragstart', e => {
    const card = e.target.closest && e.target.closest('.wk-arrange-card');
    if (!card) return;
    dragId = card.getAttribute('data-arrange-id');
    card.classList.add('wk-dragging');
    e.dataTransfer.effectAllowed = 'move';
    try { e.dataTransfer.setData('text/plain', dragId); } catch (err) {}
  });
  app.addEventListener('dragover', e => {
    if (dragId && e.target.closest('.wk-arrange-card')) e.preventDefault();
  });
  app.addEventListener('drop', e => {
    const card = e.target.closest('.wk-arrange-card');
    if (!dragId || !card || !arrange) return;
    e.preventDefault();
    const targetId = card.getAttribute('data-arrange-id');
    if (targetId !== dragId) {
      // Drop on the right half of a card (or its lower part) = after it.
      const r = card.getBoundingClientRect();
      const after = e.clientX > r.left + r.width / 2;
      const ids = arrange.ids.filter(id => id !== dragId);
      moveArranged(dragId, ids.indexOf(targetId) + (after ? 1 : 0));
    }
    dragId = null;
  });
  app.addEventListener('dragend', () => {
    dragId = null;
    app.querySelectorAll('.wk-dragging').forEach(el => el.classList.remove('wk-dragging'));
  });

  // ===== ARTICLE CARD GRID =====
  function articleGrid(cat) {
    if (admin && arrange && arrange.catId === cat.id) return arrangeGrid(cat);
    const cards = cat.articles.map((article, i) => {
      const color = article.articleColor || cat.color;
      const icon = article.articleIcon || cat.icon;
      const tags = (article.tags || []).slice(0, 3);
      return `
            <a class="ts-card animate-in" data-article="${article.id}" style="animation-delay: ${i * 0.08}s; --card-accent: ${color};">
              <div class="ts-card-header">
                <div class="ts-card-icon" style="background: ${color}15; color: ${color};">
                  ${icon}
                </div>
                ${(SITE_DATA.videos || {})[article.id] ? '<span class="ts-card-video" title="This guide has a video">▶ Video</span>' : ''}
                <span class="ts-card-arrow">${icons.arrow}</span>
              </div>
              <h3 class="ts-card-title">${article.title}${article.draft ? ' <span class="wk-draft-badge">Hidden</span>' : ''}</h3>
              <p class="ts-card-desc">${article.description}</p>
              ${tags.length ? `
                <div class="ts-card-tags">
                  ${tags.map(tag => `<span class="ts-tag" style="background: ${color}12; color: ${color}; border: 1px solid ${color}25;">${tag}</span>`).join('')}
                </div>
              ` : ''}
            </a>`;
    });
    if (admin) {
      cards.push(`
            <button type="button" class="ts-card wk-add-card" data-new-page="${cat.id}">
              <span class="wk-add-plus">+</span>
              <span>Add new page to ${cat.name}</span>
              <small>Only MIPOS staff can see this</small>
            </button>`);
    }
    if (!cards.length) return '';
    return `<div class="ts-grid">${cards.join('')}</div>`;
  }

  // ===== RENDER HOME PAGE =====
  function renderHome() {
    updateNav('home');

    // Home cards: the sections (hidden when deleted or empty) + categories added on Home, in "Arrange cards" order.
    const topSections = homeItems();
    const arranging = admin && arrange && arrange.catId === '_home';

    // "Browse all topics" lists every topic: a Home card that holds several topics (FeedMe Portal) is
    // opened up into one card per topic, in the Portal page's order; one-topic cards
    // (POS, Integration, Troubleshooting, categories added on Home) stay as they are.
    const topics = topSections.flatMap(sec => {
      const cats = sec.kind !== 'section' ? [] : sec.id === 'portal' ? portalItems() : sectionCats(sec.id);
      return cats.length > 1
        ? cats.map(c => ({ kind: 'category', id: c.id, name: c.name, description: c.description, icon: c.icon, color: c.color, bgColor: c.bgColor, count: c.articles.length, group: sec.name }))
        : [sec];
    });

    // "Who are you?" role cards and the help row (SITE_DATA.home). A link whose page or category is
    // deleted or hidden is left out, so the cards never point at a page customers cannot open.
    const home = SITE_DATA.home || {};
    const esc = WikiRender.esc;
    const placeIds = new Set([...topSections.map(s => s.id), ...SITE_DATA.categories.map(c => c.id)]);
    const target = l => l.article ? (findArticle(l.article) ? `href="/?article=${encodeURIComponent(l.article)}" data-article="${esc(l.article)}"` : '')
      : l.category ? (placeIds.has(l.category) ? `href="/?category=${encodeURIComponent(l.category)}" data-category="${esc(l.category)}"` : '')
      : l.href ? `href="${esc(l.href)}"${/^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : ''}` : ''; // web links (WhatsApp) open in a new tab
    const roles = (home.roles || []).map(r => {
      const links = (r.links || []).map(l => { const t = target(l); return t ? `<a ${t}><span>${esc(l.label)}</span><span class="role-arrow" aria-hidden="true">→</span></a>` : ''; }).join('');
      const cta = r.cta && target(r.cta) ? `<a class="role-cta" ${target(r.cta)}>${esc(r.cta.label)}</a>` : '';
      // A card with no guides yet (e.g. POS V8) shows its "soon" note instead of links.
      const soon = !links && r.soon ? `<div class="role-soon">${esc(r.soon)}</div>` : '';
      return links || cta || soon ? `
          <div class="role-card role-${esc(r.tone || 'orange')}">
            <div class="role-kicker">${esc(r.kicker || '')}</div>
            <h2 class="role-title">${esc(r.title || '')}</h2>
            <p class="role-desc">${esc(r.desc || '')}</p>
            ${links ? `<div class="role-links">${links}</div>` : soon}
            ${cta}
          </div>` : '';
    }).join('');
    const help = (home.help || []).map(h => {
      const t = target(h);
      return t ? `
          <a class="home-help-card help-${esc(h.tone || 'amber')}" ${t}>
            <span class="home-help-mark" aria-hidden="true">${esc(h.mark || '')}</span>
            <span><strong>${esc(h.title)}</strong><span>${esc(h.text || '')}</span></span>
          </a>` : '';
    }).join('');

    // Topic buttons under the search box: every topic, same order as the topic cards.
    const chips = topics.map(t => `
          <a class="hero-topic" href="/?category=${encodeURIComponent(t.id)}" data-category="${t.id}"><span class="hero-topic-icon" aria-hidden="true">${t.icon}</span>${t.name}</a>`).join('');

    // "Most popular": the guides listed in SITE_DATA.home.popular (ids; a deleted or hidden page is left out).
    const popular = (home.popular || []).map(id => findArticle(id)).filter(Boolean).map(({ article, category }) => `
          <a class="article-item" href="/?article=${encodeURIComponent(article.id)}" data-article="${esc(article.id)}">
            <span class="article-item-icon">${icons.doc}</span>
            <span class="article-item-title">${article.title}</span>
            <span class="article-tag" style="background: ${category.bgColor}; color: ${category.color};">${getCatLabel(category.id)}</span>
          </a>`).join('');

    // The topic card grid: for staff, or for everyone when the Home page has no role cards / help row.
    const topicCards = admin || !(roles || help);

    app.innerHTML = `
      <!-- Hero -->
      <section class="hero">
        <h1>${esc(home.title || 'How can we help you?')}</h1>
        <p>${esc(home.subtitle || SITE_DATA.siteTagline)}</p>
        <div class="search-container">
          <div class="search-box">
            <span class="search-icon">${icons.search}</span>
            <input type="text" id="searchInput" placeholder="Search, e.g. void bill, publish menu, promotion" autocomplete="off" aria-label="Search guides">
            <div class="search-results" id="searchResults"></div>
          </div>
        </div>
        ${chips ? `
        <nav class="hero-topics" aria-label="Browse by topic">
          <span class="hero-topics-label">Browse by topic:</span>
          ${chips}
        </nav>` : ''}
      </section>

      ${roles || help ? `
      <!-- Who are you? -->
      <section class="home-roles">
        ${roles ? `<div class="role-grid">${roles}</div>` : ''}
        ${help ? `<div class="home-help">${help}</div>` : ''}
      </section>` : ''}

      ${popular ? `
      <!-- Most popular -->
      <section class="popular-section home-popular">
        <h2 class="section-title">${esc(home.popularTitle || 'Most popular')}</h2>
        <div class="article-list">${popular}</div>
      </section>` : ''}

      ${topicCards ? `
      <!-- Topic cards: customers see these only when the Home page has no role cards / help row;
           staff always get them here to edit, delete, arrange or add a category. -->
      <section class="categories-section${roles || help ? ' home-browse' : ''}">
        ${roles || help ? '<h2 class="section-title">Topic cards <small class="wk-staff-note">only MIPOS staff see this · customers see the topics at the top</small></h2>' : ''}
        ${cardsBar('_home', topSections.length)}
        ${arranging ? cardsArrangeGrid('_home') : `
        <div class="topics-grid">
          ${topics.map((t, i) => `
            <a class="category-card topic-card animate-in" href="/?category=${encodeURIComponent(t.id)}" data-category="${t.id}" style="animation-delay: ${Math.min(i, 10) * 0.04}s">
              ${editCardBtn(t.kind, t.id)}
              <span class="topic-icon" style="background: ${t.bgColor}; color: ${t.color};">${t.icon}</span>
              <span class="topic-body">
                <h3>${t.name}</h3>
                <p>${t.description}</p>
                <span class="article-count">
                  ${icons.doc}
                  <span>${t.count}</span> ${t.count === 1 ? 'article' : 'articles'}${t.group ? `<em class="topic-group">· ${t.group}</em>` : ''}
                </span>
              </span>
            </a>
          `).join('')}
          ${addCategoryCard('home', 'category-card topic-card')}
        </div>`}
      </section>` : ''}
    `;

    setupSearch();
    setupClickHandlers();
  }

  // ===== RENDER TROUBLESHOOTING CATEGORY =====
  function renderTroubleshootingCategory() {
    const cat = findCategory('troubleshooting');
    if (!cat) { renderHome(); return; }

    updateNav('troubleshooting');

    app.innerHTML = `
      <section class="category-hero">
        ${crumbRow(`<a href="index.html" data-page="home">Home</a>
          <span>›</span>
          ${cat.name}`, categoryTools(cat, '', 'troubleshooting'))}
        <div class="category-hero-content">
          <div class="category-hero-icon" style="background: ${cat.bgColor}; color: ${cat.color}; font-size: 32px;">
            ${cat.icon}
          </div>
          <div>
            <h1>${cat.name}</h1>
            <p class="subtitle">${cat.description}</p>
          </div>
        </div>
        ${arrangeBar(cat.id)}
      </section>

      <section class="category-articles">
        ${articleGrid(cat)}
      </section>
    `;

    setupClickHandlers();
    window.scrollTo(0, 0);
  }

  // ===== RENDER PORTAL LANDING PAGE =====
  function renderPortal() {
    updateNav('portal');
    const portalCats = portalItems();
    const sec = sectionInfo('portal');
    const arranging = admin && arrange && arrange.catId === '_portal';

    app.innerHTML = `
      <section class="category-hero">
        ${crumbRow(`<a href="index.html" data-page="home">Home</a>
          <span>›</span>
          Portal`, arranging ? '' : staffTools({
            primary: `<button type="button" class="wk-btn" data-edit-card="section:portal">${toolIcons.pencil}<span>Edit card</span></button>`,
            items: [
              portalCats.length > 1 ? menuItem('data-arrange-start', '_portal', toolIcons.arrange, 'Arrange cards') : '',
              copyLinkItem('?category=portal')
            ]
          }))}
        <div class="category-hero-content">
          <div class="category-hero-icon" style="background: ${sec.bgColor}; color: ${sec.color}; font-size: 32px;">
            ${sec.icon}
          </div>
          <div>
            <h1>${sec.name}</h1>
            <p class="subtitle">${sec.heroDesc}</p>
          </div>
        </div>
        ${arrangeBar('_portal')}
      </section>

      <section class="category-articles">
        ${arranging ? cardsArrangeGrid('_portal') : `
        <div class="ts-grid">
          ${portalCats.map((cat, i) => `
            <a class="ts-card animate-in" data-category="${cat.id}" style="animation-delay: ${i * 0.08}s; --card-accent: ${cat.color};">
              ${editCardBtn('category', cat.id)}
              <div class="ts-card-header">
                <div class="ts-card-icon" style="background: ${cat.bgColor}; color: ${cat.color};">
                  ${cat.icon}
                </div>
                <span class="ts-card-arrow">${icons.arrow}</span>
              </div>
              <h3 class="ts-card-title">${cat.name}</h3>
              <p class="ts-card-desc">${cat.description}</p>
              <div class="ts-card-tags">
                <span class="ts-tag" style="background: ${cat.color}12; color: ${cat.color}; border: 1px solid ${cat.color}25;">${cat.articles.length} articles</span>
              </div>
            </a>
          `).join('')}
          ${addCategoryCard('portal', 'ts-card')}
        </div>`}
      </section>
    `;

    setupClickHandlers();
    window.scrollTo(0, 0);
  }

  // ===== RENDER POS LANDING PAGE =====
  function renderPOS() {
    updateNav('pos');
    const posCats = sectionCats('pos');
    const posCat = findCategory('pos-setup') || posCats[0];
    const sec = sectionInfo('pos');

    app.innerHTML = `
      <section class="category-hero">
        ${crumbRow(`<a href="index.html" data-page="home">Home</a>
          <span>›</span>
          POS`, categoryTools(posCat, 'section:pos', 'pos'))}
        <div class="category-hero-content">
          <div class="category-hero-icon" style="background: ${sec.bgColor}; color: ${sec.color}; font-size: 32px;">
            ${sec.icon}
          </div>
          <div>
            <h1>${sec.name}</h1>
            <p class="subtitle">${sec.heroDesc}</p>
          </div>
        </div>
      </section>

      <section class="category-articles">
        ${posCats.some(c => c.articles.length) ? '' : `<div class="empty-state" style="text-align: center; padding: 60px 20px;">
          <div style="font-size: 48px; margin-bottom: 16px;">🚧</div>
          <h3 style="color: var(--text); margin-bottom: 8px;">Coming Soon</h3>
          <p style="color: var(--text-muted);">POS guides are being prepared. Check back soon!</p>
        </div>`}
        ${posCats.map(c => `${posCats.length > 1 ? `<h2 class="section-title pos-group-title"><a href="/?category=${encodeURIComponent(c.id)}" data-category="${c.id}">${c.icon} ${c.name}</a></h2>` : ''}
        ${arrangeBar(c.id)}
        ${articleGrid(c)}`).join('')}
      </section>
    `;

    setupClickHandlers();
    window.scrollTo(0, 0);
  }

  // ===== RENDER INTEGRATION LANDING PAGE =====
  function renderIntegration() {
    const cat = findCategory('integration-setup');
    if (!cat) { renderHome(); return; }

    updateNav('integration');

    app.innerHTML = `
      <section class="category-hero">
        ${crumbRow(`<a href="index.html" data-page="home">Home</a>
          <span>›</span>
          Integration Setup`, categoryTools(cat, '', 'integration'))}
        <div class="category-hero-content">
          <div class="category-hero-icon" style="background: ${cat.bgColor}; color: ${cat.color}; font-size: 32px;">
            ${cat.icon}
          </div>
          <div>
            <h1>${cat.name}</h1>
            <p class="subtitle">${cat.description}</p>
          </div>
        </div>
        ${arrangeBar(cat.id)}
      </section>

      <section class="category-articles">
        ${articleGrid(cat)}
      </section>
    `;

    setupClickHandlers();
    window.scrollTo(0, 0);
  }

  // ===== RENDER CATEGORY PAGE =====
  function renderCategory(catId) {
    // Handle virtual categories
    if (['portal', 'pos', 'integration'].includes(catId) && !sectionCats(catId).length) { renderHome(); return; }
    if (catId === 'portal') { return renderPortal(); }
    if (catId === 'pos') { return renderPOS(); }
    if (catId === 'integration') { return renderIntegration(); }

    const cat = findCategory(catId);
    if (!cat) { renderHome(); return; }

    updateNav(navSection(catId));

    const breadcrumbParts = [`<a href="index.html" data-page="home">Home</a><span>›</span>`, parentCrumb(catId), cat.name];

    app.innerHTML = `
      <section class="category-hero">
        ${crumbRow(breadcrumbParts.join(''), categoryTools(cat, '', catId))}
        <div class="category-hero-content">
          <div class="category-hero-icon" style="background: ${cat.bgColor}; color: ${cat.color}; font-size: 32px;">
            ${cat.icon}
          </div>
          <div>
            <h1>${cat.name}</h1>
            <p class="subtitle">${cat.description}</p>
          </div>
        </div>
        ${arrangeBar(cat.id)}
      </section>

      <section class="category-articles">
        ${articleGrid(cat)}
      </section>
    `;

    setupClickHandlers();
    window.scrollTo(0, 0);
  }

  // ===== RENDER ARTICLE PAGE =====
  function renderArticle(articleId) {
    // Wait for edited / new pages so customers never see an outdated version.
    if (!customLoaded) {
      app.innerHTML = '<div class="page-loading"><div class="scribe-loading-spinner"></div></div>';
      return;
    }
    const result = findArticle(articleId);
    if (!result) {
      // A page that was split or renamed: send old links to its new place instead of Home.
      const moved = MOVED_PAGES[articleId];
      if (moved && findArticle(moved)) {
        history.replaceState({}, '', '/?article=' + encodeURIComponent(moved));
        renderArticle(moved);
        return;
      }
      renderHome();
      return;
    }

    const { article, category } = result;
    updateNav(navSection(category.id));

    // Build view toggle if scribeEmbed is available
    let viewToggle = '';
    let embedSection = '';
    if (article.scribeEmbed) {
      viewToggle = `
        <div class="view-toggle">
          <button class="view-toggle-btn" data-view="embed" aria-pressed="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
            Interactive Guide
          </button>
          <button class="view-toggle-btn" data-view="steps" aria-pressed="false">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
            Quick Steps
          </button>
        </div>
      `;
      embedSection = `
        <div class="scribe-embed-wrapper" id="embedView">
          <div class="scribe-embed-loading">
            <div class="scribe-loading-spinner"></div>
            <p>Loading interactive guide...</p>
          </div>
          <iframe
            src="${article.scribeEmbed}"
            width="100%"
            height="640"
            allowfullscreen
            frameborder="0"
            loading="lazy"
            onload="this.parentElement.querySelector('.scribe-embed-loading').style.display='none'"
          ></iframe>
        </div>
      `;
    }

    // Screen-recording video (SITE_DATA.videos, by page id): a "Step-by-step guide | Watch video" switch.
    // Kept outside the page itself so a staff edit of the page keeps its video. ?view=video opens the video first.
    const video = !article.scribeEmbed && (SITE_DATA.videos || {})[article.id];
    const startVideo = !!video && /[?&]view=video\b/.test(location.search) && navigator.onLine;
    let videoSection = '';
    if (video) {
      viewToggle = `
        <div class="view-toggle wk-video-toggle" role="group" aria-label="How to view this guide">
          <button class="view-toggle-btn" data-view="steps" aria-pressed="${!startVideo}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
            Step-by-step guide
          </button>
          <button class="view-toggle-btn" data-view="video" aria-pressed="${startVideo}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5z"/></svg>
            Watch video <span class="wk-video-len">${video.length}</span>
          </button>
        </div>
      `;
      videoSection = `
        <div class="wk-video" id="videoView" style="${startVideo ? '' : 'display:none'}">
          <video controls playsinline preload="none" poster="${video.poster}">
            <source src="${video.src}" type="video/mp4">
          </video>
          <p class="wk-video-note">A real recording of FeedMe's demo shop, with English voice and subtitles. Your own menu and tables will look different.</p>
        </div>
      `;
    }

    const metaTags = [];
    metaTags.push(`<span class="meta-tag meta-tag-category">${category.name}</span>`);
    if (article.steps) metaTags.push(`<span class="meta-tag meta-tag-steps">${article.steps} Steps</span>`);
    if (article.duration) metaTags.push(`<span class="meta-tag meta-tag-time">${article.duration}</span>`);

    app.innerHTML = `
      <article class="article-page">
        ${crumbRow(`<a href="index.html" data-page="home">Home</a>
          <span>›</span>
          ${parentCrumb(category.id)}
          <a href="index.html?category=${category.id}" data-category="${category.id}">${category.name}</a>
          <span>›</span>
          ${article.title}`, articleTools(article))}

        <h1>${article.title}</h1>
        <p class="article-desc">${article.description}</p>

        <div class="meta-tags">
          ${metaTags.join('')}
        </div>

        ${viewToggle}

        ${embedSection}

        ${videoSection}

        <div class="article-content" id="stepsView" style="${article.scribeEmbed || startVideo ? 'display:none' : ''}">
          ${WikiRender.render(article.page)}
        </div>

        <a class="back-link" data-category="${category.id}">
          ${icons.back} Back to ${category.name}
        </a>
      </article>
    `;

    // Set up view toggle handlers (Scribe embed / quick steps, or step-by-step guide / video)
    if (article.scribeEmbed || video) {
      const toggleBtns = document.querySelectorAll('.view-toggle-btn');
      const views = {
        embed: document.getElementById('embedView'),
        steps: document.getElementById('stepsView'),
        video: document.getElementById('videoView'),
      };

      toggleBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const view = this.getAttribute('data-view');
          toggleBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
          Object.keys(views).forEach(function (k) { if (views[k]) views[k].style.display = k === view ? 'block' : 'none'; });
          // stop the video when going back to the written steps
          if (view !== 'video' && views.video) views.video.querySelector('video').pause();
        });
      });
      // embeds and videos need the internet; offline, show the written steps
      if (!navigator.onLine) document.querySelector('.view-toggle-btn[data-view="steps"]').click();
    }

    setupClickHandlers();
    window.scrollTo(0, 0);
  }

  // ===== SEARCH =====
  function setupSearch() {
    const input = document.getElementById('searchInput');
    const resultsEl = document.getElementById('searchResults');
    if (!input || !resultsEl) return;

    let debounceTimer;

    input.addEventListener('input', function () {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        const query = input.value.trim();
        if (query.length < 2) {
          resultsEl.classList.remove('active');
          return;
        }

        const results = searchArticles(query);
        if (results.length === 0) {
          resultsEl.innerHTML = '<div class="search-no-results">No guides found for "' + query + '"</div>';
        } else {
          resultsEl.innerHTML = results.slice(0, 8).map(({ article, category }) => `
            <div class="search-result-item" data-article="${article.id}">
              <span class="search-result-icon">${category.icon}</span>
              <div class="search-result-info">
                <h4>${highlightMatch(article.title, query)}</h4>
                <p>${category.name}</p>
              </div>
            </div>
          `).join('');
        }
        resultsEl.classList.add('active');

        // Click handler for search results
        resultsEl.querySelectorAll('.search-result-item').forEach(item => {
          item.addEventListener('click', () => {
            const articleId = item.getAttribute('data-article');
            navigate({ article: articleId });
          });
        });
      }, 50);
    });

    // Close results on click outside
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.search-container')) {
        resultsEl.classList.remove('active');
      }
    });

    // Keyboard navigation
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        resultsEl.classList.remove('active');
        input.blur();
      }
    });
  }

  function highlightMatch(text, query) {
    const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
    return text.replace(regex, '<strong style="color: var(--primary);">$1</strong>');
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // ===== CLICK HANDLERS =====
  function setupClickHandlers() {
    // Category clicks
    document.querySelectorAll('[data-category]').forEach(el => {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        const catId = this.getAttribute('data-category');
        navigate({ category: catId });
      });
    });

    // Article clicks
    document.querySelectorAll('[data-article]').forEach(el => {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        const articleId = this.getAttribute('data-article');
        navigate({ article: articleId });
      });
    });

    // MIPOS-only buttons
    document.querySelectorAll('[data-new-page]').forEach(el => {
      el.addEventListener('click', () => openEditor(null, el.getAttribute('data-new-page')));
    });
    document.querySelectorAll('[data-edit-page]').forEach(el => {
      el.addEventListener('click', () => {
        const found = findArticle(el.getAttribute('data-edit-page'));
        if (found) openEditor(Object.assign({}, found.article.page, { category: found.category.id }));
      });
    });
    document.querySelectorAll('[data-delete-page]').forEach(el => {
      el.addEventListener('click', () => deletePage(el.getAttribute('data-delete-page'), false));
    });
    document.querySelectorAll('[data-restore-page]').forEach(el => {
      el.addEventListener('click', () => deletePage(el.getAttribute('data-restore-page'), true));
    });
    document.querySelectorAll('[data-delete-category]').forEach(el => {
      el.addEventListener('click', () => deleteCategory(el.getAttribute('data-delete-category')));
    });
    document.querySelectorAll('[data-copy-link]').forEach(el => {
      el.addEventListener('click', () => copyLink(location.origin + '/' + el.getAttribute('data-copy-link')));
    });
    // Pencil / bin on a card: edit or delete the card, don't open it.
    document.querySelectorAll('[data-edit-card]').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        const [kind, id] = el.getAttribute('data-edit-card').split(':');
        openCardEditor(kind, id);
      });
    });
    document.querySelectorAll('[data-card-delete]').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        const [kind, id] = el.getAttribute('data-card-delete').split(':');
        if (kind === 'section') deleteSection(id); else deleteCategory(id);
      });
    });
    document.querySelectorAll('[data-add-category]').forEach(el => {
      el.addEventListener('click', () => openCategoryCreator(el.getAttribute('data-add-category')));
    });

    // Home page clicks
    document.querySelectorAll('[data-page="home"]').forEach(el => {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        navigate({});
      });
    });
  }

  // ===== NAV STATE =====
  function updateNav(activeId) {
    // Map portal subcategories to 'portal' for nav highlighting
    const navId = navSection(activeId);
    nav.querySelectorAll('a').forEach(a => {
      const sec = a.getAttribute('data-cat');
      if (sec) a.hidden = SECTION_BASE[sec] ? !sectionCats(sec).length : !findCategory(sec); // section / category deleted
      a.classList.remove('active');
      if (navId === 'home' && a.getAttribute('data-page') === 'home') {
        a.classList.add('active');
      } else if (a.getAttribute('data-cat') === navId) {
        a.classList.add('active');
      }
    });
  }

  // ===== HEADER FIT =====
  // Use the ☰ menu whenever the top menu does not fit on one line
  // (e.g. staff buttons + Download app on a small laptop).
  const header = document.getElementById('header');
  function fitHeader() {
    header.classList.remove('wk-compact');
    if (window.innerWidth > 768 && (header.scrollWidth > header.clientWidth + 1 || nav.scrollWidth > nav.clientWidth + 1)) {
      header.classList.add('wk-compact');
    }
  }
  window.wikiFitHeader = fitHeader;
  window.addEventListener('resize', fitHeader);
  if (document.fonts) document.fonts.ready.then(fitHeader);

  // ===== MOBILE MENU =====
  mobileMenuBtn.addEventListener('click', function () {
    nav.classList.toggle('open');
    this.textContent = nav.classList.contains('open') ? '✕' : '☰';
  });

  // Close mobile menu on nav click
  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      nav.classList.remove('open');
      mobileMenuBtn.textContent = '☰';

      const page = this.getAttribute('data-page');
      const cat = this.getAttribute('data-cat');
      if (page === 'home') {
        navigate({});
      } else if (cat) {
        navigate({ category: cat });
      }
    });
  });

  // ===== MAIN RENDER =====
  function render() {
    const params = getParams();
    if (params.article) {
      renderArticle(params.article);
    } else if (params.category) {
      renderCategory(params.category);
    } else {
      renderHome();
    }
  }

  // Handle browser back/forward
  window.addEventListener('popstate', render);

  // ===== PAGES MADE IN THE EDITOR (stored in D1) =====
  let customLoaded = false;
  let admin = null; // { email } when a MIPOS staff member is signed in

  function isStaffBrowser() {
    try { return localStorage.getItem('wikiStaff') === '1'; } catch (e) { return false; }
  }

  async function getJson(url) {
    const res = await fetch(url, { cache: 'no-store', credentials: 'same-origin', redirect: 'manual' });
    if (!res.ok) throw new Error(res.status);
    return res.json();
  }

  // ===== STAFF LOGIN EXPIRED =====
  // Cloudflare Access guards /admin. When its login runs out, Access answers every staff request
  // with a redirect to its login site. A normal fetch follows it and fails with "Failed to fetch".
  // Staff saves stop at the redirect instead and offer a fresh login in a small window, so the
  // unsaved work (page edit, new order) stays on screen and can be saved again afterwards.
  async function adminFetch(url, opts) {
    let res;
    try {
      res = await fetch(url, Object.assign({ credentials: 'same-origin', redirect: 'manual' }, opts));
    } catch (e) {
      throw new Error('Could not reach the wiki server. Check the internet connection, then try again.');
    }
    if (res.type === 'opaqueredirect' || res.status === 401) {
      showLoginBanner(false);
      const err = new Error('Your staff login has expired, so nothing was saved. Press "Log in again" at the top of the page, then save again.');
      err.loginExpired = true;
      throw err;
    }
    return res;
  }
  window.wikiAdminFetch = adminFetch; // used by js/editor.js

  // A failed staff action: the login banner already explains an expired login.
  function staffError(e) {
    if (!e.loginExpired) alert(e.message);
  }

  // onLoad: the login had already run out when the page opened, so the staff tools are hidden;
  // after logging in again the page simply reloads.
  function showLoginBanner(onLoad) {
    let el = document.querySelector('.wk-login-banner');
    if (!el) {
      el = document.createElement('div');
      el.className = 'wk-login-banner';
      el.setAttribute('role', 'alert');
      document.body.appendChild(el);
    }
    el.classList.remove('wk-login-ok');
    el.dataset.reload = onLoad ? '1' : '';
    el.innerHTML = `
      <span>🔒 ${onLoad ? 'Your staff login has expired, so the edit tools are hidden.' : 'Your staff login has expired. Nothing was saved. Your changes are still on this page.'}</span>
      <a class="wk-btn wk-btn-primary" href="/admin/relogin.html" target="_blank">Log in again</a>
      <button type="button" class="wk-login-close" aria-label="Close" title="Close">×</button>`;
    el.querySelector('a').addEventListener('click', e => {
      // A small window keeps this page (and its unsaved changes) as it is; a new tab if pop-ups are blocked.
      if (window.open('/admin/relogin.html', 'wikiLogin', 'popup,width=520,height=720')) e.preventDefault();
    });
    el.querySelector('.wk-login-close').addEventListener('click', () => el.remove());
  }

  function loggedInAgain() {
    const el = document.querySelector('.wk-login-banner');
    if (!el || el.classList.contains('wk-login-ok')) return;
    if (el.dataset.reload) { location.reload(); return; }
    el.classList.add('wk-login-ok');
    el.innerHTML = '<span>✓ Logged in again. Press Save again.</span>';
    setTimeout(() => el.remove(), 8000);
  }

  // /admin/relogin.html announces a fresh login; also check when staff come back to this tab
  // (covers a login made some other way, e.g. on the Staff page).
  try { new BroadcastChannel('wiki-staff').onmessage = e => { if (e.data === 'login') loggedInAgain(); }; } catch (e) {}
  window.addEventListener('focus', async () => {
    const el = document.querySelector('.wk-login-banner');
    if (!el || el.classList.contains('wk-login-ok')) return;
    try { await getJson('/admin/api/me'); loggedInAgain(); } catch (e) {}
  });

  // Article fields are inserted as HTML by the templates above, so escape
  // page text before it joins SITE_DATA.
  function toArticle(page, opts) {
    const esc = WikiRender.esc;
    return {
      id: page.id,
      title: esc(page.title),
      description: esc(page.description || ''),
      tags: (page.tags || []).map(esc),
      articleIcon: page.icon ? WikiRender.icon(page.icon) : '',
      articleColor: /^#[0-9a-f]{6}$/i.test(page.color || '') ? page.color : '',
      scribeEmbed: /^https:\/\/scribehow\.com\/embed\//.test(page.scribeEmbed || '') ? page.scribeEmbed : '',
      steps: page.steps,
      duration: page.duration ? esc(page.duration) : '',
      builtin: !!opts.builtin,
      edited: !!opts.edited,
      draft: page.published === false,
      page
    };
  }

  // Built-in pages from data.js, kept so edits can be undone ("Restore original").
  const BUILTIN = SITE_DATA.categories.map(cat => ({
    catId: cat.id,
    pages: cat.articles.map(p => Object.assign({}, p, { category: cat.id, published: true }))
  }));
  const BUILTIN_IDS = new Set(BUILTIN.flatMap(c => c.pages.map(p => p.id)));

  const BUILTIN_CATS = SITE_DATA.categories.slice();
  let ALL_CATEGORIES = BUILTIN_CATS.slice();   // built-in + categories added by staff
  // Built-in card look of every category, so a staff edit can be undone ("Reset to original").
  const CAT_BASE = new Map(BUILTIN_CATS.map(c => [c.id, { name: c.name, description: c.description, icon: c.icon, color: c.color, bgColor: c.bgColor }]));

  // A category added by staff (D1 wiki_categories), shaped like a data.js category.
  function toCategory(c) {
    const esc = WikiRender.esc;
    const color = isHex(c.color) ? c.color : '#FF6B35';
    return {
      id: c.id, section: c.section === 'home' ? 'home' : 'portal', custom: true,
      name: esc(c.name || 'New category'), description: esc(c.description || ''),
      icon: c.icon ? WikiRender.icon(c.icon) : '📁', color, bgColor: color + '1A', articles: [],
      raw: { name: c.name || '', description: c.description || '', icon: c.icon || '', color }
    };
  }

  // Apply staff card edits to the built-in categories (all text HTML-escaped; icon may be an uploaded image).
  function applyCards(cards) {
    cardEdits = { section: (cards && cards.section) || {}, category: (cards && cards.category) || {} };
    const esc = WikiRender.esc;
    BUILTIN_CATS.forEach(cat => {
      const base = CAT_BASE.get(cat.id);
      const o = cardEdits.category[cat.id] || {};
      cat.name = o.name ? esc(o.name) : base.name;
      cat.description = o.description ? esc(o.description) : base.description;
      cat.icon = o.icon ? WikiRender.icon(o.icon) : base.icon;
      cat.color = isHex(o.color) ? o.color : base.color;
      cat.bgColor = isHex(o.color) ? o.color + '1A' : base.bgColor;
    });
  }

  // Rebuild every category: built-in pages, replaced by their edited copy if
  // there is one, then pages created in the editor. Deleted categories (and
  // the pages in them) are left out.
  function mergePages(pages, hidden, deletedCategories, order, cards, customCats, deletedSections) {
    applyCards(cards);
    ALL_CATEGORIES = BUILTIN_CATS.concat((customCats || []).map(toCategory));
    deletedSecs = new Set(deletedSections || []);
    cardOrder = { _home: (order || {})._home, _portal: (order || {})._portal };
    const byId = new Map(pages.map(p => [p.id, p]));
    const hiddenIds = new Set(hidden || []);
    const deletedCats = new Set(deletedCategories || []);
    SITE_DATA.categories = ALL_CATEGORIES.filter(cat => !deletedCats.has(cat.id));
    ALL_CATEGORIES.forEach(cat => { cat.articles = []; });
    BUILTIN.forEach(({ pages: list }) => list.forEach(orig => {
      if (hiddenIds.has(orig.id)) return;
      const edited = byId.get(orig.id);
      const page = edited || orig;
      const cat = findCategory(page.category);
      if (cat) cat.articles.push(toArticle(page, { builtin: true, edited: !!edited }));
    }));
    pages.forEach(page => {
      if (BUILTIN_IDS.has(page.id)) return;
      const cat = findCategory(page.category);
      if (cat) cat.articles.push(toArticle(page, { builtin: false }));
    });
    // Order set with "Arrange pages"; pages not in the saved list stay at the end.
    Object.entries(order || {}).forEach(([catId, ids]) => {
      const cat = ALL_CATEGORIES.find(c => c.id === catId);
      if (!cat || !Array.isArray(ids)) return;
      const pos = new Map(ids.map((id, i) => [id, i]));
      cat.articles = cat.articles
        .map((a, i) => [a, pos.has(a.id) ? pos.get(a.id) : 1e6 + i])
        .sort((x, y) => x[1] - y[1])
        .map(x => x[0]);
    });
  }

  async function loadCustomPages() {
    let data = {};
    if (isStaffBrowser()) {
      try {
        admin = await getJson('/admin/api/me');
      } catch (e) {
        admin = null;
        console.warn('FeedMe Wiki: staff login check failed (' + e.message + '). Open /admin for details.');
        // 0 = redirected to the Cloudflare Access login, 401 = no valid login.
        if (e.message === '0' || e.message === '401') showLoginBanner(true);
      }
    }
    try {
      data = await getJson(admin ? '/admin/api/pages' : '/api/pages');
    } catch (e) { /* editor storage not set up yet — built-in pages still work */ }
    mergePages(data.pages || [], data.hidden, data.deletedCategories, data.order, data.cards, data.categories, data.deletedSections);
    customLoaded = true;
    renderAdminBar();
    render();

    // "+ New page" on the staff page links here with ?new=1
    if (admin && new URLSearchParams(location.search).get('new') === '1') {
      history.replaceState({}, '', location.pathname);
      openEditor(null, null);
    }
  }

  async function reloadCustomPages() {
    const data = await getJson('/admin/api/pages');
    mergePages(data.pages || [], data.hidden, data.deletedCategories, data.order, data.cards, data.categories, data.deletedSections);
  }

  // Staff: edit a Home section card or a category card (name, description, icon, colour).
  async function openCardEditor(kind, id) {
    if (!admin) return;
    const values = rawCard(kind, id);
    if (!values) return;
    try { await loadEditor(); } catch (e) { alert(e.message); return; }
    const cat = kind === 'category' && findCategory(id);
    window.WikiEditor.openCard({
      kind, id, values,
      edited: !(cat && cat.custom) && !!cardEdits[kind][id],
      where: kind === 'section' ? 'Card on the Home page'
        : cat && cat.custom ? (cat.section === 'home' ? 'Category added by staff (Home page card)' : 'Category added by staff (Portal page card)')
        : 'Category card (Portal page and the category page header)',
      onSaved: async () => {
        await reloadCustomPages();
        render();
      }
    });
  }

  // Staff: "+ Add new category" (section = "portal" → card on the Portal page, "home" → its own Home card).
  async function openCategoryCreator(section) {
    if (!admin) return;
    try { await loadEditor(); } catch (e) { alert(e.message); return; }
    window.WikiEditor.openCard({
      create: { section },
      kind: 'category', id: null,
      values: { name: '', description: '', icon: '📁', color: '#FF6B35' },
      where: section === 'home' ? 'New category · its own card on the Home page' : 'New category · a card on the Portal page',
      onSaved: async created => {
        await reloadCustomPages();
        renderAdminBar();
        navigate(created && created.id ? { category: created.id } : {});
      }
    });
  }

  // Staff: hide a Home card (Portal / POS / Integration / Troubleshooting). Restorable from the Staff page.
  async function deleteSection(id) {
    const sec = sectionInfo(id);
    const name = String(sec.name).replace(/&amp;/g, '&');
    if (!confirm(`Delete the Home card "${name}"?\n\nCustomers will no longer see this card or its item in the top menu. The pages inside stay and can still be found with search.\n\nYou can bring it back from the Staff page (Deleted).`)) return;
    try {
      await moveToTrash('section', id, name);
      await reloadCustomPages();
      navigate({});
    } catch (e) {
      staffError(e);
    }
  }

  // ===== MIPOS STAFF TOOLS =====
  // Shown only in browsers that went through /admin (Cloudflare Access login);
  // every save is checked again on the server.
  function renderAdminBar() {
    // Staff tools sit at the start of the top menu, before Home.
    // Only for a signed-in staff member; staff sign in from /admin.
    let bar = document.getElementById('wkNavStaff');
    if (!admin) { if (bar) bar.remove(); fitHeader(); return; }
    if (!bar) {
      bar = document.createElement('span');
      bar.id = 'wkNavStaff';
      bar.className = 'wk-nav-staff';
      nav.prepend(bar);
    }
    if (admin) {
      bar.innerHTML = `
        <button type="button" class="wk-btn wk-btn-primary wk-nav-new" id="wkNewPage">+ New page</button>
        <a class="wk-nav-staff-link" href="/admin/" title="Signed in as ${WikiRender.esc(admin.email)}">Staff page</a>`;
      bar.querySelector('#wkNewPage').addEventListener('click', () => {
        nav.classList.remove('open');
        mobileMenuBtn.textContent = '☰';
        const cat = getParams().category;
        openEditor(null, findCategory(cat) ? cat : (cat === 'pos' ? 'pos-setup' : null));
      });
    }
    fitHeader();
  }

  let editorLoading = null;
  function loadEditor() {
    if (window.WikiEditor) return Promise.resolve();
    if (!editorLoading) {
      editorLoading = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'js/editor.js?v=58';
        s.onload = resolve;
        s.onerror = () => { editorLoading = null; reject(new Error('Could not load the editor')); };
        document.head.appendChild(s);
      });
    }
    return editorLoading;
  }

  async function openEditor(page, categoryId) {
    if (!admin) return;
    try { await loadEditor(); } catch (e) { alert(e.message); return; }
    if (!SITE_DATA.categories.length) { alert('All categories are deleted. Restore one from the Staff page first.'); return; }
    window.WikiEditor.open({
      page: page ? Object.assign({}, page, { builtin: BUILTIN_IDS.has(page.id) }) : null,
      categoryId: findCategory(categoryId) ? categoryId : SITE_DATA.categories[0].id,
      categories: SITE_DATA.categories.map(c => ({ id: c.id, name: c.name, section: c.section, color: c.color })),
      onSaved: async saved => {
        await reloadCustomPages();
        navigate({ article: saved.id });
      }
    });
  }

  // Moves a page or category to the Staff page's "Deleted" list.
  async function moveToTrash(kind, id, title) {
    const res = await adminFetch('/admin/api/trash', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'delete', kind, id, title })
    });
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Delete failed');
  }

  // Deletes a page (restorable from the Staff page), or (restore = true) drops
  // the edited copy of a built-in page.
  async function deletePage(id, restore) {
    const found = findArticle(id);
    if (!found) return;
    const title = found.article.page.title;
    const question = restore
      ? `Restore "${title}" to the original version?\n\nAll changes made in the editor will be lost.`
      : `Delete "${title}"?\n\nCustomers will no longer see this page. You can bring it back from the Staff page (Deleted).`;
    if (!confirm(question)) return;
    try {
      if (restore) {
        const res = await adminFetch('/admin/api/pages/' + encodeURIComponent(id), { method: 'DELETE' });
        if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Restore failed');
      } else {
        await moveToTrash('page', id, title);
      }
      await reloadCustomPages();
      if (restore) navigate({ article: id });
      else navigate({ category: found.category.id });
    } catch (e) {
      staffError(e);
    }
  }

  async function deleteCategory(id) {
    const cat = findCategory(id);
    if (!cat) return;
    const name = cat.name.replace(/&amp;/g, '&');
    const n = cat.articles.length;
    const question = `Delete the category "${name}"` + (n ? ` and its ${n} page${n === 1 ? '' : 's'}?` : '?') +
      `\n\nCustomers will no longer see it. You can bring it back from the Staff page (Deleted).`;
    if (!confirm(question)) return;
    const sec = navSection(id); // work out the parent page before the category disappears
    try {
      await moveToTrash('category', id, name);
      await reloadCustomPages();
      renderAdminBar();
      navigate(sec !== id && sectionCats(sec).length ? { category: sec } : {});
    } catch (e) {
      staffError(e);
    }
  }

  // Initial render (built-in pages), then again once edited / new pages have loaded.
  mergePages([]);
  render();
  loadCustomPages();

})();
