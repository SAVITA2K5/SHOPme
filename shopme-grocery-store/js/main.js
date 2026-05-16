// ShopMe - Main JavaScript File

// Shared product database
const products = [
    { id: 1, name: 'Organic Tomato', price: 45, discount: 10, category: 'Vegetables', emoji: '🍅', brand: 'Fresh Farms' },
    { id: 2, name: 'Brown Onions', price: 35, discount: 15, category: 'Vegetables', emoji: '🧅', brand: 'Green Valley' },
    { id: 3, name: 'Bell Peppers', price: 65, discount: 20, category: 'Vegetables', emoji: '🫑', brand: 'Fresh Farms' },
    { id: 4, name: 'Banana Bunch', price: 40, discount: 8, category: 'Fruits', emoji: '🍌', brand: 'Tropical Fresh' },
    { id: 5, name: 'Red Apples', price: 90, discount: 12, category: 'Fruits', emoji: '🍎', brand: 'Hill Orchards' },
    { id: 6, name: 'Oranges', price: 55, discount: 10, category: 'Fruits', emoji: '🍊', brand: 'Citrus Plus' },
    { id: 7, name: 'Milk (1L)', price: 60, discount: 5, category: 'Dairy', emoji: '🥛', brand: 'DairyFresh' },
    { id: 8, name: 'Cheddar Cheese', price: 240, discount: 15, category: 'Dairy', emoji: '🧀', brand: 'Cheese Kingdom' },
    { id: 9, name: 'Yogurt Cup', price: 30, discount: 10, category: 'Dairy', emoji: '🥄', brand: 'DairyFresh' },
    { id: 10, name: 'Bread Loaf', price: 50, discount: 8, category: 'Bakery', emoji: '🍞', brand: 'Bake House' },
    { id: 11, name: 'Butter', price: 150, discount: 12, category: 'Dairy', emoji: '🧈', brand: 'DairyFresh' },
    { id: 12, name: 'Carrots', price: 40, discount: 12, category: 'Vegetables', emoji: '🥕', brand: 'Fresh Farms' },
    { id: 13, name: 'Spinach Bundle', price: 25, discount: 15, category: 'Vegetables', emoji: '🥬', brand: 'Leafy Greens' },
    { id: 14, name: 'Broccoli', price: 60, discount: 18, category: 'Vegetables', emoji: '🥦', brand: 'Green Valley' },
    { id: 15, name: 'Cucumbers', price: 30, discount: 10, category: 'Vegetables', emoji: '🥒', brand: 'Fresh Farms' },
    { id: 16, name: 'Strawberries', price: 120, discount: 20, category: 'Fruits', emoji: '🍓', brand: 'Berry Farms' },
    { id: 17, name: 'Blueberries', price: 180, discount: 15, category: 'Fruits', emoji: '🫐', brand: 'Berry Farms' },
    { id: 18, name: 'Grapes Bundle', price: 85, discount: 10, category: 'Fruits', emoji: '🍇', brand: 'Vineyard Fresh' },
    { id: 19, name: 'Almonds (500g)', price: 350, discount: 18, category: 'Dry Fruits', emoji: '🌰', brand: 'Nutty Best' },
    { id: 20, name: 'Cashews (500g)', price: 450, discount: 12, category: 'Dry Fruits', emoji: '🥜', brand: 'Nutty Best' },
    { id: 21, name: 'Rice (5kg)', price: 250, discount: 8, category: 'Grains', emoji: '🍚', brand: 'Golden Grain' },
    { id: 22, name: 'Pasta Box', price: 40, discount: 5, category: 'Grains', emoji: '🍝', brand: 'Pasta King' },
];

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', updateCartCount);

// Update cart count badge
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cart-count');
    if (badge) {
        badge.textContent = totalItems > 0 ? totalItems : '0';
    }
}

// Show toast notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Format price with rupee symbol
function formatPrice(price) {
    return '₹' + price.toFixed(2);
}

// Calculate discounted price
function getDiscountedPrice(price, discount) {
    return Math.round(price * (1 - discount / 100));
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            discount: product.discount,
            emoji: product.emoji,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast(`${product.name} added to cart!`);
}

// Add multiple products to cart (for recipes)
function addMultipleToCart(productIds) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    productIds.forEach(productId => {
        const product = products.find(p => p.id === productId);
        if (product) {
            const existingItem = cart.find(item => item.id === productId);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    discount: product.discount,
                    emoji: product.emoji,
                    quantity: 1
                });
            }
        }
    });
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast('Recipe package added to cart!');
}

// Toggle wishlist
function toggleWishlist(productId) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const index = wishlist.indexOf(productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
    } else {
        wishlist.push(productId);
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistButtons();
}

// Update wishlist button states
function updateWishlistButtons() {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        const productId = parseInt(btn.dataset.productId);
        if (wishlist.includes(productId)) {
            btn.classList.add('active');
            btn.textContent = '❤️ Wishlisted';
        } else {
            btn.classList.remove('active');
            btn.textContent = '🤍 Wishlist';
        }
    });
}

// Dark mode toggle (bonus feature)
function toggleDarkMode() {
    const root = document.documentElement;
    const isDark = root.getAttribute('data-theme') === 'dark';
    
    if (isDark) {
        root.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    } else {
        root.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
}

// Load saved theme
function loadTheme() {
    const theme = localStorage.getItem('theme') || 'light';
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
}

loadTheme();
