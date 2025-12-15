// script.js
// Données des produits
const products = [
    {
        id: 1,
        name: "Céréales Locales Mix",
        category: "cereales",
        description: "Mélange premium de mil, maïs et sorgho cultivés localement à Bango.",
        price: 2500,
        image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "Thiakry Traditionnel",
        category: "produits-laitiers",
        description: "Thiakry préparé selon la recette traditionnelle avec du mil grillé et du lait caillé.",
        price: 1500,
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "Arraw (Farine de Mil)",
        category: "farines",
        description: "Farine de mil précuite idéale pour la préparation du couscous, du 'lakh' ou de la bouillie.",
        price: 1800,
        image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "Mbouraké",
        category: "biscuits",
        description: "Biscuits croustillants à base de mil et d'arachide. Snack sain et énergétique.",
        price: 1200,
        image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        name: "Jus Naturels Maison",
        category: "boissons",
        description: "Jus 100% naturel préparé avec des fruits locaux. Disponible en bissap, gingembre et bouye.",
        price: 1000,
        image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        name: "Savon Artisanal au Karité",
        category: "hygiene",
        description: "Savon traditionnel fabriqué à base de beurre de karité et d'huiles végétales.",
        price: 800,
        image: "https://images.unsplash.com/photo-1594736797933-d0c6e4d6d6c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 7,
        name: "Eau de Javel",
        category: "nettoyage",
        description: "Eau de javel de qualité pour l'hygiène domestique. Désinfection des surfaces et blanchiment du linge.",
        price: 600,
        image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 8,
        name: "Couscous de Mil",
        category: "cereales",
        description: "Couscous traditionnel préparé à partir de mil finement moulu. Prêt à consommer après cuisson à la vapeur.",
        price: 2200,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    }
];

// Panier
let cart = [];

// DOM Elements
let cartCountHeader;
let mobileMenuBtn;
let navMenu;

// Initialiser l'application
document.addEventListener('DOMContentLoaded', function() {
    // Initialiser les éléments DOM
    cartCountHeader = document.getElementById('cartCountHeader');
    mobileMenuBtn = document.getElementById('mobileMenuBtn');
    navMenu = document.getElementById('navMenu');
    
    // Charger le panier depuis le stockage local
    loadCartFromStorage();
    
    // Mettre à jour le compteur du panier
    updateCartCount();
    
    // Configurer les gestionnaires d'événements
    setupEventListeners();
    
    // Configurer les fonctionnalités spécifiques à chaque page
    setupPageSpecificFeatures();
});

// Configurer les gestionnaires d'événements
function setupEventListeners() {
    // Bouton menu mobile
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
    
    // Fermer le menu mobile en cliquant sur un lien
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) navMenu.classList.remove('active');
        });
    });
    
    // Ajouter au panier (délégué d'événements)
    document.addEventListener('click', function(e) {
        // Boutons "Ajouter au panier"
        if (e.target.classList.contains('add-to-cart')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            addToCart(productId);
            e.preventDefault();
        }
        
        // Boutons de suppression dans le panier
        if (e.target.classList.contains('remove-item') || e.target.closest('.remove-item')) {
            const productId = parseInt(e.target.closest('.remove-item').getAttribute('data-id'));
            removeFromCart(productId);
            e.preventDefault();
        }
        
        // Boutons de quantité dans le panier
        if (e.target.classList.contains('quantity-btn')) {
            const productId = parseInt(e.target.closest('.cart-item').getAttribute('data-id'));
            const action = e.target.classList.contains('increase') ? 'increase' : 'decrease';
            updateQuantity(productId, action);
            e.preventDefault();
        }
    });
    
    // Bouton commander sur la page panier
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', showCheckoutForm);
    }
    
    // Bouton retour au panier
    const backToCartBtn = document.getElementById('backToCartBtn');
    if (backToCartBtn) {
        backToCartBtn.addEventListener('click', showCartItems);
    }
    
    // Formulaire de commande
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', submitOrder);
    }
    
    // Questions fréquentes (FAQ)
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', toggleFAQ);
    });
    
    // Liens de catégories sur la page produits
    document.querySelectorAll('.category-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToCategory(targetId);
            
            // Mettre à jour l'état actif
            document.querySelectorAll('.category-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Formulaire de contact
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', submitContactForm);
    }
    
    // Options de livraison
    const shippingOptions = document.querySelectorAll('input[name="shipping"]');
    shippingOptions.forEach(option => {
        option.addEventListener('change', updateShipping);
    });
}

// Configurer les fonctionnalités spécifiques à chaque page
function setupPageSpecificFeatures() {
    // Page panier
    if (window.location.pathname.includes('panier.html')) {
        renderCartItems();
        updateOrderSummary();
    }
    
    // Page produits - scroll vers la catégorie depuis l'URL
    if (window.location.hash && window.location.pathname.includes('produits.html')) {
        const categoryId = window.location.hash.substring(1);
        setTimeout(() => {
            scrollToCategory(categoryId);
            
            // Mettre à jour l'état actif du lien
            document.querySelectorAll('.category-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${categoryId}`) {
                    link.classList.add('active');
                }
            });
        }, 100);
    }
}

// Gestion du panier
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartCount();
    saveCartToStorage();
    
    // Feedback visuel
    const btn = document.querySelector(`.add-to-cart[data-id="${productId}"]`);
    if (btn) {
        const originalText = btn.textContent;
        btn.textContent = "Ajouté !";
        btn.style.backgroundColor = "var(--secondary-color)";
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.backgroundColor = "";
        }, 1500);
    }
    
    // Si on est sur la page panier, mettre à jour l'affichage
    if (window.location.pathname.includes('panier.html')) {
        renderCartItems();
        updateOrderSummary();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    saveCartToStorage();
    
    // Si on est sur la page panier, mettre à jour l'affichage
    if (window.location.pathname.includes('panier.html')) {
        renderCartItems();
        updateOrderSummary();
    }
}

function updateQuantity(productId, action) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    if (action === 'increase') {
        item.quantity += 1;
    } else if (action === 'decrease' && item.quantity > 1) {
        item.quantity -= 1;
    } else if (action === 'decrease' && item.quantity === 1) {
        removeFromCart(productId);
        return;
    }
    
    updateCartCount();
    saveCartToStorage();
    
    // Si on est sur la page panier, mettre à jour l'affichage
    if (window.location.pathname.includes('panier.html')) {
        renderCartItems();
        updateOrderSummary();
    }
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCountHeader) {
        cartCountHeader.textContent = totalItems;
    }
    
    // Mettre à jour tous les compteurs de panier sur la page
    document.querySelectorAll('#cartCountHeader').forEach(el => {
        el.textContent = totalItems;
    });
}

// Rendu du panier sur la page panier.html
function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const emptyCart = document.getElementById('emptyCart');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (cart.length === 0) {
        if (emptyCart) emptyCart.style.display = 'block';
        if (cartItemsContainer) cartItemsContainer.innerHTML = '';
        if (checkoutBtn) checkoutBtn.disabled = true;
        return;
    }
    
    if (emptyCart) emptyCart.style.display = 'none';
    if (checkoutBtn) checkoutBtn.disabled = false;
    
    let cartItemsHTML = '';
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        cartItemsHTML += `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p class="cart-item-price">${formatPrice(item.price)} XOF</p>
                    <div class="cart-item-actions">
                        <div class="quantity-control">
                            <button class="quantity-btn decrease">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn increase">+</button>
                        </div>
                        <button class="remove-item" data-id="${item.id}">Supprimer</button>
                    </div>
                </div>
                <div style="font-weight: bold; font-size: 1.2rem;">
                    ${formatPrice(itemTotal)} XOF
                </div>
            </div>
        `;
    });
    
    if (cartItemsContainer) {
        cartItemsContainer.innerHTML = cartItemsHTML;
    }
}

function updateOrderSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const subtotalEl = document.getElementById('subtotal');
    const totalEl = document.getElementById('total');
    
    if (subtotalEl) subtotalEl.textContent = `${formatPrice(subtotal)} XOF`;
    
    // Calculer les frais de livraison
    const shippingOption = document.querySelector('input[name="shipping"]:checked');
    let shipping = 0;
    
    if (shippingOption && shippingOption.value === 'delivery') {
        shipping = 1000; // Frais de livraison fixes pour l'exemple
    }
    
    const shippingEl = document.getElementById('shipping');
    if (shippingEl) {
        shippingEl.textContent = shipping > 0 ? `${formatPrice(shipping)} XOF` : '0 XOF';
    }
    
    const total = subtotal + shipping;
    if (totalEl) totalEl.textContent = `${formatPrice(total)} XOF`;
    
    // Mettre à jour le récapitulatif dans le formulaire de commande
    updateCheckoutOrderSummary(subtotal, shipping, total);
}

function updateShipping() {
    updateOrderSummary();
}

function updateCheckoutOrderSummary(subtotal, shipping, total) {
    const orderSummaryCheckout = document.getElementById('orderSummaryCheckout');
    if (!orderSummaryCheckout) return;
    
    let summaryHTML = `
        <div class="summary-row">
            <span>Sous-total (${cart.reduce((sum, item) => sum + item.quantity, 0)} articles)</span>
            <span>${formatPrice(subtotal)} XOF</span>
        </div>
        <div class="summary-row">
            <span>Frais de livraison</span>
            <span>${shipping > 0 ? `${formatPrice(shipping)} XOF` : '0 XOF'}</span>
        </div>
        <div class="summary-divider"></div>
        <div class="summary-row total">
            <span>Total</span>
            <span>${formatPrice(total)} XOF</span>
        </div>
    `;
    
    orderSummaryCheckout.innerHTML = summaryHTML;
}

// Processus de commande
function showCheckoutForm() {
    const cartContainer = document.querySelector('.cart-container');
    const checkoutFormContainer = document.getElementById('checkoutFormContainer');
    
    if (cartContainer && checkoutFormContainer) {
        cartContainer.style.display = 'none';
        checkoutFormContainer.style.display = 'block';
        
        // Faire défiler vers le formulaire
        checkoutFormContainer.scrollIntoView({ behavior: 'smooth' });
    }
}

function showCartItems() {
    const cartContainer = document.querySelector('.cart-container');
    const checkoutFormContainer = document.getElementById('checkoutFormContainer');
    
    if (cartContainer && checkoutFormContainer) {
        checkoutFormContainer.style.display = 'none';
        cartContainer.style.display = 'grid';
        
        // Faire défiler vers le panier
        cartContainer.scrollIntoView({ behavior: 'smooth' });
    }
}

function submitOrder(e) {
    e.preventDefault();
    
    // Récupérer les données du formulaire
    const name = document.getElementById('checkoutName').value;
    const phone = document.getElementById('checkoutPhone').value;
    const email = document.getElementById('checkoutEmail').value;
    const address = document.getElementById('checkoutAddress').value;
    const notes = document.getElementById('checkoutNotes').value;
    const shippingOption = document.querySelector('input[name="shipping"]:checked').value;
    const paymentOption = document.querySelector('input[name="payment"]:checked').value;
    
    // Vérifier l'adresse pour la livraison
    if (shippingOption === 'delivery' && (!address || address.trim() === '')) {
        alert('Veuillez fournir une adresse de livraison.');
        return;
    }
    
    // Générer un numéro de commande
    const orderNumber = 'CTB-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
    
    // Afficher la confirmation
    const checkoutFormContainer = document.getElementById('checkoutFormContainer');
    const orderConfirmation = document.getElementById('orderConfirmation');
    const orderNumberEl = document.getElementById('orderNumber');
    
    if (orderNumberEl) orderNumberEl.textContent = orderNumber;
    
    if (checkoutFormContainer && orderConfirmation) {
        checkoutFormContainer.style.display = 'none';
        orderConfirmation.style.display = 'block';
        
        // Vider le panier
        cart = [];
        updateCartCount();
        saveCartToStorage();
        
        // Faire défiler vers la confirmation
        orderConfirmation.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Dans une application réelle, ici on enverrait la commande au serveur
    console.log('Commande soumise:', {
        orderNumber,
        name,
        phone,
        email,
        address,
        notes,
        shipping: shippingOption,
        payment: paymentOption,
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    });
}

// FAQ
function toggleFAQ(e) {
    const faqItem = e.currentTarget.closest('.faq-item');
    faqItem.classList.toggle('active');
}

// Navigation par catégories
function scrollToCategory(categoryId) {
    const categorySection = document.getElementById(categoryId);
    if (categorySection) {
        const headerHeight = document.querySelector('header').offsetHeight;
        const offsetTop = categorySection.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Formulaire de contact
function submitContactForm(e) {
    e.preventDefault();
    
    // Récupérer les données du formulaire
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Ici, dans une application réelle, on enverrait les données au serveur
    console.log('Formulaire de contact soumis:', { name, email, phone, subject, message });
    
    // Afficher un message de confirmation
    alert('Merci pour votre message! Nous vous répondrons dans les plus brefs délais.');
    
    // Réinitialiser le formulaire
    e.target.reset();
}

// Stockage local
function saveCartToStorage() {
    localStorage.setItem('ctbango_cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('ctbango_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Menu mobile
function toggleMobileMenu() {
    if (navMenu) navMenu.classList.toggle('active');
}

// Utilitaires
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

// Navigation fluide pour les liens d'ancrage
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Ignorer les liens qui sont des ancres pour les catégories de produits
        if (href.startsWith('#') && window.location.pathname.includes('produits.html')) {
            // Ces liens sont gérés par scrollToCategory
            return;
        }
        
        // Pour les autres ancres (navigation sur la même page)
        if (href.startsWith('#') && href !== '#') {
            e.preventDefault();
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const offsetTop = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});