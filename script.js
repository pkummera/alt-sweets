
// Simple demo cart (no backend) - data stored in localStorage
const cart = JSON.parse(localStorage.getItem('alt_cart') || '[]');
function saveCart(){ localStorage.setItem('alt_cart', JSON.stringify(cart)); renderCart(); }
function addToCart(name, price){
  const item = cart.find(i=>i.name===name);
  if(item) item.qty += 1; else cart.push({name, price, qty:1});
  saveCart();
}
function renderCart(){
  const container = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  container.innerHTML = '';
  let total = 0;
  cart.forEach((it, idx) => {
    const div = document.createElement('div');
    div.className = 'cart-row';
    div.innerHTML = `<div>${it.name} x ${it.qty}</div><div>₹${it.price * it.qty}</div>`;
    container.appendChild(div);
    total += it.price * it.qty;
  });
  totalEl.textContent = '₹' + total;
}
document.addEventListener('click', (e)=>{
  if(e.target.matches('.add-btn')){
    const name = e.target.dataset.name;
    const price = Number(e.target.dataset.price||0);
    addToCart(name, price);
  }
});
document.getElementById('checkout').addEventListener('click', ()=>{
  alert('This is a demo checkout. Integrate your payment gateway to process orders.');
});
document.getElementById('contact-form').addEventListener('submit', (e)=>{
  e.preventDefault();
  alert('Thank you! Your message has been recorded (demo). We will contact you at the email provided.');
  e.target.reset();
});
renderCart();
