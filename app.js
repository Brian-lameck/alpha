// Local Database Matrix (Enhanced to include a customized entry for the Motors category)
const products = [
    {
        id: 1,
        title: "AlphaBook Pro 14\" M3 Laptop - 512GB SSD Space Gray (Latest Model)",
        category: "electronics",
        price: 1249.99,
        type: "buy", 
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format&fit=crop&q=60",
        shipping: "Free Shipping"
    },
    {
        id: 2,
        title: "Vintage Mechanical Chronograph Wristwatch - Original Condition",
        category: "collectibles",
        price: 182.50,
        type: "bid", 
        bids: 14,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&auto=format&fit=crop&q=60",
        shipping: "$8.50 Shipping"
    },
    {
        id: 3,
        title: "Alpha Performance Carbon Fiber Formula Steering Wheel - Universal Fit",
        category: "motors",
        price: 489.00,
        type: "buy",
        image: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=500&auto=format&fit=crop&q=60",
        shipping: "$18.50 Tracked Shipping"
    },
    {
        id: 4,
        title: "Premium Retro Waxed Leather Bomber Jacket - Antique Brown",
        category: "fashion",
        price: 145.00,
        type: "buy",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&auto=format&fit=crop&q=60",
        shipping: "Free Shipping"
    },
    {
        id: 5,
        title: "Alpha Pods Max Wireless Noise-Cancelling Headphones - Silver Matrix",
        category: "electronics",
        price: 340.00,
        type: "bid",
        bids: 22,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60",
        shipping: "Free Shipping"
    },
    {
        id: 6,
        title: "Rare Holographic First Edition Sky-Dragon Card (PSA Grade 9 Mint)",
        category: "collectibles",
        price: 1450.00,
        type: "bid",
        bids: 41,
        image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500&auto=format&fit=crop&q=60",
        shipping: "$12.00 Insured Shipping"
    },
    {
        id: 7,
        title: "Minimalist Executive Professional Waterproof Backpack - Carbon Fit",
        category: "fashion",
        price: 65.00,
        type: "buy",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=60",
        shipping: "$4.99 Shipping"
    }
];

// Memory Metrics States
let cartCount = 0;
let lastBidProductId = null;

// Element Target Mapping Configurations
const marketplaceView = document.getElementById('marketplace-view');
const aboutView = document.getElementById('about-view');
const productsGrid = document.getElementById('products-grid');
const feedHeaderTitle = document.getElementById('feed-header-title');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const categorySelect = document.getElementById('category-select');
const cartCountEl = document.getElementById('cart-count');
const cartLinkEl = document.getElementById('cart-nav');
const logoBtn = document.getElementById('logo-btn');
const footerAbout = document.getElementById('footer-about');
const navLinksArray = document.querySelectorAll('#main-nav-links .nav-link');

// App Activation Trigger
function init() {
    renderProducts(products);
    setupEventListeners();
}

// Rendering Logic Engine
function renderProducts(productsList) {
    productsGrid.innerHTML = ''; 

    if(productsList.length === 0) {
        productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 40px 0; color: #777;">No assets found matching parameters.</p>`;
        return;
    }

    productsList.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        
        let statusHtml = '';
        let buttonHtml = '';
        let pricePulseClass = (product.id === lastBidProductId) ? 'pulse-glow' : '';

        if (product.type === 'bid') {
            statusHtml = `<div class="buying-type">Auction Listing</div>
                          <div class="product-meta">${product.bids} verified bids · ${product.shipping}</div>`;
            buttonHtml = `<button class="action-btn btn-bid" onclick="placeMockBid(${product.id})">Place Bid</button>`;
        } else {
            statusHtml = `<div class="buying-type">Buy It Now</div>
                          <div class="product-meta">${product.shipping}</div>`;
            buttonHtml = `<button class="action-btn btn-buy" onclick="addToCart()">Add to Cart</button>`;
        }

        card.innerHTML = `
            <div>
                <img src="${product.image}" alt="${product.title}" class="product-image">
                <h4 class="product-title"><a href="#" onclick="triggerAlert('Product Configuration Details')">${product.title}</a></h4>
                ${statusHtml}
            </div>
            <div>
                <div class="product-price ${pricePulseClass}">$${product.price.toFixed(2)}</div>
                ${buttonHtml}
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

// Interactivity Actions Methods
window.addToCart = function() {
    cartCount++;
    cartCountEl.textContent = cartCount;
    
    cartLinkEl.classList.remove('cart-animate');
    void cartLinkEl.offsetWidth; // Reflow reset system matrix to restart micro-animations
    cartLinkEl.classList.add('cart-animate');
};

window.placeMockBid = function(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        product.bids++;
        product.price += 5.00; 
        lastBidProductId = productId;
        
        // Instant visual update re-evaluation
        const currentCategory = document.querySelector('#main-nav-links .nav-link.active').getAttribute('data-target');
        executeFiltering(currentCategory, searchInput.value);
        
        setTimeout(() => { lastBidProductId = null; }, 800);
    }
};

window.triggerAlert = function(moduleName) {
    alert(`⚡ Alpha System Notification: The [${moduleName}] module interface simulator popped successfully.`);
};

// Global Central Filter Engine Logic Mapping System
function executeFiltering(categoryKey, searchString = "") {
    const query = searchString.toLowerCase().trim();
    
    const filtered = products.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(query);
        const matchesCategory = (categoryKey === 'all' || categoryKey === 'about') || product.category === categoryKey;
        return matchesSearch && matchesCategory;
    });

    // Handle internal display context titling arrays
    if (categoryKey === 'all') {
        feedHeaderTitle.textContent = "Trending Discoveries";
    } else {
        const titleFormatted = categoryKey.charAt(0).toUpperCase() + categoryKey.slice(1);
        feedHeaderTitle.textContent = `Trending Discoveries inside ${titleFormatted}`;
    }

    renderProducts(filtered);
}

// Master View Router Matrix System Handler
function showView(targetView) {
    // Update structural visibility arrays cleanly
    if (targetView === 'about') {
        marketplaceView.classList.remove('active');
        setTimeout(() => {
            marketplaceView.classList.add('hidden');
            aboutView.classList.remove('hidden');
            setTimeout(() => aboutView.classList.add('active'), 20);
        }, 150);
    } else {
        aboutView.classList.remove('active');
        setTimeout(() => {
            aboutView.classList.add('hidden');
            marketplaceView.classList.remove('hidden');
            setTimeout(() => marketplaceView.classList.add('active'), 20);
        }, 150);
    }

    // Sync visual active states natively along selectors
    navLinksArray.forEach(link => {
        if(link.getAttribute('data-target') === targetView) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Match top selection box matrix
    if(targetView !== 'about' && targetView !== 'all') {
        categorySelect.value = targetView;
    } else {
        categorySelect.value = 'all';
    }
}

function handleSearchInput() {
    const currentActiveView = document.querySelector('#main-nav-links .nav-link.active').getAttribute('data-target');
    let searchCategoryTarget = categorySelect.value;
    
    if(currentActiveView === 'about') {
        showView('all');
        searchCategoryTarget = 'all';
    }
    
    // Refresh navigational selection focus states seamlessly
    navLinksArray.forEach(link => {
        if(link.getAttribute('data-target') === searchCategoryTarget) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    executeFiltering(searchCategoryTarget, searchInput.value);
}

// Core Operations Event Routing Bindings
function setupEventListeners() {
    searchBtn.addEventListener('click', handleSearchInput);
    searchInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSearchInput(); });
    categorySelect.addEventListener('change', () => {
        showView(categorySelect.value);
        executeFiltering(categorySelect.value, searchInput.value);
    });

    // Dynamic Navigation Routing Iterations Mapping Engine
    navLinksArray.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('data-target');
            
            showView(target);
            executeFiltering(target, searchInput.value);
            
            if(target === 'about') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });

    logoBtn.addEventListener('click', () => { showView('all'); executeFiltering('all'); searchInput.value = ""; });
    footerAbout.addEventListener('click', (e) => { e.preventDefault(); showView('about'); });
}

init();