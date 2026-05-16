// Wishlist Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    renderWishlist();
});

// Render wishlist items
function renderWishlist() {
    const grid = document.getElementById('wishlist-grid');
    if (!grid) return;
    
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const wishlistProducts = products.filter(p => wishlist.includes(p.id));
    
    if (wishlistProducts.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                <div style="font-size: 80px; margin-bottom: 20px;">🤍</div>
                <h3>Your wishlist is empty</h3>
                <p style="color: #999; margin-bottom: 20px;">Start adding items to your wishlist!</p>
                <a href="products.html" class="btn btn-secondary">Browse Products</a>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = '';
    
    wishlistProducts.forEach(product => {
        const discountedPrice = getDiscountedPrice(product.price, product.discount);
        const card = document.createElement('div');
        card.className = 'wishlist-card';
        card.innerHTML = `
            <div class="wishlist-card-image">${product.emoji}</div>
            <div class="wishlist-card-info">
                <div class="wishlist-card-name">${product.name}</div>
                <div class="wishlist-card-price">${formatPrice(discountedPrice)}</div>
                <div class="wishlist-card-actions">
                    <button class="move-to-cart" onclick="addToCart(${product.id}); removeFromWishlist(${product.id})">Add to Cart</button>
                    <button class="remove-wishlist" onclick="removeFromWishlist(${product.id})">Remove</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Remove from wishlist
function removeFromWishlist(productId) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    wishlist = wishlist.filter(id => id !== productId);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    renderWishlist();
    showToast('Item removed from wishlist');
}
