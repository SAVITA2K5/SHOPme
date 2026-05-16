// Orders Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    renderOrders();
});

// Render orders
function renderOrders() {
    const container = document.getElementById('orders-container');
    if (!container) return;
    
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    
    if (orders.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 60px 20px;">
                <div style="font-size: 80px; margin-bottom: 20px;">📦</div>
                <h3>No orders yet</h3>
                <p style="color: #999; margin-bottom: 20px;">Start shopping to place your first order!</p>
                <a href="products.html" class="btn btn-secondary">Shop Now</a>
            </div>
        `;
        return;
    }
    
    container.innerHTML = '';
    
    // Display orders in reverse order (newest first)
    orders.reverse().forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card';
        
        const itemsHTML = order.items.map(item => `
            <div class="order-item">
                <span>${item.name} x${item.quantity}</span>
                <span>${formatPrice(getDiscountedPrice(item.price, item.discount) * item.quantity)}</span>
            </div>
        `).join('');
        
        const statusClass = order.status === 'Delivered' ? 'status-delivered' : 'status-processing';
        
        orderCard.innerHTML = `
            <div class="order-header">
                <div>
                    <div class="order-id">Order ID: ${order.id}</div>
                    <div style="font-size: 13px; color: #999; margin-top: 5px;">${order.date}</div>
                </div>
                <span class="order-status ${statusClass}">${order.status}</span>
            </div>
            <div class="order-items">
                ${itemsHTML}
            </div>
            <div class="order-total">
                Total: ${formatPrice(order.total)}
            </div>
            <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #e0e0e0; font-size: 13px; color: #666;">
                <div><strong>Delivery Address:</strong> ${order.address}, ${order.city}, ${order.state} - ${order.pincode}</div>
                <div style="margin-top: 10px;"><strong>Payment:</strong> ${order.paymentMethod}</div>
            </div>
        `;
        container.appendChild(orderCard);
    });
}
