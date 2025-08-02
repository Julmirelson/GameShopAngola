// GameShop Angola - Interactive Experience
class GameShopInteractive {
    constructor() {
        this.particles = [];
        this.contactParticles = [];
        this.cursorTrails = [];
        this.cart = [];
        this.userXP = 1247;
        this.currentTheme = 'dark';
        this.audioEnabled = false;
        this.secretClicks = 0;
        this.konamiCode = [];
        this.konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
        this.secretModeActive = false;
        this.gamepadConnected = false;
        this.catalogo = [
            // Consoles
            {
                id: 1,
                name: 'PlayStation 5',
                price: 599999,
                category: 'console',
                image: 'ps5.jpg',
                description: 'Console de última geração da Sony com tecnologia de ponta',
                rating: 5,
                stock: 15,
                brand: 'Sony',
                availability: 'Em Stock'
            },
            {
                id: 2,
                name: 'Xbox Series X',
                price: 549999,
                oldPrice: 599999,
                category: 'console',
                image: 'xbox-series-x.jpg',
                description: 'Console mais poderoso da Microsoft com 12 TeraFLOPS',
                rating: 5,
                stock: 12,
                brand: 'Microsoft',
                availability: 'Promoção'
            },
            {
                id: 3,
                name: 'Xbox Series S',
                price: 399999,
                category: 'console',
                image: 'xbox-series-s.jpg',
                description: 'Console digital compacto e acessível para nova geração',
                rating: 4,
                stock: 20,
                brand: 'Microsoft',
                availability: 'Em Stock'
            },
            {
                id: 4,
                name: 'Nintendo Switch OLED',
                price: 449999,
                category: 'console',
                image: 'nintendo-switch.jpg',
                description: 'Console híbrido portátil com tela OLED melhorada',
                rating: 5,
                stock: 8,
                brand: 'Nintendo',
                availability: 'Limitado'
            },
            // Jogos PlayStation
            {
                id: 5,
                name: 'FIFA 23',
                price: 89999,
                category: 'games',
                image: 'fifa23.jpg',
                description: 'O melhor jogo de futebol com equipas angolanas',
                rating: 4,
                stock: 50,
                platform: 'PlayStation 5',
                availability: 'Digital/Físico'
            },
            {
                id: 6,
                name: 'God of War Ragnarök',
                price: 109999,
                category: 'games',
                image: 'gow-ragnarok.jpg',
                description: 'Épica continuação da saga nórdica de Kratos',
                rating: 5,
                stock: 25,
                platform: 'PlayStation 5',
                availability: 'Em Stock'
            },
            {
                id: 7,
                name: 'Spider-Man: Miles Morales',
                price: 79999,
                category: 'games',
                image: 'spiderman-miles.jpg',
                description: 'Aventura do novo Homem-Aranha em Nova York',
                rating: 5,
                stock: 30,
                platform: 'PlayStation 5',
                availability: 'Em Stock'
            },
            {
                id: 8,
                name: 'Call of Duty: Modern Warfare III',
                price: 119999,
                category: 'games',
                image: 'cod-mw3.jpg',
                description: 'O FPS mais popular com campanha e multiplayer',
                rating: 4,
                stock: 40,
                platform: 'Multi-plataforma',
                availability: 'Novo!'
            },
            // Acessórios
            {
                id: 9,
                name: 'DualSense Controller',
                price: 89999,
                category: 'accessories',
                image: 'dualsense.jpg',
                description: 'Comando sem fios para PlayStation 5 com feedback háptico',
                rating: 5,
                stock: 35,
                brand: 'Sony',
                availability: 'Em Stock'
            },
            {
                id: 10,
                name: 'Xbox Wireless Controller',
                price: 79999,
                category: 'accessories',
                image: 'xbox-controller.jpg',
                description: 'Comando oficial Xbox Series X|S com baixa latência',
                rating: 5,
                stock: 28,
                brand: 'Microsoft',
                availability: 'Em Stock'
            },
            {
                id: 11,
                name: 'Headset Gaming SteelSeries',
                price: 149999,
                category: 'accessories',
                image: 'steelseries-headset.jpg',
                description: 'Headset profissional com som surround 7.1',
                rating: 4,
                stock: 15,
                brand: 'SteelSeries',
                availability: 'Em Stock'
            },
            {
                id: 12,
                name: 'Teclado Gaming Razer',
                price: 199999,
                category: 'pc',
                image: 'razer-keyboard.jpg',
                description: 'Teclado mecânico RGB com switches Cherry MX',
                rating: 5,
                stock: 12,
                brand: 'Razer',
                availability: 'Em Stock'
            },
            // Mais produtos PC Gaming
            {
                id: 13,
                name: 'RTX 4070 Graphics Card',
                price: 799999,
                category: 'pc',
                image: 'rtx4070.jpg',
                description: 'Placa gráfica de última geração para gaming 4K',
                rating: 5,
                stock: 5,
                brand: 'NVIDIA',
                availability: 'Limitado'
            },
            {
                id: 14,
                name: 'Monitor Gaming 27" 144Hz',
                price: 399999,
                category: 'pc',
                image: 'gaming-monitor.jpg',
                description: 'Monitor gaming QHD com taxa de atualização de 144Hz',
                rating: 4,
                stock: 18,
                brand: 'ASUS',
                availability: 'Em Stock'
            },
            {
                id: 15,
                name: 'Cadeira Gamer RGB',
                price: 299999,
                category: 'accessories',
                image: 'gaming-chair.jpg',
                description: 'Cadeira ergonômica com iluminação RGB e massagem',
                rating: 4,
                stock: 10,
                brand: 'DXRacer',
                availability: 'Em Stock'
            }
        ];

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initCustomCursor();
        this.initParticles();
        this.initContactParticles();
        this.initTypewriter();
        this.initScrollReveal();
        this.initNavigation();
        this.initCatalog();
        this.initCart();
        this.initThemeToggle();
        this.initAudioControls();
        this.initTimeline();
        this.initTeamCards();
        this.initContactForm();
        this.initParallax();
        this.initLoadingScreen();
        this.initGamepadSupport();
        this.initEasterEggs();
        this.loadCartFromStorage();
        this.updateUserXP();
    }

    setupEventListeners() {
        window.addEventListener('resize', () => this.handleResize());
        window.addEventListener('scroll', () => this.handleScroll());
        window.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        window.addEventListener('click', (e) => this.handleClick(e));
        window.addEventListener('keydown', (e) => this.handleKeyDown(e));
        window.addEventListener('gamepadconnected', (e) => this.handleGamepadConnect(e));
        
        // Intersection Observer for scroll animations
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.reveal-text').forEach(el => {
            this.observer.observe(el);
        });
    }

    initCustomCursor() {
        const cursor = document.querySelector('.custom-cursor');
        const trails = [];

        document.addEventListener('mousemove', (e) => {
            // Update main cursor
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';

            // Create trail
            const trail = document.createElement('div');
            trail.className = 'cursor-trail';
            trail.style.left = e.clientX + 'px';
            trail.style.top = e.clientY + 'px';
            document.body.appendChild(trail);

            trails.push(trail);

            // Remove old trails
            if (trails.length > 10) {
                const oldTrail = trails.shift();
                oldTrail.remove();
            }

            // Fade out trails
            setTimeout(() => {
                trail.style.opacity = '0';
                setTimeout(() => trail.remove(), 200);
            }, 50);
        });

        // Hover effects
        document.querySelectorAll('button, a, .card-3d').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(1.5)';
                cursor.style.borderColor = '#00FF00';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursor.style.borderColor = '#00CFFF';
            });
        });
    }

    initParticles() {
        const canvas = document.getElementById('particleCanvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        this.resizeCanvas(canvas);

        // Create particles
        for (let i = 0; i < 100; i++) {
            this.particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                color: Math.random() > 0.5 ? '#00CFFF' : '#00FF00',
                life: Math.random() * 100
            });
        }

        this.animateParticles(canvas, ctx);
    }

    initContactParticles() {
        const canvas = document.getElementById('contactCanvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        this.resizeCanvas(canvas);

        // Create contact particles
        for (let i = 0; i < 80; i++) {
            this.contactParticles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                size: Math.random() * 1.5 + 0.5,
                color: '#9D00FF',
                alpha: Math.random() * 0.5 + 0.3
            });
        }

        this.animateContactParticles(canvas, ctx);
    }

    animateParticles(canvas, ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        this.particles.forEach((particle, index) => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life += 0.5;

            // Bounce off edges
            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

            // Draw particle
            ctx.save();
            ctx.globalAlpha = Math.sin(particle.life * 0.02) * 0.5 + 0.5;
            ctx.fillStyle = particle.color;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            // Connect nearby particles
            this.particles.forEach((otherParticle, otherIndex) => {
                if (index !== otherIndex) {
                    const distance = Math.sqrt(
                        Math.pow(particle.x - otherParticle.x, 2) +
                        Math.pow(particle.y - otherParticle.y, 2)
                    );

                    if (distance < 100) {
                        ctx.save();
                        ctx.globalAlpha = (100 - distance) / 100 * 0.2;
                        ctx.strokeStyle = '#00CFFF';
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particle.x, particle.y);
                        ctx.lineTo(otherParticle.x, otherParticle.y);
                        ctx.stroke();
                        ctx.restore();
                    }
                }
            });
        });

        requestAnimationFrame(() => this.animateParticles(canvas, ctx));
    }

    animateContactParticles(canvas, ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        this.contactParticles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;

            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

            ctx.save();
            ctx.globalAlpha = particle.alpha;
            ctx.fillStyle = particle.color;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });

        requestAnimationFrame(() => this.animateContactParticles(canvas, ctx));
    }

    initTypewriter() {
        const texts = [
            'Level Up Your Fun!',
            'GameShop Angola te conecta!',
            'Consoles, Jogos & Mais!',
            'Entrega em todo Angola!',
            'A tua loja gamer oficial!'
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const typewriterElement = document.getElementById('typewriter');

        const type = () => {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                typewriterElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typewriterElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentText.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typeSpeed = 500;
            }

            setTimeout(type, typeSpeed);
        };

        if (typewriterElement) {
            type();
        }
    }

    initScrollReveal() {
        const revealElements = document.querySelectorAll('.reveal-text');
        
        const reveal = () => {
            revealElements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const elementVisible = 150;

                if (elementTop < window.innerHeight - elementVisible) {
                    element.classList.add('revealed');
                }
            });
        };

        window.addEventListener('scroll', reveal);
        reveal(); // Initial check
    }

    initNavigation() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');

        hamburger?.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            this.playClickSound();
        });

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const target = link.getAttribute('href');
                if (target.startsWith('#')) {
                    e.preventDefault();
                    document.querySelector(target)?.scrollIntoView({
                        behavior: 'smooth'
                    });
                    navMenu.classList.remove('active');
                    this.playClickSound();
                }
            });
        });

        // Smooth scroll for all internal links
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    initCatalog() {
        this.loadCatalogProducts();
        this.initFilters();
    }

    loadCatalogProducts() {
        const catalogGrid = document.getElementById('catalogGrid');
        if (!catalogGrid) return;

        // Load first 8 products initially
        this.renderProducts(this.catalogo.slice(0, 8));

        // Load more button functionality
        const loadMoreBtn = document.querySelector('.load-more-btn');
        let currentIndex = 8;

        loadMoreBtn?.addEventListener('click', () => {
            const nextProducts = this.catalogo.slice(currentIndex, currentIndex + 4);
            this.renderProducts(nextProducts, true);
            currentIndex += 4;

            if (currentIndex >= this.catalogo.length) {
                loadMoreBtn.style.display = 'none';
            }
            this.playClickSound();
        });
    }

    renderProducts(products, append = false) {
        const catalogGrid = document.getElementById('catalogGrid');
        if (!catalogGrid) return;

        if (!append) {
            catalogGrid.innerHTML = '';
        }

        products.forEach(product => {
            const productCard = this.createProductCard(product);
            catalogGrid.appendChild(productCard);
        });

        // Re-initialize add to cart buttons
        this.initAddToCartButtons();
    }

    createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'featured-card';
        card.innerHTML = `
            <div class="card-3d">
                <div class="card-front">
                    <img src="data:image/svg+xml;base64,${this.generateProductSVG(product)}" alt="${product.name}">
                    <div class="card-overlay">
                        <h3>${product.name}</h3>
                        <div class="card-rating">
                            ${this.generateStarRating(product.rating)}
                        </div>
                        <span class="availability ${this.getAvailabilityClass(product.availability)}">${product.availability}</span>
                    </div>
                </div>
                <div class="card-back">
                    <div class="card-info">
                        <h3>${product.name}</h3>
                        <p class="price">
                            ${this.formatPrice(product.price)} Kz
                            ${product.oldPrice ? `<span class="old-price">${this.formatPrice(product.oldPrice)} Kz</span>` : ''}
                        </p>
                        <div class="shipping-info">
                            <i class="fas fa-truck"></i>
                            <span>Entrega 24h Luanda</span>
                        </div>
                        <button class="add-to-cart-btn" data-product='${JSON.stringify(product)}'>
                            <i class="fas fa-cart-plus"></i>
                            Adicionar ao Carrinho
                        </button>
                    </div>
                </div>
            </div>
        `;
        return card;
    }

    generateProductSVG(product) {
        const colors = {
            console: '#00CFFF',
            games: '#FF0000',
            accessories: '#00FF00',
            pc: '#9D00FF'
        };
        
        const color = colors[product.category] || '#00CFFF';
        const svg = `
            <svg width="200" height="280" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="200" height="280" rx="10" fill="url(#gradient0)"/>
                <text x="100" y="120" font-family="Orbitron" font-size="16" fill="${color}" text-anchor="middle">${product.name}</text>
                <text x="100" y="140" font-family="Orbitron" font-size="12" fill="${color}" text-anchor="middle">${product.category}</text>
                <text x="100" y="180" font-family="Orbitron" font-size="10" fill="#FFD700" text-anchor="middle">${product.availability}</text>
                <defs>
                    <linearGradient id="gradient0" x1="0" y1="0" x2="200" y2="280" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#1E0236"/>
                        <stop offset="1" stop-color="${color}"/>
                    </linearGradient>
                </defs>
            </svg>
        `;
        return btoa(svg);
    }

    generateStarRating(rating) {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                stars += '<i class="fas fa-star"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }
        return stars;
    }

    getAvailabilityClass(availability) {
        const classes = {
            'Em Stock': '',
            'Promoção': 'promo',
            'Novo!': 'new',
            'Limitado': 'limited'
        };
        return classes[availability] || '';
    }

    initFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');
                
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // Filter products
                let filteredProducts = filter === 'all' 
                    ? this.catalogo 
                    : this.catalogo.filter(product => product.category === filter);

                this.renderProducts(filteredProducts);
                this.playClickSound();
            });
        });
    }

    initAddToCartButtons() {
        const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
        
        addToCartButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const productData = JSON.parse(button.getAttribute('data-product'));
                this.addToCart(productData);
            });
        });
    }

    addToCart(product) {
        const existingItem = this.cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({ ...product, quantity: 1 });
        }

        this.updateCartUI();
        this.saveCartToStorage();
        this.showNotification(`${product.name} adicionado ao carrinho!`);
        this.playClickSound();
        this.addXP(10);

        // Animate button
        const button = event.target.closest('.add-to-cart-btn');
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
    }

    initCart() {
        const cartBtn = document.getElementById('cartBtn');
        const cartModal = document.getElementById('cartModal');
        const closeCart = document.getElementById('closeCart');
        const checkoutBtn = document.getElementById('checkoutBtn');

        cartBtn?.addEventListener('click', () => {
            cartModal.classList.add('active');
            this.updateCartDisplay();
            this.playClickSound();
        });

        closeCart?.addEventListener('click', () => {
            cartModal.classList.remove('active');
            this.playClickSound();
        });

        cartModal?.addEventListener('click', (e) => {
            if (e.target === cartModal) {
                cartModal.classList.remove('active');
            }
        });

        checkoutBtn?.addEventListener('click', () => {
            this.processCheckout();
        });
    }

    updateCartUI() {
        const cartCount = document.getElementById('cartCount');
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        
        if (cartCount) {
            cartCount.textContent = totalItems;
            cartCount.style.animation = 'pulse 0.3s ease';
            setTimeout(() => {
                cartCount.style.animation = '';
            }, 300);
        }
    }

    updateCartDisplay() {
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        const progressFill = document.getElementById('progressFill');

        if (!cartItems) return;

        if (this.cart.length === 0) {
            cartItems.innerHTML = '<p style="text-align: center; color: #888; padding: 20px;">Seu carrinho está vazio</p>';
            cartTotal.textContent = '0 Kz';
            progressFill.style.width = '0%';
            return;
        }

        cartItems.innerHTML = '';
        let total = 0;

        this.cart.forEach((item, index) => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <p>${this.formatPrice(item.price)} Kz</p>
                </div>
                <div class="item-quantity">
                    <button class="qty-btn" onclick="gameShop.updateQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="gameShop.updateQuantity(${index}, 1)">+</button>
                </div>
                <button class="remove-item" onclick="gameShop.removeFromCart(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            cartItems.appendChild(itemElement);
            total += item.price * item.quantity;
        });

        cartTotal.textContent = this.formatPrice(total) + ' Kz';
        
        // Update progress bar (simulating XP progress)
        const progress = Math.min((total / 1000000) * 100, 100);
        progressFill.style.width = progress + '%';
    }

    updateQuantity(index, change) {
        if (this.cart[index]) {
            this.cart[index].quantity += change;
            if (this.cart[index].quantity <= 0) {
                this.cart.splice(index, 1);
            }
            this.updateCartUI();
            this.updateCartDisplay();
            this.saveCartToStorage();
            this.playClickSound();
        }
    }

    removeFromCart(index) {
        if (this.cart[index]) {
            const removedItem = this.cart.splice(index, 1)[0];
            this.updateCartUI();
            this.updateCartDisplay();
            this.saveCartToStorage();
            this.showNotification(`${removedItem.name} removido do carrinho`);
            this.playClickSound();
        }
    }

    processCheckout() {
        if (this.cart.length === 0) {
            this.showNotification('Seu carrinho está vazio!', 'error');
            return;
        }

        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const xpGained = Math.floor(total / 1000);
        
        // Close cart modal
        document.getElementById('cartModal').classList.remove('active');
        
        // Show success modal
        this.showSuccessModal(xpGained);
        
        // Clear cart
        this.cart = [];
        this.updateCartUI();
        this.saveCartToStorage();
        
        // Add XP
        this.addXP(xpGained);
    }

    showSuccessModal(xpGained) {
        const successModal = document.getElementById('successModal');
        const xpGainElement = successModal.querySelector('.xp-gain');
        
        if (xpGainElement) {
            xpGainElement.textContent = `+${xpGained} XP`;
        }
        
        successModal.classList.add('active');
        
        // Create confetti
        this.createConfetti();
        
        // Auto close after 3 seconds
        setTimeout(() => {
            successModal.classList.remove('active');
        }, 3000);
    }

    createConfetti() {
        const canvas = document.getElementById('confettiCanvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = 400;
        canvas.height = 400;

        const particles = [];
        const colors = ['#00CFFF', '#00FF00', '#9D00FF', '#FFD700'];

        // Create confetti particles
        for (let i = 0; i < 50; i++) {
            particles.push({
                x: canvas.width / 2,
                y: canvas.height / 2,
                vx: (Math.random() - 0.5) * 10,
                vy: Math.random() * -10 - 5,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 5 + 2,
                gravity: 0.3,
                life: 100
            });
        }

        const animateConfetti = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach((particle, index) => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                particle.vy += particle.gravity;
                particle.life--;

                if (particle.life <= 0) {
                    particles.splice(index, 1);
                    return;
                }

                ctx.save();
                ctx.globalAlpha = particle.life / 100;
                ctx.fillStyle = particle.color;
                ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
                ctx.restore();
            });

            if (particles.length > 0) {
                requestAnimationFrame(animateConfetti);
            }
        };

        animateConfetti();
    }

    initThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        
        themeToggle?.addEventListener('click', () => {
            this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', this.currentTheme);
            
            const icon = themeToggle.querySelector('i');
            icon.className = this.currentTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
            
            this.playClickSound();
            this.showNotification(`Tema ${this.currentTheme === 'dark' ? 'escuro' : 'claro'} ativado!`);
        });
    }

    initAudioControls() {
        const audioToggle = document.getElementById('audioToggle');
        
        audioToggle?.addEventListener('click', () => {
            this.audioEnabled = !this.audioEnabled;
            const icon = audioToggle.querySelector('i');
            icon.className = this.audioEnabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
            
            if (this.audioEnabled) {
                this.playBackgroundMusic();
                this.showNotification('Áudio ativado!');
            } else {
                this.stopBackgroundMusic();
                this.showNotification('Áudio desativado');
            }
        });
    }

    playBackgroundMusic() {
        const music = document.getElementById('backgroundMusic');
        if (music && this.audioEnabled) {
            music.volume = 0.1;
            music.play().catch(() => {
                // Autoplay was prevented
            });
        }
    }

    stopBackgroundMusic() {
        const music = document.getElementById('backgroundMusic');
        if (music) {
            music.pause();
            music.currentTime = 0;
        }
    }

    playClickSound() {
        if (!this.audioEnabled) return;
        
        // Create a simple click sound using Web Audio API
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    }

    initTimeline() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, { threshold: 0.3 });

        timelineItems.forEach(item => {
            timelineObserver.observe(item);
        });
    }

    initTeamCards() {
        const teamCards = document.querySelectorAll('.team-card');
        
        teamCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.playHoverSound();
            });
        });
    }

    playHoverSound() {
        if (!this.audioEnabled) return;
        
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.05);
    }

    initContactForm() {
        const contactForm = document.getElementById('contactForm');
        
        contactForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simple form validation
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Simulate form submission
            this.showNotification('Mensagem enviada com sucesso! Entraremos em contacto em breve.');
            contactForm.reset();
            this.addXP(50);
            this.playClickSound();
        });

        // Form field animations
        const formGroups = contactForm?.querySelectorAll('.form-group');
        formGroups?.forEach(group => {
            const input = group.querySelector('input, textarea, select');
            const label = group.querySelector('label');
            
            input?.addEventListener('focus', () => {
                group.classList.add('focused');
            });
            
            input?.addEventListener('blur', () => {
                if (!input.value) {
                    group.classList.remove('focused');
                }
            });
        });
    }

    initParallax() {
        const floatingConsoles = document.querySelectorAll('.floating-console');
        
        document.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            
            floatingConsoles.forEach((console, index) => {
                const speed = (index + 1) * 0.5;
                const x = (mouseX - 0.5) * speed * 20;
                const y = (mouseY - 0.5) * speed * 20;
                
                console.style.transform = `translate(${x}px, ${y}px) rotateX(${y * 0.5}deg) rotateY(${x * 0.5}deg)`;
            });
        });
    }

    initLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        
        // Simulate loading time
        setTimeout(() => {
            loadingScreen?.classList.add('hidden');
            
            // Start background music after loading
            if (this.audioEnabled) {
                setTimeout(() => this.playBackgroundMusic(), 1000);
            }
        }, 2000);
    }

    initGamepadSupport() {
        window.addEventListener('gamepadconnected', (e) => {
            this.gamepadConnected = true;
            this.showNotification('🎮 Gamepad conectado!');
            console.log('Gamepad connected:', e.gamepad);
        });

        // Gamepad polling
        const pollGamepad = () => {
            if (this.gamepadConnected) {
                const gamepads = navigator.getGamepads();
                const gamepad = gamepads[0];
                
                if (gamepad) {
                    // Handle gamepad input
                    if (gamepad.buttons[0].pressed) { // A button
                        // Simulate click on focused element
                        const focusedElement = document.activeElement;
                        if (focusedElement && focusedElement.click) {
                            focusedElement.click();
                        }
                    }
                }
            }
            requestAnimationFrame(pollGamepad);
        };
        
        pollGamepad();
    }

    initEasterEggs() {
        // Konami Code
        document.addEventListener('keydown', (e) => {
            this.konamiCode.push(e.code);
            if (this.konamiCode.length > this.konamiSequence.length) {
                this.konamiCode.shift();
            }
            
            if (this.konamiCode.join(',') === this.konamiSequence.join(',')) {
                this.activateKonamiMode();
            }
        });

        // Secret click combo
        document.addEventListener('click', () => {
            this.secretClicks++;
            if (this.secretClicks >= 10) {
                this.activateSecretMode();
                this.secretClicks = 0;
            }
            
            // Reset counter after 2 seconds
            setTimeout(() => {
                this.secretClicks = 0;
            }, 2000);
        });
    }

    activateKonamiMode() {
        this.showNotification('🎮 CÓDIGO KONAMI ATIVADO! Desconto especial desbloqueado!');
        document.body.style.filter = 'hue-rotate(180deg) brightness(1.2)';
        
        // Add special effects
        this.addSpecialEffects();
        
        // Reset after 10 seconds
        setTimeout(() => {
            document.body.style.filter = '';
            this.showNotification('Modo especial desativado');
        }, 10000);
    }

    activateSecretMode() {
        if (this.secretModeActive) return;
        
        this.secretModeActive = true;
        this.showNotification('🔥 MODO SECRETO! XP duplicado por 1 minuto!');
        
        // Double XP for 1 minute
        setTimeout(() => {
            this.secretModeActive = false;
            this.showNotification('Modo secreto expirado');
        }, 60000);
    }

    addSpecialEffects() {
        // Add glitch effect to random elements
        const elements = document.querySelectorAll('h1, h2, h3, .section-title');
        elements.forEach(el => {
            el.style.animation = 'glitch 0.3s infinite';
        });
        
        setTimeout(() => {
            elements.forEach(el => {
                el.style.animation = '';
            });
        }, 5000);
    }

    addXP(amount) {
        const multiplier = this.secretModeActive ? 2 : 1;
        this.userXP += amount * multiplier;
        this.updateUserXP();
        
        // Show XP gain animation
        this.showXPGain(amount * multiplier);
    }

    updateUserXP() {
        const xpElement = document.getElementById('userXP');
        if (xpElement) {
            xpElement.textContent = `${this.userXP} XP`;
        }
    }

    showXPGain(amount) {
        const xpElement = document.getElementById('userXP');
        if (!xpElement) return;
        
        const gainElement = document.createElement('div');
        gainElement.textContent = `+${amount} XP`;
        gainElement.style.cssText = `
            position: absolute;
            top: -20px;
            right: 0;
            color: #FFD700;
            font-family: 'Press Start 2P';
            font-size: 12px;
            animation: slideUp 2s ease forwards;
            pointer-events: none;
            z-index: 1000;
        `;
        
        xpElement.style.position = 'relative';
        xpElement.appendChild(gainElement);
        
        setTimeout(() => {
            gainElement.remove();
        }, 2000);
    }

    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // Hide notification
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    saveCartToStorage() {
        localStorage.setItem('gameshop_cart', JSON.stringify(this.cart));
    }

    loadCartFromStorage() {
        const savedCart = localStorage.getItem('gameshop_cart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
            this.updateCartUI();
        }
    }

    formatPrice(price) {
        return price.toLocaleString('pt-AO');
    }

    resizeCanvas(canvas) {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }

    handleResize() {
        const particleCanvas = document.getElementById('particleCanvas');
        const contactCanvas = document.getElementById('contactCanvas');
        
        if (particleCanvas) this.resizeCanvas(particleCanvas);
        if (contactCanvas) this.resizeCanvas(contactCanvas);
    }

    handleScroll() {
        // Add scroll-based animations
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Parallax effect for hero elements
        const heroElements = document.querySelectorAll('.floating-console');
        heroElements.forEach((element, index) => {
            const speed = (index + 1) * 0.2;
            element.style.transform += ` translateY(${rate * speed}px)`;
        });
    }

    handleMouseMove(e) {
        // Mouse move effects handled in other methods
    }

    handleClick(e) {
        // Create ripple effect
        const ripple = document.createElement('div');
        ripple.className = 'ripple';
        
        const rect = e.target.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        e.target.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    handleKeyDown(e) {
        // Keyboard navigation
        if (e.key === 'Escape') {
            // Close any open modals
            document.querySelectorAll('.cart-modal, .success-modal').forEach(modal => {
                modal.classList.remove('active');
            });
        }
    }

    handleGamepadConnect(e) {
        this.gamepadConnected = true;
        this.showNotification('🎮 Gamepad conectado!');
    }
}

// CSS Animations injection
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        0% { transform: translateY(0); opacity: 1; }
        100% { transform: translateY(-30px); opacity: 0; }
    }

    @keyframes glitch {
        0%, 100% { transform: translate(0); }
        20% { transform: translate(-2px, 2px); }
        40% { transform: translate(-2px, -2px); }
        60% { transform: translate(2px, 2px); }
        80% { transform: translate(2px, -2px); }
    }
`;
document.head.appendChild(style);

// Initialize the GameShop experience
const gameShop = new GameShopInteractive();

// Make it globally accessible for inline event handlers
window.gameShop = gameShop;