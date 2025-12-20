// Get data from Firebase
async function getRestaurantData() {
    try {
        const doc = await restaurantCollection.doc('info').get();
        if (doc.exists) {
            return doc.data();
        }
        return { name: 'Delicious Bites', logo: 'logo.png', welcomeMessage: 'What would you like to order?' };
    } catch (error) {
        console.error('Error fetching restaurant data:', error);
        return { name: 'Delicious Bites', logo: 'logo.png', welcomeMessage: 'What would you like to order?' };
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

// Update restaurant info
async function updateRestaurantInfo() {
    const restaurantData = await getRestaurantData();
    const headerTitle = document.querySelector('.header h1');
    const headerLogo = document.querySelector('.header .logo');
    const sectionTitle = document.querySelector('.section-title');
    
    if (headerTitle) headerTitle.textContent = restaurantData.name;
    if (headerLogo) headerLogo.src = restaurantData.logo;
    if (sectionTitle) sectionTitle.textContent = restaurantData.welcomeMessage;
}

// Load categories dynamically
async function loadCategories() {
    const categoriesData = await getCategoriesData();
    const categoriesGrid = document.querySelector('.categories-grid');
    
    if (!categoriesGrid) return;
    
    if (categoriesData.length === 0) {
        categoriesGrid.innerHTML = '<p style="text-align: center; color: #64748b; grid-column: 1/-1;">No categories available. Please add categories from the admin panel.</p>';
        return;
    }
    
    categoriesGrid.innerHTML = categoriesData.map(category => `
        <div class="category-card" data-category="${category.id}">
            <div class="category-icon">
                ${category.iconType === 'emoji' 
                    ? category.icon 
                    : `<img src="${category.icon}" alt="${category.name}" style="width: 80px; height: 80px; object-fit: contain;">`
                }
            </div>
            <h3>${category.name}</h3>
            <p>${category.description}</p>
        </div>
    `).join('');
    
    // Re-attach event listeners
    attachCategoryListeners();
}

// Load menu items dynamically
async function loadMenuItems() {
    const itemsData = await getItemsData();
    const itemsGrid = document.querySelector('.items-grid');
    
    if (!itemsGrid) return;
    
    if (itemsData.length === 0) {
        itemsGrid.innerHTML = '<p style="text-align: center; color: #64748b; grid-column: 1/-1;">No items available.</p>';
        return;
    }
    
    itemsGrid.innerHTML = itemsData.map(item => `
        <div class="menu-item" data-category="${item.category}" data-item-id="${item.id}">
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p class="price">${item.price}</p>
        </div>
    `).join('');
    
    // Re-attach event listeners
    attachItemListeners();
}

// Get elements
const categoriesView = document.getElementById('categoriesView');
const menuItemsView = document.getElementById('menuItemsView');
const categoryTitle = document.getElementById('categoryTitle');
const backBtn = document.getElementById('backBtn');
const modal = document.getElementById('itemModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalPrice = document.getElementById('modalPrice');
const closeBtn = document.querySelector('.close');

// Attach category card listeners
function attachCategoryListeners() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', async () => {
            const categoryId = card.getAttribute('data-category');
            await showCategoryItems(categoryId);
        });
    });
}

// Show category items
async function showCategoryItems(categoryId) {
    const categoriesData = await getCategoriesData();
    const category = categoriesData.find(c => c.id === categoryId);
    
    categoriesView.style.display = 'none';
    menuItemsView.style.display = 'block';
    categoryTitle.textContent = category ? category.name : categoryId;
    
    // Filter menu items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        if (item.getAttribute('data-category') === categoryId) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    });
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Attach menu item listeners
function attachItemListeners() {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('click', async () => {
            const itemId = parseInt(item.getAttribute('data-item-id'));
            const itemsData = await getItemsData();
            const itemData = itemsData.find(i => i.id === itemId);
            
            if (itemData) {
                const img = item.querySelector('img');
                
                modalImage.src = img.src;
                modalImage.alt = img.alt;
                modalTitle.textContent = itemData.name;
                modalDescription.textContent = itemData.description;
                modalPrice.textContent = itemData.price;
                
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            }
        });
    });
}

// Back button - return to categories view
if (backBtn) {
    backBtn.addEventListener('click', () => {
        menuItemsView.style.display = 'none';
        categoriesView.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Close modal when X is clicked
if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
}

// Close modal when clicking outside of it
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && modal.style.display === 'block') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Initialize on page load
async function initialize() {
    try {
        await updateRestaurantInfo();
        await loadCategories();
        await loadMenuItems();
    } catch (error) {
        console.error('Initialization error:', error);
    }
}

// Wait for Firebase to be ready
if (typeof firebase !== 'undefined' && typeof db !== 'undefined') {
    initialize();
} else {
    window.addEventListener('load', initialize);
}
