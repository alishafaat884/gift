// Application State
const AppState = {
    currentUser: null,
    currentSeller: null,
    isAdmin: false,
    cart: [],
    products: [],
    sellers: [],
    orders: [],
    currentFilters: {},
    currentSort: 'name'
};

// Sample Data
const SAMPLE_DATA = {
    products: [
        {
            id: 1,
            name: "Personalized Photo Frame",
            price: 899,
            category: "home_decor",
            relationship: "lover",
            age_group: "18+",
            occasion: "anniversary",
            seller: "Craft Corner",
            rating: 4.8,
            image: "🖼️",
            description: "Beautiful wooden photo frame with custom engraving",
            stock: 15,
            status: "approved"
        },
        {
            id: 2,
            name: "Chocolate Gift Box",
            price: 1299,
            category: "food",
            relationship: "friend",
            age_group: "18+",
            occasion: "birthday",
            seller: "Sweet Delights",
            rating: 4.6,
            image: "🍫",
            description: "Premium assorted chocolates in elegant packaging",
            stock: 25,
            status: "approved"
        },
        {
            id: 3,
            name: "Kids Building Blocks Set",
            price: 799,
            category: "toys",
            relationship: "family",
            age_group: "5-8",
            occasion: "birthday",
            seller: "Toy World",
            rating: 4.9,
            image: "🧱",
            description: "Educational building blocks for creative play",
            stock: 30,
            status: "approved"
        },
        {
            id: 4,
            name: "Scented Candle Set",
            price: 699,
            category: "home_decor",
            relationship: "colleague",
            age_group: "18+",
            occasion: "festival",
            seller: "Aroma Haven",
            rating: 4.5,
            image: "🕯️",
            description: "Relaxing lavender and vanilla scented candles",
            stock: 20,
            status: "approved"
        },
        {
            id: 5,
            name: "Smartwatch for Kids",
            price: 2499,
            category: "electronics",
            relationship: "family",
            age_group: "9-12",
            occasion: "birthday",
            seller: "Tech Gadgets",
            rating: 4.7,
            image: "⌚",
            description: "GPS tracking and games for kids safety and fun",
            stock: 12,
            status: "approved"
        },
        {
            id: 6,
            name: "Handcrafted Jewelry Box",
            price: 1599,
            category: "accessories",
            relationship: "lover",
            age_group: "18+",
            occasion: "valentine",
            seller: "Artisan Crafts",
            rating: 4.9,
            image: "💎",
            description: "Elegant wooden jewelry box with velvet interior",
            stock: 8,
            status: "approved"
        },
        {
            id: 7,
            name: "Baby Soft Toy Bundle",
            price: 999,
            category: "toys",
            relationship: "family",
            age_group: "0-4",
            occasion: "birthday",
            seller: "Little Angels",
            rating: 4.8,
            image: "🧸",
            description: "Soft and safe toys for babies and toddlers",
            stock: 18,
            status: "approved"
        },
        {
            id: 8,
            name: "Coffee Mug with Message",
            price: 349,
            category: "home_decor",
            relationship: "colleague",
            age_group: "18+",
            occasion: "birthday",
            seller: "Mug Magic",
            rating: 4.4,
            image: "☕",
            description: "Ceramic mug with inspirational quotes",
            stock: 50,
            status: "approved"
        }
    ],
    sellers: [
        {
            id: 1,
            name: "Craft Corner",
            email: "contact@craftcorner.com",
            rating: 4.8,
            products: 12,
            status: "approved",
            revenue: 15000
        },
        {
            id: 2,
            name: "Sweet Delights",
            email: "orders@sweetdelights.com", 
            rating: 4.6,
            products: 8,
            status: "approved",
            revenue: 9500
        },
        {
            id: 3,
            name: "Toy World",
            email: "info@toyworld.in",
            rating: 4.9,
            products: 15,
            status: "approved",
            revenue: 22000
        },
        {
            id: 4,
            name: "Pending Seller",
            email: "test@example.com",
            rating: 0,
            products: 0,
            status: "pending",
            revenue: 0
        }
    ],
    orders: [
        {
            id: "ORD001",
            customer: "Rahul Sharma",
            items: [{"name": "Personalized Photo Frame", "price": 899, "qty": 1, "id": 1}],
            total: 949,
            status: "shipped",
            date: "2024-01-15",
            seller: "Craft Corner"
        },
        {
            id: "ORD002", 
            customer: "Priya Singh",
            items: [{"name": "Chocolate Gift Box", "price": 1299, "qty": 2, "id": 2}],
            total: 2648,
            status: "processing",
            date: "2024-01-16",
            seller: "Sweet Delights"
        }
    ]
};

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Initializing GiftHub App...');
    initializeApp();
});

function initializeApp() {
    // Initialize app state with sample data
    AppState.products = [...SAMPLE_DATA.products];
    AppState.sellers = [...SAMPLE_DATA.sellers];
    AppState.orders = [...SAMPLE_DATA.orders];
    
    // Load cart from localStorage if available
    try {
        const savedCart = localStorage.getItem('gifthub_cart');
        if (savedCart) {
            AppState.cart = JSON.parse(savedCart);
        }
    } catch (error) {
        console.warn('Could not load cart:', error);
        AppState.cart = [];
    }
    
    // Set up all event listeners
    setupAllEventListeners();
    
    // Initialize the UI
    renderFeaturedProducts();
    renderAllProducts();
    updateCartDisplay();
    
    // Show home page by default
    showPage('home');
    
    console.log('GiftHub App initialized successfully!');
}

function setupAllEventListeners() {
    console.log('Setting up event listeners...');
    
    // Main navigation handlers
    setupMainNavigation();
    
    // Category filter handlers
    setupCategoryFilters();
    
    // Search functionality
    setupSearchFunctionality();
    
    // Mobile menu
    setupMobileMenu();
    
    // Form handlers
    setupFormHandlers();
    
    // Filter and sort handlers
    setupFilterHandlers();
    
    // Dashboard tabs
    setupDashboardTabs();
    
    // Checkout handler
    setupCheckoutHandler();
    
    console.log('All event listeners set up successfully');
}

function setupMainNavigation() {
    // Handle all navigation buttons
    const navButtons = document.querySelectorAll('[data-page]');
    navButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const targetPage = this.getAttribute('data-page');
            console.log('Navigation clicked:', targetPage);
            showPage(targetPage);
        });
    });
}

function setupCategoryFilters() {
    // Handle category card clicks
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            const filterType = this.getAttribute('data-filter');
            const filterValue = this.getAttribute('data-value');
            console.log('Category filter clicked:', filterType, filterValue);
            
            // Apply the filter
            AppState.currentFilters = { [filterType]: filterValue };
            
            // Navigate to products page
            showPage('products');
            renderAllProducts();
            
            // Update page title
            updateProductsPageTitle(filterType, filterValue);
        });
    });
}

function setupSearchFunctionality() {
    const searchInput = document.getElementById('search-input');
    const searchButton = document.querySelector('.search-btn');
    
    if (searchButton) {
        searchButton.addEventListener('click', function(e) {
            e.preventDefault();
            performSearch();
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                performSearch();
            }
        });
        
        // Ensure input is working
        searchInput.addEventListener('input', function(e) {
            console.log('Search input:', e.target.value);
        });
    }
}

function setupMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');
    
    if (mobileMenuBtn && mobileNav) {
        mobileMenuBtn.addEventListener('click', function(e) {
            e.preventDefault();
            mobileNav.classList.toggle('hidden');
            console.log('Mobile menu toggled');
        });
    }
}

function setupFormHandlers() {
    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            AppState.currentUser = { email, name: 'User' };
            alert('Logged in successfully!');
            showPage('home');
        });
    }
    
    // Seller login form
    const sellerLoginForm = document.getElementById('seller-login-form');
    if (sellerLoginForm) {
        sellerLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            const seller = AppState.sellers.find(s => s.email === email);
            if (seller && seller.status === 'approved') {
                AppState.currentSeller = seller;
                showPage('seller-dashboard');
                renderSellerDashboard();
                alert(`Welcome ${seller.name}!`);
            } else {
                alert('Seller not found or not approved!');
            }
        });
    }
    
    // Admin login form
    const adminLoginForm = document.getElementById('admin-login-form');
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            const password = this.querySelector('input[type="password"]').value;
            if (email === 'admin@gifthub.com' && password === 'admin123') {
                AppState.isAdmin = true;
                showPage('admin-dashboard');
                renderAdminDashboard();
                alert('Admin login successful!');
            } else {
                alert('Invalid admin credentials!');
            }
        });
    }
    
    // Add product form
    const addProductForm = document.getElementById('add-product-form');
    if (addProductForm) {
        addProductForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addNewProduct(this);
        });
    }
    
    // Checkout form
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            processOrder(this);
        });
    }
}

function setupFilterHandlers() {
    const priceFilter = document.getElementById('price-filter');
    const categoryFilter = document.getElementById('category-filter');
    const sortFilter = document.getElementById('sort-filter');
    
    if (priceFilter) {
        priceFilter.addEventListener('change', applyFilters);
    }
    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyFilters);
    }
    if (sortFilter) {
        sortFilter.addEventListener('change', applySorting);
    }
}

function setupDashboardTabs() {
    document.addEventListener('click', function(e) {
        const tabBtn = e.target.closest('.tab-btn');
        if (tabBtn) {
            e.preventDefault();
            const tabId = tabBtn.getAttribute('data-tab');
            if (tabId) {
                showTab(tabId);
            }
        }
    });
}

function setupCheckoutHandler() {
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (AppState.cart.length === 0) {
                alert('Your cart is empty! Add some products first.');
                return;
            }
            showPage('checkout');
            updateCheckoutUI();
        });
    }
}

function showPage(pageId) {
    console.log('Showing page:', pageId);
    
    // Hide all pages
    const allPages = document.querySelectorAll('.page');
    allPages.forEach(page => {
        page.classList.remove('active');
        page.classList.add('hidden');
    });
    
    // Show target page
    const targetPage = document.getElementById(pageId + '-page');
    if (targetPage) {
        targetPage.classList.remove('hidden');
        targetPage.classList.add('active');
        console.log('Successfully shown page:', pageId);
    } else {
        console.error('Page not found:', pageId + '-page');
        return;
    }
    
    // Hide mobile nav
    const mobileNav = document.querySelector('.mobile-nav');
    if (mobileNav) {
        mobileNav.classList.add('hidden');
    }
    
    // Page-specific initialization
    switch(pageId) {
        case 'products':
            renderAllProducts();
            break;
        case 'cart':
            renderCartItems();
            break;
        case 'seller-dashboard':
            if (AppState.currentSeller) {
                renderSellerDashboard();
            }
            break;
        case 'admin-dashboard':
            if (AppState.isAdmin) {
                renderAdminDashboard();
            }
            break;
    }
}

function showTab(tabId) {
    console.log('Showing tab:', tabId);
    
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    const activeBtn = document.querySelector(`[data-tab="${tabId}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
    
    // Update tab content
    document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.remove('active');
        pane.classList.add('hidden');
    });
    
    const targetPane = document.getElementById(tabId + '-tab');
    if (targetPane) {
        targetPane.classList.remove('hidden');
        targetPane.classList.add('active');
    }
    
    // Tab-specific actions
    switch(tabId) {
        case 'products':
            renderSellerProducts();
            break;
        case 'orders':
            renderSellerOrders();
            break;
        case 'sellers':
            renderAdminSellers();
            break;
        case 'products-approval':
            renderProductApprovals();
            break;
        case 'all-orders':
            renderAdminOrders();
            break;
    }
}

function performSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;
    
    const query = searchInput.value.toLowerCase().trim();
    console.log('Performing search for:', query);
    
    if (!query) {
        alert('Please enter a search term');
        return;
    }
    
    // Set search filter
    AppState.currentFilters = { search: query };
    
    // Navigate to products page
    showPage('products');
    renderAllProducts();
    
    // Update page title
    const productsTitle = document.getElementById('products-title');
    if (productsTitle) {
        productsTitle.textContent = `Search Results for "${query}"`;
    }
}

function updateProductsPageTitle(filterType, filterValue) {
    const titles = {
        relationship: `Gifts for ${filterValue.charAt(0).toUpperCase() + filterValue.slice(1)}`,
        age_group: `Gifts for ${filterValue}`,
        occasion: `${filterValue.charAt(0).toUpperCase() + filterValue.slice(1)} Gifts`
    };
    
    const productsTitle = document.getElementById('products-title');
    if (productsTitle) {
        productsTitle.textContent = titles[filterType] || 'Filtered Products';
    }
}

function applyFilters() {
    const priceFilter = document.getElementById('price-filter');
    const categoryFilter = document.getElementById('category-filter');
    
    AppState.currentFilters = {};
    
    if (priceFilter && priceFilter.value) {
        AppState.currentFilters.price = priceFilter.value;
    }
    if (categoryFilter && categoryFilter.value) {
        AppState.currentFilters.category = categoryFilter.value;
    }
    
    renderAllProducts();
}

function applySorting() {
    const sortFilter = document.getElementById('sort-filter');
    if (sortFilter) {
        AppState.currentSort = sortFilter.value || 'name';
        renderAllProducts();
    }
}

function getFilteredProducts() {
    let products = AppState.products.filter(p => p.status === 'approved');
    
    // Apply filters
    Object.entries(AppState.currentFilters).forEach(([key, value]) => {
        switch(key) {
            case 'search':
                products = products.filter(p => 
                    p.name.toLowerCase().includes(value) ||
                    p.description.toLowerCase().includes(value) ||
                    p.seller.toLowerCase().includes(value)
                );
                break;
            case 'price':
                if (value === '0-500') {
                    products = products.filter(p => p.price <= 500);
                } else if (value === '500-1000') {
                    products = products.filter(p => p.price > 500 && p.price <= 1000);
                } else if (value === '1000-2000') {
                    products = products.filter(p => p.price > 1000 && p.price <= 2000);
                } else if (value === '2000+') {
                    products = products.filter(p => p.price > 2000);
                }
                break;
            case 'category':
                products = products.filter(p => p.category === value);
                break;
            default:
                products = products.filter(p => p[key] === value);
        }
    });
    
    // Apply sorting
    switch(AppState.currentSort) {
        case 'price-low':
            products.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            products.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            products.sort((a, b) => b.rating - a.rating);
            break;
        default:
            products.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    return products;
}

function renderFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;
    
    const featuredProducts = AppState.products.filter(p => p.status === 'approved').slice(0, 4);
    container.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
}

function renderAllProducts() {
    const container = document.getElementById('all-products');
    if (!container) return;
    
    const products = getFilteredProducts();
    container.innerHTML = products.map(product => createProductCard(product)).join('');
    
    const productsCount = document.getElementById('products-count');
    if (productsCount) {
        productsCount.textContent = `${products.length} products found`;
    }
}

function createProductCard(product) {
    return `
        <div class="product-card" onclick="showProductDetail(${product.id})">
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">₹${product.price.toLocaleString()}</div>
                <div class="product-seller">by ${product.seller}</div>
                <div class="product-rating">
                    <span>${'⭐'.repeat(Math.floor(product.rating))}</span>
                    <span>(${product.rating})</span>
                </div>
                <div class="product-actions">
                    <button class="btn btn--primary btn--sm" onclick="event.stopPropagation(); addToCart(${product.id})" id="add-btn-${product.id}">
                        Add to Cart
                    </button>
                    <button class="btn btn--outline btn--sm" onclick="event.stopPropagation(); showProductDetail(${product.id})">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    `;
}

function showProductDetail(productId) {
    const product = AppState.products.find(p => p.id === productId);
    if (!product) return;
    
    const container = document.getElementById('product-detail');
    if (!container) return;
    
    container.innerHTML = `
        <div class="product-detail-image">${product.image}</div>
        <div class="product-detail-info">
            <h1>${product.name}</h1>
            <div class="product-detail-price">₹${product.price.toLocaleString()}</div>
            <div class="product-detail-seller">Sold by ${product.seller}</div>
            <div class="product-detail-rating">
                <span>${'⭐'.repeat(Math.floor(product.rating))}</span>
                <span>(${product.rating}) • ${product.stock} in stock</span>
            </div>
            <div class="product-detail-description">
                <p>${product.description}</p>
            </div>
            <div class="quantity-selector">
                <span>Quantity:</span>
                <button class="quantity-btn" onclick="changeQuantity(-1)">-</button>
                <span class="quantity-value" id="detail-quantity">1</span>
                <button class="quantity-btn" onclick="changeQuantity(1)">+</button>
            </div>
            <div class="product-actions-detail">
                <button class="btn btn--primary" onclick="addToCartWithQuantity(${product.id})">
                    Add to Cart
                </button>
                <button class="btn btn--outline" onclick="buyNow(${product.id})">
                    Buy Now
                </button>
            </div>
        </div>
    `;
    
    showPage('product-detail');
}

function changeQuantity(delta) {
    const quantityEl = document.getElementById('detail-quantity');
    if (!quantityEl) return;
    
    const current = parseInt(quantityEl.textContent);
    const newValue = Math.max(1, Math.min(10, current + delta));
    quantityEl.textContent = newValue;
}

function addToCart(productId, quantity = 1) {
    const product = AppState.products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = AppState.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        AppState.cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            seller: product.seller,
            quantity: quantity
        });
    }
    
    saveCartToStorage();
    updateCartDisplay();
    
    // Update button text temporarily
    const addBtn = document.getElementById(`add-btn-${productId}`);
    if (addBtn) {
        const originalText = addBtn.textContent;
        addBtn.textContent = 'Added!';
        addBtn.style.background = '#28a745';
        setTimeout(() => {
            addBtn.textContent = originalText;
            addBtn.style.background = '';
        }, 1500);
    }
    
    alert(`${product.name} added to cart!`);
}

function addToCartWithQuantity(productId) {
    const quantityEl = document.getElementById('detail-quantity');
    const quantity = quantityEl ? parseInt(quantityEl.textContent) : 1;
    addToCart(productId, quantity);
}

function buyNow(productId) {
    const quantityEl = document.getElementById('detail-quantity');
    const quantity = quantityEl ? parseInt(quantityEl.textContent) : 1;
    addToCart(productId, quantity);
    showPage('checkout');
    updateCheckoutUI();
}

function updateCartDisplay() {
    const totalItems = AppState.cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCounters = document.querySelectorAll('.cart-count');
    cartCounters.forEach(counter => {
        counter.textContent = totalItems;
    });
    console.log('Cart updated. Total items:', totalItems);
}

function renderCartItems() {
    const container = document.getElementById('cart-items');
    if (!container) return;
    
    if (AppState.cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🛒</div>
                <h3>Your cart is empty</h3>
                <p>Add some products to get started!</p>
                <button class="btn btn--primary" data-page="products">Start Shopping</button>
            </div>
        `;
        updateCartSummary();
        return;
    }
    
    container.innerHTML = AppState.cart.map(item => createCartItem(item)).join('');
    updateCartSummary();
}

function createCartItem(item) {
    return `
        <div class="cart-item">
            <div class="cart-item-image">${item.image}</div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-seller">by ${item.seller}</div>
            </div>
            <div class="cart-item-price">₹${item.price.toLocaleString()}</div>
            <div class="cart-quantity-controls">
                <button class="cart-quantity-btn" onclick="updateCartQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="cart-quantity-btn" onclick="updateCartQuantity(${item.id}, 1)">+</button>
            </div>
            <div class="cart-item-controls">
                <div class="cart-item-total">₹${(item.price * item.quantity).toLocaleString()}</div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remove item">🗑️</button>
            </div>
        </div>
    `;
}

function updateCartQuantity(productId, delta) {
    const item = AppState.cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity = Math.max(1, item.quantity + delta);
    saveCartToStorage();
    renderCartItems();
    updateCartDisplay();
}

function removeFromCart(productId) {
    if (confirm('Remove this item from cart?')) {
        AppState.cart = AppState.cart.filter(item => item.id !== productId);
        saveCartToStorage();
        renderCartItems();
        updateCartDisplay();
    }
}

function updateCartSummary() {
    const subtotal = AppState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 50 : 0;
    const total = subtotal + shipping;
    
    const subtotalEl = document.getElementById('cart-subtotal');
    const totalEl = document.getElementById('cart-total');
    
    if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString()}`;
    if (totalEl) totalEl.textContent = `₹${total.toLocaleString()}`;
}

function updateCheckoutUI() {
    const container = document.getElementById('checkout-items');
    if (!container) return;
    
    container.innerHTML = AppState.cart.map(item => `
        <div class="checkout-item">
            <div>
                <div>${item.name}</div>
                <div style="font-size: 0.875rem; color: var(--color-text-secondary)">
                    ${item.quantity} × ₹${item.price.toLocaleString()}
                </div>
            </div>
            <div>₹${(item.price * item.quantity).toLocaleString()}</div>
        </div>
    `).join('');
    
    const subtotal = AppState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 50;
    const total = subtotal + shipping;
    
    const checkoutSubtotal = document.getElementById('checkout-subtotal');
    const checkoutTotal = document.getElementById('checkout-total');
    
    if (checkoutSubtotal) checkoutSubtotal.textContent = `₹${subtotal.toLocaleString()}`;
    if (checkoutTotal) checkoutTotal.textContent = `₹${total.toLocaleString()}`;
}

function processOrder(form) {
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
        loadingOverlay.classList.remove('hidden');
    }
    
    setTimeout(() => {
        const orderId = 'ORD' + Date.now();
        const orderData = {
            id: orderId,
            items: [...AppState.cart],
            total: AppState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 50,
            status: 'processing',
            date: new Date().toISOString().split('T')[0],
            customer: form.querySelector('input[type="text"]').value || 'Customer'
        };
        
        AppState.orders.push(orderData);
        
        // Clear cart
        AppState.cart = [];
        saveCartToStorage();
        updateCartDisplay();
        
        showOrderSuccess(orderData);
        
        if (loadingOverlay) {
            loadingOverlay.classList.add('hidden');
        }
    }, 2000);
}

function showOrderSuccess(orderData) {
    const container = document.getElementById('success-order-details');
    if (!container) return;
    
    container.innerHTML = `
        <div class="order-summary">
            <h3>Order #${orderData.id}</h3>
            <p><strong>Total:</strong> ₹${orderData.total.toLocaleString()}</p>
            <p><strong>Status:</strong> ${orderData.status}</p>
            <div class="order-items">
                ${orderData.items.map(item => `
                    <div>${item.name} × ${item.quantity}</div>
                `).join('')}
            </div>
        </div>
    `;
    
    showPage('order-success');
}

// Dashboard functions (simplified for brevity)
function renderSellerDashboard() {
    console.log('Rendering seller dashboard for:', AppState.currentSeller?.name);
    const header = document.querySelector('#seller-dashboard-page .dashboard-header h2');
    if (header) {
        header.textContent = `Welcome, ${AppState.currentSeller.name}`;
    }
}

function renderAdminDashboard() {
    console.log('Rendering admin dashboard');
}

function renderSellerProducts() {
    const container = document.getElementById('seller-products');
    if (!container || !AppState.currentSeller) return;
    
    const sellerProducts = AppState.products.filter(p => p.seller === AppState.currentSeller.name);
    container.innerHTML = sellerProducts.map(product => `
        <tr>
            <td>
                <div style="display: flex; align-items: center; gap: 12px;">
                    <span style="font-size: 1.5rem;">${product.image}</span>
                    <div>
                        <div style="font-weight: 500;">${product.name}</div>
                        <div style="font-size: 0.875rem; color: var(--color-text-secondary);">
                            Stock: ${product.stock}
                        </div>
                    </div>
                </div>
            </td>
            <td>₹${product.price.toLocaleString()}</td>
            <td>${product.category}</td>
            <td><span class="status status--success">Active</span></td>
            <td>
                <div class="table-actions">
                    <button class="btn btn--sm btn--outline">Edit</button>
                    <button class="btn btn--sm btn--secondary">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function renderSellerOrders() {
    const container = document.getElementById('seller-orders');
    if (!container || !AppState.currentSeller) return;
    
    const sellerOrders = AppState.orders.filter(o => o.seller === AppState.currentSeller.name);
    
    if (sellerOrders.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📦</div>
                <h4>No orders yet</h4>
                <p>Orders will appear here when customers purchase your products.</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = sellerOrders.map(order => `
        <div class="order-item">
            <div class="order-header">
                <div class="order-id">Order #${order.id}</div>
                <div class="order-date">${order.date}</div>
            </div>
            <div class="order-total">
                <span>Total: ₹${order.total.toLocaleString()}</span>
                <span class="status status--${order.status === 'shipped' ? 'success' : 'warning'}">
                    ${order.status}
                </span>
            </div>
        </div>
    `).join('');
}

function renderAdminSellers() {
    const container = document.getElementById('admin-sellers');
    if (!container) return;
    
    container.innerHTML = AppState.sellers.map(seller => `
        <tr>
            <td>${seller.name}</td>
            <td>${seller.email}</td>
            <td>${seller.products}</td>
            <td>${seller.rating > 0 ? seller.rating : 'N/A'}</td>
            <td>
                <span class="status status--${seller.status === 'approved' ? 'success' : 'warning'}">
                    ${seller.status}
                </span>
            </td>
            <td>
                <div class="table-actions">
                    ${seller.status === 'pending' ? 
                        `<button class="btn btn--sm btn--primary" onclick="approveSeller(${seller.id})">Approve</button>` :
                        `<button class="btn btn--sm btn--outline">View</button>`
                    }
                </div>
            </td>
        </tr>
    `).join('');
}

function renderProductApprovals() {
    const container = document.getElementById('pending-products');
    if (!container) return;
    
    const pendingProducts = AppState.products.filter(p => p.status === 'pending');
    
    if (pendingProducts.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">✅</div>
                <h4>No pending approvals</h4>
                <p>All products have been reviewed.</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = pendingProducts.map(product => `
        <div class="order-item">
            <div class="order-header">
                <div style="display: flex; align-items: center; gap: 12px;">
                    <span style="font-size: 2rem;">${product.image}</span>
                    <div>
                        <div style="font-weight: 500;">${product.name}</div>
                        <div style="color: var(--color-text-secondary);">by ${product.seller}</div>
                    </div>
                </div>
                <div class="table-actions">
                    <button class="btn btn--sm btn--primary" onclick="approveProduct(${product.id})">Approve</button>
                    <button class="btn btn--sm btn--secondary" onclick="rejectProduct(${product.id})">Reject</button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderAdminOrders() {
    const container = document.getElementById('admin-orders');
    if (!container) return;
    
    container.innerHTML = AppState.orders.map(order => `
        <div class="order-item">
            <div class="order-header">
                <div class="order-id">Order #${order.id}</div>
                <div class="order-date">${order.date}</div>
            </div>
            <div class="order-total">
                <span>Total: ₹${order.total.toLocaleString()}</span>
                <span class="status status--${order.status === 'shipped' ? 'success' : 'warning'}">
                    ${order.status}
                </span>
            </div>
        </div>
    `).join('');
}

function addNewProduct(form) {
    const newProduct = {
        id: AppState.products.length + 1,
        name: form.querySelector('input[type="text"]').value,
        price: parseInt(form.querySelector('input[type="number"]').value),
        category: form.querySelector('select').value,
        description: form.querySelector('textarea').value,
        seller: AppState.currentSeller?.name || 'Unknown',
        rating: 4.5,
        image: '🎁',
        stock: 10,
        status: 'pending',
        relationship: 'friend',
        age_group: '18+',
        occasion: 'birthday'
    };
    
    AppState.products.push(newProduct);
    form.reset();
    alert('Product added successfully! It will be visible after admin approval.');
    renderSellerProducts();
}

function approveSeller(sellerId) {
    const seller = AppState.sellers.find(s => s.id === sellerId);
    if (seller) {
        seller.status = 'approved';
        alert(`Seller ${seller.name} approved!`);
        renderAdminSellers();
    }
}

function approveProduct(productId) {
    const product = AppState.products.find(p => p.id === productId);
    if (product) {
        product.status = 'approved';
        alert(`Product ${product.name} approved!`);
        renderProductApprovals();
        renderAllProducts();
        renderFeaturedProducts();
    }
}

function rejectProduct(productId) {
    if (confirm('Are you sure you want to reject this product?')) {
        AppState.products = AppState.products.filter(p => p.id !== productId);
        alert('Product rejected!');
        renderProductApprovals();
    }
}

function logout() {
    AppState.currentUser = null;
    AppState.currentSeller = null;
    AppState.isAdmin = false;
    alert('Logged out successfully!');
    showPage('home');
}

function saveCartToStorage() {
    try {
        localStorage.setItem('gifthub_cart', JSON.stringify(AppState.cart));
    } catch (error) {
        console.warn('Could not save cart to localStorage:', error);
    }
}

// Make functions globally available
window.showProductDetail = showProductDetail;
window.addToCart = addToCart;
window.addToCartWithQuantity = addToCartWithQuantity;
window.buyNow = buyNow;
window.changeQuantity = changeQuantity;
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;
window.approveSeller = approveSeller;
window.approveProduct = approveProduct;
window.rejectProduct = rejectProduct;
window.logout = logout;