// The shopping cart: an array of item objects
let cart = [];

// Update the visual display of the cart
function updateCart() {
  const cartEl = document.getElementById('cart');
  const msg = document.getElementById('message');
  const totalEl = document.getElementById('total');

  // Reset the display
  cartEl.innerHTML = '';
  msg.textContent = '';

  // If cart is empty, show a message
  if (cart.length === 0) {
    msg.textContent = 'The shopping cart is empty.';
    totalEl.textContent = 'Total: 0 kr';
    return;
  }

  let total = 0;

  // Loop through all items and display them
  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    let div = document.createElement('div');
    div.className = 'item';

    div.innerHTML = `
            <span>${item.name} – ${item.price} kr × ${item.quantity}</span>
            <span class="item-controls">
                <button onclick="increase(${index})">+</button>
                <button onclick="decrease(${index})">-</button>
            </span>
        `;

    cartEl.appendChild(div);
  });

  // Display total price
  totalEl.textContent = 'Total: ' + total + ' kr';
}

// Add a new item to the cart
function addItem() {
  const name = document.getElementById('itemName').value.trim();
  const price = parseFloat(document.getElementById('itemPrice').value);

  // Validate input
  if (!name || isNaN(price) || price <= 0) {
    showError('You must enter a valid name and price.');
    return;
  }

  cart.push({
    name: name,
    price: price,
    quantity: 1,
  });

  document.getElementById('itemName').value = '';
  document.getElementById('itemPrice').value = '';

  updateCart();
}

// Increase item quantity
function increase(index) {
  cart[index].quantity++;
  updateCart();
}

// Decrease item quantity (remove if 0)
function decrease(index) {
  cart[index].quantity--;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  updateCart();
}

// Clear the entire cart
function clearCart() {
  cart = [];
  updateCart();
}

// Show error messages
function showError(msg) {
  document.getElementById('message').textContent = msg;
}
