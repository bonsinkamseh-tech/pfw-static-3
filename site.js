// Shared header/footer + inventory rendering
const WA = '16139866800';
const CATS = {
  office:  { page: 'office-furniture.html', title: 'Office Furniture', icon: '🪑', blurb: 'Office chairs, desks and workspace essentials.' },
  living:  { page: 'living-room.html', title: 'Living Room', icon: '🛋️', blurb: 'Furniture to make your space comfortable.' },
  storage: { page: 'storage-shelving.html', title: 'Storage & Shelving', icon: '🗄️', blurb: 'Bookcases, cabinets and storage solutions.' },
  home:    { page: 'home-essentials.html', title: 'Home Essentials', icon: '🏠', blurb: 'Useful finds for everyday living.' }
};
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const wa = (msg) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

(function layout() {
  const here = location.pathname.split('/').pop() || 'index.html';
  const link = (href, label) => `<a href="${href}" class="${here === href || (href === 'index.html' && here === '') ? 'active' : ''}">${label}</a>`;
  const email = ((window.PFW_CONTACT || {}).email || '').trim();
  const h = document.getElementById('site-header');
  if (h) h.innerHTML = `
  <div class="top"><div class="marquee"><div class="marquee-track">${[0, 1].map(() => `<div class="marquee-group"><span>Serving Ottawa–Gatineau</span><span class="dot">•</span><span>Questions or product inquiries? Call or WhatsApp <a href="tel:+16139866800"><strong>613-986-6800</strong></a>${email ? ` · <a href="mailto:${esc(email)}"><strong>${esc(email)}</strong></a>` : ''}</span><span class="dot">•</span></div>`).join('')}</div></div></div>
  <header><div class="wrap nav">
    <a class="brand" href="index.html">PRIME FURNITURE WAREHOUSE<span>QUALITY • VALUE • EVERYDAY</span></a>
    <nav>${link('index.html', 'Home')}${link(CATS.office.page, 'Office')}${link(CATS.living.page, 'Living Room')}${link(CATS.storage.page, 'Storage & Shelving')}${link(CATS.home.page, 'Home Essentials')}<a href="index.html#contact">Contact</a></nav>
    <a class="btn" href="${wa("Hi Prime Furniture Warehouse, I'm interested in your furniture.")}">Message Us</a>
  </div></header>`;
  const ICONS = {
    facebook: '<path d="M13.5 22v-8h2.7l.5-3.2h-3.2V8.7c0-.9.4-1.7 1.8-1.7h1.5V4.2S15.5 4 14.3 4C11.8 4 10.2 5.5 10.2 8.2v2.6H7.5V14h2.7v8z"/>',
    instagram: '<path d="M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3zm0 1.8A2.7 2.7 0 0 0 4.8 7.5v9a2.7 2.7 0 0 0 2.7 2.7h9a2.7 2.7 0 0 0 2.7-2.7v-9a2.7 2.7 0 0 0-2.7-2.7zM12 7.6a4.4 4.4 0 1 1 0 8.8 4.4 4.4 0 0 1 0-8.8zm0 1.8a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2zm4.6-2.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>',
    tiktok: '<path d="M16.6 3h-3.1v12.2a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.5a5.7 5.7 0 1 0 4.9 5.7V9a6.6 6.6 0 0 0 3.8 1.2V7.1A3.8 3.8 0 0 1 16.6 3z"/>',
    linkedin: '<path d="M5.4 8.9H2.2V20h3.2zM3.8 4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20 13.6c0-3-1.6-4.9-4.2-4.9-1.4 0-2.3.7-2.7 1.4V8.9H10V20h3.2v-6c0-1.6.8-2.5 2-2.5s1.8.9 1.8 2.5v6H20z"/>'
  };
  const LABEL = { facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok', linkedin: 'LinkedIn' };
  const social = Object.entries(window.PFW_SOCIAL || {}).filter(([k, v]) => v && ICONS[k])
    .map(([k, v]) => `<a class="soc" href="${esc(v)}" target="_blank" rel="noopener" aria-label="${LABEL[k]}" title="${LABEL[k]}"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">${ICONS[k]}</svg></a>`).join('');
  const f = document.getElementById('site-footer');
  if (f) f.innerHTML = `<footer><div class="wrap"><span>© ${new Date().getFullYear()} Prime Furniture Warehouse. All rights reserved.</span>${social ? `<span class="socials">${social}</span>` : ''}<span>Quality Furniture. Exceptional Value. · Ottawa–Gatineau</span></div></footer>`;
})();


function getItems(cat) {
  const raw = (window.PFW_INVENTORY && window.PFW_INVENTORY[cat]) || [];

  return raw.map((r) => ({
    images: Array.isArray(r.imgs)
      ? r.imgs
      : (r.img ? [r.img] : []),

    name: r.title,
    price: r.price,
    description: r.note,
    condition: r.condition,

    qty: (r.qty === undefined || r.qty === '' || r.qty === null)
      ? null
      : Math.max(0, parseInt(r.qty, 10) || 0),

    status: (
      String(r.stock || '').toLowerCase().startsWith('out') ||
      (r.qty !== undefined && r.qty !== '' && (parseInt(r.qty, 10) || 0) <= 0)
    ) ? 'out_of_stock' : 'in_stock'
  }));
}


async function loadInventory(cat) {
  const grid = document.getElementById('grid');
  const info = CATS[cat];
  let items = [], filter = 'all';
  items = getItems(cat);

  const render = () => {
    const list = items.filter((p) => filter === 'all' || p.status === filter);
    if (!list.length) {
      grid.innerHTML = `<div class="empty">${items.length ? 'No items match this filter.' : 'New items coming soon — message us to ask what\'s arriving.'}</div>`;
      return;
    }
    grid.innerHTML = list.map((p) => {
      const out = p.status === 'out_of_stock';
      const msg = out ? `Hi, when will "${p.name}" be back in stock?` : `Hi, I'm interested in "${p.name}". Is it available?`;
      
        
return `<article class="item ${out ? 'out' : ''}">
  <div class="item-img">

    ${p.images.length ? `
      <div class="product-gallery">

        <img
          class="gallery-main"
          loading="lazy"
          src="${esc(p.images[0])}"
          alt="${esc(p.name)}"
        >

        ${p.images.length > 1 ? `
          <button class="gallery-arrow gallery-prev" type="button" aria-label="Previous photo">&#8249;</button>
          <button class="gallery-arrow gallery-next" type="button" aria-label="Next photo">&#8250;</button>

          <div class="gallery-thumbnails">
            ${p.images.map((src, index) => `
              <button
                type="button"
                class="gallery-thumb ${index === 0 ? 'active' : ''}"
                data-src="${esc(src)}"
                aria-label="View photo ${index + 1}"
              >
                <img src="${esc(src)}" alt="${esc(p.name)} photo ${index + 1}">
              </button>
            `).join('')}
          </div>
        ` : ''}

      </div>
    ` : info.icon}

    <a class="badge ${out ? 'out' : 'in'}"
       href="?stock=${out ? 'out' : 'in'}"
       title="See all ${out ? 'out of stock' : 'in stock'} items">
       ${out ? 'Out of stock' : 'In stock'}
    </a>

    ${p.condition ? `<span class="cond">${esc(p.condition)}</span>` : ''}

  </div>

  <div class="item-info">
    <h3>${esc(p.name)}</h3>

    ${p.price ? `<div class="price">${esc(p.price)}</div>` : ''}

    ${p.qty !== null && !out
      ? `<div class="qty ${p.qty <= 2 ? 'low' : ''}">
          ${p.qty <= 2 ? 'Only ' + p.qty + ' left' : p.qty + ' available'}
        </div>`
      : ''}

    ${p.description ? `<p>${esc(p.description)}</p>` : ''}

    <div class="spacer"></div>

    <a class="btn ${out ? 'ghost' : ''}" href="${wa(msg)}">
      ${out ? 'Ask about restock' : 'Ask on WhatsApp'}
    </a>
  </div>
</article>`;

          
    }).join('');
  };

  const MAP = { all: 'all', in: 'in_stock', out: 'out_of_stock' };
  const setFilter = (key) => {
    filter = MAP[key] || 'all';
    document.querySelectorAll('.chip').forEach((x) => x.classList.toggle('on', x.dataset.f === filter));
    render();
  };
  // every "In stock" / "Out of stock" link (filter buttons and badges) is a real hyperlink
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="?stock="]'); if (!a) return;
    e.preventDefault();
    const key = new URL(a.href).searchParams.get('stock');
    history.pushState(null, '', a.getAttribute('href'));
    setFilter(key); document.getElementById('grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  addEventListener('popstate', () => setFilter(new URLSearchParams(location.search).get('stock')));
  setFilter(new URLSearchParams(location.search).get('stock'));
  return;
  render();
}

// Home page: show counts per category
function loadCounts() {
  document.querySelectorAll('[data-count]').forEach((el) => {
    const list = getItems(el.dataset.count);
    el.textContent = list.length ? `${list.filter((p) => p.status === 'in_stock').length} in stock →` : 'Browse →';
  });
}

// ---- Image hover + click-to-enlarge lightbox ----

// ---- Product gallery + click-to-enlarge lightbox ----
(function lightbox() {

  const box = document.createElement('div');
  box.className = 'lb hidden';

  box.innerHTML = `
    <button class="lb-x" aria-label="Close">&times;</button>
    <button class="lb-nav lb-prev" aria-label="Previous">&#8249;</button>
    <figure>
      <img alt="">
      <figcaption></figcaption>
    </figure>
    <button class="lb-nav lb-next" aria-label="Next">&#8250;</button>
  `;

  document.body.appendChild(box);

  const img = box.querySelector('img');
  const cap = box.querySelector('figcaption');

  let imgs = [];
  let i = 0;

  // Update the main product image
  function updateGallery(gallery, index) {
    const main = gallery.querySelector('.gallery-main');
    const thumbs = [...gallery.querySelectorAll('.gallery-thumb')];

    if (!main || !thumbs.length) return;

    index = (index + thumbs.length) % thumbs.length;

    main.src = thumbs[index].dataset.src;

    thumbs.forEach((thumb, n) => {
      thumb.classList.toggle('active', n === index);
    });
  }

  // Handle product thumbnails and gallery arrows
  document.addEventListener('click', (e) => {

    const thumb = e.target.closest('.gallery-thumb');

    if (thumb) {
      const gallery = thumb.closest('.product-gallery');
      const thumbs = [...gallery.querySelectorAll('.gallery-thumb')];
      updateGallery(gallery, thumbs.indexOf(thumb));
      return;
    }

    const arrow = e.target.closest('.gallery-arrow');

    if (arrow) {
      const gallery = arrow.closest('.product-gallery');
      const thumbs = [...gallery.querySelectorAll('.gallery-thumb')];
      const main = gallery.querySelector('.gallery-main');

      const current = thumbs.findIndex(
        t => t.dataset.src === main.src ||
             new URL(t.dataset.src, location.href).href === main.src
      );

      const direction = arrow.classList.contains('gallery-next') ? 1 : -1;

      updateGallery(gallery, current + direction);
      return;
    }

    // Open enlarged product image
    const mainImage = e.target.closest('.gallery-main');

    if (mainImage) {
      const gallery = mainImage.closest('.product-gallery');
      const card = mainImage.closest('.item');

      const thumbs = [...gallery.querySelectorAll('.gallery-thumb')];

      imgs = thumbs.length
        ? thumbs.map(t => t.dataset.src)
        : [mainImage.src];

      const current = imgs.findIndex(
        src => new URL(src, location.href).href === mainImage.src
      );

      i = current >= 0 ? current : 0;

      cap.textContent =
        card.querySelector('h3').textContent +
        (card.querySelector('.price')
          ? ' · ' + card.querySelector('.price').textContent
          : '') +
        ' · ' + card.querySelector('.badge').textContent;

      show(i);
      box.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      return;
    }

    if (e.target.closest('.lb-prev')) return show(i - 1);
    if (e.target.closest('.lb-next')) return show(i + 1);

    if (e.target.closest('.lb-x') || e.target === box) {
      close();
    }
  });

  function show(n) {
    i = (n + imgs.length) % imgs.length;
    img.src = imgs[i];
    img.alt = 'Product photo ' + (i + 1);
    box.classList.toggle('single', imgs.length < 2);
  }

  function close() {
    box.classList.add('hidden');
    document.body.style.overflow = '';
  }

  document.addEventListener('keydown', (e) => {
    if (box.classList.contains('hidden')) return;

    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });

})();

// Email row in the Contact section (home page)
(function emailRow() {
  const email = ((window.PFW_CONTACT || {}).email || '').trim();
  const first = document.querySelector('#contact .contact-row');
  if (!email || !first) return;
  const row = document.createElement('div');
  row.className = 'contact-row';
  row.innerHTML = `<strong>Email</strong><br><a href="mailto:${esc(email)}">${esc(email)}</a>`;
  first.after(row);
  const btn = document.querySelector('#contact .contact-panel:last-child .btn');
  if (btn) btn.insertAdjacentHTML('afterend', ` <a class="btn dark" href="mailto:${esc(email)}">Email us</a>`);
})();