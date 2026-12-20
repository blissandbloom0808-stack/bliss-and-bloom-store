const WHATSAPP_NUMBER = '94721937205';
const ADMIN_PASSWORD = '2468'; // Change this before publishing.
const BANK_DETAILS = 'Please contact us on WhatsApp to receive the bank account details.'; // Add verified bank details here.
const STORAGE_KEY = 'blissBloomRedesignProducts_v1';

const SUPABASE_URL = 'https://yhiuqbxcroqoclmndwty.supabase.co';
const SUPABASE_KEY = 'sb_publishable_aYdbshKOcCffEAVRoiu-rw_L2mUzBWM';

const defaultProducts = [
  { id: 1, name: 'Pink Rose Birthday Cake', cat: 'Cake', price: 4200, stock: 10, desc: 'Vanilla sponge with buttercream roses', img: 'images/c1.jpeg' },
  { id: 2, name: 'Birthday cake', cat: 'Cake', price: 4500, stock: 10, desc: 'chocolate with a golden touch', img: 'images/c2.jpeg' },
  { id: 3, name: 'Birthday cake', cat: 'Cake', price: 2100, stock: 10, desc: 'A lovely box of assorted cupcakes', img: 'images/c3.jpeg' },
  { id: 4, name: 'Birthday cake - 6pcs', cat: 'Cake', price: 2100, stock: 10, desc: 'A lovely box of assorted cupcakes', img: 'images/c4.jpeg' },
  { id: 5, name: 'Birthday cake - 6pcs', cat: 'Cake', price: 2100, stock: 10, desc: 'A lovely box of assorted cupcakes', img: 'images/c5.jpeg' },
  { id: 6, name: 'Birthday cake - 6pcs', cat: 'Cake', price: 2100, stock: 10, desc: 'A lovely box of assorted cupcakes', img: 'images/c6.jpeg' },
  { id: 7, name: 'Birthday cake - 6pcs', cat: 'Cake', price: 2100, stock: 10, desc: 'A lovely box of assorted cupcakes', img: 'images/c7.jpeg' },
  { id: 8, name: 'Birthday cake - 6pcs', cat: 'Cake', price: 2100, stock: 10, desc: 'A lovely box of assorted cupcakes', img: 'images/c8.jpeg' },
  { id: 9, name: 'Birthday cake - 6pcs', cat: 'Cake', price: 2100, stock: 10, desc: 'A lovely box of assorted cupcakes', img: 'images/c9.jpeg' },
  { id: 10, name: 'Surprise Gift Box', cat: 'Gift', price: 3500, stock: 10, desc: 'Chocolates, mini cake and a card', img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=700' },
  { id: 11, name: 'Rose Gift Hamper', cat: 'Gift', price: 5500, stock: 10, desc: 'Flowers, chocolates and a thoughtful gift', img: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=700' },
  { id: 12, name: 'crystal ball', cat: 'Crystal', price: 2800, stock: 10, desc: 'A cute cat and butterflies', img: 'images/cristal1.jpeg' },
  { id: 13, name: 'crystal ball', cat: 'Crystal', price: 1100, stock: 10, desc: 'toothless dragon', img: 'images/cristal2.jpeg' },
  { id: 14, name: 'crystal ball', cat: 'Crystal', price: 1100, stock: 10, desc: 'beautiful dolphine', img: 'images/cristal3.jpeg' },
  { id: 15, name: 'crystal ball', cat: 'Crystal', price: 1100, stock: 10, desc: 'A sailing ship', img: 'images/cristal4.jpeg' },
  { id: 16, name: 'crystal ball', cat: 'Crystal', price: 1100, stock: 10, desc: 'beatufiful deer', img: 'images/cristal5.jpeg' },
  { id: 17, name: 'eyeliner', cat: 'Beauty accessories', price: 590, stock: 10, desc: 'eye liner', img: 'images/eyeliner1.jpeg' },
  { id: 18, name: 'eyeliner', cat: 'Beauty accessories', price: 590, stock: 10, desc: 'eye liner', img: 'images/eyeliner2.jpeg' },
  { id: 19, name: 'fakenail', cat: 'Beauty accessories', price: 590, stock: 10, desc: 'fakenail', img: 'images/fakenail1.jpeg' },
  { id: 20, name: 'fakenail', cat: 'Beauty accessories', price: 590, stock: 10, desc: 'fakenail', img: 'images/fakenail2.jpeg' },
  { id: 21, name: 'fakenail', cat: 'Beauty accessories', price: 590, stock: 10, desc: 'fakenail', img: 'images/fakenail3.jpeg' },
  { id: 22, name: 'fakenail', cat: 'Beauty accessories', price: 590, stock: 10, desc: 'fakenail', img: 'images/fakenail4.jpeg' },
  { id: 23, name: 'fakenail', cat: 'Beauty accessories', price: 590, stock: 10, desc: 'fakenail', img: 'images/fakenail5.jpeg' },
  { id: 24, name: 'fakenail', cat: 'Beauty accessories', price: 590, stock: 10, desc: 'fakenail', img: 'images/fakenail6.jpeg' },
  { id: 25, name: 'liquid lipstick', cat: 'Beauty accessories', price: 590, stock: 10, desc: 'liquid lipstick', img: 'images/liquidlip1.jpeg' },
  { id: 26, name: 'liquid lipstick', cat: 'Beauty accessories', price: 590, stock: 10, desc: 'liquid lipstick', img: 'images/liquidlip2.jpeg' },
  { id: 27, name: 'foundation', cat: 'Beauty accessories', price: 990, stock: 10, desc: 'miss rose foundation', img: 'images/foundation1.jpeg' },
  { id: 28, name: 'hair clip', cat: 'Beauty accessories', price: 190, stock: 10, desc: 'araliya clip', img: 'images/araliy1.jpeg' },
  { id: 29, name: 'hair clip', cat: 'Beauty accessories', price: 190, stock: 10, desc: 'araliya clip', img: 'images/araliy2.jpeg' },
  { id: 30, name: 'hair clipr', cat: 'Beauty accessories', price: 190, stock: 10, desc: 'Butterfly clip', img: 'images/butterfly1.jpeg' },
  { id: 31, name: 'earings', cat: 'Beauty accessories', price: 190, stock: 10, desc: 'earings', img: 'images/earing1.jpeg' },
  { id: 32, name: 'pefume', cat: 'Beauty accessories', price: 450, stock: 10, desc: 'V.I.P perfume', img: 'images/perfume1.jpeg' },
  { id: 33, name: 'Wallet', cat: 'Beauty accessories', price: 650, stock: 50, desc: 'cute wallet', img: 'images/purse1.jpeg' },
  { id: 34, name: 'earing pair', cat: 'Beauty accessories', price: 100, stock: 150, desc: 'earing pair', img: 'images/earing1.jpeg' },
  { id: 35, name: 'earing pair', cat: 'Beauty accessories', price: 100, stock: 150, desc: 'earing pair', img: 'images/earing2.jpeg' },
  { id: 36, name: 'earing pair', cat: 'Beauty accessories', price: 100, stock: 150, desc: 'earing pair', img: 'images/earing3.jpeg' },
  { id: 37, name: 'earing pair', cat: 'Beauty accessories', price: 100, stock: 150, desc: 'earing pair', img: 'images/earing4.jpeg' },
  { id: 38, name: 'Crystal + Cake Combo', cat: 'Gift', price: 6800, stock: 0, desc: 'Mini cake, crystal and card', img: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=700' }
];

let products = loadProducts(), cart = new Map(), activeFilter = 'all';

function loadProducts() {
  try {
    const p = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(p)) return p;
  } catch (e) {}
  return defaultProducts.map(x => ({ ...x }));
}

function saveProducts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  renderAll();
}

function money(n) { return 'Rs. ' + Number(n || 0).toLocaleString('en-US'); }
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function stockText(p) { return p.stock <= 0 ? '<div class="stock out">● Out of stock</div>' : p.stock <= 3 ? `<div class="stock low">● Only ${p.stock} left</div>` : `<div class="stock">● In stock (${p.stock})</div>`; }

function card(p) {
  return `<article class="product" onclick="openProduct(${p.id})"><div class="product-img"><img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy"><span class="tag">${esc(p.cat)}</span></div><div class="product-body"><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>${stockText(p)}<div class="product-foot"><span class="price">${money(p.price)}</span><button class="add" onclick="event.stopPropagation();addToCart(${p.id})" ${p.stock <= 0 ? 'disabled' : ''}>${p.stock <= 0 ? 'Unavailable' : 'Add +'}</button></div></div></article>`;
}

function renderAll() {
  const featured = document.getElementById('featuredGrid');
  const shop = document.getElementById('shopGrid');
  const gallery = document.getElementById('galleryGrid');
  if (featured) featured.innerHTML = products.slice(0, 4).map(card).join('');
  const shown = products.filter(p => activeFilter === 'all' || p.cat === activeFilter);
  if (shop) shop.innerHTML = shown.length ? shown.map(card).join('') : '<p>No products in this category yet.</p>';
  if (gallery) gallery.innerHTML = products.filter(p => p.cat === 'Cake').map(p => `<img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy">`).join('');
  renderCart();
}

function navigate() {
  let page = (location.hash || '#home').slice(1).split('?')[0];
  document.querySelectorAll('.page').forEach(x => x.classList.toggle('active', x.id === 'page-' + page));
  document.getElementById('nav')?.classList.remove('open');
  if (page === 'product') {
    const id = Number(new URLSearchParams(location.hash.split('?')[1] || '').get('id'));
    const p = products.find(x => x.id === id);
    if (p) renderDetail(p);
    else location.hash = '#shop';
  }
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', navigate);

function toggleMenu() { document.getElementById('nav')?.classList.toggle('open'); }

document.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => {
  activeFilter = b.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(x => x.classList.toggle('active', x === b));
  renderAll();
}));

function openProduct(id) { location.hash = '#product?id=' + id; }

function renderDetail(p) {
  const el = document.getElementById('detailContent');
  if (!el) return;
  el.innerHTML = `<a href="#shop" class="eyebrow">← Back to collection</a><div class="detail-grid" style="margin-top:25px"><div class="detail-photo"><img src="${esc(p.img)}" alt="${esc(p.name)}"></div><div class="detail-copy"><span class="eyebrow">${esc(p.cat)}</span><h1>${esc(p.name)}</h1><div class="price">${money(p.price)}</div><p>${esc(p.desc)}. Thoughtfully prepared by Bliss & Bloom by Chavi. Contact us for custom options and availability.</p>${stockText(p)}<p><b>Available quantity:</b> ${p.stock}</p><button class="btn" onclick="addToCart(${p.id})" ${p.stock <= 0 ? 'disabled' : ''}>Add to bag</button></div></div>`;
}

function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p || p.stock <= 0) { toast('This item is currently out of stock.'); return; }
  const old = cart.get(id)?.qty || 0;
  if (old + 1 > p.stock) { toast('No more stock available.'); return; }
  cart.set(id, { p, qty: old + 1 });
  renderCart();
  toast('Added to your bag.');
}

function renderCart() {
  const rows = [...cart.values()];
  const countEl = document.getElementById('cartCount');
  const totalEl = document.getElementById('cartTotal');
  const itemsEl = document.getElementById('cartItems');
  if (countEl) countEl.textContent = rows.reduce((s, x) => s + x.qty, 0);
  if (totalEl) totalEl.textContent = money(rows.reduce((s, x) => s + x.p.price * x.qty, 0));
  if (itemsEl) {
    itemsEl.innerHTML = rows.length
      ? rows.map(({ p, qty }) => `<div class="cart-row"><img src="${esc(p.img)}" alt=""><div><h3>${esc(p.name)}</h3><p>${money(p.price)} each</p><div class="qty"><button type="button" onclick="changeQty(${p.id},-1)">−</button><b>${qty}</b><button type="button" onclick="changeQty(${p.id},1)" ${qty >= p.stock ? 'disabled' : ''}>+</button><button class="remove" type="button" onclick="removeItem(${p.id})">Remove</button></div></div><b>${money(p.price * qty)}</b></div>`).join('')
      : '<p class="hint">Your bag is empty. Add something lovely from our collection.</p>';
  }
}

function changeQty(id, d) {
  const e = cart.get(id);
  if (!e) return;
  const n = e.qty + d;
  if (n < 1) return;
  if (n > e.p.stock) { toast('Only ' + e.p.stock + ' available.'); return; }
  e.qty = n;
  renderCart();
}

function removeItem(id) { cart.delete(id); renderCart(); }
function openCart() { document.getElementById('cartOverlay')?.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeCart() { document.getElementById('cartOverlay')?.classList.remove('open'); document.body.style.overflow = ''; }
function toggleAddress() { const yes = document.getElementById('fulfilment')?.value === 'Delivery'; const f = document.getElementById('addressField'); if (f) f.hidden = !yes; const a = document.getElementById('buyerAddress'); if (a) a.required = yes; }
function togglePayment() { const bank = document.querySelector('input[name="payment"]:checked')?.value === 'Bank Transfer'; const f = document.getElementById('bankTransferFields'); if (f) f.hidden = !bank; const s = document.getElementById('paymentSlip'); if (s) s.required = bank; }

document.getElementById('paymentSlip')?.addEventListener('change', e => {
  const f = e.target.files[0];
  const nameEl = document.getElementById('slipName');
  if (nameEl) nameEl.textContent = f ? `Selected: ${f.name} (${Math.round(f.size / 1024)} KB)` : '';
  if (f && f.size > 8 * 1024 * 1024) {
    alert('Please select a file smaller than 8 MB.');
    e.target.value = '';
    if (nameEl) nameEl.textContent = '';
  }
});

const needDateEl = document.getElementById('needDate');
if (needDateEl) needDateEl.min = new Date().toISOString().split('T')[0];

function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 2400);
}

async function saveOrderToSupabase(orderData) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`,
      'Prefer': 'return=minimal'
    },
    body: JSON.stringify(orderData)
  });
  if (!res.ok) throw new Error(await res.text() || 'Failed to save order');
}

async function submitOrder(e) {
  e.preventDefault();
  const rows = [...cart.values()];
  if (!rows.length) { alert('Your bag is empty.'); return; }

  const customerName = document.getElementById('buyerName')?.value.trim() || '';
  const phone = document.getElementById('buyerPhone')?.value.trim() || '';
  const address = document.getElementById('buyerAddress')?.value.trim() || '';
  const requiredDate = needDateEl?.value || '';
  const occasion = document.getElementById('occasion')?.value || '';
  const fulfilment = document.getElementById('fulfilment')?.value || '';
  const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value || '';
  const notes = document.getElementById('orderNotes')?.value.trim() || '';

  const items = rows.map(({ p, qty }) => ({
    productId: p.id,
    name: p.name,
    price: p.price,
    qty
  }));
  const totalAmount = rows.reduce((s, x) => s + x.p.price * x.qty, 0);

  const orderData = {
    customer_name: customerName,
    phone,
    address,
    required_date: requiredDate,
    occasion,
    fulfilment,
    payment_method: paymentMethod,
    notes,
    items,
    total: totalAmount,
    status: 'Pending'
  };

  try {
    await saveOrderToSupabase(orderData);
    rows.forEach(({ p, qty }) => { p.stock = Math.max(0, (p.stock || 0) - qty); });
    saveProducts();
    cart.clear();
    renderCart();
    closeCart();
    toast('Order saved!');

    const summary = items.map(i => `${i.name} x ${i.qty}`).join(', ');
    const msg = encodeURIComponent(`New Order - ${customerName} (${phone})\nItems: ${summary}\nTotal: ${money(totalAmount)}`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
  } catch (err) {
    console.error('Supabase save error:', err);
    alert('Could not save order. Please try again.');
  }
}

document.getElementById('orderForm')?.addEventListener('submit', submitOrder);
renderAll();
navigate();
