// Cart Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    setupCartListeners();
});

// Render cart items
function renderCart() {
    const cartContainer = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');
    
    if (!cartContainer) return;
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">🛒</div>
                <h3>Your cart is empty</h3>
                <p>Add some fresh groceries to get started!</p>
                <a href="products.html" class="btn btn-secondary" style="margin-top: 20px;">Continue Shopping</a>
            </div>
        `;
        if (cartSummary) {
            cartSummary.innerHTML = `
                <h3>Cart Summary</h3>
                <div style="text-align: center; padding: 40px 0; color: #999;">
                    No items in cart
                </div>
            `;
        }
        return;
    }
    
    cartContainer.innerHTML = '';
    let subtotal = 0;
    
    cart.forEach(item => {
        const discountedPrice = getDiscountedPrice(item.price, item.discount);
        const itemTotal = discountedPrice * item.quantity;
        subtotal += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">${item.emoji}</div>
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p>${item.discount}% OFF</p>
                <div class="quantity-control">
                    <button onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <div class="cart-item-price">
                <div class="price">${formatPrice(itemTotal)}</div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
        cartContainer.appendChild(cartItem);
    });
    
    // Update summary
    if (cartSummary) {
        const deliveryFee = subtotal > 500 ? 0 : 50;
        const discountAmount = Math.round(subtotal * 0.05); // 5% discount
        const total = subtotal - discountAmount + deliveryFee;
        
        cartSummary.innerHTML = `
            <h3>Cart Summary</h3>
            <div class="summary-row">
                <span>Subtotal</span>
                <span>${formatPrice(subtotal)}</span>
            </div>
            <div class="summary-row">
                <span>Discount (5%)</span>
                <span>-${formatPrice(discountAmount)}</span>
            </div>
            <div class="summary-row">
                <span>Delivery Fee</span>
                <span>${deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}</span>
            </div>
            <div class="summary-row total">
                <span>Total</span>
                <span>${formatPrice(total)}</span>
            </div>
            <a href="checkout.html" class="btn btn-secondary checkout-btn">Proceed to Checkout</a>
        `;
    }
}

// Update quantity
function updateQuantity(productId, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(p => p.id === productId);
    
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(p => p.id !== productId);
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        renderCart();
    }
}

// Remove from cart
function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
    showToast('Item removed from cart');
}

// Setup cart event listeners
function setupCartListeners() {
    const continueBtn = document.querySelector('.continue-shopping-btn');
    if (continueBtn) {
        continueBtn.addEventListener('click', () => {
            window.location.href = 'products.html';
        });
    }
}
