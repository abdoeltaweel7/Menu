// Check if user is logged in
if (!sessionStorage.getItem('adminLoggedIn')) {
    window.location.href = 'admin-login.html';
}

// Default data structure
const defaultData = {
    restaurant: {
        name: 'Delicious Bites',
        logo: 'logo.png'
    },
    categories: [
        { id: 1, name: 'Appetizers', key: 'appetizers', description: 'Start your meal right', icon: '🥗', iconType: 'emoji' },
        { id: 2, name: 'Main Courses', key: 'mains', description: 'Our signature dishes', icon: '🍽️', iconType: 'emoji' },
        { id: 3, name: 'Desserts', key: 'desserts', description: 'Sweet endings', icon: '🍰', iconType: 'emoji' },
        { id: 4, name: 'Drinks', key: 'drinks', description: 'Refresh yourself', icon: '🍹', iconType: 'emoji' }
    ],
    products: [
        { id: 1, name: 'Bruschetta', category: 'appetizers', price: '8.99', description: 'Toasted bread topped with fresh tomatoes, garlic, basil, and extra virgin olive oil. A classic Italian appetizer.', image: 'images/bruschetta.jpg' },
        { id: 2, name: 'Spring Rolls', category: 'appetizers', price: '7.99', description: 'Crispy fried rolls filled with fresh vegetables and served with sweet chili sauce.', image: 'images/spring-rolls.jpg' },
        { id: 3, name: 'Fried Calamari', category: 'appetizers', price: '12.99', description: 'Tender calamari rings lightly breaded and fried to golden perfection, served with marinara sauce.', image: 'images/calamari.jpg' },
        { id: 4, name: 'Grilled Ribeye Steak', category: 'mains', price: '28.99', description: 'Premium 12oz ribeye steak grilled to your preference, served with roasted vegetables and mashed potatoes.', image: 'images/steak.jpg' },
        { id: 5, name: 'Pasta Carbonara', category: 'mains', price: '16.99', description: 'Creamy pasta with crispy bacon, parmesan cheese, and a perfectly cooked egg yolk.', image: 'images/pasta.jpg' },
        { id: 6, name: 'Grilled Salmon', category: 'mains', price: '22.99', description: 'Fresh Atlantic salmon fillet grilled and served with lemon butter sauce, asparagus, and rice pilaf.', image: 'images/salmon.jpg' },
        { id: 7, name: 'Margherita Pizza', category: 'mains', price: '14.99', description: 'Traditional pizza with San Marzano tomato sauce, fresh mozzarella, basil, and extra virgin olive oil.', image: 'images/pizza.jpg' },
        { id: 8, name: 'Tiramisu', category: 'desserts', price: '8.99', description: 'Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream, dusted with cocoa.', image: 'images/tiramisu.jpg' },
        { id: 9, name: 'New York Cheesecake', category: 'desserts', price: '7.99', description: 'Rich and creamy cheesecake with a graham cracker crust, topped with fresh berry compote.', image: 'images/cheesecake.jpg' },
        { id: 10, name: 'Chocolate Lava Cake', category: 'desserts', price: '9.99', description: 'Warm chocolate cake with a molten chocolate center, served with vanilla ice cream.', image: 'images/lava-cake.jpg' },
        { id: 11, name: 'House Red Wine', category: 'drinks', price: '9.99', description: 'Carefully selected red wine with rich flavors and smooth finish. Perfect pairing for your meal.', image: 'images/wine.jpg' },
        { id: 12, name: 'Fresh Mojito', category: 'drinks', price: '8.99', description: 'Refreshing cocktail with white rum, fresh mint, lime juice, sugar, and sparkling water.', image: 'images/mojito.jpg' },
        { id: 13, name: 'Espresso', category: 'drinks', price: '3.99', description: 'Strong and aromatic Italian espresso made from premium Arabica beans.', image: 'images/coffee.jpg' }
    ]
};

// Initialize localStorage with default data if empty
function initializeData() {
    if (!localStorage.getItem('restaurantData')) {
        localStorage.setItem('restaurantData', JSON.stringify(defaultData.restaurant));
    }
    if (!localStorage.getItem('categoriesData')) {
        localStorage.setItem('categoriesData', JSON.stringify(defaultData.categories));
    }
    if (!localStorage.getItem('productsData')) {
        localStorage.setItem('productsData', JSON.stringify(defaultData.products));
    }
}

// Get data from localStorage
function getRestaurantData() {
    return JSON.parse(localStorage.getItem('restaurantData'));
}

function getCategoriesData() {
    return JSON.parse(localStorage.getItem('categoriesData'));
}

function getProductsData() {
    return JSON.parse(localStorage.getItem('productsData'));
}

// Save data to localStorage
function saveRestaurantData(data) {
    localStorage.setItem('restaurantData', JSON.stringify(data));
}

function saveCategoriesData(data) {
    localStorage.setItem('categoriesData', JSON.stringify(data));
}

function saveProductsData(data) {
    localStorage.setItem('productsData', JSON.stringify(data));
}

// Navigation
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.content-section');
const sectionTitle = document.getElementById('sectionTitle');

const sectionTitles = {
    'restaurant': 'Restaurant Information',
    'categories': 'Manage Categories',
    'products': 'Manage Products'
};

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const section = item.dataset.section;
        
        // Update active nav item
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        
        // Update active section
        sections.forEach(sec => sec.classList.remove('active'));
        document.getElementById(section + 'Section').classList.add('active');
        
        // Update title
        sectionTitle.textContent = sectionTitles[section];
    });
});

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
    sessionStorage.removeItem('adminLoggedIn');
    window.location.href = 'admin-login.html';
});

// Restaurant Info Section
function loadRestaurantInfo() {
    const data = getRestaurantData();
    document.getElementById('restaurantName').value = data.name;
    document.getElementById('restaurantLogo').value = data.logo;
    
    const logoPreview = document.getElementById('logoPreview');
    logoPreview.src = data.logo;
    logoPreview.classList.add('show');
}

document.getElementById('restaurantForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const data = {
        name: document.getElementById('restaurantName').value,
        logo: document.getElementById('restaurantLogo').value
    };
    
    saveRestaurantData(data);
    alert('Restaurant information updated successfully!');
});

// Logo upload handler
document.getElementById('logoUpload').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const dataURL = e.target.result;
            document.getElementById('restaurantLogo').value = dataURL;
            const logoPreview = document.getElementById('logoPreview');
            logoPreview.src = dataURL;
            logoPreview.classList.add('show');
        };
        reader.readAsDataURL(file);
    }
});

// Categories Section
let editingCategoryId = null;

function loadCategories() {
    const categories = getCategoriesData();
    const categoriesList = document.getElementById('categoriesList');
    
    if (categories.length === 0) {
        categoriesList.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 2rem;">No categories yet. Click "Add Category" to create one.</p>';
        return;
    }
    
    categoriesList.innerHTML = categories.map(cat => `
        <div class="item-card" data-id="${cat.id}">
            <div class="item-info">
                <div class="item-icon">
                    ${cat.iconType === 'emoji' ? cat.icon : `<img src="${cat.icon}" alt="${cat.name}">`}
                </div>
                <div class="item-details">
                    <h3>${cat.name}</h3>
                    <p>${cat.description} • Key: ${cat.key}</p>
                </div>
            </div>
            <div class="item-actions">
                <button class="edit-btn" onclick="editCategory(${cat.id})">Edit</button>
                <button class="delete-btn" onclick="deleteCategory(${cat.id})">Delete</button>
            </div>
        </div>
    `).join('');
    
    updateCategorySelects();
}

function updateCategorySelects() {
    const categories = getCategoriesData();
    const selects = [document.getElementById('categoryFilter'), document.getElementById('productCategory')];
    
    selects.forEach(select => {
        const currentValue = select.value;
        const isFilter = select.id === 'categoryFilter';
        
        select.innerHTML = isFilter ? '<option value="all">All Categories</option>' : '<option value="">Select Category</option>';
        
        categories.forEach(cat => {
            select.innerHTML += `<option value="${cat.key}">${cat.name}</option>`;
        });
        
        select.value = currentValue;
    });
}

document.getElementById('addCategoryBtn').addEventListener('click', () => {
    editingCategoryId = null;
    document.getElementById('categoryModalTitle').textContent = 'Add Category';
    document.getElementById('categoryForm').reset();
    document.getElementById('categoryModal').classList.add('show');
});

function editCategory(id) {
    const categories = getCategoriesData();
    const category = categories.find(c => c.id === id);
    
    if (category) {
        editingCategoryId = id;
        document.getElementById('categoryModalTitle').textContent = 'Edit Category';
        document.getElementById('categoryId').value = id;
        document.getElementById('categoryName').value = category.name;
        document.getElementById('categoryKey').value = category.key;
        document.getElementById('categoryDescription').value = category.description;
        
        const iconType = category.iconType || 'emoji';
        document.querySelector(`input[name="iconType"][value="${iconType}"]`).checked = true;
        
        if (iconType === 'emoji') {
            document.getElementById('categoryEmoji').value = category.icon;
            document.getElementById('emojiGroup').style.display = 'block';
            document.getElementById('imageGroup').style.display = 'none';
        } else {
            document.getElementById('categoryImage').value = category.icon;
            document.getElementById('emojiGroup').style.display = 'none';
            document.getElementById('imageGroup').style.display = 'block';
        }
        
        document.getElementById('categoryModal').classList.add('show');
    }
}

function deleteCategory(id) {
    if (confirm('Are you sure you want to delete this category? All products in this category will remain but need to be reassigned.')) {
        let categories = getCategoriesData();
        categories = categories.filter(c => c.id !== id);
        saveCategoriesData(categories);
        loadCategories();
    }
}

document.getElementById('categoryForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const iconType = document.querySelector('input[name="iconType"]:checked').value;
    const icon = iconType === 'emoji' 
        ? document.getElementById('categoryEmoji').value 
        : document.getElementById('categoryImage').value;
    
    const categoryData = {
        name: document.getElementById('categoryName').value,
        key: document.getElementById('categoryKey').value.toLowerCase().replace(/\s+/g, ''),
        description: document.getElementById('categoryDescription').value,
        icon: icon,
        iconType: iconType
    };
    
    let categories = getCategoriesData();
    
    if (editingCategoryId) {
        // Update existing
        const index = categories.findIndex(c => c.id === editingCategoryId);
        categories[index] = { ...categories[index], ...categoryData };
    } else {
        // Add new
        const newId = categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1;
        categories.push({ id: newId, ...categoryData });
    }
    
    saveCategoriesData(categories);
    loadCategories();
    document.getElementById('categoryModal').classList.remove('show');
});

// Icon type toggle
document.querySelectorAll('input[name="iconType"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
        if (e.target.value === 'emoji') {
            document.getElementById('emojiGroup').style.display = 'block';
            document.getElementById('imageGroup').style.display = 'none';
        } else {
            document.getElementById('emojiGroup').style.display = 'none';
            document.getElementById('imageGroup').style.display = 'block';
        }
    });
});

// Category image upload
document.getElementById('categoryImageUpload').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            document.getElementById('categoryImage').value = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});

// Products Section
let editingProductId = null;

function loadProducts(filterCategory = 'all') {
    const products = getProductsData();
    const productsList = document.getElementById('productsList');
    
    const filteredProducts = filterCategory === 'all' 
        ? products 
        : products.filter(p => p.category === filterCategory);
    
    if (filteredProducts.length === 0) {
        productsList.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 2rem;">No products found.</p>';
        return;
    }
    
    productsList.innerHTML = filteredProducts.map(prod => `
        <div class="item-card" data-id="${prod.id}">
            <div class="item-info">
                <div class="item-icon">
                    <img src="${prod.image}" alt="${prod.name}">
                </div>
                <div class="item-details">
                    <h3>${prod.name}</h3>
                    <p>$${prod.price} • ${getCategoryName(prod.category)}</p>
                </div>
            </div>
            <div class="item-actions">
                <button class="edit-btn" onclick="editProduct(${prod.id})">Edit</button>
                <button class="delete-btn" onclick="deleteProduct(${prod.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

function getCategoryName(key) {
    const categories = getCategoriesData();
    const category = categories.find(c => c.key === key);
    return category ? category.name : key;
}

document.getElementById('categoryFilter').addEventListener('change', (e) => {
    loadProducts(e.target.value);
});

document.getElementById('addProductBtn').addEventListener('click', () => {
    editingProductId = null;
    document.getElementById('productModalTitle').textContent = 'Add Product';
    document.getElementById('productForm').reset();
    document.getElementById('productImagePreview').classList.remove('show');
    document.getElementById('productModal').classList.add('show');
});

function editProduct(id) {
    const products = getProductsData();
    const product = products.find(p => p.id === id);
    
    if (product) {
        editingProductId = id;
        document.getElementById('productModalTitle').textContent = 'Edit Product';
        document.getElementById('productId').value = id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productDescription').value = product.description;
        document.getElementById('productImage').value = product.image;
        
        const preview = document.getElementById('productImagePreview');
        preview.src = product.image;
        preview.classList.add('show');
        
        document.getElementById('productModal').classList.add('show');
    }
}

function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        let products = getProductsData();
        products = products.filter(p => p.id !== id);
        saveProductsData(products);
        loadProducts(document.getElementById('categoryFilter').value);
    }
}

document.getElementById('productForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const productData = {
        name: document.getElementById('productName').value,
        category: document.getElementById('productCategory').value,
        price: document.getElementById('productPrice').value,
        description: document.getElementById('productDescription').value,
        image: document.getElementById('productImage').value
    };
    
    let products = getProductsData();
    
    if (editingProductId) {
        // Update existing
        const index = products.findIndex(p => p.id === editingProductId);
        products[index] = { ...products[index], ...productData };
    } else {
        // Add new
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({ id: newId, ...productData });
    }
    
    saveProductsData(products);
    loadProducts(document.getElementById('categoryFilter').value);
    document.getElementById('productModal').classList.remove('show');
});

// Product image upload and preview
document.getElementById('productImageUpload').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const dataURL = e.target.result;
            document.getElementById('productImage').value = dataURL;
            const preview = document.getElementById('productImagePreview');
            preview.src = dataURL;
            preview.classList.add('show');
        };
        reader.readAsDataURL(file);
    }
});

document.getElementById('productImage').addEventListener('input', (e) => {
    const preview = document.getElementById('productImagePreview');
    if (e.target.value) {
        preview.src = e.target.value;
        preview.classList.add('show');
    } else {
        preview.classList.remove('show');
    }
});

// Modal close handlers
document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('show');
        });
    });
});

document.querySelectorAll('.cancel-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('show');
        });
    });
});

// Close modal on outside click
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });
});

// Initialize
initializeData();
loadRestaurantInfo();
loadCategories();
loadProducts();
