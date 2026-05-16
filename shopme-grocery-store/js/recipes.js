// Recipes Page JavaScript

const recipes = [
    {
        id: 1,
        name: 'Vegetable Pizza Combo',
        cookTime: '30 mins',
        difficulty: 'Medium',
        emoji: '🍕',
        products: [3, 14, 2, 1] // Bell Peppers, Broccoli, Onions, Tomato
    },
    {
        id: 2,
        name: 'Fresh Salad Mix',
        cookTime: '10 mins',
        difficulty: 'Easy',
        emoji: '🥗',
        products: [12, 13, 15, 5] // Carrots, Spinach, Cucumbers, Apples
    },
    {
        id: 3,
        name: 'Tropical Smoothie',
        cookTime: '5 mins',
        difficulty: 'Easy',
        emoji: '🍓',
        products: [4, 16, 17, 7] // Banana, Strawberries, Blueberries, Milk
    },
    {
        id: 4,
        name: 'Pasta Alfredo',
        cookTime: '25 mins',
        difficulty: 'Medium',
        emoji: '🍝',
        products: [22, 8, 7, 11] // Pasta, Cheese, Milk, Butter
    },
    {
        id: 5,
        name: 'Healthy Toast',
        cookTime: '10 mins',
        difficulty: 'Easy',
        emoji: '🍞',
        products: [10, 11, 8] // Bread, Butter, Cheese
    },
    {
        id: 6,
        name: 'Mixed Nuts Bowl',
        cookTime: '0 mins',
        difficulty: 'Easy',
        emoji: '🥣',
        products: [19, 20, 17] // Almonds, Cashews, Blueberries
    }
];

document.addEventListener('DOMContentLoaded', () => {
    renderRecipes();
});

// Render recipe cards
function renderRecipes() {
    const grid = document.getElementById('recipes-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    recipes.forEach(recipe => {
        const ingredients = getRecipeIngredients(recipe.products);
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.innerHTML = `
            <div class="recipe-image">${recipe.emoji}</div>
            <div class="recipe-info">
                <div class="recipe-name">${recipe.name}</div>
                <div class="recipe-meta">
                    <span>⏱️ ${recipe.cookTime}</span>
                    <span>📊 ${recipe.difficulty}</span>
                </div>
                <div class="recipe-ingredients">
                    <h4>Ingredients:</h4>
                    <ul>
                        ${ingredients.map(ing => `<li>${ing}</li>`).join('')}
                    </ul>
                </div>
                <button class="btn btn-secondary" style="width: 100%;" onclick="addRecipeToCart(${JSON.stringify(recipe.products)})">
                    👉 Add Recipe Package
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Get recipe ingredients
function getRecipeIngredients(productIds) {
    return productIds.map(id => {
        const product = products.find(p => p.id === id);
        return product ? product.name : '';
    }).filter(name => name);
}

// Add entire recipe to cart
function addRecipeToCart(productIds) {
    addMultipleToCart(productIds);
}
