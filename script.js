// Fork & Flame - shared script for all pages.
// Every block checks that its element exists, so the same file works on every page.

// Mobile menu toggle
const toggleBtn = document.getElementById('menutoggle');
if (toggleBtn) {
 toggleBtn.addEventListener('click', () => document.querySelector('nav').classList.toggle('open'));
}

// Shopping cart (Order Online page)
let cart = [];
const cartBox = document.getElementById('cartitems');
function updateCart() {
 if (!cartBox) return;
 cartBox.innerHTML = '';
 let sum = 0, qty = 0;
 if (cart.length === 0) cartBox.innerHTML = '<p>Your cart is empty.</p>';
 cart.forEach((item, i) => {
  sum += item.price * item.quantity; qty += item.quantity;
  const row = document.createElement('div');
  row.className = 'cartline';
  row.innerHTML = `<span>${item.name}
  <button class="remove" data-step="-1" data-index="${i}">−</button> ${item.quantity}
  <button class="remove" data-step="1" data-index="${i}">+</button></span>
  <span>Rs. ${(item.price * item.quantity).toLocaleString()}
  <button class="remove" data-index="${i}">×</button></span>`;
  cartBox.appendChild(row);
 });
 document.getElementById('total').textContent = 'Rs. ' + sum.toLocaleString();
 document.getElementById('count').textContent = qty + ' items';
}
if (cartBox) {
 document.querySelectorAll('.add').forEach(btn => btn.addEventListener('click', () => {
  const name = btn.dataset.name, price = Number(btn.dataset.price);
  const found = cart.find(x => x.name === name);
  if (found) found.quantity++;
  else cart.push({ name, price, quantity: 1 });
  updateCart();
 }));
 cartBox.addEventListener('click', e => {
  if (e.target.dataset.index !== undefined) {
   const i = Number(e.target.dataset.index), step = Number(e.target.dataset.step || 0);
   if (step) cart[i].quantity += step;
   if (!step || cart[i].quantity < 1) cart.splice(i, 1);
   updateCart();
  }
 });
 document.getElementById('placeorder').addEventListener('click', () => {
  if (!cart.length) { alert('Please add an item first.'); return; }
  alert('Your sample order has been prepared. This is a demonstration only.');
  cart = []; updateCart();
 });
}

// Date fields: no past dates
const today = new Date().toISOString().split('T')[0];
['resdate', 'eventdate'].forEach(id => {
 const el = document.getElementById(id);
 if (el) el.min = today;
});

// Reservation form
const resForm = document.getElementById('reservationform');
if (resForm) {
 resForm.addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('resmsg').textContent = 'Thank you, ' + document.getElementById('resname').value + '! Your sample reservation request has been submitted.';
  e.target.reset();
 });
}

// Contact form
const contactForm = document.getElementById('contactform');
if (contactForm) {
 contactForm.addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('contactmsg').textContent = 'Thank you! Your sample message has been submitted.';
  e.target.reset();
 });
}

// Event enquiry form
const eventForm = document.getElementById('eventform');
if (eventForm) {
 eventForm.addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('eventmsg').textContent = 'Thank you, ' + document.getElementById('eventname').value + '! Your sample event enquiry has been submitted.';
  e.target.reset();
 });
}

// FAQ accordion
document.querySelectorAll('.faq .question').forEach(q => q.addEventListener('click', () => {
 const faq = q.parentElement;
 faq.classList.toggle('open');
 q.querySelector('span').textContent = faq.classList.contains('open') ? '－' : '＋';
}));


document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function() {
        console.log("Opening: " + this.textContent);
    });
});
