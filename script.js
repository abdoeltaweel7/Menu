// Menu item data with descriptions
const menuData = {
    'Bruschetta': 'Toasted bread topped with fresh tomatoes, garlic, basil, and extra virgin olive oil. A classic Italian appetizer.',
    'Spring Rolls': 'Crispy fried rolls filled with fresh vegetables and served with sweet chili sauce.',
    'Fried Calamari': 'Tender calamari rings lightly breaded and fried to golden perfection, served with marinara sauce.',
    'Grilled Ribeye Steak': 'Premium 12oz ribeye steak grilled to your preference, served with roasted vegetables and mashed potatoes.',
    'Pasta Carbonara': 'Creamy pasta with crispy bacon, parmesan cheese, and a perfectly cooked egg yolk.',
    'Grilled Salmon': 'Fresh Atlantic salmon fillet grilled and served with lemon butter sauce, asparagus, and rice pilaf.',
    'Margherita Pizza': 'Traditional pizza with San Marzano tomato sauce, fresh mozzarella, basil, and extra virgin olive oil.',
    'Tiramisu': 'Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream, dusted with cocoa.',
    'New York Cheesecake': 'Rich and creamy cheesecake with a graham cracker crust, topped with fresh berry compote.',
    'Chocolate Lava Cake': 'Warm chocolate cake with a molten chocolate center, served with vanilla ice cream.',
    'House Red Wine': 'Carefully selected red wine with rich flavors and smooth finish. Perfect pairing for your meal.',
    'Fresh Mojito': 'Refreshing cocktail with white rum, fresh mint, lime juice, sugar, and sparkling water.',
    'Espresso': 'Strong and aromatic Italian espresso made from premium Arabica beans.'
};

// Category titles
const categoryTitles = {
    'appetizers': 'Appetizers',
    'mains': 'Main Courses',
    'desserts': 'Desserts',
    'drinks': 'Drinks'
};

// Get elements
const categoriesView = document.getElementById('categoriesView');
const menuItemsView = document.getElementById('menuItemsView');
const categoryTitle = document.getElementById('categoryTitle');
const backBtn = document.getElementById('backBtn');
const categoryCards = document.querySelectorAll('.category-card');
const menuItems = document.querySelectorAll('.menu-item');

// Category card click - show items for selected category
categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        const category = card.getAttribute('data-category');
        
        // Hide categories view
        categoriesView.style.display = 'none';
        
        // Show menu items view
        menuItemsView.style.display = 'block';
        
        // Update title
        categoryTitle.textContent = categoryTitles[category];
        
        // Filter menu items
        menuItems.forEach(item => {
            if (item.getAttribute('data-category') === category) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
        
        // Scroll to top smoothly
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Back button - return to categories view
backBtn.addEventListener('click', () => {
    menuItemsView.style.display = 'none';
    categoriesView.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Modal functionality
const modal = document.getElementById('itemModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalPrice = document.getElementById('modalPrice');
const closeBtn = document.querySelector('.close');

// Open modal when menu item is clicked
menuItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const title = item.querySelector('h3').textContent;
        const price = item.querySelector('.price').textContent;
        
        modalImage.src = img.src;
        modalImage.alt = img.alt;
        modalTitle.textContent = title;
        modalDescription.textContent = menuData[title] || 'Delicious dish prepared with fresh ingredients and served with care.';
        modalPrice.textContent = price;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
    });
});

// Close modal when X is clicked
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside of it
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});
