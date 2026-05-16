// Checkout Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    loadCartSummary();
    setupCheckoutForm();
});

// Load and display cart summary
function loadCartSummary() {
    const summaryContainer = document.getElementById('checkout-summary');
    if (!summaryContainer) return;
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    let subtotal = 0;
    let itemsHTML = '';
    
    cart.forEach(item => {
        const discountedPrice = getDiscountedPrice(item.price, item.discount);
        const itemTotal = discountedPrice * item.quantity;
        subtotal += itemTotal;
        
        itemsHTML += `
            <div class="summary-row">
                <span>${item.name} x${item.quantity}</span>
                <span>${formatPrice(itemTotal)}</span>
            </div>
        `;
    });
    
    const deliveryFee = subtotal > 500 ? 0 : 50;
    const discountAmount = Math.round(subtotal * 0.05);
    const total = subtotal - discountAmount + deliveryFee;
    
    summaryContainer.innerHTML = `
        <h3>Order Summary</h3>
        ${itemsHTML}
        <div class="summary-row" style="border-top: 2px solid #e0e0e0; padding-top: 12px; margin-top: 12px;">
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
        <div class="summary-row total" style="border-top: 2px solid #e0e0e0; padding-top: 12px; margin-top: 12px;">
            <span>Total Amount</span>
            <span>${formatPrice(total)}</span>
        </div>
    `;
}

// Setup checkout form
function setupCheckoutForm() {
    const form = document.getElementById('checkout-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        placeOrder();
    });
}

// Place order
function placeOrder() {
    const form = document.getElementById('checkout-form');
    if (!form) return;
    
    // Get form data
    const formData = new FormData(form);
    const orderData = {
        id: 'ORD-' + Date.now(),
        date: new Date().toLocaleDateString('en-IN'),
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        city: formData.get('city'),
        state: formData.get('state'),
        pincode: formData.get('pincode'),
        paymentMethod: formData.get('payment-method'),
        items: JSON.parse(localStorage.getItem('cart')) || [],
        status: 'Processing',
        total: calculateOrderTotal()
    };
    
    // Save order to history
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(orderData);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Clear cart
    localStorage.setItem('cart', JSON.stringify([]));
    updateCartCount();
    
    // Show confirmation and redirect
    showToast('Order placed successfully! Redirecting...', 'success');
    setTimeout(() => {
        window.location.href = 'orders.html';
    }, 2000);
}

// Calculate order total
function calculateOrderTotal() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    let subtotal = 0;
    
    cart.forEach(item => {
        const discountedPrice = getDiscountedPrice(item.price, item.discount);
        subtotal += discountedPrice * item.quantity;
    });
    
    const deliveryFee = subtotal > 500 ? 0 : 50;
    const discountAmount = Math.round(subtotal * 0.05);
    return subtotal - discountAmount + deliveryFee;
}
