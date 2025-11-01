// Shopping Cart Module

class ShoppingCart {
    constructor() {
        this.cart = [];
        this.loadCart();
        this.updateCartUI();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Close cart when clicking outside
        const modal = document.getElementById('cart-modal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeCart();
                }
            });
        }

        // Cart button click
        const cartButton = document.querySelector('.cart-button');
        if (cartButton) {
            cartButton.addEventListener('click', () => this.openCart());
        }
    }

    addItem(productId, name, price) {
        const quantity = parseInt(document.getElementById(`quantity-${productId}`).value);

        // Check if item already exists
        const existingItem = this.cart.find(item => item.productId === productId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                productId,
                name,
                price,
                quantity
            });
        }

        this.saveCart();
        this.updateCartUI();
        this.showNotification(`${name} wurde zum Warenkorb hinzugefügt`);
    }

    removeItem(productId) {
        this.cart = this.cart.filter(item => item.productId !== productId);
        this.saveCart();
        this.updateCartUI();
    }

    updateCartUI() {
        this.updateCartCount();
        this.updateCartItems();
        this.updateCartTotal();
    }

    updateCartCount() {
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        const countElement = document.querySelector('.cart-count');
        if (countElement) {
            countElement.textContent = totalItems;
        }
    }

    updateCartItems() {
        const cartItemsContainer = document.getElementById('cart-items');
        if (!cartItemsContainer) return;

        if (this.cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart">Ihr Warenkorb ist leer</p>';
            return;
        }

        cartItemsContainer.innerHTML = this.cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-details">
                        ${item.quantity}x €${item.price.toFixed(2)} = €${(item.quantity * item.price).toFixed(2)}
                    </div>
                </div>
                <button class="cart-item-remove" onclick="cart.removeItem(${item.productId})">
                    Entfernen
                </button>
            </div>
        `).join('');
    }

    updateCartTotal() {
        const total = this.cart.reduce((sum, item) => sum + (item.quantity * item.price), 0);
        const totalElement = document.getElementById('cart-total');
        if (totalElement) {
            totalElement.textContent = `€${total.toFixed(2)}`;
        }
    }

    openCart() {
        const modal = document.getElementById('cart-modal');
        if (modal) {
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    }

    closeCart() {
        const modal = document.getElementById('cart-modal');
        if (modal) {
            modal.classList.remove('show');
            document.body.style.overflow = '';
        }
    }

    saveCart() {
        localStorage.setItem('shopping-cart', JSON.stringify(this.cart));
    }

    loadCart() {
        const saved = localStorage.getItem('shopping-cart');
        if (saved) {
            this.cart = JSON.parse(saved);
        }
    }

    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(145deg, var(--accent-primary), var(--accent-secondary));
            color: white;
            padding: 1rem 1.5rem;
            border-radius: var(--radius-sm);
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Global functions for inline onclick handlers
function increaseQuantity(productId) {
    const input = document.getElementById(`quantity-${productId}`);
    const currentValue = parseInt(input.value);
    if (currentValue < 10) {
        input.value = currentValue + 1;
    }
}

function decreaseQuantity(productId) {
    const input = document.getElementById(`quantity-${productId}`);
    const currentValue = parseInt(input.value);
    if (currentValue > 1) {
        input.value = currentValue - 1;
    }
}

function addToCart(productId, name, price) {
    cart.addItem(productId, name, price);
}

function closeCart() {
    cart.closeCart();
}

// Add notification animations to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize cart when DOM is loaded
let cart;
document.addEventListener('DOMContentLoaded', () => {
    cart = new ShoppingCart();
    window.cart = cart; // Make globally accessible
});
