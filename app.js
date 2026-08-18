/* ==========================================================================
   POOJA HANDICRAFTS — shared site behaviour
   Reads everything from PRODUCTS / RATE_LISTS in products.js.

   NOTE ON PRIVACY: the public nav only ever links to Catalog + MRP.
   Party A–E pages are NOT linked from anywhere in the site (no nav links,
   no cross-links between them). You share each party's own URL with them
   directly. See README.md for an important note on what this does and
   doesn't protect against.
   ========================================================================== */

const PUBLIC_NAV_ITEMS = [
  { href: 'index.html',    label: 'Catalog',     key: 'catalog' },
  { href: 'rate-mrp.html', label: 'MRP',         key: 'mrp' },
  { href: 'rates.html',    label: 'Party Rates', key: 'rates' },
];

const ICONS = {
  Railway: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 8h20a2 2 0 012 2v20a8 8 0 01-8 8H20a8 8 0 01-8-8V10a2 2 0 012-2z" stroke="var(--brass-lt)" stroke-width="1.6"/>
    <path d="M12 18h24" stroke="var(--copper-lt)" stroke-width="1.6"/>
    <circle cx="18" cy="24" r="2.2" stroke="var(--ivory-dim)" stroke-width="1.3"/>
    <circle cx="30" cy="24" r="2.2" stroke="var(--ivory-dim)" stroke-width="1.3"/>
    <path d="M16 38l-3 5M32 38l3 5" stroke="var(--copper-lt)" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M24 4v4" stroke="var(--brass-lt)" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,
  'Railway Jali': `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 8h20a2 2 0 012 2v20a8 8 0 01-8 8H20a8 8 0 01-8-8V10a2 2 0 012-2z" stroke="var(--brass-lt)" stroke-width="1.6"/>
    <path d="M18 12l6 6-6 6M30 12l-6 6 6 6M18 24l6 6-6 6M30 24l-6 6 6 6" stroke="var(--copper-lt)" stroke-width="1.1"/>
    <path d="M16 38l-3 5M32 38l3 5" stroke="var(--copper-lt)" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M24 4v4" stroke="var(--brass-lt)" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,
  Flower: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="4.4" stroke="var(--brass-lt)" stroke-width="1.6"/>
    <g stroke="var(--copper-lt)" stroke-width="1.6">
      <circle cx="24" cy="12" r="4.4"/>
      <circle cx="24" cy="36" r="4.4"/>
      <circle cx="12" cy="24" r="4.4"/>
      <circle cx="36" cy="24" r="4.4"/>
      <circle cx="15.5" cy="15.5" r="4"/>
      <circle cx="32.5" cy="32.5" r="4"/>
      <circle cx="15.5" cy="32.5" r="4"/>
      <circle cx="32.5" cy="15.5" r="4"/>
    </g>
  </svg>`,
  Other: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="28" height="28" rx="4" stroke="var(--brass-lt)" stroke-width="1.6"/>
  </svg>`
};

function brandMarkSVG(){
  return `<svg class="brand-mark" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="20" cy="20" r="18.5" stroke="var(--brass)" stroke-width="1.3"/>
    <circle cx="20" cy="20" r="14" stroke="var(--copper)" stroke-width="1"/>
    <path d="M20 9v6M20 25v6M9 20h6M25 20h6" stroke="var(--brass-lt)" stroke-width="1.3" stroke-linecap="round"/>
    <circle cx="20" cy="20" r="3.2" fill="var(--brass)"/>
  </svg>`;
}

function fmtINR(n){
  return '₹' + Number(n).toLocaleString('en-IN', { minimumFractionDigits: (n % 1 !== 0) ? 2 : 0, maximumFractionDigits: 2 });
}

/* thumbnail / media that falls back to the category icon if the photo is missing */
function mediaHTML(p, sizeClass){
  const iconFallback = (ICONS[p.category] || ICONS.Other);
  return `
    <span class="media ${sizeClass}">
      <img src="${p.image}" alt="${p.name}" loading="lazy"
           onerror="this.closest('.media').classList.add('media--fallback'); this.remove();">
      <span class="media-fallback">${iconFallback}</span>
    </span>`;
}

function mountNav(activeKey){
  const el = document.getElementById('site-nav');
  if(!el) return;
  el.innerHTML = `
    <div class="wrap nav-inner">
      <a class="brand" href="index.html">
        ${brandMarkSVG()}
        <span class="brand-text">Pooja Handicrafts<small>Metal Craft &amp; Lantern Works</small></span>
      </a>
      <nav class="nav-links">
        ${PUBLIC_NAV_ITEMS.map(i => `<a href="${i.href}" class="${i.key === activeKey ? 'active' : ''}">${i.label}</a>`).join('')}
      </nav>
    </div>`;
}

function mountFooter(){
  const el = document.getElementById('site-footer');
  if(!el) return;
  el.innerHTML = `
    <div class="wrap">
      <p>Pooja Handicrafts &mdash; ${PRODUCTS.length} items across ${new Set(PRODUCTS.map(p=>p.category)).size} collections</p>
      <p>Rates &amp; photos edited in <code style="color:var(--brass-lt)">products.js</code> · not for public resale</p>
    </div>`;
}

/* ---------------- catalog (index.html) ---------------- */

function initCatalog(){
  const grid = document.getElementById('catalog-grid');
  const chipRow = document.getElementById('category-chips');
  const searchInput = document.getElementById('catalog-search');
  const categories = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];
  let activeCategory = 'All';
  let query = '';

  chipRow.innerHTML = categories.map(c =>
    `<button class="chip ${c === 'All' ? 'active' : ''}" data-cat="${c}">${c}</button>`
  ).join('');

  function render(){
    const q = query.trim().toLowerCase();
    const items = PRODUCTS.filter(p => {
      const catOk = activeCategory === 'All' || p.category === activeCategory;
      const qOk = !q || p.code.toLowerCase().includes(q) || p.name.toLowerCase().includes(q) || p.finish.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if(items.length === 0){
      grid.innerHTML = `<div class="empty-state">No pieces match "${query}". Try a different code, name, or finish.</div>`;
      return;
    }

    grid.innerHTML = items.map(p => `
      <a class="card" href="rate-mrp.html#${encodeURIComponent(p.code)}">
        ${mediaHTML(p, 'media-card')}
        <div class="card-body">
          <div class="card-top">
            <div class="card-code">${p.code}</div>
            <div class="swatch" data-finish="${p.finish}" title="${p.finish}"></div>
          </div>
          <h3>${p.name}</h3>
          <div class="card-meta">
            <span>${p.category}</span><span class="dot"></span>
            <span>${p.l}×${p.w}×${p.h} in</span>
          </div>
          <div class="card-mrp">
            <span class="lbl">MRP</span>
            <span class="val">${fmtINR(p.prices.mrp)}</span>
          </div>
        </div>
      </a>
    `).join('');
  }

  chipRow.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if(!btn) return;
    activeCategory = btn.dataset.cat;
    chipRow.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c === btn));
    render();
  });

  searchInput.addEventListener('input', (e) => {
    query = e.target.value;
    render();
  });

  render();
}

/* ---------------- rate list ledger pages ----------------
   Each rate page (MRP or Party A–E) stands completely alone: it does not
   link to, or mention, any other rate list. It renders as a proper table
   on wide screens and as a stack of price cards on narrow ones. */

function initLedger(rateKey){
  const info = RATE_LISTS[rateKey];
  document.getElementById('rate-title').textContent = info.label;
  document.getElementById('rate-sub').textContent = info.sub;
  const stampEl = document.getElementById('rate-stamp');
  if(stampEl) stampEl.textContent = rateKey === 'mrp' ? 'MRP' : rateKey;

  const items = [...PRODUCTS].sort((a,b) => a.code.localeCompare(b.code, undefined, {numeric:true}));
  const total = items.reduce((s,p) => s + p.prices[rateKey], 0);
  const avg = total / items.length;
  document.getElementById('t-count').textContent = items.length;
  document.getElementById('t-avg').textContent = fmtINR(Math.round(avg));

  const body = document.getElementById('ledger-body');
  let lastCategory = null;
  let rows = '';
  items.forEach(p => {
    if(p.category !== lastCategory){
      rows += `<tr class="cat-row"><td colspan="6"><span class="cat-tag">${p.category}</span></td></tr>`;
      lastCategory = p.category;
    }
    rows += `
      <tr id="${encodeURIComponent(p.code)}">
        <td data-label="Photo" class="cell-photo">${mediaHTML(p, 'media-row')}</td>
        <td data-label="Code" class="code">${p.code}</td>
        <td data-label="Item">${p.name}</td>
        <td data-label="Finish"><span class="swatch" data-finish="${p.finish}" style="display:inline-block;vertical-align:middle;margin-right:6px;"></span>${p.finish}</td>
        <td data-label="Size" class="size">${p.l}×${p.w}×${p.h} in</td>
        <td data-label="${info.label} Rate" class="num price">${fmtINR(p.prices[rateKey])}</td>
      </tr>`;
  });
  body.innerHTML = rows;

  if(location.hash){
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if(target){
      setTimeout(() => {
        target.scrollIntoView({ block: 'center' });
        target.classList.add('is-highlighted');
        setTimeout(() => target.classList.remove('is-highlighted'), 1600);
      }, 60);
    }
  }
}

/* ---------------- single gated page: rates.html ----------------
   One URL for all 5 parties. Whoever opens it enters their own PIN
   (set in access.js) and sees only their own rate column. */

const SESSION_KEY = 'pooja_rate_party';

function initPinGate(){
  const gate = document.getElementById('pin-gate');
  const content = document.getElementById('rate-content');
  const form = document.getElementById('pin-form');
  const input = document.getElementById('pin-input');
  const errorEl = document.getElementById('pin-error');

  function reveal(partyKey){
    gate.style.display = 'none';
    content.style.display = 'block';
    initLedger(partyKey);
  }

  // If they already unlocked this session, skip straight to their list.
  const remembered = sessionStorage.getItem(SESSION_KEY);
  if(remembered && RATE_LISTS[remembered]){
    reveal(remembered);
    return;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = input.value.trim();
    const party = ACCESS_CODES[code];
    if(party){
      sessionStorage.setItem(SESSION_KEY, party);
      errorEl.style.display = 'none';
      reveal(party);
    } else {
      errorEl.style.display = 'block';
      input.value = '';
      input.focus();
      form.classList.remove('shake');
      void form.offsetWidth;
      form.classList.add('shake');
    }
  });

  input.focus();
}

function signOutOfRates(){
  sessionStorage.removeItem(SESSION_KEY);
  location.reload();
}
