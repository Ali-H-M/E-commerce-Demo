// Products array - from API
let productsList1 = [];
let productsList2 = [];

// Shopping cart array
let cart = [];

// Function to create HTML for a single product
function createProductHTML(product) {
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image-container"> 
                <img src="${product.image}" alt="${product.name}" />
            </div>

            <div class="product-title-container"> 
                <h3>${product.name}</h3>
            </div>

            <div class="product-description-container">
                <p class="description">${product.description}</p>
            </div>

            <div class="product-price-container">
                <p class="price">$${product.price.toFixed(2)}</p>
            </div>

            <div class="product-button-container">  
                <button onclick="addToCart('${product.id}')">Add to Cart</button>
            </div>

        </div>
    `;
}

// Function to render all products
function renderProducts() {
    const container = document.getElementById('product-container');
    
    // Combine products lists
    const allProducts = [...productsList1, ...productsList2];

    if (allProducts.length === 0) {
        container.innerHTML = '<div class="loading">No products available</div>';
        return;
    }

    // Create HTML for all products
    const productsHTML = allProducts.map(createProductHTML).join('');
    container.innerHTML = productsHTML;
}

function addToCart(productId) {
    // Search both lists using full string ID
    const product = [...productsList1, ...productsList2].find(p => p.id === productId);

    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }
        
        updateCartDisplay();
        showAddedToCartAnimation(productId);
    }
}


// Function to update cart count display
function updateCartDisplay() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartElement = document.getElementById('cart-count');
    if (cartElement) {
        cartElement.textContent = cartCount;
    }
}

// Function to show animation when item is added to cart
function showAddedToCartAnimation(productId) {
    const productCard = document.querySelector(`[data-product-id="${productId}"]`);
    if (productCard) {
        const button = productCard.querySelector('button');
        
        // Temporarily change button text
        const originalText = button.textContent;
        button.textContent = 'Added';
        button.style.background = '#28a745';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
        }, 1000);
    }
}

// Load products from FakeStore API
async function loadProductsFromAPI() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        const apiProducts = await response.json();
        
        // Map API data to our format
        productsList1 = apiProducts.map(product => ({
            id: `fake_${product.id}`,
            name: product.title,
            description: product.description.length > 100 ? 
                product.description.substring(0, 100) + '...' : 
                product.description,
            price: product.price,
            image: product.image
        }));
        
        renderProducts();
    } catch (error) {
        console.error('Error loading products from FakeStore:', error);
        const container = document.getElementById('product-container');
        if (container) {
            container.innerHTML = '<div class="loading">Error loading products. Please try again later.</div>';
        }
    }
}

// Load products from DummyJSON API 
async function loadFromDummyJSON() {
    try {
        const response = await fetch('https://dummyjson.com/products');
        const data = await response.json();
        
        productsList2 = data.products.map(product => ({
            id: `dummy_${product.id}`,
            name: product.title,
            description: product.description,
            price: product.price,
            image: product.thumbnail
        }));
        
        renderProducts();
    } catch (error) {
        console.error('Error loading products from DummyJSON:', error);
        const container = document.getElementById('product-container');
        if (container) {
            container.innerHTML = '<div class="loading">Error loading products. Please try again later.</div>';
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadProductsFromAPI(); // FakeStore API
    loadFromDummyJSON();   // DummyJSON API
});
