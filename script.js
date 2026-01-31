// CHRONOS - Luxury Watch Website JavaScript
// Advanced Animations & Interactions

// ==========================================
// Preloader Animation
// ==========================================

window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    
    setTimeout(() => {
        preloader.classList.add('hidden');
        setTimeout(() => {
            preloader.style.display = 'none';
            initializeAnimations();
        }, 1000);
    }, 2500);
});

// ==========================================
// Custom Cursor Effect
// ==========================================

class LuxuryCursor {
    constructor() {
        this.cursor = document.getElementById('cursor');
        this.follower = document.getElementById('cursorFollower');
        this.mouseX = 0;
        this.mouseY = 0;
        this.cursorX = 0;
        this.cursorY = 0;
        this.followerX = 0;
        this.followerY = 0;
        
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });

        // Smooth cursor movement
        const animate = () => {
            // Cursor follows mouse directly
            const dxCursor = this.mouseX - this.cursorX;
            const dyCursor = this.mouseY - this.cursorY;
            this.cursorX += dxCursor * 0.3;
            this.cursorY += dyCursor * 0.3;
            
            // Follower lags behind
            const dxFollower = this.mouseX - this.followerX;
            const dyFollower = this.mouseY - this.followerY;
            this.followerX += dxFollower * 0.1;
            this.followerY += dyFollower * 0.1;

            this.cursor.style.transform = `translate(${this.cursorX}px, ${this.cursorY}px)`;
            this.follower.style.transform = `translate(${this.followerX}px, ${this.followerY}px)`;

            requestAnimationFrame(animate);
        };
        animate();

        // Cursor expand on hover
        this.addHoverEffects();
    }

    addHoverEffects() {
        const hoverElements = document.querySelectorAll('a, button, .collection-card, .craft-card');
        
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.style.transform += ' scale(2)';
                this.cursor.style.borderColor = '#c9b037';
                this.follower.style.transform += ' scale(1.5)';
                this.follower.style.borderColor = 'rgba(201, 176, 55, 0.5)';
            });

            el.addEventListener('mouseleave', () => {
                this.cursor.style.transform = this.cursor.style.transform.replace(' scale(2)', '');
                this.cursor.style.borderColor = '#c9b037';
                this.follower.style.transform = this.follower.style.transform.replace(' scale(1.5)', '');
                this.follower.style.borderColor = 'rgba(201, 176, 55, 0.3)';
            });
        });
    }
}

// ==========================================
// Navigation Scroll Effect
// ==========================================

class NavigationController {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.navToggle = document.getElementById('navToggle');
        this.navMenu = document.getElementById('navMenu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.lastScroll = 0;
        
        this.init();
    }

    init() {
        // Scroll effect
        window.addEventListener('scroll', () => {
            this.handleScroll();
        });

        // Mobile menu
        this.navToggle.addEventListener('click', () => {
            this.toggleMobileMenu();
        });

        // Close menu on link click
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.navMenu.classList.remove('active');
            });
        });

        // Smooth scroll
        this.smoothScroll();
    }

    handleScroll() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }

        this.lastScroll = currentScroll;
    }

    toggleMobileMenu() {
        this.navMenu.classList.toggle('active');
        this.navToggle.classList.toggle('active');
    }

    smoothScroll() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                
                if (target) {
                    const offsetTop = target.offsetTop - 100;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// ==========================================
// Collection Cards Animation
// ==========================================

class CollectionAnimations {
    constructor() {
        this.cards = document.querySelectorAll('.collection-card');
        this.init();
    }

    init() {
        this.cards.forEach((card, index) => {
            // Staggered entrance
            setTimeout(() => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(50px)';
                card.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100);
            }, index * 200);

            // 3D tilt effect
            card.addEventListener('mousemove', (e) => {
                this.handleTilt(e, card);
            });

            card.addEventListener('mouseleave', () => {
                this.resetTilt(card);
            });
        });
    }

    handleTilt(e, card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    }

    resetTilt(card) {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    }
}

// ==========================================
// Timeline Animation
// ==========================================

class TimelineAnimations {
    constructor() {
        this.timelineItems = document.querySelectorAll('.timeline-item');
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.3
        });

        this.timelineItems.forEach(item => {
            observer.observe(item);
        });
    }
}

// ==========================================
// Counter Animation
// ==========================================

class CounterAnimation {
    constructor() {
        this.counters = document.querySelectorAll('.stat-number');
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });

        this.counters.forEach(counter => {
            observer.observe(counter);
        });
    }

    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + '+';
            }
        };

        updateCounter();
    }
}

// ==========================================
// Parallax Scrolling
// ==========================================

class ParallaxEffect {
    constructor() {
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            this.handleParallax();
        });
    }

    handleParallax() {
        const scrolled = window.pageYOffset;
        
        // Hero parallax
        const heroBackground = document.querySelector('.hero-background');
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
        }

        // Watch display parallax
        const watchDisplay = document.querySelector('.hero-watch-display');
        if (watchDisplay) {
            watchDisplay.style.transform = `translateY(${-50 + (scrolled * 0.1)}%)`;
        }
    }
}

// ==========================================
// Watch Animation (SVG)
// ==========================================

class WatchAnimation {
    constructor() {
        this.secondHand = document.querySelector('.second-hand');
        this.minuteHand = document.querySelector('.minute-hand');
        this.hourHand = document.querySelector('.hour-hand');
        this.init();
    }

    init() {
        // Real-time clock
        setInterval(() => {
            const now = new Date();
            const seconds = now.getSeconds();
            const minutes = now.getMinutes();
            const hours = now.getHours() % 12;

            if (this.secondHand) {
                const secondDeg = (seconds * 6) - 90;
                this.secondHand.style.transform = `rotate(${secondDeg}deg)`;
            }

            if (this.minuteHand) {
                const minuteDeg = (minutes * 6 + seconds * 0.1) - 90;
                this.minuteHand.style.transform = `rotate(${minuteDeg}deg)`;
            }

            if (this.hourHand) {
                const hourDeg = (hours * 30 + minutes * 0.5) - 90;
                this.hourHand.style.transform = `rotate(${hourDeg}deg)`;
            }
        }, 1000);
    }
}

// ==========================================
// Form Handling
// ==========================================

class FormHandler {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.init();
    }

    init() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => {
                this.handleSubmit(e);
            });
        }
    }

    handleSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(this.form);
        console.log('Form submitted:', Object.fromEntries(formData));

        // Show success message
        this.showSuccessMessage();
    }

    showSuccessMessage() {
        const successDiv = document.createElement('div');
        successDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(201, 176, 55, 0.95);
            color: #0a0a0a;
            padding: 3rem 4rem;
            border-radius: 5px;
            font-size: 1.2rem;
            text-align: center;
            z-index: 10000;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            opacity: 0;
            transition: opacity 0.5s ease;
        `;
        successDiv.innerHTML = `
            <h3 style="font-family: 'Cormorant Garamond', serif; font-size: 2rem; margin-bottom: 1rem;">Thank You</h3>
            <p>We will contact you shortly</p>
        `;
        
        document.body.appendChild(successDiv);
        
        setTimeout(() => {
            successDiv.style.opacity = '1';
        }, 100);

        setTimeout(() => {
            successDiv.style.opacity = '0';
            setTimeout(() => {
                successDiv.remove();
                this.form.reset();
            }, 500);
        }, 3000);
    }
}

// ==========================================
// Scroll Reveal Animation
// ==========================================

class ScrollReveal {
    constructor() {
        this.elements = document.querySelectorAll('.section-header, .craft-card, .boutique-card');
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'translateY(50px)';
                    
                    setTimeout(() => {
                        entry.target.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 100);
                }
            });
        }, {
            threshold: 0.2
        });

        this.elements.forEach(el => {
            observer.observe(el);
        });
    }
}

// ==========================================
// Magnetic Button Effect
// ==========================================

class MagneticButtons {
    constructor() {
        this.buttons = document.querySelectorAll('.btn, .card-btn');
        this.init();
    }

    init() {
        this.buttons.forEach(button => {
            button.addEventListener('mousemove', (e) => {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                button.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            });

            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translate(0, 0)';
            });
        });
    }
}

// ==========================================
// Video Play Button
// ==========================================

class VideoController {
    constructor() {
        this.playBtn = document.querySelector('.play-btn');
        this.init();
    }

    init() {
        if (this.playBtn) {
            this.playBtn.addEventListener('click', () => {
                this.handlePlayClick();
            });
        }
    }

    handlePlayClick() {
        // Simulate video play
        const overlay = document.querySelector('.video-overlay');
        overlay.style.opacity = '0';
        
        setTimeout(() => {
            alert('Video player would open here');
            overlay.style.opacity = '1';
        }, 300);
    }
}

// ==========================================
// Smooth Page Scroll
// ==========================================

class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        // Smooth scroll to top on page load
        window.scrollTo({ top: 0, behavior: 'instant' });

        // Add smooth scroll to all anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href !== '#') {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        const offsetTop = target.offsetTop - 100;
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }
}

// ==========================================
// Image Lazy Loading
// ==========================================

class LazyImageLoader {
    constructor() {
        this.images = document.querySelectorAll('[data-src]');
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });

        this.images.forEach(img => observer.observe(img));
    }
}

// ==========================================
// Gradient Animation
// ==========================================

class GradientAnimation {
    constructor() {
        this.init();
    }

    init() {
        const heroOverlay = document.querySelector('.hero-overlay');
        if (heroOverlay) {
            let angle = 0;
            setInterval(() => {
                angle += 0.5;
                const x = 30 + Math.sin(angle * Math.PI / 180) * 20;
                const y = 50 + Math.cos(angle * Math.PI / 180) * 20;
                heroOverlay.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(201, 176, 55, 0.08) 0%, transparent 70%)`;
            }, 50);
        }
    }
}

// ==========================================
// Initialize All Features
// ==========================================

function initializeAnimations() {
    // Core features
    new LuxuryCursor();
    new NavigationController();
    new SmoothScroll();
    
    // Animations
    new CollectionAnimations();
    new TimelineAnimations();
    new CounterAnimation();
    new ParallaxEffect();
    new WatchAnimation();
    new ScrollReveal();
    new MagneticButtons();
    
    // Utilities
    new FormHandler();
    new VideoController();
    new LazyImageLoader();
    new GradientAnimation();

    console.log('CHRONOS - All animations initialized');
}

// ==========================================
// Performance Optimization
// ==========================================

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Debounce function for resize events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimize scroll events
window.addEventListener('scroll', throttle(() => {
    // Scroll optimizations
}, 100));

// Optimize resize events
window.addEventListener('resize', debounce(() => {
    // Resize optimizations
}, 250));

// ==========================================
// Easter Egg - Konami Code
// ==========================================

let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join('') === konamiSequence.join('')) {
        activateSecretMode();
    }
});

function activateSecretMode() {
    document.body.style.animation = 'rainbow 5s linear infinite';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        document.body.style.animation = '';
        style.remove();
    }, 5000);
}

// ==========================================
// Service Worker (PWA Support)
// ==========================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker can be registered here for offline support
        console.log('PWA support available');
    });
}
