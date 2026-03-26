/* ══════════════════════════════════════════════════
   CASA 2 IMPORTADOS — shared.js
   Catalog · Bag · WhatsApp Checkout · Nav
   ══════════════════════════════════════════════════ */

/* ─── PRODUCT CATALOG ─── */
const PRODUCTS = [
  // NEW IN
  { id:1, name:'Vestido Seda Midnight',    price:1890, category:'new-in',    badge:'New In',           img:'https://i.postimg.cc/NG1cBfTM/01.jpg', img2:'https://i.postimg.cc/NG1cBfTM/01.jpg',  alt:'Vestido de seda midnight azul',    desc:'Um vestido de seda natural com caimento fluido e corte enviesado. Importado da Itália, cada peça é única em sua leveza e brilho sutil. Ideal para ocasiões que pedem sofisticação sem ostentação.' },
  { id:4, name:'Scarpin Suede Rose',       price:1150, category:'new-in',    badge:'Unidade Limitada', img:'https://i.postimg.cc/tRhjpCP4/02.jpg', img2:'https://i.postimg.cc/tRhjpCP4/02.jpg', alt:'Scarpin suede rosê',                desc:'Camurça italiana cor rosê com salto stiletto de 9cm forrando madeira natural. Palmilha em couro gel e nobuck interno para conforto prolongado. Produção limitada de 30 pares.' },
  { id:9, name:'Slip Dress Satin Ivory',   price:1420, category:'new-in',    badge:'New In',           img:'https://i.postimg.cc/PfmjTrZq/03.jpg', img2:'https://i.postimg.cc/PfmjTrZq/03.jpg', alt:'Slip dress cetim marfim',           desc:'Cetim de seda com alças finas ajustáveis. Caimento reto e comprimento midi. A peça-chave do guarda-roupa cápsula de luxo minimalista.' },
  { id:11,name:'Mule Verniz Preto',        price:1320, category:'new-in',    badge:'New In',           img:'https://i.postimg.cc/c1QS04Y6/04.jpg', img2:'https://i.postimg.cc/c1QS04Y6/04.jpg', alt:'Mule verniz preto',                 desc:'Couro envernizado italiano com bico quadrado. Salto bloco de 7cm. Sem forro interno para um visual limpo e arquitetônico. A escolha da mulher que conhece poder.' },

  // SAZONAL
  { id:5, name:'Trench Coat Essencial',    price:3100, category:'sazonal',   badge:'New In',           img:'https://i.postimg.cc/Vsj8mLMj/05.jpg', img2:'https://i.postimg.cc/Vsj8mLMj/05.jpg', alt:'Trench coat bege essencial',        desc:'Gabardine de algodão egípcio com forro em seda natural. Corte masculino-feminino com cinto ajustável. O casaco que define uma silhueta mesmo sobre qualquer look.' },
  { id:7, name:'Echarpe Cashmere Nude',    price:740,  category:'sazonal',   badge:null,               img:'https://i.postimg.cc/T2r6fYmc/06.jpg', img2:'https://i.postimg.cc/T2r6fYmc/06.jpg', alt:'Echarpe cashmere nude',              desc:'100% cashmere mongólico grau A, 140 x 30cm. Levíssima e surpreendentemente quente. Tingida com corante natural em tom nude que complementa qualquer paleta.' },
  { id:8, name:'Blazer Alfaiataria Off',   price:2280, category:'sazonal',   badge:'Sazonal',          img:'https://i.postimg.cc/gcvWmkRM/07.jpg', img2:'https://i.postimg.cc/gcvWmkRM/07.jpg', alt:'Blazer alfaiataria off-white',      desc:'Lã virgem italiana oversized com estrutura de ombro levemente marcada. Dois botões de madrepérola. Forro em cupro. O blazer que equilibra poder e graciosidade.' },

  // ACESSÓRIOS
  { id:2, name:'Bolsa Heritage Tan',       price:2450, category:'acessorios', badge:'Best Seller',      img:'https://i.postimg.cc/05psP2mc/08.jpg', img2:'https://i.postimg.cc/05psP2mc/08.jpg', alt:'Bolsa couro heritage tan',          desc:'Couro vegetal curtido artesanalmente em Portugal. Estrutura semirígida com fivela dourada. Uma peça atemporal que atravessa coleções sem perder relevância.' },
  { id:3, name:'Bracelete Minimal Gold',   price:620,  category:'acessorios', badge:null,               img:'https://i.postimg.cc/HsdCxD44/09.jpg', img2:'https://i.postimg.cc/HsdCxD44/09.jpg', alt:'Bracelete dourado minimalista',     desc:'Ouro 18k escovado com espessura de 3mm. Fecho invisível. O equilíbrio perfeito entre a joia cotidiana e a peça de valor. Produzido artesanalmente em Valência.' },
  { id:6, name:'Óculos Aviador Dourado',   price:890,  category:'acessorios', badge:null,               img:'https://i.postimg.cc/QxhrtGk0/10.jpg', img2:'https://i.postimg.cc/QxhrtGk0/10.jpg', alt:'Óculos aviador dourado',             desc:'Armação em titânio ouro 23k. Lentes polarizadas com proteção UV400 em gradiente bronze. Design inspirado nos anos 70 com execução técnica contemporânea.' },
  { id:10,name:'Colar Pérola Assimétrico', price:980,  category:'acessorios', badge:null,               img:'https://i.postimg.cc/QxhrtGkf/11.jpg', img2:'https://i.postimg.cc/QxhrtGkf/11.jpg', alt:'Colar de pérola assimétrico',       desc:'Pérolas de água doce calibradas com fecho em ouro 18k. Design assimétrico com pérolas de 3 tamanhos diferentes. Uma reinterpretação moderna do clássico.' },

  // PRESENTES
  { id:12,name:'Kit Presente Premium',     price:1800, category:'presentes', badge:'Curadoria',        img:'https://i.postimg.cc/jdtr50Qg/12.jpg', img2:'https://i.postimg.cc/jdtr50Qg/12.jpg', alt:'Kit presente premium Casa 2',       desc:'Caixa de presente curada a quatro mãos: echarpe em cashmere + bracelete minimal + cartão manuscrito. A presença materializada em uma embalagem digna do que contém.' }
];

const WHATSAPP_NUMBER = '5519999390717';

/* ─── BAG STATE (persisted via sessionStorage) ─── */
function getBag() {
  try { return JSON.parse(sessionStorage.getItem('c2_bag') || '{}'); }
  catch { return {}; }
}
function saveBag(bag) {
  sessionStorage.setItem('c2_bag', JSON.stringify(bag));
}

function addToBag(productId) {
  const bag = getBag();
  const id  = String(productId);
  if (bag[id]) { bag[id].qty++; } else {
    const p = PRODUCTS.find(p => p.id === parseInt(id));
    if (!p) return;
    bag[id] = { ...p, qty: 1 };
  }
  saveBag(bag);
  renderBag();
  openBagDrawer();
}

function removeFromBag(productId) {
  const bag = getBag();
  delete bag[String(productId)];
  saveBag(bag);
  renderBag();
}

/* ─── FORMATTERS ─── */
function formatPrice(v) {
  return 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2 });
}

/* ─── BAG RENDER ─── */
function renderBag() {
  const bag    = getBag();
  const items  = Object.values(bag);
  const count  = items.reduce((a, b) => a + b.qty, 0);
  const total  = items.reduce((a, b) => a + b.price * b.qty, 0);

  const countEl  = document.getElementById('bagCount');
  const itemsEl  = document.getElementById('bagItems');
  const footerEl = document.getElementById('bagFooter');
  const emptyEl  = document.getElementById('bagEmpty');
  const totalEl  = document.getElementById('bagTotal');

  if (countEl)  countEl.textContent = count;
  if (!itemsEl) return;

  // remove previous items
  [...itemsEl.querySelectorAll('.bag-item')].forEach(el => el.remove());

  if (count === 0) {
    if (emptyEl)  emptyEl.style.display = '';
    if (footerEl) footerEl.style.display = 'none';
  } else {
    if (emptyEl)  emptyEl.style.display = 'none';
    if (footerEl) footerEl.style.display = '';
    if (totalEl)  totalEl.textContent = formatPrice(total);

    items.forEach(item => {
      const el = document.createElement('div');
      el.className = 'bag-item';
      el.innerHTML = `
        <img class="bag-item-img" src="${item.img}" alt="${item.name}" />
        <div class="bag-item-info">
          <p class="bag-item-name">${item.name}</p>
          <p class="bag-item-price">${formatPrice(item.price)}</p>
          <p style="font-size:.75rem;color:var(--outline)">Qtd: ${item.qty}</p>
        </div>
        <button class="bag-item-remove" data-id="${item.id}" aria-label="Remover">
          <span class="material-icons">close</span>
        </button>`;
      itemsEl.appendChild(el);
    });

    itemsEl.querySelectorAll('.bag-item-remove').forEach(btn => {
      btn.addEventListener('click', () => removeFromBag(btn.dataset.id));
    });
  }
}

/* ─── BAG DRAWER ─── */
function openBagDrawer() {
  document.getElementById('bagDrawer')?.classList.add('open');
  document.getElementById('bagOverlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeBagDrawer() {
  document.getElementById('bagDrawer')?.classList.remove('open');
  document.getElementById('bagOverlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* ─── WHATSAPP CHECKOUT ─── */
function checkoutWhatsApp() {
  const items = Object.values(getBag());
  if (!items.length) return;
  const total = items.reduce((a, b) => a + b.price * b.qty, 0);
  const lines = items.map((item, i) =>
    `${i+1}. ${item.name} (x${item.qty}) — ${formatPrice(item.price)}`
  ).join('\n');
  const msg = `Olá, Casa 2! Gostaria de verificar a disponibilidade destas peças:\n\n${lines}\n\nTotal Estimado: ${formatPrice(total)}\n\nAguardo seu atendimento! 😊`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  // redirect to obrigado
  setTimeout(() => { window.location.href = 'obrigado.html'; }, 800);
}

/* ─── NAV INIT ─── */
function initNav() {
  document.getElementById('openBag')?.addEventListener('click', openBagDrawer);
  document.getElementById('closeBag')?.addEventListener('click', closeBagDrawer);
  document.getElementById('bagOverlay')?.addEventListener('click', closeBagDrawer);
  document.getElementById('whatsappBtn')?.addEventListener('click', checkoutWhatsApp);
  renderBag();
}

document.addEventListener('DOMContentLoaded', initNav);
