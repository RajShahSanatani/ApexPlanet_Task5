/* ===== data (20 items) ===== */
const products = [
  { id:1,  name:"Tomato (1kg)",        price:40,  category:"vegetables", img:"https://cdn.britannica.com/16/187216-050-CB57A09B/tomatoes-tomato-plant-Fruit-vegetable.jpg" },
  { id:2,  name:"Potato (1kg)",       price:30,  category:"vegetables", img:"https://www.simplotfoods.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2F0dkgxhks0leg%2FRKiZ605RAV8kjDQnxFCWP%2Fb03b8729817c90b29b88d536bfd37ac5%2F9-Unusual-Uses-For-Potatoes.jpg%3Ffm%3Dwebp&w=1920&q=75" },
  { id:3,  name:"Onion (1kg)",        price:35,  category:"vegetables", img:"https://plantix.net/en/library/assets/custom/crop-images/onion.jpeg" },
  { id:4,  name:"Spinach (250g)",     price:20,  category:"vegetables", img:"https://www.greendna.in/cdn/shop/files/palak2_1200x1200.jpg?v=1715600291" },
  { id:5,  name:"Chilli (100g)",      price:25,  category:"vegetables", img:"https://tildaricelive.s3.eu-central-1.amazonaws.com/wp-content/uploads/2022/04/22154754/Chill-bowl-edit.jpg" },
  { id:6,  name:"Apple (1kg)",        price:180, category:"fruits",      img:"https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=800&q=60" },
  { id:7,  name:"Banana (1 dozen)",   price:60,  category:"fruits",      img:"https://nutritionsource.hsph.harvard.edu/wp-content/uploads/2018/08/bananas-1354785_1920.jpg" },
  { id:8,  name:"Orange (1kg)",       price:120, category:"fruits",      img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaqnn3I_oJTORzrNhwMKm_7KMWSt7yIp_DVg&s" },
  { id:9,  name:"Mango (1kg)",        price:220, category:"fruits",      img:"https://www.fortheloveofnature.in/cdn/shop/products/Mangiferaindica-Priyur_Mango_1.jpg?v=1640246617" },
  { id:10, name:"Coriander (bunch)",  price:18,  category:"herbs",       img:"https://cdn-prod.medicalnewstoday.com/content/images/articles/277/277627/bunch-of-fresh-coriander-or-cilantro-on-a-wooden-table.jpg" },
  { id:11, name:"Mint (bunch)",       price:22,  category:"herbs",       img:"https://aumswow.com/life-veda/assets/images/ingredients/mint.jpg" },
  { id:12, name:"Ginger (100g)",      price:45,  category:"pantry",      img:"https://files.nccih.nih.gov/ginger-thinkstockphotos-531052216-square.jpg" },
  { id:13, name:"Garlic (100g)",      price:50,  category:"pantry",      img:"https://tildaricelive.s3.eu-central-1.amazonaws.com/wp-content/uploads/2022/04/25115428/Full-garlics-edit-1440x970.jpg" },
  { id:14, name:"Rice (5kg)",         price:400, category:"pantry",      img:"https://m.media-amazon.com/images/I/91z6S5GD6RL.jpg" },
  { id:15, name:"Wheat Flour (1kg)",  price:70,  category:"pantry",      img:"https://rukminim2.flixcart.com/image/704/844/xif0q/flour/u/w/h/-original-imagu7fnx5dzgpdh.jpeg?q=90&crop=false" },
  { id:16, name:"Milk (1L)",          price:55,  category:"dairy",       img:"https://www.bbassets.com/media/uploads/p/l/70000731_7-mother-dairy-milk-live-lite.jpg" },
  { id:17, name:"Curd (500g)",        price:45,  category:"dairy",       img:"https://m.media-amazon.com/images/I/71bU7EV-exL.jpg" },
  { id:18, name:"Paneer (200g)",      price:120, category:"dairy",       img:"https://i5.walmartimages.com/seo/Karoun-Dairies-Gopi-Paneer-Cheese-8oz_6c1249f3-858c-4835-ab54-8e6a1983c894.428a5e1fda70c92564da886ba31e8805.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF" },
  { id:19, name:"Eggs (12)",          price:110, category:"dairy",       img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPRHxMrzPgJzJqABGIC7XG2cB29jPsJ4Gy7g&s" },
  { id:20, name:"Olive Oil (500ml)",  price:350, category:"pantry",      img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW0yRAqPTZiEhI23am8SwUekNxiPAvG5Fq1g&s" }
];

/* ===== cart state persisted ===== */
let cart = JSON.parse(localStorage.getItem('grocery_cart') || '[]');

/* ===== DOM refs ===== */
const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const priceRange = document.getElementById('priceRange');
const priceValue = document.getElementById('priceValue');
const sortSelect = document.getElementById('sortSelect');

const cartBtn = document.getElementById('cartBtn');
const cartPanel = document.getElementById('cartPanel');
const closeCart = document.getElementById('closeCart');
const cartItemsWrap = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const clearCartBtn = document.getElementById('clearCart');
const checkoutBtn = document.getElementById('checkout');

/* ===== helpers ===== */
function formatRupee(n){ return `₹${n}`; }

/* ===== render products ===== */
function renderProducts(list = products){
  productGrid.innerHTML = '';
  list.forEach(p=>{
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <img loading="lazy" src="${p.img}" alt="${p.name}">
      <h4>${p.name}</h4>
      <p>${formatRupee(p.price)}</p>
      <div class="card-meta">
        <div class="meta-left"><small class="muted">${p.category}</small></div>
        <div class="meta-right">
          <button class="add-btn" data-id="${p.id}" aria-label="Add ${p.name} to cart">Add</button>
        </div>
      </div>
    `;
    productGrid.appendChild(card);
  });

  // add listeners
  document.querySelectorAll('.add-btn').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const id = Number(e.currentTarget.dataset.id);
      addToCart(id);
      cartBtn.animate([{ transform:'scale(1)' },{ transform:'scale(1.08)' },{ transform:'scale(1)' }],{ duration:300 });
    });
  });
}

/* ===== filters & search ===== */
function applyFilters(){
  const q = searchInput.value.trim().toLowerCase();
  const cat = categorySelect.value;
  const maxPrice = Number(priceRange.value);
  let out = products.filter(p=>{
    return p.name.toLowerCase().includes(q) && (cat==='all' || p.category===cat) && p.price<=maxPrice;
  });

  const sort = sortSelect.value;
  if(sort==='price-asc') out.sort((a,b)=>a.price-b.price);
  else if(sort==='price-desc') out.sort((a,b)=>b.price-a.price);
  else if(sort==='name-asc') out.sort((a,b)=>a.name.localeCompare(b.name));

  renderProducts(out);
}

function updatePriceAndFilter(){
  priceValue.textContent = priceRange.value;
  applyFilters();
}

/* ===== cart logic ===== */
function saveCart(){ localStorage.setItem('grocery_cart', JSON.stringify(cart)); }
function updateCartUI(){
  cartCount.textContent = cart.reduce((s,i)=>s+i.qty,0);
  cartTotal.textContent = '₹' + cart.reduce((s,i)=>s + i.qty * i.price, 0);
  renderCartItems();
}

function addToCart(id){
  const prod = products.find(p=>p.id===id);
  const exists = cart.find(i=>i.id===id);
  if(exists){ exists.qty += 1; }
  else { cart.push({ id:prod.id, name:prod.name, price:prod.price, img:prod.img, qty:1 }); }

  saveCart();
  updateCartUI();
}

function renderCartItems(){
  cartItemsWrap.innerHTML = '';
  if(cart.length===0){
    cartItemsWrap.innerHTML = '<p style="color:#2b6b4a">Your cart is empty.</p>';
    return;
  }

  cart.forEach((it,idx)=>{
    const node = document.createElement('div');
    node.className = 'cart-item';
    node.innerHTML = `
      <img src="${it.img}" alt="${it.name}">
      <div style="flex:1">
        <div style="font-weight:600">${it.name}</div>
        <div style="color:#666;margin-top:6px">${formatRupee(it.price)} x ${it.qty}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
        <div style="display:flex;gap:6px">
          <button aria-label="Decrease" data-idx="${idx}" class="qty-btn">−</button>
          <button aria-label="Increase" data-idx="${idx}" class="qty-btn">+</button>
        </div>
        <button aria-label="Remove item" data-idx="${idx}" class="btn-remove">Remove</button>
      </div>
    `;
    cartItemsWrap.appendChild(node);
  });

  cartItemsWrap.querySelectorAll('.qty-btn').forEach(btn=>{
    btn.addEventListener('click',(e)=>{
      const i = Number(e.currentTarget.dataset.idx);
      if(e.currentTarget.textContent.trim()==='−'){ cart[i].qty = Math.max(1, cart[i].qty-1); }
      else { cart[i].qty += 1; }
      saveCart(); updateCartUI();
    });
  });

  cartItemsWrap.querySelectorAll('.btn-remove').forEach(btn=>{
    btn.addEventListener('click',(e)=>{
      const i = Number(e.currentTarget.dataset.idx);
      const el = e.currentTarget.closest('.cart-item');
      el.style.transition = 'transform .4s ease, opacity .4s ease';
      el.style.transform = 'translateX(60px)'; el.style.opacity='0';
      setTimeout(()=>{ cart.splice(i,1); saveCart(); updateCartUI(); },400);
    });
  });
}

/* ===== cart panel toggle ===== */
cartBtn.addEventListener('click', ()=>{ cartPanel.classList.add('open'); cartPanel.setAttribute('aria-hidden','false'); });
closeCart && closeCart.addEventListener('click', ()=>{ cartPanel.classList.remove('open'); cartPanel.setAttribute('aria-hidden','true'); });

clearCartBtn && clearCartBtn.addEventListener('click', ()=>{ cart.length = 0; saveCart(); updateCartUI(); });

checkoutBtn && checkoutBtn.addEventListener('click', ()=>{
  alert('Purchase Successfully. Thankyou!!!. Please Visit Again'); cart.length = 0; saveCart(); updateCartUI();
});

/* ===== init ===== */
priceValue.textContent = priceRange.value;
renderProducts();
applyFilters();
updateCartUI();
