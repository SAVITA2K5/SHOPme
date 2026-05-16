// Products Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    setupFilters();
    updateWishlistButtons();
});

// Render products to the grid
function renderProducts(productsToDisplay) {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    if (productsToDisplay.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No products found.</p>';
        return;
    }
    
    productsToDisplay.forEach(product => {
        const discountedPrice = getDiscountedPrice(product.price, product.discount);
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">
                    <span class="current-price">${formatPrice(discountedPrice)}</span>
                    <span class="original-price">${formatPrice(product.price)}</span>
                    <span class="discount-badge">${product.discount}% OFF</span>
                </div>
                <div style="font-size: 12px; color: #666; margin-bottom: 10px;">${product.brand}</div>
                <div class="product-actions">
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                    <button class="wishlist-btn" data-product-id="${product.id}" onclick="toggleWishlist(${product.id}); event.target.parentElement.querySelector('.wishlist-btn').classList.toggle('active')">🤍 Wishlist</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
    
    updateWishlistButtons();
}

// Setup filter functionality
function setupFilters() {
    const categoryFilter = document.getElementById('category-filter');
    const priceRangeFilter = document.getElementById('price-range');
    const brandFilter = document.getElementById('brand-filter');
    const searchInput = document.getElementById('search-products');
    
    const applyFilters = () => {
        const selectedCategory = categoryFilter?.value || 'all';
        const maxPrice = parseInt(priceRangeFilter?.value || '500');
        const selectedBrand = brandFilter?.value || 'all';
        const searchTerm = searchInput?.value.toLowerCase() || '';
        
        let filtered = products.filter(product => {
            const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
            const matchesPrice = product.price <= maxPrice;
            const matchesBrand = selectedBrand === 'all' || product.brand === selectedBrand;
            const matchesSearch = product.name.toLowerCase().includes(searchTerm);
            
            return matchesCategory && matchesPrice && matchesBrand && matchesSearch;
        });
        
        renderProducts(filtered);
    };
    
    categoryFilter?.addEventListener('change', applyFilters);
    priceRangeFilter?.addEventListener('input', applyFilters);
    brandFilter?.addEventListener('change', applyFilters);
    searchInput?.addEventListener('input', applyFilters);
}

// Get unique categories from products
function getCategories() {
    return [...new Set(products.map(p => p.category))].sort();
}

// Get unique brands from products
function getBrands() {
    return [...new Set(products.map(p => p.brand))].sort();
}
