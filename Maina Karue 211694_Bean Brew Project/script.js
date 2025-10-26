// slider
const slides = document.querySelectorAll('.slide');
let current = 0;
const show = (i) => {
  slides.forEach(s => s.classList.remove('active'));
  slides[i].classList.add('active');
}
document.getElementById('next').addEventListener('click', () => {
  current = (current + 1) % slides.length;
  show(current);
});
document.getElementById('prev').addEventListener('click', () => {
  current = (current - 1 + slides.length) % slides.length;
  show(current);
});
// auto rotate
setInterval(() => {
  current = (current + 1) % slides.length;
  show(current);
}, 6000);

// scroll helper
function scrollToSection(id){
  document.getElementById(id).scrollIntoView({behavior:'smooth'});
}

// very simple cart
let cart = [];
const cartCountEl = document.getElementById('cart-count');
const cartModal = document.getElementById('cartModal');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
document.getElementById('cartLink').addEventListener('click', (e)=>{
  e.preventDefault(); toggleCart();
});

function addToCart(name, price, img){
  const existing = cart.find(i => i.name === name);
  if(existing){ existing.qty += 1; }
  else cart.push({ name, price, img, qty:1 });
  updateCartUI();
  // small visual feedback
  alert(`${name} added to cart`);
}

function updateCartUI(){
  cartCountEl.textContent = cart.reduce((s,i)=>s+i.qty,0);
  cartItemsEl.innerHTML = '';
  let total = 0;
  if(cart.length === 0) cartItemsEl.innerHTML = '<p class="muted">No items yet</p>';
  cart.forEach((it, idx) => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.style.display='flex';
    el.style.gap='8px';
    el.style.alignItems='center';
    el.style.marginBottom='8px';
    el.innerHTML = `
      <img src="${it.img}" style="width:58px;height:44px;object-fit:cover;border-radius:6px"/>
      <div style="flex:1">
        <div style="font-weight:600">${it.name}</div>
        <div style="font-size:13px;color:#6b625d">Ksh ${it.price} x ${it.qty}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
        <button onclick="changeQty(${idx},1)" style="font-size:14px;padding:6px;border-radius:6px">+</button>
        <button onclick="changeQty(${idx},-1)" style="font-size:14px;padding:6px;border-radius:6px">−</button>
      </div>
    `;
    cartItemsEl.appendChild(el);
    total += it.price * it.qty;
  });
  cartTotalEl.textContent = total;
}

function changeQty(idx, delta){
  cart[idx].qty += delta;
  if(cart[idx].qty <= 0) cart.splice(idx,1);
  updateCartUI();
}

function toggleCart(){
  if(cartModal.style.display === 'block') cartModal.style.display = 'none';
  else { cartModal.style.display = 'block'; updateCartUI(); }
}

function checkout(){
  if(cart.length === 0){ alert('Your cart is empty'); return; }
  // very simple checkout simulation
  const total = cart.reduce((s,i)=>s + i.price * i.qty,0);
  alert(`Thanks! Your order total is Ksh ${total}. We will contact you to confirm delivery.`);
  cart = []; updateCartUI(); toggleCart();
}

/* Register form */
const regForm = document.getElementById('registerForm');
regForm.addEventListener('submit', e => {
  e.preventDefault();
  const first = document.getElementById('firstName').value.trim();
  const last = document.getElementById('lastName').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('reg-msg');
  if(!first || !last || !email){ msg.textContent = 'Please fill all fields'; msg.style.color='crimson'; return; }
  // simulate registration
  msg.style.color = 'green';
  msg.textContent = `Thanks ${first}! You're registered — we sent a confirmation to ${email}.`;
  regForm.reset();
  setTimeout(()=> msg.textContent='',6000);
});

// small safety: show slider initial
show(0);