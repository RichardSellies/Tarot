// ─── Thoth Tarot SPA ────────────────────────────────────────────────────────

const app = document.getElementById('app');

// ─── Router ─────────────────────────────────────────────────────────────────

function getRoute() {
  const hash = window.location.hash.replace('#', '') || '/';
  const parts = hash.split('/').filter(Boolean);
  if (parts.length === 0) return { page: 'home' };
  if (parts[0] === 'suit' && parts[1]) return { page: 'suit', suit: parts[1] };
  if (parts[0] === 'card' && parts[1]) return { page: 'card', cardId: parts[1] };
  return { page: 'home' };
}

function navigate(path) {
  window.location.hash = path;
}

function render() {
  const route = getRoute();
  let html = '';
  switch (route.page) {
    case 'home': html = renderHome(); break;
    case 'suit': html = renderSuit(route.suit); break;
    case 'card': html = renderCard(route.cardId); break;
    default:     html = renderHome();
  }
  app.innerHTML = html;
  app.querySelector('.page')?.classList.add('page-enter');
  window.scrollTo(0, 0);
  bindEvents();
}

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', render);

// ─── Event Binding ───────────────────────────────────────────────────────────

function bindEvents() {
  // Logo → home
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', () => navigate(el.dataset.nav));
  });
}

// ─── Header ──────────────────────────────────────────────────────────────────

function renderHeader() {
  return `
    <header class="site-header">
      <div class="logo" data-nav="/" style="cursor:pointer">Thoth Tarot</div>
      <div class="subtitle">The Book of Thoth · Aleister Crowley</div>
    </header>
  `;
}

// ─── Footer ──────────────────────────────────────────────────────────────────

function renderFooter() {
  return `<footer class="site-footer">Thoth Tarot · Study Edition</footer>`;
}

// ─── Home Page ───────────────────────────────────────────────────────────────

function renderHome() {
  const buttons = Object.values(SUITS).map(suit => `
    <button class="suit-btn" data-suit="${suit.id}" data-nav="/suit/${suit.id}">
      <div class="suit-left">
        <span class="suit-icon">${suit.icon}</span>
        <div>
          <div class="suit-name">${suit.name}</div>
          <div class="suit-element">${suit.element}</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:24px">
        <span class="suit-count">${getCardsBySuit(suit.id).length} cards</span>
        <span class="suit-arrow">→</span>
      </div>
    </button>
  `).join('');

  return `
    <div class="page home-page">
      ${renderHeader()}
      <div class="home-intro">
        <p>Select a suit to begin exploring the 78 cards of the Thoth Tarot.</p>
      </div>
      <div class="suit-buttons">${buttons}</div>
      ${renderFooter()}
    </div>
  `;
}

// ─── Suit Page ───────────────────────────────────────────────────────────────

function renderSuit(suitId) {
  const suit = SUITS[suitId];
  if (!suit) return renderHome();

  const cards = getCardsBySuit(suitId);

  const grid = cards.map(card => `
    <div class="card-grid-item" data-nav="/card/${card.id}">
      <div class="card-number">${card.number}</div>
      <div class="card-name">${card.name}</div>
      ${card.subtitle ? `<div class="card-subtitle">${card.subtitle}</div>` : ''}
      <div class="card-arrow">→</div>
    </div>
  `).join('');

  const suitColorMap = {
    wands: 'var(--fire)',
    cups: 'var(--water)',
    swords: 'var(--air)',
    disks: 'var(--earth)',
    major: 'var(--major)',
  };

  return `
    <div class="page suit-page">
      ${renderHeader()}
      <div class="suit-header">
        <div class="suit-header-inner">
          <div class="back-link" data-nav="/">
            <span class="arrow">←</span> All Suits
          </div>
          <div class="suit-title" style="color:${suitColorMap[suitId] || 'var(--gold)'}">
            ${suit.icon} ${suit.name} · ${suit.element}
          </div>
          <div class="suit-desc">${suit.desc}</div>
        </div>
      </div>
      <div class="card-grid">${grid}</div>
      ${renderFooter()}
    </div>
  `;
}

// ─── Card Page ───────────────────────────────────────────────────────────────

function renderCard(cardId) {
  const card = getCardById(cardId);
  if (!card) return renderHome();

  const suit = SUITS[card.suit];
  const { prev, next } = getAdjacentCards(cardId);

  const keywordTags = card.keywords
    .map(k => `<span class="keyword-tag">${k}</span>`)
    .join('');

  const contentHtml = card.content
    ? card.content
    : `<div class="placeholder-note">
        Full content for this card is coming soon.
        To add it: update the <code>content</code> field for <strong>${card.name}</strong> in <code>js/data.js</code>
        using HTML formatted text.
       </div>`;

  const suitColorMap = {
    wands: 'var(--fire)',
    cups: 'var(--water)',
    swords: 'var(--air)',
    disks: 'var(--earth)',
    major: 'var(--major)',
  };

  const accentColor = suitColorMap[card.suit] || 'var(--gold)';

  return `
    <div class="page card-page">
      ${renderHeader()}

      <div class="card-page-header">
        <div class="card-page-header-inner">
          <div class="back-link" data-nav="/suit/${card.suit}">
            <span class="arrow">←</span> ${suit.name}
          </div>
          <div class="card-suit-label" style="color:${accentColor}">
            ${suit.icon} ${suit.name} · ${suit.element}
          </div>
          <div class="card-title">${card.number} · ${card.name}</div>
          ${card.subtitle ? `<div class="card-subtitle-head">"${card.subtitle}"</div>` : ''}
        </div>
      </div>

      <div class="keywords-strip">
        <div class="keywords-inner">
          <span class="keywords-label">Keywords</span>
          ${keywordTags}
        </div>
      </div>

      <div class="card-summary container">${card.summary}</div>

      <div class="card-content">
        ${contentHtml}
      </div>

      <nav class="card-nav">
        <div class="card-nav-inner">
          <button class="card-nav-btn prev"
            ${prev ? `data-nav="/card/${prev.id}"` : 'disabled'}>
            <span class="nav-direction"><span>←</span> Previous</span>
            ${prev ? `
              <span class="nav-card-name">${prev.name}</span>
              ${prev.subtitle ? `<span class="nav-card-sub">${prev.subtitle}</span>` : ''}
            ` : '<span class="nav-card-name">—</span>'}
          </button>
          <button class="card-nav-btn next"
            ${next ? `data-nav="/card/${next.id}"` : 'disabled'}>
            <span class="nav-direction">Next <span>→</span></span>
            ${next ? `
              <span class="nav-card-name">${next.name}</span>
              ${next.subtitle ? `<span class="nav-card-sub">${next.subtitle}</span>` : ''}
            ` : '<span class="nav-card-name">—</span>'}
          </button>
        </div>
      </nav>

      ${renderFooter()}
    </div>
  `;
}
