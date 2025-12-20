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

// Initialize Firebase data if not exists
async function initializeFirebaseData() {
    try {
        // Check if restaurant info exists
        const restaurantDoc = await restaurantCollection.doc('info').get();
        if (!restaurantDoc.exists) {
            await restaurantCollection.doc('info').set(defaultData.restaurant);
        }

        // Check if categories exist
        const categoriesSnapshot = await categoriesCollection.get();
        if (categoriesSnapshot.empty) {
            for (const category of defaultData.categories) {
                await categoriesCollection.doc(category.id).set(category);
            }
        }

        // Check if items exist
        const itemsSnapshot = await itemsCollection.get();
        if (itemsSnapshot.empty) {
            for (const item of defaultData.items) {
                await itemsCollection.doc(String(item.id)).set(item);
            }
        }
    } catch (error) {
        console.error('Error initializing Firebase data:', error);
        showError('Error connecting to database. Using local data.');
    }
}

// Get data from Firebase
async function getRestaurantData() {
    try {
        const doc = await restaurantCollection.doc('info').get();
        return doc.exists ? doc.data() : defaultData.restaurant;
    } catch (error) {
        console.error('Error fetching restaurant data:', error);
        return defaultData.restaurant;
    }
}

async function getCategoriesData() {
    try {
        const snapshot = await categoriesCollection.orderBy('id').get();
        return snapshot.docs.map(doc => doc.data());
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
}

async function getItemsData() {
    try {
        const snapshot = await itemsCollection.orderBy('id').get();
        return snapshot.docs.map(doc => doc.data());
    } catch (error) {
        console.error('Error fetching items:', error);
        return [];
    }
}

// Save data to Firebase
async function saveRestaurantData(data) {
    try {
        await restaurantCollection.doc('info').set(data);
        return true;
    } catch (error) {
        console.error('Error saving restaurant data:', error);
        return false;
    }
}

async function saveCategoryData(categoryId, data) {
    try {
        await categoriesCollection.doc(categoryId).set(data);
        return true;
    } catch (error) {
        console.error('Error saving category:', error);
        return false;
    }
}

async function deleteCategoryData(categoryId) {
    try {
        await categoriesCollection.doc(categoryId).delete();
        return true;
    } catch (error) {
        console.error('Error deleting category:', error);
        return false;
    }
}

async function saveItemData(itemId, data) {
    try {
        await itemsCollection.doc(String(itemId)).set(data);
        return true;
    } catch (error) {
        console.error('Error saving item:', error);
        return false;
    }
}

async function deleteItemData(itemId) {
    try {
        await itemsCollection.doc(String(itemId)).delete();
        return true;
    } catch (error) {
        console.error('Error deleting item:', error);
        return false;
    }
}

// Upload image to Firebase Storage
async function uploadImage(file) {
    try {
        const timestamp = Date.now();
        const fileName = `${timestamp}_${file.name}`;
        const storageRef = storage.ref(`images/${fileName}`);
        
        await storageRef.put(file);
        const downloadURL = await storageRef.getDownloadURL();
        return downloadURL;
    } catch (error) {
        console.error('Error uploading image:', error);
        return null;
    }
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

async function loadRestaurantInfo() {
    const data = await getRestaurantData();
    document.getElementById('restaurantName').value = data.name;
    document.getElementById('restaurantLogo').value = data.logo;
    document.getElementById('welcomeMessage').value = data.welcomeMessage;
}

restaurantForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const data = {
        name: document.getElementById('restaurantName').value,
        logo: document.getElementById('restaurantLogo').value,
        welcomeMessage: document.getElementById('welcomeMessage').value
    };
    
    const success = await saveRestaurantData(data);
    if (success) {
        showSuccess('Restaurant information saved successfully!');
    } else {
        showError('Failed to save restaurant information');
    }
});

// ============= CATEGORIES =============
const categoryForm = document.getElementById('categoryForm');
const categoryFormContainer = document.getElementById('categoryFormContainer');
const addCategoryBtn = document.getElementById('addCategoryBtn');
const cancelCategoryBtn = document.getElementById('cancelCategoryBtn');
const categoriesTableBody = document.getElementById('categoriesTableBody');

let editingCategoryId = null;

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
    editingCategoryId = null;
    emojiGroup.style.display = 'flex';
    imageGroup.style.display = 'none';
});

cancelCategoryBtn.addEventListener('click', () => {
    categoryFormContainer.style.display = 'none';
    categoryForm.reset();
    editingCategoryId = null;
});

categoryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const iconType = document.querySelector('input[name="iconType"]:checked').value;
    const categoryId = document.getElementById('categoryKey').value;
    
    const category = {
        id: categoryId,
        name: document.getElementById('categoryName').value,
        description: document.getElementById('categoryDescription').value,
        iconType: iconType,
        icon: iconType === 'emoji' ? document.getElementById('categoryEmoji').value : document.getElementById('categoryImage').value
    };
    
    const success = await saveCategoryData(categoryId, category);
    
    if (success) {
        if (editingCategoryId) {
            showSuccess('Category updated successfully!');
        } else {
            showSuccess('Category added successfully!');
        }
        await loadCategories();
        categoryFormContainer.style.display = 'none';
        categoryForm.reset();
        editingCategoryId = null;
        await updateItemCategoryOptions();
    } else {
        showError('Failed to save category');
    }
});

async function loadCategories() {
    const categories = await getCategoriesData();
    categoriesTableBody.innerHTML = '';
    
    if (categories.length === 0) {
        categoriesTableBody.innerHTML = '<tr><td colspan="5" class="empty-state"><p>No categories yet. Add your first category!</p></td></tr>';
        return;
    }
    
    categories.forEach((category) => {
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
                    <button class="btn-edit" onclick="editCategory('${category.id}')">Edit</button>
                    <button class="btn-danger" onclick="deleteCategory('${category.id}')">Delete</button>
                </div>
            </td>
        `;
        categoriesTableBody.appendChild(row);
    });
}

async function editCategory(categoryId) {
    const categories = await getCategoriesData();
    const category = categories.find(c => c.id === categoryId);
    
    if (!category) return;
    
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
    
    editingCategoryId = categoryId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function deleteCategory(categoryId) {
    if (confirm('Are you sure you want to delete this category?')) {
        const success = await deleteCategoryData(categoryId);
        if (success) {
            await loadCategories();
            await updateItemCategoryOptions();
            showSuccess('Category deleted successfully!');
        } else {
            showError('Failed to delete category');
        }
    }
}

// ============= MENU ITEMS =============
const itemForm = document.getElementById('itemForm');
const itemFormContainer = document.getElementById('itemFormContainer');
const addItemBtn = document.getElementById('addItemBtn');
const cancelItemBtn = document.getElementById('cancelItemBtn');
const itemsTableBody = document.getElementById('itemsTableBody');
const itemCategorySelect = document.getElementById('itemCategory');

let editingItemId = null;

addItemBtn.addEventListener('click', () => {
    itemFormContainer.style.display = 'block';
    document.getElementById('itemFormTitle').textContent = 'Add New Item';
    itemForm.reset();
    editingItemId = null;
});

cancelItemBtn.addEventListener('click', () => {
    itemFormContainer.style.display = 'none';
    itemForm.reset();
    editingItemId = null;
});

itemForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const items = await getItemsData();
    const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
    
    const item = {
        id: editingItemId !== null ? editingItemId : newId,
        name: document.getElementById('itemName').value,
        category: document.getElementById('itemCategory').value,
        price: document.getElementById('itemPrice').value,
        description: document.getElementById('itemDescription').value,
        image: document.getElementById('itemImage').value
    };
    
    const success = await saveItemData(item.id, item);
    
    if (success) {
        if (editingItemId !== null) {
            showSuccess('Item updated successfully!');
        } else {
            showSuccess('Item added successfully!');
        }
        await loadItems();
        itemFormContainer.style.display = 'none';
        itemForm.reset();
        editingItemId = null;
    } else {
        showError('Failed to save item');
    }
});

async function updateItemCategoryOptions() {
    const categories = await getCategoriesData();
    itemCategorySelect.innerHTML = '<option value="">Select Category</option>';
    
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.id;
        option.textContent = category.name;
        itemCategorySelect.appendChild(option);
    });
}

async function loadItems() {
    const items = await getItemsData();
    const categories = await getCategoriesData();
    itemsTableBody.innerHTML = '';
    
    if (items.length === 0) {
        itemsTableBody.innerHTML = '<tr><td colspan="6" class="empty-state"><p>No items yet. Add your first menu item!</p></td></tr>';
        return;
    }
    
    items.forEach((item) => {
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
                    <button class="btn-edit" onclick="editItem(${item.id})">Edit</button>
                    <button class="btn-danger" onclick="deleteItem(${item.id})">Delete</button>
                </div>
            </td>
        `;
        itemsTableBody.appendChild(row);
    });
}

async function editItem(itemId) {
    const items = await getItemsData();
    const item = items.find(i => i.id === itemId);
    
    if (!item) return;
    
    itemFormContainer.style.display = 'block';
    document.getElementById('itemFormTitle').textContent = 'Edit Item';
    
    document.getElementById('itemName').value = item.name;
    document.getElementById('itemCategory').value = item.category;
    document.getElementById('itemPrice').value = item.price;
    document.getElementById('itemDescription').value = item.description;
    document.getElementById('itemImage').value = item.image;
    
    editingItemId = itemId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function deleteItem(itemId) {
    if (confirm('Are you sure you want to delete this item?')) {
        const success = await deleteItemData(itemId);
        if (success) {
            await loadItems();
            showSuccess('Item deleted successfully!');
        } else {
            showError('Failed to delete item');
        }
    }
}

// Success/Error messages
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

function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'success-message';
    errorDiv.style.background = '#ef4444';
    errorDiv.innerHTML = `✗ ${message}`;
    
    const content = document.querySelector('.tab-content.active');
    content.insertBefore(errorDiv, content.firstChild);
    
    setTimeout(() => {
        errorDiv.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => errorDiv.remove(), 300);
    }, 3000);
}

// Initialize on load
async function initialize() {
    try {
        await initializeFirebaseData();
        await loadRestaurantInfo();
        await loadCategories();
        await updateItemCategoryOptions();
        await loadItems();
    } catch (error) {
        console.error('Initialization error:', error);
        showError('Failed to connect to database. Please check your Firebase configuration.');
    }
}

// Wait for Firebase to be ready
if (typeof firebase !== 'undefined') {
    initialize();
} else {
    window.addEventListener('load', initialize);
}
