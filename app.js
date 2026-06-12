/* ===== SPIRITO ITALIANO - App JavaScript ===== */

/* --- PRODUCTS DATA --- */
const PRODUCTS = [
  // BOMBONIERE
  { id:1,  name:'Portaconfetti Farfalla Argento', brand:'HERVIT',   cat:'bomboniere', price:18.90, oldPrice:24.90, icon:'<i class="fa-solid fa-feather"></i>',            badge:'Bestseller', badgeType:'badge-best', rating:4.9, reviews:128, gradient:'linear-gradient(135deg,#1A1408,#2A2010)', desc:'Elegante portaconfetti in argento con farfalla in resina' },
  { id:2,  name:'Candela Profumata Rose Gold',    brand:'HERVIT',   cat:'bomboniere', price:22.50, oldPrice:null,  icon:'<i class="fa-solid fa-fire-flame-curved"></i>',   badge:'Nuovo',      badgeType:'badge-new',  rating:4.8, reviews:89,  gradient:'linear-gradient(135deg,#1A0C10,#2A1418)', desc:'Candela profumata con petali, fragranza rosa selvatica' },
  { id:3,  name:'Portachiavi Cuore Dorato',       brand:'HERVIT',   cat:'bomboniere', price:12.90, oldPrice:16.90, icon:'<i class="fa-solid fa-key"></i>',                 badge:'Offerta',    badgeType:'badge-sale', rating:4.7, reviews:214, gradient:'linear-gradient(135deg,#14100A,#201A0C)', desc:'Portachiavi cuore in metallo dorato con scatolina regalo' },
  { id:4,  name:'Boccetta Profumo Wedding',       brand:'EMO',      cat:'bomboniere', price:16.80, oldPrice:null,  icon:'<i class="fa-solid fa-spa"></i>',                 badge:'Nuovo',      badgeType:'badge-new',  rating:4.6, reviews:67,  gradient:'linear-gradient(135deg,#0E0E1A,#181420)', desc:'Boccetta profumo personalizzabile per matrimoni' },
  { id:5,  name:'Carillon Angelo in Porcellana',  brand:'HERVIT',   cat:'bomboniere', price:35.00, oldPrice:42.00, icon:'<i class="fa-solid fa-music"></i>',               badge:'Offerta',    badgeType:'badge-sale', rating:5.0, reviews:42,  gradient:'linear-gradient(135deg,#10181A,#142028)', desc:'Carillon angelo dipinto a mano in porcellana biscuit' },
  { id:6,  name:'Vide-Poche Matrimonio',          brand:'HERVIT',   cat:'bomboniere', price:28.90, oldPrice:null,  icon:'<i class="fa-solid fa-ring"></i>',                badge:'Bestseller', badgeType:'badge-best', rating:4.9, reviews:156, gradient:'linear-gradient(135deg,#1A1408,#281E08)', desc:'Vide-poche in porcellana con decoro oro per matrimoni' },
  { id:7,  name:'Set Confettata Elegante',        brand:'EMO',      cat:'bomboniere', price:45.00, oldPrice:58.00, icon:'<i class="fa-solid fa-champagne-glasses"></i>',   badge:'Offerta',    badgeType:'badge-sale', rating:4.8, reviews:93,  gradient:'linear-gradient(135deg,#180A0E,#241018)', desc:'Set completo confettata con alzata e piatti in vetro' },
  { id:8,  name:'Targhetta Personalizzabile',     brand:'HERVIT',   cat:'bomboniere', price:9.90,  oldPrice:null,  icon:'<i class="fa-solid fa-tag"></i>',                 badge:'Nuovo',      badgeType:'badge-new',  rating:4.5, reviews:201, gradient:'linear-gradient(135deg,#0A1410,#101E18)', desc:'Targhetta in legno incisa personalizzata per bomboniere' },

  // NATALE
  { id:9,  name:'Set Palline Luxury Gold 6pz',    brand:'EDG',      cat:'natale',     price:24.90, oldPrice:32.00, icon:'<i class="fa-solid fa-circle-dot"></i>',          badge:'Offerta',    badgeType:'badge-sale', rating:4.9, reviews:87,  gradient:'linear-gradient(135deg,#0A160A,#0E200E)', desc:'Set 6 palline in vetro soffiato con decori dorati' },
  { id:10, name:'Pino Spark LED 150cm',           brand:'EDG',      cat:'natale',     price:189.00,oldPrice:229.00,icon:'<i class="fa-solid fa-tree"></i>',                badge:'Offerta',    badgeType:'badge-sale', rating:4.8, reviews:34,  gradient:'linear-gradient(135deg,#080E08,#0C1A0C)', desc:'Albero di Natale artificiale con luci LED integrate' },
  { id:11, name:'Stella LED Luminosa 40cm',       brand:'EDG',      cat:'natale',     price:34.90, oldPrice:null,  icon:'<i class="fa-solid fa-star"></i>',                badge:'Nuovo',      badgeType:'badge-new',  rating:4.7, reviews:62,  gradient:'linear-gradient(135deg,#1A1608,#261E08)', desc:'Stella luminosa per albero con luci LED calde' },
  { id:12, name:'Sacra Famiglia in Resina',       brand:'HERVIT',   cat:'natale',     price:89.00, oldPrice:110.00,icon:'<i class="fa-solid fa-place-of-worship"></i>',    badge:'Offerta',    badgeType:'badge-sale', rating:5.0, reviews:28,  gradient:'linear-gradient(135deg,#140A0A,#201010)', desc:'Presepe Sacra Famiglia in resina dipinta a mano' },
  { id:13, name:'Ghirlanda Winter Wonderland',    brand:'EDG',      cat:'natale',     price:45.00, oldPrice:null,  icon:'<i class="fa-solid fa-snowflake"></i>',           badge:'Nuovo',      badgeType:'badge-new',  rating:4.6, reviews:51,  gradient:'linear-gradient(135deg,#0A0E1A,#10141A)', desc:'Ghirlanda natalizia con luci e decorazioni neve' },
  { id:14, name:'Set Candele Natale 3pz',         brand:'HERVIT',   cat:'natale',     price:29.90, oldPrice:36.00, icon:'<i class="fa-solid fa-fire"></i>',                badge:'Offerta',    badgeType:'badge-sale', rating:4.8, reviews:119, gradient:'linear-gradient(135deg,#180A08,#241008)', desc:'Set 3 candele natalizie profumate fragranza cannella' },
  { id:15, name:'Renna Decorativa LED',           brand:'EDG',      cat:'natale',     price:52.00, oldPrice:65.00, icon:'<i class="fa-solid fa-horse"></i>',               badge:'Offerta',    badgeType:'badge-sale', rating:4.7, reviews:44,  gradient:'linear-gradient(135deg,#101A0A,#181E0C)', desc:'Renna decorativa con luci LED per interni ed esterni' },
  { id:16, name:'Globo di Neve Musical',          brand:'HERVIT',   cat:'natale',     price:38.00, oldPrice:null,  icon:'<i class="fa-solid fa-globe"></i>',               badge:'Bestseller', badgeType:'badge-best', rating:4.9, reviews:77,  gradient:'linear-gradient(135deg,#0A0E18,#10161E)', desc:'Globo di neve con carillon musicale tema natalizio' },

  // REGALI
  { id:17, name:'Set Colazione Guzzini',          brand:'Guzzini',  cat:'regali',     price:45.00, oldPrice:null,  icon:'<i class="fa-solid fa-mug-hot"></i>',             badge:'Bestseller', badgeType:'badge-best', rating:4.8, reviews:203, gradient:'linear-gradient(135deg,#141008,#201810)', desc:'Set colazione completo con tazza, piattino e cucchiaino' },
  { id:18, name:'Profumatore Ambiente Luxury',    brand:'HERVIT',   cat:'regali',     price:38.90, oldPrice:48.00, icon:'<i class="fa-solid fa-wind"></i>',                badge:'Offerta',    badgeType:'badge-sale', rating:4.7, reviews:144, gradient:'linear-gradient(135deg,#180C14,#241220)', desc:'Profumatore per ambienti con bastoncini in vetro dorato' },
  { id:19, name:'Cornice Foto Silver 10x15',      brand:'HERVIT',   cat:'regali',     price:22.00, oldPrice:null,  icon:'<i class="fa-solid fa-image"></i>',               badge:'Nuovo',      badgeType:'badge-new',  rating:4.6, reviews:98,  gradient:'linear-gradient(135deg,#101014,#181820)', desc:'Cornice fotografica in argento con dettagli floreali' },
  { id:20, name:'Alzatina Dolci Luxury',          brand:'EDG',      cat:'regali',     price:42.00, oldPrice:55.00, icon:'<i class="fa-solid fa-cake-candles"></i>',        badge:'Offerta',    badgeType:'badge-sale', rating:4.9, reviews:67,  gradient:'linear-gradient(135deg,#18100A,#241808)', desc:'Alzatina per dolci in vetro con base dorata' },
  { id:21, name:'Cofanetto Gioielli Velluto',     brand:'EMO',      cat:'regali',     price:32.00, oldPrice:null,  icon:'<i class="fa-solid fa-gem"></i>',                 badge:'Nuovo',      badgeType:'badge-new',  rating:4.8, reviews:88,  gradient:'linear-gradient(135deg,#0E0A18,#16101E)', desc:'Cofanetto portagioielli in velluto con specchio interno' },
  { id:22, name:'Lanterna Decorativa Gold',       brand:'HERVIT',   cat:'regali',     price:48.00, oldPrice:60.00, icon:'<i class="fa-solid fa-lightbulb"></i>',           badge:'Offerta',    badgeType:'badge-sale', rating:4.7, reviews:55,  gradient:'linear-gradient(135deg,#1A1408,#281E0A)', desc:'Lanterna decorativa in ferro battuto dorato' },
  { id:23, name:'Set Ciotole Design',             brand:'Guzzini',  cat:'regali',     price:35.00, oldPrice:null,  icon:'<i class="fa-solid fa-bowl-food"></i>',           badge:'Bestseller', badgeType:'badge-best', rating:4.6, reviews:132, gradient:'linear-gradient(135deg,#0A0E14,#10141A)', desc:'Set 3 ciotole in acrilico colorato design italiano' },
  { id:24, name:'Porta Candela Cristallo',        brand:'HERVIT',   cat:'regali',     price:28.00, oldPrice:34.00, icon:'<i class="fa-solid fa-circle-notch"></i>',        badge:'Offerta',    badgeType:'badge-sale', rating:4.8, reviews:76,  gradient:'linear-gradient(135deg,#141418,#1C1C22)', desc:'Portacandela in cristallo molato con base dorata' },

  // CASA
  { id:25, name:'Vaso Ceramica Artistica',        brand:'HERVIT',   cat:'casa',       price:65.00, oldPrice:82.00, icon:'<i class="fa-solid fa-jar"></i>',                 badge:'Offerta',    badgeType:'badge-sale', rating:4.9, reviews:49,  gradient:'linear-gradient(135deg,#1A1008,#261A0A)', desc:'Vaso in ceramica dipinta a mano, pezzo unico' },
  { id:26, name:'Set Cucina Premium',             brand:'Guzzini',  cat:'casa',       price:68.00, oldPrice:null,  icon:'<i class="fa-solid fa-utensils"></i>',            badge:'Nuovo',      badgeType:'badge-new',  rating:4.7, reviews:87,  gradient:'linear-gradient(135deg,#0A1414,#101E1E)', desc:'Set accessori cucina design italiano, 5 pezzi' },
  { id:27, name:'Alzata Frutta Design',           brand:'EDG',      cat:'casa',       price:44.00, oldPrice:55.00, icon:'<i class="fa-solid fa-apple-whole"></i>',         badge:'Offerta',    badgeType:'badge-sale', rating:4.6, reviews:63,  gradient:'linear-gradient(135deg,#141808,#1C2010)', desc:'Alzata frutta in vetro colorato design moderno' },
  { id:28, name:'Specchio Decorativo Oro',        brand:'EMO',      cat:'casa',       price:85.00, oldPrice:105.00,icon:'<i class="fa-solid fa-diamond"></i>',             badge:'Offerta',    badgeType:'badge-sale', rating:4.8, reviews:38,  gradient:'linear-gradient(135deg,#18120A,#241A0C)', desc:'Specchio da parete con cornice in metallo dorato' },
];

const TESTIMONIALS = [
  { name:'Valentina R.',   event:'Matrimonio 2024',     text:'Ho trovato le bomboniere perfette per il mio matrimonio! La qualità è straordinaria e il personale mi ha aiutata a scegliere ogni dettaglio con pazienza e professionalità.', color:'#C9A84C', initial:'V' },
  { name:'Marco & Lucia',  event:'Battesimo 2024',      text:'Negozio fantastico, assortimento incredibile. Abbiamo trovato bomboniere uniche per il battesimo di nostra figlia. La confezione regalo era meravigliosa!',                    color:'#C0876B', initial:'M' },
  { name:'Antonella P.',   event:'Natale 2024',         text:'Le decorazioni natalizie EDG che ho acquistato qui sono bellissime. La qualità supera ogni aspettativa e i prezzi sono onesti. Consiglio vivamente!',                         color:'#6B9BAA', initial:'A' },
  { name:'Francesco D.',   event:'Laurea 2024',         text:'Cercavo un regalo speciale per la laurea di mia sorella e ho trovato esattamente quello che volevo. Servizio cortese e spedizione rapida. Tornerò!',                          color:'#8A6EC9', initial:'F' },
  { name:'Maria G.',       event:'Comunione 2025',      text:'Spirito Italiano è il mio negozio di riferimento per ogni occasione. Le bomboniere HERVIT per la comunione di mio figlio erano semplicemente perfette!',                      color:'#C96B8A', initial:'M' },
  { name:'Salvatore T.',   event:'Cliente fidelizzato', text:'Conosco questo negozio da anni e non mi ha mai deluso. Sempre aggiornato con le novità, personale preparato e gentile. Il top in zona!',                                     color:'#6BAA6B', initial:'S' },
];

/* --- CART STATE --- */
let cart = JSON.parse(localStorage.getItem('si_cart') || '[]');
let currentFilter = 'all';

/* --- INIT --- */
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hide');
  }, 2000);

  createParticles();
  renderProducts('all');
  renderTestimonials();
  updateCartUI();
  setupScrollReveal();
  setupHeader();
  setupFilterTabs();
  initChat();
});

/* --- PARTICLES --- */
function createParticles() {
  const container = document.getElementById('particles');
  const sizes = [3, 4, 5, 6, 4, 3, 5, 4, 3, 6, 4, 5];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const s = sizes[i % sizes.length];
    p.style.cssText = `
      width:${s}px; height:${s}px;
      left:${Math.random()*100}%;
      top:${20 + Math.random()*60}%;
      --dur:${7 + Math.random()*6}s;
      --delay:${Math.random()*5}s;
    `;
    container.appendChild(p);
  }
}

/* --- HEADER SCROLL --- */
function setupHeader() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  });
}

/* --- MOBILE MENU --- */
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

/* --- SCROLL REVEAL --- */
function setupScrollReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => obs.observe(el));
}

/* --- FILTER TABS --- */
function setupFilterTabs() {
  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterProducts(btn.dataset.filter);
    });
  });
}

function filterProducts(cat) {
  currentFilter = cat;
  document.querySelectorAll('.filter-tab').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === cat);
  });
  renderProducts(cat);
  if (cat !== 'all') {
    document.getElementById('prodotti').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* --- RENDER PRODUCTS --- */
function renderProducts(cat) {
  const grid = document.getElementById('productsGrid');
  const filtered = cat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat);

  grid.innerHTML = filtered.map(p => `
    <div class="product-card reveal" data-id="${p.id}">
      <div class="product-img">
        <div class="product-img-bg" style="background:${p.gradient}"></div>
        ${p.badge ? `<div class="product-badge ${p.badgeType}">${p.badge}</div>` : ''}
        <div class="product-icon">${p.icon}</div>
        <div class="product-actions">
          <button class="action-btn" onclick="quickView(${p.id})" title="Anteprima"><i class="fa-solid fa-eye"></i></button>
          <button class="action-btn" onclick="toggleWish(this)" title="Lista desideri"><i class="fa-regular fa-heart"></i></button>
        </div>
      </div>
      <div class="product-body">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-stars">
          <span class="stars">${starHTML(p.rating)}</span>
          <span class="review-count">(${p.reviews})</span>
        </div>
        <div class="product-price">
          <span class="price-current">€${p.price.toFixed(2).replace('.',',')}</span>
          ${p.oldPrice ? `<span class="price-old">€${p.oldPrice.toFixed(2).replace('.',',')}</span>` : ''}
        </div>
        <button class="add-to-cart" onclick="addToCart(${p.id}, this)">
          <i class="fa-solid fa-bag-shopping"></i> Aggiungi al Carrello
        </button>
      </div>
    </div>
  `).join('');

  setTimeout(() => {
    document.querySelectorAll('.product-card.reveal:not(.visible)').forEach(el => {
      el.classList.add('visible');
    });
  }, 80);
}

function starHTML(r) {
  const full = Math.floor(r);
  const half = r % 1 >= 0.5;
  let s = '';
  for (let i = 0; i < full; i++) s += '★';
  if (half) s += '½';
  return s;
}

/* --- TESTIMONIALS --- */
function renderTestimonials() {
  const grid = document.getElementById('testiGrid');
  grid.innerHTML = TESTIMONIALS.map(t => `
    <div class="testi-card reveal">
      <div class="testi-stars">★★★★★</div>
      <p class="testi-text">"${t.text}"</p>
      <div class="testi-author">
        <div class="testi-avatar" style="background:${t.color}">${t.initial}</div>
        <div>
          <div class="testi-name">${t.name}</div>
          <div class="testi-event">${t.event}</div>
        </div>
      </div>
    </div>
  `).join('');
}

/* --- CART --- */
function addToCart(id, btn) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  updateCartUI();

  const original = btn.innerHTML;
  btn.innerHTML = '<i class="fa-solid fa-check"></i> Aggiunto!';
  btn.classList.add('added');
  setTimeout(() => {
    btn.innerHTML = original;
    btn.classList.remove('added');
  }, 1800);

  showToast(`"${product.name}" aggiunto al carrello`);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id); return; }
  saveCart();
  updateCartUI();
  renderCartItems();
}

function saveCart() {
  localStorage.setItem('si_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cartBadge');
  badge.textContent = total;
  badge.style.display = total > 0 ? 'flex' : 'none';
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotal');

  if (cart.length === 0) {
    container.innerHTML = '<div class="cart-empty" id="cartEmpty"><i class="fa-solid fa-bag-shopping"></i><p>Il carrello è vuoto</p></div>';
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'flex';
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  totalEl.textContent = '€' + total.toFixed(2).replace('.', ',');

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img" style="background:${item.gradient};color:var(--gold);font-size:1.6rem">${item.icon}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-brand">${item.brand}</div>
        <div class="cart-item-bottom">
          <div class="cart-item-price">€${(item.price * item.qty).toFixed(2).replace('.', ',')}</div>
          <div class="cart-qty">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)"><i class="fa-solid fa-minus"></i></button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)"><i class="fa-solid fa-plus"></i></button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

function openCart() {
  renderCartItems();
  document.getElementById('cartOverlay').classList.add('open');
  document.getElementById('cartSidebar').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartOverlay').classList.remove('open');
  document.getElementById('cartSidebar').classList.remove('open');
  document.body.style.overflow = '';
}

function checkout() {
  if (cart.length === 0) return;
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  showToast(`Ordine ricevuto — Totale: €${total.toFixed(2).replace('.', ',')} — Ti contatteremo presto!`);
  cart = [];
  saveCart();
  updateCartUI();
  renderCartItems();
  closeCart();
}

/* --- WISHLIST --- */
function toggleWish(btn) {
  const icon = btn.querySelector('i');
  const active = icon.classList.contains('fa-solid');
  icon.className = active ? 'fa-regular fa-heart' : 'fa-solid fa-heart';
  btn.style.color = active ? '' : '#E74C3C';
  if (!active) showToast('Aggiunto alla lista desideri');
}

/* --- QUICK VIEW --- */
function quickView(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  showToast(`${p.name} — ${p.brand} — €${p.price.toFixed(2).replace('.', ',')}`);
}

/* --- TOAST --- */
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

/* --- NEWSLETTER --- */
function subscribeNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  showToast(`Iscrizione confermata per ${input.value} — Grazie!`);
  input.value = '';
}

/* ===== CHATBOT ===== */
const BOT_RESPONSES = [
  {
    keys: ['ciao', 'salve', 'buongiorno', 'buonasera', 'buon pomeriggio', 'hey', 'salute', 'hello'],
    reply: () => `Benvenuto/a da <strong>Spirito Italiano</strong> a Monopoli!\n\nSono il tuo assistente virtuale. Come posso aiutarti oggi?\n\nPuoi chiedermi di: orari, prodotti, bomboniere, spedizioni, prezzi e molto altro.`
  },
  {
    keys: ['orari', 'apertura', 'aperto', 'chiuso', 'quando', 'orario', 'aprite'],
    reply: () => `<strong>Orari del negozio:</strong>\n\nLunedì – Sabato\nMattina: 9:00 – 13:00\nPomeriggio: 16:30 – 20:30\n\nChiusi la domenica.\n\nTi aspettiamo in Via Cosimo Pisonio, 60 – Monopoli.`
  },
  {
    keys: ['dove', 'indirizzo', 'posizione', 'location', 'come arrivare', 'dove siete', 'via'],
    reply: () => `<strong>Dove siamo:</strong>\n\nVia Cosimo Pisonio, 60\n70043 Monopoli (BA), Puglia\n\nFacilmente raggiungibile dal centro di Monopoli.\n\nInstagram: <strong>@spiritoitalianod</strong>`
  },
  {
    keys: ['bomboniere', 'bomboniera', 'matrimonio', 'nozze', 'wedding', 'battesimo', 'comunione', 'cresima', 'laurea'],
    reply: () => `<strong>Le nostre Bomboniere:</strong>\n\nAbbiamo una vasta selezione per ogni evento speciale:\n\n· <strong>Matrimonio</strong> – Portaconfetti, candele, profumi\n· <strong>Battesimo</strong> – Angeli, carillon, oggettistica\n· <strong>Comunione & Cresima</strong> – Croci, statuine, libricini\n· <strong>Laurea</strong> – Targhe, cornici, set eleganti\n\nBrand: <strong>HERVIT, EMO, HERVIT Baby Line</strong>\n\nVuoi che ti aiuti a scegliere per un evento specifico?`
  },
  {
    keys: ['natale', 'christmas', 'decorazioni natalizie', 'addobbi', 'albero', 'presepe', 'palline'],
    reply: () => `<strong>Decorazioni Natalizie:</strong>\n\nAbbiamo tutto per rendere magico il tuo Natale!\n\n· Alberi artificiali EDG fino a 240cm con LED\n· Palline in vetro soffiato e plastica premium\n· Presepi e Sacra Famiglia HERVIT\n· Luci LED per interni ed esterni\n· Ghirlande e decorazioni da parete\n· Candele profumate natalizie\n\nLe collezioni EDG 2025 sono già disponibili.`
  },
  {
    keys: ['hervit', 'edg', 'enzo de gasperi', 'emo', 'guzzini', 'brand', 'marchi', 'marca'],
    reply: () => `<strong>I nostri Brand:</strong>\n\n· <strong>HERVIT Creations</strong> – Dal 1980, leader nelle bomboniere e oggettistica di lusso\n· <strong>EDG Enzo De Gasperi</strong> – Decorazioni natalizie premium, alberi di design\n· <strong>EMO Design</strong> – Bomboniere e oggettistica moderna\n· <strong>Guzzini</strong> – Design italiano per la casa e la cucina\n· <strong>Thun</strong> – Ceramiche colorate e statuine\n\nTutti prodotti originali con garanzia.`
  },
  {
    keys: ['spedizione', 'consegna', 'spedire', 'delivery', 'posta', 'corriere', 'ricevere a casa'],
    reply: () => `<strong>Spedizioni:</strong>\n\nSpediamo in tutta <strong>Italia</strong>\nConsegna in <strong>2–4 giorni lavorativi</strong>\nSpedizione gratuita su ordini <strong>oltre €60</strong>\nImballaggio sicuro per prodotti fragili\n\nPer ordini speciali (bomboniere personalizzate) contattaci direttamente.`
  },
  {
    keys: ['prezzi', 'prezzo', 'quanto costa', 'costo', 'sconto', 'offerta', 'promozioni', 'saldi'],
    reply: () => `<strong>Prezzi & Offerte:</strong>\n\nI prezzi variano in base al prodotto:\n\n· Bomboniere: da <strong>€9,90</strong>\n· Decorazioni Natalizie: da <strong>€24,90</strong>\n· Regali e Oggettistica: da <strong>€22,00</strong>\n· Casa & Design: da <strong>€35,00</strong>\n\nControlla la sezione Prodotti per le offerte attive.\nIscriviti alla newsletter per offerte esclusive.`
  },
  {
    keys: ['reso', 'cambio', 'restituzione', 'rimborso', 'restituire', 'cambiare'],
    reply: () => `<strong>Resi & Cambi:</strong>\n\nReso gratuito entro <strong>30 giorni</strong> dall'acquisto\nIl prodotto deve essere nelle condizioni originali\nRimborso entro <strong>5–7 giorni lavorativi</strong>\n\nPer avviare un reso, contattaci via:\n· Email: info@spiritoitaliano.it\n· Instagram DM: @spiritoitalianod`
  },
  {
    keys: ['pagamento', 'pagare', 'carta', 'paypal', 'contanti', 'bonifico', 'pos'],
    reply: () => `<strong>Metodi di Pagamento:</strong>\n\n<strong>In negozio:</strong>\n· Contanti\n· Carta di credito/debito\n· POS contactless\n\n<strong>Online:</strong>\n· PayPal\n· Carta di credito/debito\n· Bonifico bancario\n\nTutti i pagamenti sono sicuri e protetti.`
  },
  {
    keys: ['contatti', 'telefono', 'chiamare', 'email', 'instagram', 'facebook', 'contattare', 'numero'],
    reply: () => `<strong>Contattaci:</strong>\n\nVia Cosimo Pisonio, 60 – Monopoli (BA)\nInstagram: <strong>@spiritoitalianod</strong>\nFacebook: <strong>Spirito Italiano Monopoli</strong>\nEmail: info@spiritoitaliano.it\n\nSiamo disponibili anche online tutti i giorni!\nScrivici su Instagram per una risposta rapida.`
  },
  {
    keys: ['personalizzato', 'personalizzare', 'personalizzazione', 'incisione', 'nome', 'dedica'],
    reply: () => `<strong>Personalizzazione:</strong>\n\nSì, offriamo bomboniere e prodotti personalizzabili!\n\n· Incisione laser su metallo\n· Stampa con nome e data\n· Confezioni regalo personalizzate\n\nI tempi di personalizzazione sono di <strong>3–5 giorni lavorativi</strong>.\n\nVieni in negozio o contattaci su Instagram per un preventivo.`
  },
  {
    keys: ['grazie', 'thank you', 'perfetto', 'ottimo', 'benissimo', 'ok', 'capito'],
    reply: () => `Grazie a te! Sono qui se hai altre domande.\n\nRicorda di visitarci in negozio:\nVia Cosimo Pisonio, 60 – Monopoli\n9:00–13:00 | 16:30–20:30 | Lunedì–Sabato\n\nA presto!`
  },
];

const FALLBACK_RESPONSES = [
  `Posso aiutarti con:\n\n· Orari del negozio\n· Come raggiungerci\n· Bomboniere\n· Decorazioni Natalizie\n· Idee regalo\n· Spedizioni\n· Pagamenti\n\nCosa ti interessa?`,
  `Puoi chiedermi degli <strong>orari</strong>, dei nostri <strong>prodotti</strong>, delle <strong>spedizioni</strong> o di qualsiasi altra cosa. Sono qui per aiutarti.`,
  `Prova a chiedermi degli orari, dell'indirizzo, delle bomboniere o delle decorazioni natalizie.`,
];

let fallbackIdx = 0;

function getBotReply(msg) {
  const m = msg.toLowerCase().trim();
  for (const item of BOT_RESPONSES) {
    if (item.keys.some(k => m.includes(k))) {
      return item.reply();
    }
  }
  const reply = FALLBACK_RESPONSES[fallbackIdx % FALLBACK_RESPONSES.length];
  fallbackIdx++;
  return reply;
}

/* --- CHAT UI --- */
let chatOpen = false;
let chatInitialized = false;

function initChat() {}

function toggleChat() {
  chatOpen = !chatOpen;
  const win = document.getElementById('chatWindow');
  const fab = document.getElementById('chatFab');

  if (chatOpen) {
    win.style.display = 'flex';
    requestAnimationFrame(() => win.classList.add('open'));
    fab.querySelector('.chat-notif')?.remove();
    if (!chatInitialized) {
      chatInitialized = true;
      addBotMessage(`Benvenuto/a da <strong>Spirito Italiano</strong> Monopoli!\n\nSono il tuo assistente personale. Come posso aiutarti?\n\nScegli una delle opzioni qui sotto o scrivi la tua domanda.`);
    }
  } else {
    win.classList.remove('open');
    setTimeout(() => { win.style.display = 'none'; }, 350);
  }
}

function addBotMessage(text) {
  const msgs = document.getElementById('chatMessages');
  const typing = document.createElement('div');
  typing.className = 'chat-typing';
  typing.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
  msgs.appendChild(typing);
  msgs.scrollTop = msgs.scrollHeight;

  setTimeout(() => {
    typing.remove();
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble bubble-bot';
    bubble.innerHTML = text.replace(/\n/g, '<br>');
    msgs.appendChild(bubble);
    msgs.scrollTop = msgs.scrollHeight;
  }, 900 + Math.random() * 400);
}

function addUserMessage(text) {
  const msgs = document.getElementById('chatMessages');
  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble bubble-user';
  bubble.textContent = text;
  msgs.appendChild(bubble);
  msgs.scrollTop = msgs.scrollHeight;
}

function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  input.value = '';
  addUserMessage(msg);
  const reply = getBotReply(msg);
  setTimeout(() => addBotMessage(reply), 300);
}

function sendChip(text) {
  addUserMessage(text);
  const reply = getBotReply(text);
  setTimeout(() => addBotMessage(reply), 300);
}

function chatKeydown(e) {
  if (e.key === 'Enter') sendChat();
}
