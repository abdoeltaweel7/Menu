// Default data structure
const defaultData = {
    restaurant: {
        name: 'Delicious Bites',
        logo: 'logo.png',
        welcomeMessage: 'What would you like to order?'
    },
    categories: [
        { id: 'appetizers', name: 'Appetizers', description: 'Start your meal right', iconType: 'emoji', icon: '🥗' },
        { id: 'mains', name: 'Main Courses', description: 'Our signature dishes', iconType: 'emoji', icon: '🍽️' },
        { id: 'desserts', name: 'Desserts', description: 'Sweet endings', iconType: 'emoji', icon: '🍰' },
        { id: 'drinks', name: 'Drinks', description: 'Refresh yourself', iconType: 'emoji', icon: '🍹' }
    ],
    items: [
        { id: 1, name: 'Bruschetta', category: 'appetizers', price: '$8.99', description: 'Toasted bread topped with fresh tomatoes, garlic, basil, and extra virgin olive oil. A classic Italian appetizer.', image: 'images/bruschetta.jpg' },
        { id: 2, name: 'Spring Rolls', category: 'appetizers', price: '$7.99', description: 'Crispy fried rolls filled with fresh vegetables and served with sweet chili sauce.', image: 'images/spring-rolls.jpg' },
        { id: 3, name: 'Fried Calamari', category: 'appetizers', price: '$12.99', description: 'Tender calamari rings lightly breaded and fried to golden perfection, served with marinara sauce.', image: 'images/calamari.jpg' },
        { id: 4, name: 'Grilled Ribeye Steak', category: 'mains', price: '$28.99', description: 'Premium 12oz ribeye steak grilled to your preference, served with roasted vegetables and mashed potatoes.', image: 'images/steak.jpg' },
        { id: 5, name: 'Pasta Carbonara', category: 'mains', price: '$16.99', description: 'Creamy pasta with crispy bacon, parmesan cheese, and a perfectly cooked egg yolk.', image: 'images/pasta.jpg' },
        { id: 6, name: 'Grilled Salmon', category: 'mains', price: '$22.99', description: 'Fresh Atlantic salmon fillet grilled and served with lemon butter sauce, asparagus, and rice pilaf.', image: 'images/salmon.jpg' },
        { id: 7, name: 'Margherita Pizza', category: 'mains', price: '$14.99', description: 'Traditional pizza with San Marzano tomato sauce, fresh mozzarella, basil, and extra virgin olive oil.', image: 'images/pizza.jpg' },
        { id: 8, name: 'Tiramisu', category: 'desserts', price: '$8.99', description: 'Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream, dusted with cocoa.', image: 'images/tiramisu.jpg' },
        { id: 9, name: 'New York Cheesecake', category: 'desserts', price: '$7.99', description: 'Rich and creamy cheesecake with a graham cracker crust, topped with fresh berry compote.', image: 'images/cheesecake.jpg' },
        { id: 10, name: 'Chocolate Lava Cake', category: 'desserts', price: '$9.99', description: 'Warm chocolate cake with a molten chocolate center, served with vanilla ice cream.', image: 'images/lava-cake.jpg' },
        { id: 11, name: 'House Red Wine', category: 'drinks', price: '$9.99', description: 'Carefully selected red wine with rich flavors and smooth finish. Perfect pairing for your meal.', image: 'images/wine.jpg' },
        { id: 12, name: 'Fresh Mojito', category: 'drinks', price: '$8.99', description: 'Refreshing cocktail with white rum, fresh mint, lime juice, sugar, and sparkling water.', image: 'images/mojito.jpg' },
        { id: 13, name: 'Espresso', category: 'drinks', price: '$3.99', description: 'Strong and aromatic Italian espresso made from premium Arabica beans.', image: 'images/coffee.jpg' }
    ]
};

// Initialize data if not exists
function initializeData() {
    if (!localStorage.getItem('restaurantData')) {
        localStorage.setItem('restaurantData', JSON.stringify(defaultData.restaurant));
    }
    if (!localStorage.getItem('categoriesData')) {
        localStorage.setItem('categoriesData', JSON.stringify(defaultData.categories));
    }
    if (!localStorage.getItem('itemsData')) {
        localStorage.setItem('itemsData', JSON.stringify(defaultData.items));
    }
}

// Get data from localStorage
function getRestaurantData() {
    return JSON.parse(localStorage.getItem('restaurantData'));
}

function getCategoriesData() {
    return JSON.parse(localStorage.getItem('categoriesData'));
}

function getItemsData() {
    return JSON.parse(localStorage.getItem('itemsData'));
}

// Save data to localStorage
function saveRestaurantData(data) {
    localStorage.setItem('restaurantData', JSON.stringify(data));
}

function saveCategoriesData(data) {
    localStorage.setItem('categoriesData', JSON.stringify(data));
}

function saveItemsData(data) {
    localStorage.setItem('itemsData', JSON.stringify(data));
}

// Tab navigation
const navTabs = document.querySelectorAll('.nav-tab');
const tabContents = document.querySelectorAll('.tab-content');

navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const targetTab = tab.dataset.tab;
        
        navTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        tabContents.forEach(content => {
            content.classList.remove('active');
            if (content.id === `${targetTab}-tab`) {
                content.classList.add('active');
            }
        });
    });
});

// ============= RESTAURANT INFO =============
const restaurantForm = document.getElementById('restaurantForm');

function loadRestaurantInfo() {
    const data = getRestaurantData();
    document.getElementById('restaurantName').value = data.name;
    document.getElementById('restaurantLogo').value = data.logo;
    document.getElementById('welcomeMessage').value = data.welcomeMessage;
}

restaurantForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const data = {
        name: document.getElementById('restaurantName').value,
        logo: document.getElementById('restaurantLogo').value,
        welcomeMessage: document.getElementById('welcomeMessage').value
    };
    
    saveRestaurantData(data);
    showSuccess('Restaurant information saved successfully!');
});

// ============= CATEGORIES =============
const categoryForm = document.getElementById('categoryForm');
const categoryFormContainer = document.getElementById('categoryFormContainer');
const addCategoryBtn = document.getElementById('addCategoryBtn');
const cancelCategoryBtn = document.getElementById('cancelCategoryBtn');
const categoriesTableBody = document.getElementById('categoriesTableBody');

let editingCategoryIndex = -1;

// Icon type toggle
const iconTypeRadios = document.querySelectorAll('input[name="iconType"]');
const emojiGroup = document.getElementById('emojiGroup');
const imageGroup = document.getElementById('imageGroup');

iconTypeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        if (e.target.value === 'emoji') {
            emojiGroup.style.display = 'flex';
            imageGroup.style.display = 'none';
        } else {
            emojiGroup.style.display = 'none';
            imageGroup.style.display = 'flex';
        }
    });
});

addCategoryBtn.addEventListener('click', () => {
    categoryFormContainer.style.display = 'block';
    document.getElementById('categoryFormTitle').textContent = 'Add New Category';
    categoryForm.reset();
    editingCategoryIndex = -1;
    emojiGroup.style.display = 'flex';
    imageGroup.style.display = 'none';
});

cancelCategoryBtn.addEventListener('click', () => {
    categoryFormContainer.style.display = 'none';
    categoryForm.reset();
    editingCategoryIndex = -1;
});

categoryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const iconType = document.querySelector('input[name="iconType"]:checked').value;
    const category = {
        id: document.getElementById('categoryKey').value,
        name: document.getElementById('categoryName').value,
        description: document.getElementById('categoryDescription').value,
        iconType: iconType,
        icon: iconType === 'emoji' ? document.getElementById('categoryEmoji').value : document.getElementById('categoryImage').value
    };
    
    const categories = getCategoriesData();
    
    if (editingCategoryIndex >= 0) {
        categories[editingCategoryIndex] = category;
        showSuccess('Category updated successfully!');
    } else {
        categories.push(category);
        showSuccess('Category added successfully!');
    }
    
    saveCategoriesData(categories);
    loadCategories();
    categoryFormContainer.style.display = 'none';
    categoryForm.reset();
    editingCategoryIndex = -1;
    updateItemCategoryOptions();
});

function loadCategories() {
    const categories = getCategoriesData();
    categoriesTableBody.innerHTML = '';
    
    if (categories.length === 0) {
        categoriesTableBody.innerHTML = '<tr><td colspan="5" class="empty-state"><p>No categories yet. Add your first category!</p></td></tr>';
        return;
    }
    
    categories.forEach((category, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="icon-cell">
                ${category.iconType === 'emoji' ? category.icon : `<img src="${category.icon}" alt="${category.name}">`}
            </td>
            <td>${category.id}</td>
            <td><strong>${category.name}</strong></td>
            <td>${category.description}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editCategory(${index})">Edit</button>
                    <button class="btn-danger" onclick="deleteCategory(${index})">Delete</button>
                </div>
            </td>
        `;
        categoriesTableBody.appendChild(row);
    });
}

function editCategory(index) {
    const categories = getCategoriesData();
    const category = categories[index];
    
    categoryFormContainer.style.display = 'block';
    document.getElementById('categoryFormTitle').textContent = 'Edit Category';
    
    document.getElementById('categoryKey').value = category.id;
    document.getElementById('categoryName').value = category.name;
    document.getElementById('categoryDescription').value = category.description;
    
    if (category.iconType === 'emoji') {
        document.querySelector('input[name="iconType"][value="emoji"]').checked = true;
        document.getElementById('categoryEmoji').value = category.icon;
        emojiGroup.style.display = 'flex';
        imageGroup.style.display = 'none';
    } else {
        document.querySelector('input[name="iconType"][value="image"]').checked = true;
        document.getElementById('categoryImage').value = category.icon;
        emojiGroup.style.display = 'none';
        imageGroup.style.display = 'flex';
    }
    
    editingCategoryIndex = index;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteCategory(index) {
    if (confirm('Are you sure you want to delete this category? All items in this category will remain but won\'t be visible.')) {
        const categories = getCategoriesData();
        categories.splice(index, 1);
        saveCategoriesData(categories);
        loadCategories();
        updateItemCategoryOptions();
        showSuccess('Category deleted successfully!');
    }
}

// ============= MENU ITEMS =============
const itemForm = document.getElementById('itemForm');
const itemFormContainer = document.getElementById('itemFormContainer');
const addItemBtn = document.getElementById('addItemBtn');
const cancelItemBtn = document.getElementById('cancelItemBtn');
const itemsTableBody = document.getElementById('itemsTableBody');
const itemCategorySelect = document.getElementById('itemCategory');

let editingItemIndex = -1;

addItemBtn.addEventListener('click', () => {
    itemFormContainer.style.display = 'block';
    document.getElementById('itemFormTitle').textContent = 'Add New Item';
    itemForm.reset();
    editingItemIndex = -1;
});

cancelItemBtn.addEventListener('click', () => {
    itemFormContainer.style.display = 'none';
    itemForm.reset();
    editingItemIndex = -1;
});

itemForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const items = getItemsData();
    const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
    
    const item = {
        id: editingItemIndex >= 0 ? items[editingItemIndex].id : newId,
        name: document.getElementById('itemName').value,
        category: document.getElementById('itemCategory').value,
        price: document.getElementById('itemPrice').value,
        description: document.getElementById('itemDescription').value,
        image: document.getElementById('itemImage').value
    };
    
    if (editingItemIndex >= 0) {
        items[editingItemIndex] = item;
        showSuccess('Item updated successfully!');
    } else {
        items.push(item);
        showSuccess('Item added successfully!');
    }
    
    saveItemsData(items);
    loadItems();
    itemFormContainer.style.display = 'none';
    itemForm.reset();
    editingItemIndex = -1;
});

function updateItemCategoryOptions() {
    const categories = getCategoriesData();
    itemCategorySelect.innerHTML = '<option value="">Select Category</option>';
    
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.id;
        option.textContent = category.name;
        itemCategorySelect.appendChild(option);
    });
}

function loadItems() {
    const items = getItemsData();
    const categories = getCategoriesData();
    itemsTableBody.innerHTML = '';
    
    if (items.length === 0) {
        itemsTableBody.innerHTML = '<tr><td colspan="6" class="empty-state"><p>No items yet. Add your first menu item!</p></td></tr>';
        return;
    }
    
    items.forEach((item, index) => {
        const category = categories.find(c => c.id === item.category);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="${item.image}" alt="${item.name}"></td>
            <td><strong>${item.name}</strong></td>
            <td>${category ? category.name : item.category}</td>
            <td><strong>${item.price}</strong></td>
            <td class="description-cell">${item.description}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editItem(${index})">Edit</button>
                    <button class="btn-danger" onclick="deleteItem(${index})">Delete</button>
                </div>
            </td>
        `;
        itemsTableBody.appendChild(row);
    });
}

function editItem(index) {
    const items = getItemsData();
    const item = items[index];
    
    itemFormContainer.style.display = 'block';
    document.getElementById('itemFormTitle').textContent = 'Edit Item';
    
    document.getElementById('itemName').value = item.name;
    document.getElementById('itemCategory').value = item.category;
    document.getElementById('itemPrice').value = item.price;
    document.getElementById('itemDescription').value = item.description;
    document.getElementById('itemImage').value = item.image;
    
    editingItemIndex = index;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteItem(index) {
    if (confirm('Are you sure you want to delete this item?')) {
        const items = getItemsData();
        items.splice(index, 1);
        saveItemsData(items);
        loadItems();
        showSuccess('Item deleted successfully!');
    }
}

// Success message
function showSuccess(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `✓ ${message}`;
    
    const content = document.querySelector('.tab-content.active');
    content.insertBefore(successDiv, content.firstChild);
    
    setTimeout(() => {
        successDiv.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => successDiv.remove(), 300);
    }, 3000);
}

// Initialize on load
initializeData();
loadRestaurantInfo();
loadCategories();
updateItemCategoryOptions();
loadItems();
