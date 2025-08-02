// GameShop Angola - Advanced Interactive Features
// Author: GameShop Development Team
// Version: 2.0

class GameShopInteractive {
    constructor() {
        this.cart = [];
        this.userXP = 1247;
        this.isAudioEnabled = false;
        this.isDarkTheme = true;
        this.particles = [];
        this.contactParticles = [];
        this.mousePos = { x: 0, y: 0 };
        this.cursorTrail = [];
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initCustomCursor();
        this.initParticleSystem();
        this.initTypewriter();
        this.initScrollAnimations();
        this.initNavigation();
        this.initCatalog();
        this.initCart();
        this.initThemeToggle();
        this.initAudioControls();
        this.initContactCanvas();
        this.initTimeline();
        this.initTeamCards();
        this.initParallax();
        this.initLoadingScreen();
        this.initGamepadSupport();
        this.initEasterEggs();
    }

    setupEventListeners() {
        window.addEventListener('load', () => this.handleLoad());
        window.addEventListener('scroll', () => this.handleScroll());
        window.addEventListener('resize', () => this.handleResize());
        window.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        window.addEventListener('click', (e) => this.handleClick(e));
        document.addEventListener('keydown', (e) => this.handleKeyDown(e));
    }

    // Custom Cursor System
    initCustomCursor() {
        this.cursor = document.querySelector('.custom-cursor');
        this.cursorTrailElement = document.querySelector('.cursor-trail');
        
        if (!this.cursor) return;

        // Hide default cursor and show custom
        document.body.style.cursor = 'none';
        
        // Trail effect
        setInterval(() => {
            if (this.cursorTrail.length > 0) {
                const trail = this.cursorTrail.shift();
                this.createTrailParticle(trail.x, trail.y);
            }
        }, 50);
    }

    handleMouseMove(e) {
        this.mousePos = { x: e.clientX, y: e.clientY };
        
        if (this.cursor) {
            this.cursor.style.left = e.clientX + 'px';
            this.cursor.style.top = e.clientY + 'px';
            
            // Add to trail
            this.cursorTrail.push({ x: e.clientX, y: e.clientY });
            if (this.cursorTrail.length > 5) {
                this.cursorTrail.shift();
            }
        }

        // Parallax effect for floating elements
        this.updateParallax(e);
    }

    handleClick(e) {
        if (this.cursor) {
            this.cursor.classList.add('active');
            setTimeout(() => {
                this.cursor.classList.remove('active');
            }, 300);
        }

        // Create click ripple effect
        this.createRippleEffect(e.clientX, e.clientY);
        
        // Audio feedback
        this.playClickSound();
    }

    createTrailParticle(x, y) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = 'var(--electric-blue)';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9998';
        particle.style.opacity = '0.8';
        particle.style.transition = 'all 0.5s ease';
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.style.opacity = '0';
            particle.style.transform = 'scale(0)';
        }, 100);
        
        setTimeout(() => {
            document.body.removeChild(particle);
        }, 600);
    }

    createRippleEffect(x, y) {
        const ripple = document.createElement('div');
        ripple.style.position = 'fixed';
        ripple.style.left = (x - 25) + 'px';
        ripple.style.top = (y - 25) + 'px';
        ripple.style.width = '50px';
        ripple.style.height = '50px';
        ripple.style.border = '2px solid var(--neon-green)';
        ripple.style.borderRadius = '50%';
        ripple.style.pointerEvents = 'none';
        ripple.style.zIndex = '9999';
        ripple.style.animation = 'rippleExpand 0.6s ease-out forwards';
        
        document.body.appendChild(ripple);
        
        setTimeout(() => {
            document.body.removeChild(ripple);
        }, 600);
    }

    // Particle Systems
    initParticleSystem() {
        this.particleCanvas = document.getElementById('particleCanvas');
        if (!this.particleCanvas) return;
        
        this.particleCtx = this.particleCanvas.getContext('2d');
        this.resizeParticleCanvas();
        this.createParticles();
        this.animateParticles();
    }

    resizeParticleCanvas() {
        if (!this.particleCanvas) return;
        
        this.particleCanvas.width = window.innerWidth;
        this.particleCanvas.height = window.innerHeight;
    }

    createParticles() {
        const particleCount = Math.floor((window.innerWidth * window.innerHeight) / 15000);
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.particleCanvas.width,
                y: Math.random() * this.particleCanvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2,
                color: Math.random() > 0.5 ? '#00CFFF' : '#00FF00'
            });
        }
    }

    animateParticles() {
        if (!this.particleCtx) return;
        
        this.particleCtx.clearRect(0, 0, this.particleCanvas.width, this.particleCanvas.height);
        
        this.particles.forEach((particle, index) => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Wrap around edges
            if (particle.x < 0) particle.x = this.particleCanvas.width;
            if (particle.x > this.particleCanvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.particleCanvas.height;
            if (particle.y > this.particleCanvas.height) particle.y = 0;
            
            // Mouse interaction
            const dx = this.mousePos.x - particle.x;
            const dy = this.mousePos.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                particle.vx += dx * 0.0001;
                particle.vy += dy * 0.0001;
            }
            
            // Draw particle
            this.particleCtx.globalAlpha = particle.opacity;
            this.particleCtx.fillStyle = particle.color;
            this.particleCtx.beginPath();
            this.particleCtx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.particleCtx.fill();
            
            // Draw connections
            this.particles.forEach((otherParticle, otherIndex) => {
                if (index !== otherIndex) {
                    const dx2 = particle.x - otherParticle.x;
                    const dy2 = particle.y - otherParticle.y;
                    const distance2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
                    
                    if (distance2 < 100) {
                        this.particleCtx.globalAlpha = (100 - distance2) / 100 * 0.2;
                        this.particleCtx.strokeStyle = particle.color;
                        this.particleCtx.lineWidth = 0.5;
                        this.particleCtx.beginPath();
                        this.particleCtx.moveTo(particle.x, particle.y);
                        this.particleCtx.lineTo(otherParticle.x, otherParticle.y);
                        this.particleCtx.stroke();
                    }
                }
            });
        });
        
        requestAnimationFrame(() => this.animateParticles());
    }

    // Typewriter Effect
    initTypewriter() {
        const typewriterElement = document.getElementById('typewriter');
        if (!typewriterElement) return;
        
        const texts = [
            'Level Up Your Fun!',
            'Conecte-se ao Mundo Gamer!',
            'Experiência Premium!',
            'Gaming Revolution!'
        ];
        
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        
        const typeText = () => {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                typewriterElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typewriterElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }
            
            // Adjust typing speed
            let typeSpeed = isDeleting ? 50 : 100;
            
            if (!isDeleting && charIndex === currentText.length) {
                typeSpeed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typeSpeed = 500; // Pause before next text
            }
            
            setTimeout(typeText, typeSpeed);
        };
        
        typeText();
    }

    // Scroll Animations
    initScrollAnimations() {
        this.observeElements();
        this.initScrollIndicator();
    }

    observeElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    
                    // Special animations for different elements
                    if (entry.target.classList.contains('timeline-item')) {
                        this.animateTimelineItem(entry.target);
                    }
                    
                    if (entry.target.classList.contains('featured-card')) {
                        this.animateCard(entry.target);
                    }
                }
            });
        }, { threshold: 0.1 });

        // Observe all reveal elements
        document.querySelectorAll('.reveal-text, .timeline-item, .featured-card').forEach(el => {
            observer.observe(el);
        });
    }

    animateTimelineItem(item) {
        item.style.animation = 'slideInFromLeft 0.8s ease forwards';
        
        if (item.querySelector(':nth-child(even)')) {
            item.style.animation = 'slideInFromRight 0.8s ease forwards';
        }
    }

    animateCard(card) {
        const delay = Array.from(card.parentNode.children).indexOf(card) * 0.2;
        card.style.animationDelay = delay + 's';
        card.classList.add('zoom-in');
    }

    initScrollIndicator() {
        const scrollIndicator = document.querySelector('.scroll-indicator');
        if (!scrollIndicator) return;
        
        scrollIndicator.addEventListener('click', () => {
            document.querySelector('#featured').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    // Navigation
    initNavigation() {
        const navbar = document.querySelector('.navbar');
        const navLinks = document.querySelectorAll('.nav-link');
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        // Scroll effect on navbar
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
        
        // Smooth scrolling for navigation links
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
                
                // Update active link
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            });
        });
        
        // Mobile menu toggle
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });
        }
    }

    // Catalog System
    initCatalog() {
        this.products = [
            {
                id: 1,
                name: 'Cyberpunk 2077',
                price: 59999,
                category: 'games',
                rating: 4.5,
                image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI4MCIgdmlld0JveD0iMCAwIDIwMCAyODAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjgwIiByeD0iMTAiIGZpbGw9InVybCgjZ3JhZGllbnQwKSIvPgo8dGV4dCB4PSIxMDAiIHk9IjE1MCIgZm9udC1mYW1pbHk9Ik9yYml0cm9uIiBmb250LXNpemU9IjE2IiBmaWxsPSIjMDBDRkZGIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5DeWJlcnB1bmsgMjA3NzwvdGV4dD4KPHN0b3Agc3RvcC1jb2xvcj0iIzFFMDIzNiIvPgo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwMENGRkYiLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8L3N2Zz4K'
            },
            {
                id: 2,
                name: 'PlayStation 5',
                price: 599999,
                category: 'console',
                rating: 5,
                image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI4MCIgdmlld0JveD0iMCAwIDIwMCAyODAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjgwIiByeD0iMTAiIGZpbGw9InVybCgjZ3JhZGllbnQwKSIvPgo8dGV4dCB4PSIxMDAiIHk9IjE1MCIgZm9udC1mYW1pbHk9Ik9yYml0cm9uIiBmb250LXNpemU9IjE2IiBmaWxsPSIjMDBGRjAwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5QUzUgQ29uc29sZTwvdGV4dD4KPHN0b3Agc3RvcC1jb2xvcj0iIzAwRkYwMCIvPgo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxRTAyMzYiLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8L3N2Zz4K'
            },
            {
                id: 3,
                name: 'God of War',
                price: 45999,
                category: 'games',
                rating: 5,
                image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI4MCIgdmlld0JveD0iMCAwIDIwMCAyODAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjgwIiByeD0iMTAiIGZpbGw9InVybCgjZ3JhZGllbnQwKSIvPgo8dGV4dCB4PSIxMDAiIHk9IjE1MCIgZm9udC1mYW1pbHk9Ik9yYml0cm9uIiBmb250LXNpemU9IjE2IiBmaWxsPSIjRkYwMDAwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Hb2Qgb2YgV2FyPC90ZXh0Pgo8c3RvcCBzdG9wLWNvbG9yPSIjRkYwMDAwIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzFFMDIzNiIvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+Cjwvc3ZnPgo='
            },
            {
                id: 4,
                name: 'Xbox Series X',
                price: 549999,
                category: 'console',
                rating: 4.8,
                image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI4MCIgdmlld0JveD0iMCAwIDIwMCAyODAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjgwIiByeD0iMTAiIGZpbGw9InVybCgjZ3JhZGllbnQwKSIvPgo8dGV4dCB4PSIxMDAiIHk9IjE1MCIgZm9udC1mYW1pbHk9Ik9yYml0cm9uIiBmb250LXNpemU9IjE2IiBmaWxsPSIjOUQwMEZGIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5YYm94IFNlcmllcyBYPC90ZXh0Pgo8c3RvcCBzdG9wLWNvbG9yPSIjOUQwMEZGIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzFFMDIzNiIvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+Cjwvc3ZnPgo='
            },
            {
                id: 5,
                name: 'DualSense Controller',
                price: 69999,
                category: 'accessories',
                rating: 4.7,
                image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI4MCIgdmlld0JveD0iMCAwIDIwMCAyODAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjgwIiByeD0iMTAiIGZpbGw9InVybCgjZ3JhZGllbnQwKSIvPgo8dGV4dCB4PSIxMDAiIHk9IjE1MCIgZm9udC1mYW1pbHk9Ik9yYml0cm9uIiBmb250LXNpemU9IjE2IiBmaWxsPSIjRkZENzAwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5EdWFsU2Vuc2U8L3RleHQ+CjxzdG9wIHN0b3AtY29sb3I9IiNGRkQ3MDAiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMUUwMjM2Ii8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPC9zdmc+Cg=='
            },
            {
                id: 6,
                name: 'The Last of Us Part II',
                price: 39999,
                category: 'games',
                rating: 4.9,
                image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI4MCIgdmlld0JveD0iMCAwIDIwMCAyODAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjgwIiByeD0iMTAiIGZpbGw9InVybCgjZ3JhZGllbnQwKSIvPgo8dGV4dCB4PSIxMDAiIHk9IjE1MCIgZm9udC1mYW1pbHk9Ik9yYml0cm9uIiBmb250LXNpemU9IjE0IiBmaWxsPSIjRkYwMDQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5UAEFTVG9mVXMgMjwvdGV4dD4KPHN0b3Agc3RvcC1jb2xvcj0iI0ZGMDAwMCIvPgo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxRTAyMzYiLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8L3N2Zz4K'
            }
        ];
        
        this.loadCatalogProducts();
        this.initCatalogFilters();
    }

    loadCatalogProducts(filter = 'all') {
        const catalogGrid = document.getElementById('catalogGrid');
        if (!catalogGrid) return;
        
        const filteredProducts = filter === 'all' 
            ? this.products 
            : this.products.filter(product => product.category === filter);
        
        catalogGrid.innerHTML = '';
        
        filteredProducts.forEach((product, index) => {
            const productCard = this.createProductCard(product, index);
            catalogGrid.appendChild(productCard);
        });
    }

    createProductCard(product, index) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = (index * 0.1) + 's';
        
        card.innerHTML = `
            <div class="card-3d">
                <div class="card-front">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="card-overlay">
                        <h3>${product.name}</h3>
                        <div class="card-rating">
                            ${this.createStarRating(product.rating)}
                        </div>
                    </div>
                </div>
                <div class="card-back">
                    <div class="card-info">
                        <h3>${product.name}</h3>
                        <p class="price">${this.formatPrice(product.price)} Kz</p>
                        <button class="add-to-cart-btn" data-product-id="${product.id}">
                            <i class="fas fa-cart-plus"></i>
                            Adicionar
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Add click event for add to cart
        const addBtn = card.querySelector('.add-to-cart-btn');
        addBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.addToCart(product);
        });
        
        return card;
    }

    createStarRating(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        let starsHTML = '';
        
        for (let i = 0; i < fullStars; i++) {
            starsHTML += '<i class="fas fa-star"></i>';
        }
        
        if (hasHalfStar) {
            starsHTML += '<i class="fas fa-star-half-alt"></i>';
        }
        
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        for (let i = 0; i < emptyStars; i++) {
            starsHTML += '<i class="far fa-star"></i>';
        }
        
        return starsHTML;
    }

    initCatalogFilters() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                
                // Add active class to clicked button
                btn.classList.add('active');
                
                // Filter products
                const filter = btn.getAttribute('data-filter');
                this.loadCatalogProducts(filter);
                
                // Add animation effect
                btn.classList.add('glitch');
                setTimeout(() => btn.classList.remove('glitch'), 300);
            });
        });
    }

    // Cart System
    initCart() {
        const cartBtn = document.getElementById('cartBtn');
        const cartModal = document.getElementById('cartModal');
        const closeCart = document.getElementById('closeCart');
        const checkoutBtn = document.getElementById('checkoutBtn');
        
        cartBtn?.addEventListener('click', () => this.openCart());
        closeCart?.addEventListener('click', () => this.closeCart());
        checkoutBtn?.addEventListener('click', () => this.checkout());
        
        // Close cart when clicking outside
        cartModal?.addEventListener('click', (e) => {
            if (e.target === cartModal) {
                this.closeCart();
            }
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
        this.updateCartCount();
        this.addXP(10); // Reward for adding to cart
        
        // Animate cart button
        const cartBtn = document.getElementById('cartBtn');
        cartBtn.classList.add('zoom-in');
        setTimeout(() => cartBtn.classList.remove('zoom-in'), 300);
        
        // Show notification
        this.showNotification(`${product.name} adicionado ao carrinho!`, 'success');
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.updateCartUI();
        this.updateCartCount();
    }

    updateCartCount() {
        const cartCount = document.getElementById('cartCount');
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        
        if (cartCount) {
            cartCount.textContent = totalItems;
            cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
        }
    }

    updateCartUI() {
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        const progressFill = document.getElementById('progressFill');
        
        if (!cartItems) return;
        
        cartItems.innerHTML = '';
        let total = 0;
        
        if (this.cart.length === 0) {
            cartItems.innerHTML = '<p style="text-align: center; color: var(--electric-blue); padding: 20px;">Seu carrinho está vazio</p>';
        } else {
            this.cart.forEach(item => {
                const itemElement = this.createCartItem(item);
                cartItems.appendChild(itemElement);
                total += item.price * item.quantity;
            });
        }
        
        if (cartTotal) {
            cartTotal.textContent = this.formatPrice(total) + ' Kz';
        }
        
        // Update progress bar (simulating XP progress to checkout)
        const progress = Math.min((total / 100000) * 100, 100);
        if (progressFill) {
            progressFill.style.width = progress + '%';
        }
    }

    createCartItem(item) {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.style.cssText = `
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 15px;
            background: rgba(0, 207, 255, 0.05);
            border-radius: 10px;
            margin-bottom: 10px;
            border: 1px solid var(--electric-blue);
        `;
        
        itemElement.innerHTML = `
            <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; border-radius: 8px; object-fit: cover;">
            <div style="flex: 1;">
                <h4 style="color: var(--neon-green); font-size: 14px; margin: 0 0 5px 0;">${item.name}</h4>
                <p style="color: var(--electric-blue); margin: 0; font-size: 12px;">Qtd: ${item.quantity}</p>
                <p style="color: var(--electric-blue); margin: 5px 0 0 0; font-weight: bold;">${this.formatPrice(item.price * item.quantity)} Kz</p>
            </div>
            <button onclick="gameShop.removeFromCart(${item.id})" style="background: var(--danger-red); border: none; color: white; width: 30px; height: 30px; border-radius: 50%; cursor: none; transition: all 0.3s ease;">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        return itemElement;
    }

    openCart() {
        const cartModal = document.getElementById('cartModal');
        if (cartModal) {
            cartModal.classList.add('active');
            this.updateCartUI();
        }
    }

    closeCart() {
        const cartModal = document.getElementById('cartModal');
        if (cartModal) {
            cartModal.classList.remove('active');
        }
    }

    checkout() {
        if (this.cart.length === 0) {
            this.showNotification('Seu carrinho está vazio!', 'error');
            return;
        }
        
        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        // Simulate checkout process
        this.showLoading();
        
        setTimeout(() => {
            this.hideLoading();
            this.cart = [];
            this.updateCartUI();
            this.updateCartCount();
            this.closeCart();
            
            // Show success modal with confetti
            this.showSuccessModal(total);
            this.addXP(250); // Big XP reward for purchase
        }, 2000);
    }

    showSuccessModal(total) {
        const successModal = document.getElementById('successModal');
        if (successModal) {
            successModal.classList.add('active');
            this.createConfetti();
            
            setTimeout(() => {
                successModal.classList.remove('active');
            }, 4000);
        }
    }

    createConfetti() {
        const canvas = document.getElementById('confettiCanvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        
        const confetti = [];
        const colors = ['#00CFFF', '#00FF00', '#9D00FF', '#FFD700', '#FF0040'];
        
        for (let i = 0; i < 100; i++) {
            confetti.push({
                x: Math.random() * canvas.width,
                y: -10,
                vx: (Math.random() - 0.5) * 4,
                vy: Math.random() * 3 + 2,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 8 + 4,
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 10
            });
        }
        
        const animateConfetti = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            confetti.forEach((piece, index) => {
                piece.x += piece.vx;
                piece.y += piece.vy;
                piece.rotation += piece.rotationSpeed;
                
                ctx.save();
                ctx.translate(piece.x, piece.y);
                ctx.rotate(piece.rotation * Math.PI / 180);
                ctx.fillStyle = piece.color;
                ctx.fillRect(-piece.size/2, -piece.size/2, piece.size, piece.size);
                ctx.restore();
                
                if (piece.y > canvas.height) {
                    confetti.splice(index, 1);
                }
            });
            
            if (confetti.length > 0) {
                requestAnimationFrame(animateConfetti);
            }
        };
        
        animateConfetti();
    }

    // Theme System
    initThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        
        themeToggle?.addEventListener('click', () => {
            this.toggleTheme();
        });
    }

    toggleTheme() {
        this.isDarkTheme = !this.isDarkTheme;
        const body = document.body;
        const themeIcon = document.querySelector('#themeToggle i');
        
        if (this.isDarkTheme) {
            body.classList.remove('light-theme');
            themeIcon.className = 'fas fa-moon';
        } else {
            body.classList.add('light-theme');
            themeIcon.className = 'fas fa-sun';
        }
        
        // Animate theme transition
        body.style.transition = 'all 0.5s ease';
        setTimeout(() => {
            body.style.transition = '';
        }, 500);
    }

    // Audio System
    initAudioControls() {
        const audioToggle = document.getElementById('audioToggle');
        const backgroundMusic = document.getElementById('backgroundMusic');
        
        audioToggle?.addEventListener('click', () => {
            this.toggleAudio();
        });
        
        // Set initial volume
        if (backgroundMusic) {
            backgroundMusic.volume = 0.3;
        }
    }

    toggleAudio() {
        this.isAudioEnabled = !this.isAudioEnabled;
        const audioIcon = document.querySelector('#audioToggle i');
        const backgroundMusic = document.getElementById('backgroundMusic');
        
        if (this.isAudioEnabled) {
            audioIcon.className = 'fas fa-volume-up';
            backgroundMusic?.play();
        } else {
            audioIcon.className = 'fas fa-volume-mute';
            backgroundMusic?.pause();
        }
    }

    playClickSound() {
        if (!this.isAudioEnabled) return;
        
        // Create click sound effect
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    }

    // Contact Canvas Animation
    initContactCanvas() {
        const canvas = document.getElementById('contactCanvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        
        // Create floating particles
        for (let i = 0; i < 50; i++) {
            this.contactParticles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 3 + 1,
                opacity: Math.random() * 0.5 + 0.3,
                color: Math.random() > 0.5 ? '#00CFFF' : '#00FF00'
            });
        }
        
        this.animateContactCanvas(ctx, canvas);
    }

    animateContactCanvas(ctx, canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        this.contactParticles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Bounce off edges
            if (particle.x <= 0 || particle.x >= canvas.width) particle.vx *= -1;
            if (particle.y <= 0 || particle.y >= canvas.height) particle.vy *= -1;
            
            // Draw particle
            ctx.globalAlpha = particle.opacity;
            ctx.fillStyle = particle.color;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
        });
        
        requestAnimationFrame(() => this.animateContactCanvas(ctx, canvas));
    }

    // Timeline Animation
    initTimeline() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, { threshold: 0.3 });
        
        timelineItems.forEach(item => observer.observe(item));
    }

    // Team Cards
    initTeamCards() {
        const teamCards = document.querySelectorAll('.team-card');
        
        teamCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                // Add hover sound effect if audio enabled
                if (this.isAudioEnabled) {
                    this.playHoverSound();
                }
            });
        });
    }

    playHoverSound() {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
    }

    // Parallax Effects
    initParallax() {
        const floatingElements = document.querySelectorAll('.floating-console');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            floatingElements.forEach((element, index) => {
                const speed = (index + 1) * 0.3;
                element.style.transform = `translateY(${rate * speed}px) rotate(${scrolled * 0.02}deg)`;
            });
        });
    }

    updateParallax(e) {
        const floatingElements = document.querySelectorAll('.floating-console');
        const mouseX = (e.clientX / window.innerWidth) - 0.5;
        const mouseY = (e.clientY / window.innerHeight) - 0.5;
        
        floatingElements.forEach((element, index) => {
            const speed = (index + 1) * 20;
            const x = mouseX * speed;
            const y = mouseY * speed;
            
            element.style.transform += ` translate(${x}px, ${y}px)`;
        });
    }

    // Loading Screen
    initLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        
        setTimeout(() => {
            if (loadingScreen) {
                loadingScreen.classList.add('fade-out');
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 1000);
            }
        }, 3000);
    }

    showLoading() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.style.display = 'flex';
            loadingScreen.classList.remove('fade-out');
        }
    }

    hideLoading() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.classList.add('fade-out');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 1000);
        }
    }

    // Gamepad Support
    initGamepadSupport() {
        window.addEventListener('gamepadconnected', (e) => {
            this.showNotification('Controle conectado! Use as setas para navegar.', 'success');
            this.gamepadConnected = true;
            this.gamepadIndex = e.gamepad.index;
        });
        
        window.addEventListener('gamepaddisconnected', () => {
            this.showNotification('Controle desconectado.', 'info');
            this.gamepadConnected = false;
        });
    }

    // Easter Eggs
    initEasterEggs() {
        this.konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // Up Up Down Down Left Right Left Right B A
        this.konamiIndex = 0;
        
        document.addEventListener('keydown', (e) => {
            if (e.keyCode === this.konamiCode[this.konamiIndex]) {
                this.konamiIndex++;
                
                if (this.konamiIndex === this.konamiCode.length) {
                    this.activateKonamiCode();
                    this.konamiIndex = 0;
                }
            } else {
                this.konamiIndex = 0;
            }
        });
        
        // Secret click combo
        this.clickCount = 0;
        document.addEventListener('click', () => {
            this.clickCount++;
            
            if (this.clickCount === 10) {
                this.activateSecretMode();
                this.clickCount = 0;
            }
            
            setTimeout(() => {
                this.clickCount = 0;
            }, 5000);
        });
    }

    activateKonamiCode() {
        this.showNotification('🎮 Código Konami ativado! Desconto especial desbloqueado!', 'success');
        this.addXP(500);
        
        // Add special effects
        document.body.style.filter = 'hue-rotate(180deg)';
        setTimeout(() => {
            document.body.style.filter = '';
        }, 3000);
    }

    activateSecretMode() {
        this.showNotification('🌟 Modo secreto ativado! XP duplicado por 1 minuto!', 'success');
        
        this.secretModeActive = true;
        setTimeout(() => {
            this.secretModeActive = false;
            this.showNotification('Modo secreto expirado.', 'info');
        }, 60000);
    }

    // Keyboard Navigation
    handleKeyDown(e) {
        // Navigation with arrow keys
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            this.navigateWithKeyboard(e.key === 'ArrowDown' ? 'down' : 'up');
        }
        
        // Enter to activate
        if (e.key === 'Enter') {
            const focusedElement = document.activeElement;
            if (focusedElement && focusedElement.click) {
                focusedElement.click();
            }
        }
        
        // Escape to close modals
        if (e.key === 'Escape') {
            this.closeAllModals();
        }
    }

    navigateWithKeyboard(direction) {
        const focusableElements = document.querySelectorAll('button, a, input, textarea, .nav-link, .filter-btn, .add-to-cart-btn');
        const currentIndex = Array.from(focusableElements).indexOf(document.activeElement);
        
        let nextIndex;
        if (direction === 'down') {
            nextIndex = (currentIndex + 1) % focusableElements.length;
        } else {
            nextIndex = currentIndex === 0 ? focusableElements.length - 1 : currentIndex - 1;
        }
        
        focusableElements[nextIndex]?.focus();
    }

    closeAllModals() {
        const modals = document.querySelectorAll('.cart-modal, .success-modal');
        modals.forEach(modal => modal.classList.remove('active'));
    }

    // Utility Functions
    formatPrice(price) {
        return price.toLocaleString('pt-AO');
    }

    addXP(amount) {
        const multiplier = this.secretModeActive ? 2 : 1;
        this.userXP += amount * multiplier;
        
        const xpElement = document.getElementById('userXP');
        if (xpElement) {
            xpElement.textContent = this.userXP + ' XP';
            xpElement.classList.add('xp-gain');
            setTimeout(() => xpElement.classList.remove('xp-gain'), 1000);
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--primary-dark);
            border: 2px solid var(--electric-blue);
            border-radius: 10px;
            padding: 15px 20px;
            color: var(--electric-blue);
            font-family: var(--font-primary);
            z-index: 10001;
            max-width: 300px;
            animation: slideInRight 0.5s ease;
        `;
        
        if (type === 'success') {
            notification.style.borderColor = 'var(--neon-green)';
            notification.style.color = 'var(--neon-green)';
        } else if (type === 'error') {
            notification.style.borderColor = 'var(--danger-red)';
            notification.style.color = 'var(--danger-red)';
        }
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease forwards';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 3000);
    }

    handleLoad() {
        // Initialize any load-dependent features
        this.resizeParticleCanvas();
    }

    handleScroll() {
        // Handle scroll-dependent animations
        const scrolled = window.pageYOffset;
        
        // Update navigation style
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (scrolled > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    }

    handleResize() {
        this.resizeParticleCanvas();
        
        // Resize contact canvas
        const contactCanvas = document.getElementById('contactCanvas');
        if (contactCanvas) {
            contactCanvas.width = contactCanvas.offsetWidth;
            contactCanvas.height = contactCanvas.offsetHeight;
        }
    }
}

// CSS Animations (added via JavaScript)
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes slideInFromLeft {
        from { transform: translateX(-100px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideInFromRight {
        from { transform: translateX(100px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes rippleExpand {
        from { transform: scale(1); opacity: 1; }
        to { transform: scale(2); opacity: 0; }
    }
    
    .notification {
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        backdrop-filter: blur(10px);
    }
    
    .xp-gain {
        animation: xpPulse 1s ease !important;
    }
    
    @keyframes xpPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }
`;
document.head.appendChild(style);

// Initialize the GameShop Interactive System
let gameShop;
document.addEventListener('DOMContentLoaded', () => {
    gameShop = new GameShopInteractive();
});

// Global functions for HTML event handlers
window.gameShop = gameShop;