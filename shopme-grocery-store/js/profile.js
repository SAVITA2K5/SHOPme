// Profile Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    loadProfile();
    setupProfileMenu();
});

// Load and display profile
function loadProfile() {
    // Load saved profile data
    const profile = JSON.parse(localStorage.getItem('profile')) || {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+91 98765 43210',
        addresses: [
            '123 Main Street, New York, NY 10001',
            '456 Oak Avenue, Los Angeles, CA 90001'
        ]
    };
    
    // Display name in sidebar
    const nameElement = document.querySelector('.profile-name');
    if (nameElement) nameElement.textContent = profile.name;
    
    // Display profile info in content
    const contentSection = document.querySelector('.profile-content');
    if (contentSection) {
        contentSection.innerHTML = `
            <div class="profile-section">
                <h3>Personal Information</h3>
                <div class="profile-info-row">
                    <span class="profile-info-label">Name:</span>
                    <span class="profile-info-value">${profile.name}</span>
                </div>
                <div class="profile-info-row">
                    <span class="profile-info-label">Email:</span>
                    <span class="profile-info-value">${profile.email}</span>
                </div>
                <div class="profile-info-row">
                    <span class="profile-info-label">Phone:</span>
                    <span class="profile-info-value">${profile.phone}</span>
                </div>
            </div>
            
            <div class="profile-section">
                <h3>Saved Addresses</h3>
                ${profile.addresses.map((addr, idx) => `
                    <div class="profile-info-row">
                        <span class="profile-info-label">Address ${idx + 1}:</span>
                        <span class="profile-info-value">${addr}</span>
                    </div>
                `).join('')}
            </div>
            
            <div class="profile-section">
                <h3>Account Stats</h3>
                <div class="profile-info-row">
                    <span class="profile-info-label">Total Orders:</span>
                    <span class="profile-info-value">${(JSON.parse(localStorage.getItem('orders')) || []).length}</span>
                </div>
                <div class="profile-info-row">
                    <span class="profile-info-label">Wishlist Items:</span>
                    <span class="profile-info-value">${(JSON.parse(localStorage.getItem('wishlist')) || []).length}</span>
                </div>
                <div class="profile-info-row">
                    <span class="profile-info-label">Member Since:</span>
                    <span class="profile-info-value">Jan 2024</span>
                </div>
            </div>
        `;
    }
}

// Setup profile menu navigation
function setupProfileMenu() {
    const menuItems = document.querySelectorAll('.profile-menu a');
    
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            if (item.textContent.includes('Logout')) {
                e.preventDefault();
                handleLogout();
            }
        });
    });
}

// Handle logout
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('profile');
        showToast('Logged out successfully!');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }
}
