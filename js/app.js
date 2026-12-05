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
      'integration-setup': 'tag-integration',
      'troubleshooting': 'tag-troubleshooting'
    };
    return map[catId] || 'tag-menu';
  }

  // Portal subcategory IDs
  const PORTAL_CATS = ['menu-setup', 'connect-setup', 'restaurant-operation', 'hrm'];

  const INTEGRATION_CATS = ['integration-setup'];
  const POS_CATS = ['pos-setup'];

  function isPortalCategory(catId) {
    return PORTAL_CATS.includes(catId);
  }

  function isIntegrationCategory(catId) {
    return INTEGRATION_CATS.includes(catId);
  }

  function isPosCategory(catId) {
    return POS_CATS.includes(catId);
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
  const isHex = c => /^#[0-9a-f]{6}$/i.test(c || '');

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
    const o = cardEdits[kind][id];
    if (o) return { name: o.name || '', description: o.description || '', icon: o.icon || '', color: o.color || '' };
    const base = kind === 'section' ? SECTION_BASE[id] : CAT_BASE.get(id);
    const plain = s => String(s || '').replace(/&amp;/g, '&');
    return base ? { name: plain(base.name), description: plain(base.description), icon: base.icon || '', color: base.color || '' } : null;
  }

  // Staff-only pencil on a card (the card itself still opens on click).
  function editCardBtn(kind, id) {
    if (!admin) return '';
    const edited = !!cardEdits[kind][id];
    return `<button type="button" class="wk-card-edit" data-edit-card="${kind}:${id}" title="Edit this card (name, description, icon, colour)">✏️ Edit${edited ? ' <span class="wk-card-edited">edited</span>' : ''}</button>`;
  }

  // Categories inside each top-level section (home cards and top menu).
  function sectionCats(sectionId) {
    if (sectionId === 'pos' || sectionId === 'troubleshooting') {
      const cat = findCategory(sectionId === 'pos' ? 'pos-setup' : 'troubleshooting');
      return cat ? [cat] : [];
    }
    return SITE_DATA.categories.filter(c => c.section === sectionId);
  }

  // Top-nav section a category belongs to.
  function navSection(catId) {
    return isPortalCategory(catId) ? 'portal' : isIntegrationCategory(catId) ? 'integration' : isPosCategory(catId) ? 'pos' : catId;
  }

  // Breadcrumb link to the parent section (Portal / Integration / POS), if any.
  function parentCrumb(catId) {
    if (isPortalCategory(catId)) return `<a href="index.html?category=portal" data-category="portal">Portal</a><span>›</span>`;
    if (isIntegrationCategory(catId)) return `<a href="index.html?category=integration" data-category="integration">Integration</a><span>›</span>`;
    if (isPosCategory(catId)) return `<a href="index.html?category=pos" data-category="pos">POS</a><span>›</span>`;
    return '';
  }

  function getCatLabel(catId) {
    const map = {
      'menu-setup': 'Menu',
      'connect-setup': 'Connect',
      'restaurant-operation': 'Operations',
      'hrm': 'HRM',
      'pos-setup': 'POS',
      'integration-setup': 'Integration',
      'troubleshooting': 'Troubleshooting'
    };
    return map[catId] || catId;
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

  // Staff-only "Delete category" button for a category page.
  // cardTarget = the card "✏️ Edit card" opens: this category, or (POS page) the Home section card shown in the header.
  function categoryActions(cat, cardTarget) {
    if (!admin || !cat) return '';
    if (arrange && arrange.catId === cat.id) {
      return `
        <div class="wk-admin-actions wk-arrange-bar">
          <span class="wk-arrange-hint">⇅ Drag the cards, or use ↑ ↓, then save.</span>
          <button type="button" class="wk-btn wk-btn-primary" data-arrange-save>✓ Save order</button>
          <button type="button" class="wk-btn" data-arrange-cancel>Cancel</button>
        </div>`;
    }
    return `
        <div class="wk-admin-actions">
          <button type="button" class="wk-btn" data-edit-card="${cardTarget || 'category:' + cat.id}">✏️ Edit card</button>
          ${cat.articles.length > 1 ? `<button type="button" class="wk-btn" data-arrange-start="${cat.id}">⇅ Arrange pages</button>` : ''}
          <button type="button" class="wk-btn wk-btn-danger" data-delete-category="${cat.id}">🗑 Delete category</button>
        </div>`;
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

  function redrawArrange() {
    const grid = app.querySelector('.ts-grid');
    const cat = arrange && findCategory(arrange.catId);
    if (grid && cat) grid.outerHTML = arrangeGrid(cat);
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
      const res = await fetch('/admin/api/order', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category: arrange.catId, ids: arrange.ids })
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Save failed (' + res.status + ')');
      arrange = null;
      await reloadCustomPages();
      render();
    } catch (e) {
      alert(e.message);
      if (btn) { btn.disabled = false; btn.textContent = '✓ Save order'; }
    }
  }

  // One set of listeners on the page body; arrange cards are redrawn often.
  let dragId = null;
  app.addEventListener('click', e => {
    const t = e.target.closest('button');
    if (!t || !admin) return;
    if (t.hasAttribute('data-arrange-start')) {
      const cat = findCategory(t.getAttribute('data-arrange-start'));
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

    // Build top-level sections for home
    const portalCats = SITE_DATA.categories.filter(c => c.section === 'portal');
    const integrationCats = SITE_DATA.categories.filter(c => c.section === 'integration');
    const troubleshootingCat = findCategory('troubleshooting');
    const portalArticleCount = portalCats.reduce((sum, c) => sum + c.articles.length, 0);
    const integrationArticleCount = integrationCats.reduce((sum, c) => sum + c.articles.length, 0);
    const tsArticleCount = troubleshootingCat ? troubleshootingCat.articles.length : 0;
    const posCat = findCategory('pos-setup');
    const posArticleCount = posCat ? posCat.articles.length : 0;

    const counts = { portal: portalArticleCount, pos: posArticleCount, integration: integrationArticleCount, troubleshooting: tsArticleCount };
    const topSections = Object.keys(SECTION_BASE)
      .map(id => Object.assign(sectionInfo(id), { count: counts[id] }))
      .filter(sec => sectionCats(sec.id).length); // hide sections whose categories were all deleted

    // Popular articles from all categories
    const popularArticles = [];
    SITE_DATA.categories.forEach(cat => {
      cat.articles.slice(0, 2).forEach(article => {
        popularArticles.push({ article, category: cat });
      });
    });

    app.innerHTML = `
      <!-- Hero -->
      <section class="hero">
        <h1>How can we help you?</h1>
        <p>${SITE_DATA.siteTagline}</p>
        <div class="search-container">
          <div class="search-box">
            <span class="search-icon">${icons.search}</span>
            <input type="text" id="searchInput" placeholder="Search for guides... e.g. 'create product', 'promotion'" autocomplete="off">
            <div class="search-results" id="searchResults"></div>
          </div>
        </div>
      </section>

      <!-- Categories -->
      <section class="categories-section">
        <div class="categories-grid">
          ${topSections.map((sec, i) => `
            <a class="category-card animate-in" data-category="${sec.id}" style="animation-delay: ${i * 0.1}s">
              ${editCardBtn('section', sec.id)}
              <div class="card-icon" style="background: ${sec.bgColor}; color: ${sec.color};">${sec.icon}</div>
              <h3>${sec.name}</h3>
              <p>${sec.description}</p>
              <div class="article-count">
                ${icons.doc}
                <span>${sec.count}</span> ${sec.count === 1 ? 'article' : 'articles'}
              </div>
            </a>
          `).join('')}
        </div>
      </section>

      <!-- Popular Articles -->
      <section class="popular-section">
        <h2 class="section-title">📌 Popular Guides</h2>
        <div class="article-list">
          ${popularArticles.map(({ article, category }) => `
            <a class="article-item" data-article="${article.id}">
              <span class="article-item-icon">${icons.doc}</span>
              <span class="article-item-title">${article.title}</span>
              <span class="article-tag ${getTagClass(category.id)}">${getCatLabel(category.id)}</span>
            </a>
          `).join('')}
        </div>
      </section>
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
        <div class="breadcrumb">
          <a href="index.html" data-page="home">Home</a>
          <span>›</span>
          ${cat.name}
        </div>
        <div class="category-hero-content">
          <div class="category-hero-icon" style="background: ${cat.bgColor}; color: ${cat.color}; font-size: 32px;">
            ${cat.icon}
          </div>
          <div>
            <h1>${cat.name}</h1>
            <p class="subtitle">${cat.description}</p>
          </div>
        </div>
        ${categoryActions(cat)}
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
    const portalCats = SITE_DATA.categories.filter(c => c.section === 'portal');
    const sec = sectionInfo('portal');

    app.innerHTML = `
      <section class="category-hero">
        <div class="breadcrumb">
          <a href="index.html" data-page="home">Home</a>
          <span>›</span>
          Portal
        </div>
        <div class="category-hero-content">
          <div class="category-hero-icon" style="background: ${sec.bgColor}; color: ${sec.color}; font-size: 32px;">
            ${sec.icon}
          </div>
          <div>
            <h1>${sec.name}</h1>
            <p class="subtitle">${sec.heroDesc}</p>
          </div>
        </div>
        ${admin ? `<div class="wk-admin-actions"><button type="button" class="wk-btn" data-edit-card="section:portal">✏️ Edit card</button></div>` : ''}
      </section>

      <section class="category-articles">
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
        </div>
      </section>
    `;

    setupClickHandlers();
    window.scrollTo(0, 0);
  }

  // ===== RENDER POS LANDING PAGE =====
  function renderPOS() {
    updateNav('pos');
    const posCat = findCategory('pos-setup');
    const sec = sectionInfo('pos');

    app.innerHTML = `
      <section class="category-hero">
        <div class="breadcrumb">
          <a href="index.html" data-page="home">Home</a>
          <span>›</span>
          POS
        </div>
        <div class="category-hero-content">
          <div class="category-hero-icon" style="background: ${sec.bgColor}; color: ${sec.color}; font-size: 32px;">
            ${sec.icon}
          </div>
          <div>
            <h1>${sec.name}</h1>
            <p class="subtitle">${sec.heroDesc}</p>
          </div>
        </div>
        ${categoryActions(posCat, 'section:pos')}
      </section>

      <section class="category-articles">
        ${posCat && posCat.articles.length ? '' : `<div class="empty-state" style="text-align: center; padding: 60px 20px;">
          <div style="font-size: 48px; margin-bottom: 16px;">🚧</div>
          <h3 style="color: var(--text); margin-bottom: 8px;">Coming Soon</h3>
          <p style="color: var(--text-muted);">POS guides are being prepared. Check back soon!</p>
        </div>`}
        ${posCat ? articleGrid(posCat) : ''}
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
        <div class="breadcrumb">
          <a href="index.html" data-page="home">Home</a>
          <span>›</span>
          Integration Setup
        </div>
        <div class="category-hero-content">
          <div class="category-hero-icon" style="background: ${cat.bgColor}; color: ${cat.color}; font-size: 32px;">
            ${cat.icon}
          </div>
          <div>
            <h1>${cat.name}</h1>
            <p class="subtitle">${cat.description}</p>
          </div>
        </div>
        ${categoryActions(cat)}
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
        <div class="breadcrumb">
          ${breadcrumbParts.join('')}
        </div>
        <div class="category-hero-content">
          <div class="category-hero-icon" style="background: ${cat.bgColor}; color: ${cat.color}; font-size: 32px;">
            ${cat.icon}
          </div>
          <div>
            <h1>${cat.name}</h1>
            <p class="subtitle">${cat.description}</p>
          </div>
        </div>
        ${categoryActions(cat)}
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
    if (!result) { renderHome(); return; }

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

    const metaTags = [];
    metaTags.push(`<span class="meta-tag meta-tag-category">${category.name}</span>`);
    if (article.steps) metaTags.push(`<span class="meta-tag meta-tag-steps">${article.steps} Steps</span>`);
    if (article.duration) metaTags.push(`<span class="meta-tag meta-tag-time">${article.duration}</span>`);

    app.innerHTML = `
      <article class="article-page">
        <div class="breadcrumb">
          <a href="index.html" data-page="home">Home</a>
          <span>›</span>
          ${parentCrumb(category.id)}
          <a href="index.html?category=${category.id}" data-category="${category.id}">${category.name}</a>
          <span>›</span>
          ${article.title}
        </div>

        ${admin ? `
          <div class="wk-admin-actions">
            ${article.draft ? '<span class="wk-draft-badge">Hidden — customers cannot see this page</span>' : ''}
            ${article.edited ? `<span class="wk-edited-badge" title="${WikiRender.esc(article.page.updatedBy || '')}">Edited${article.page.updatedAt ? ' ' + new Date(article.page.updatedAt).toLocaleDateString() : ''}</span>` : ''}
            <button type="button" class="wk-btn" data-edit-page="${article.id}">✏️ Edit page</button>
            ${article.builtin && article.edited ? `<button type="button" class="wk-btn wk-btn-danger" data-restore-page="${article.id}">↺ Restore original</button>` : ''}
            <button type="button" class="wk-btn wk-btn-danger" data-delete-page="${article.id}">🗑 Delete page</button>
          </div>` : ''}

        <h1>${article.title}</h1>
        <p class="article-desc">${article.description}</p>

        <div class="meta-tags">
          ${metaTags.join('')}
        </div>

        ${viewToggle}

        ${embedSection}

        <div class="article-content" id="stepsView" style="${article.scribeEmbed ? 'display:none' : ''}">
          ${WikiRender.render(article.page)}
        </div>

        <a class="back-link" data-category="${category.id}">
          ${icons.back} Back to ${category.name}
        </a>
      </article>
    `;

    // Set up view toggle handlers
    if (article.scribeEmbed) {
      const toggleBtns = document.querySelectorAll('.view-toggle-btn');
      const embedView = document.getElementById('embedView');
      const stepsView = document.getElementById('stepsView');

      toggleBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const view = this.getAttribute('data-view');
          toggleBtns.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
          this.setAttribute('aria-pressed', 'true');

          if (view === 'embed') {
            embedView.style.display = 'block';
            stepsView.style.display = 'none';
          } else {
            embedView.style.display = 'none';
            stepsView.style.display = 'block';
          }
        });
      });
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
    // Pencil on a card: edit the card, don't open it.
    document.querySelectorAll('[data-edit-card]').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        const [kind, id] = el.getAttribute('data-edit-card').split(':');
        openCardEditor(kind, id);
      });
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
      if (sec) a.hidden = !sectionCats(sec).length; // section deleted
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

  const ALL_CATEGORIES = SITE_DATA.categories.slice();
  // Built-in card look of every category, so a staff edit can be undone ("Reset to original").
  const CAT_BASE = new Map(ALL_CATEGORIES.map(c => [c.id, { name: c.name, description: c.description, icon: c.icon, color: c.color, bgColor: c.bgColor }]));

  // Apply staff card edits to the categories (all text HTML-escaped; icon may be an uploaded image).
  function applyCards(cards) {
    cardEdits = { section: (cards && cards.section) || {}, category: (cards && cards.category) || {} };
    const esc = WikiRender.esc;
    ALL_CATEGORIES.forEach(cat => {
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
  function mergePages(pages, hidden, deletedCategories, order, cards) {
    applyCards(cards);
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
      }
    }
    try {
      data = await getJson(admin ? '/admin/api/pages' : '/api/pages');
    } catch (e) { /* editor storage not set up yet — built-in pages still work */ }
    mergePages(data.pages || [], data.hidden, data.deletedCategories, data.order, data.cards);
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
    mergePages(data.pages || [], data.hidden, data.deletedCategories, data.order, data.cards);
  }

  // Staff: edit a Home section card or a category card (name, description, icon, colour).
  async function openCardEditor(kind, id) {
    if (!admin) return;
    const values = rawCard(kind, id);
    if (!values) return;
    try { await loadEditor(); } catch (e) { alert(e.message); return; }
    window.WikiEditor.openCard({
      kind, id, values,
      edited: !!cardEdits[kind][id],
      where: kind === 'section' ? 'Card on the Home page' : 'Category card (Portal page and the category page header)',
      onSaved: async () => {
        await reloadCustomPages();
        render();
      }
    });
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
        s.src = 'js/editor.js?v=25';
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
    const res = await fetch('/admin/api/trash', {
      method: 'POST',
      credentials: 'same-origin',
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
        const res = await fetch('/admin/api/pages/' + encodeURIComponent(id), { method: 'DELETE', credentials: 'same-origin' });
        if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Restore failed');
      } else {
        await moveToTrash('page', id, title);
      }
      await reloadCustomPages();
      if (restore) navigate({ article: id });
      else navigate({ category: found.category.id });
    } catch (e) {
      alert(e.message);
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
    try {
      await moveToTrash('category', id, name);
      await reloadCustomPages();
      renderAdminBar();
      const sec = navSection(id);
      navigate(sec !== id && sectionCats(sec).length ? { category: sec } : {});
    } catch (e) {
      alert(e.message);
    }
  }

  // Initial render (built-in pages), then again once edited / new pages have loaded.
  mergePages([]);
  render();
  loadCustomPages();

})();
