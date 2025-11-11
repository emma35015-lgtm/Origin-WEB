// Origin Café - Main JavaScript
// Smooth animations and interactions

class OriginCafe {
    constructor() {
        this.init();
    }

    init() {
        this.setupScrollReveal();
        this.setupNavigation();
        this.setupSmoothScrolling();
        this.setupParallaxEffects();
        this.setupImageLoading();
        this.setupMobileMenu();
        this.setupImagePreloader();
    }

    // Scroll reveal animations
    setupScrollReveal() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Smooth reveal with better timing
                    entry.target.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    
                    // Add blend-in effect for images
                    if (entry.target.querySelector('img')) {
                        const img = entry.target.querySelector('img');
                        img.style.transition = 'all 0.6s ease-out';
                        img.style.filter = 'blur(0px) brightness(1)';
                    }
                    
                    // Stagger animations for multiple elements
                    const siblings = Array.from(entry.target.parentNode.children);
                    const index = siblings.indexOf(entry.target);
                    
                    entry.target.style.animationDelay = `${index * 0.1}s`;
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe all elements with animation classes
        const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .fade-in');
        animatedElements.forEach(el => {
            observer.observe(el);
        });

        // Initialize elements as hidden
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            if (el.classList.contains('fade-in-up')) {
                el.style.transform = 'translateY(30px)';
            } else if (el.classList.contains('fade-in-left')) {
                el.style.transform = 'translateX(-30px)';
            } else if (el.classList.contains('fade-in-right')) {
                el.style.transform = 'translateX(30px)';
            }
            el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        });
    }

    // Navigation behavior
    setupNavigation() {
        const nav = document.getElementById('nav');
        let lastScrollY = window.scrollY;

        const toggleNavVisibility = () => {
            const currentScrollY = window.scrollY;
            const navHeight = nav.offsetHeight;
            
            // Show nav when scrolling up or at top
            if (currentScrollY <= navHeight * 2 || currentScrollY < lastScrollY) {
                nav.style.transform = 'translateY(0)';
                nav.style.opacity = '1';
            } else {
                // Hide nav when scrolling down
                nav.style.transform = 'translateY(-100%)';
                nav.style.opacity = '0.8';
            }
            
            // Add subtle background when scrolling
            if (currentScrollY > 50) {
                nav.style.background = 'rgba(248, 245, 242, 0.95)';
                nav.style.backdropFilter = 'blur(20px)';
                nav.style.borderBottom = '1px solid rgba(61, 44, 34, 0.1)';
            } else {
                nav.style.background = 'rgba(248, 245, 242, 0.8)';
                nav.style.backdropFilter = 'blur(10px)';
                nav.style.borderBottom = '1px solid rgba(61, 44, 34, 0.05)';
            }
            
            lastScrollY = currentScrollY;
        };

        // Throttle scroll events for better performance
        let ticking = false;
        const onScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    toggleNavVisibility();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
    }

    // Smooth scrolling for navigation links
    setupSmoothScrolling() {
        const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const navHeight = document.getElementById('nav').offsetHeight;
                    const targetPosition = targetElement.offsetTop - navHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Parallax effects for hero section
    setupParallaxEffects() {
        const heroBackground = document.querySelector('.hero-background');
        
        if (heroBackground) {
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const parallaxSpeed = 0.5;
                
                if (scrolled < window.innerHeight) {
                    heroBackground.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
                }
            });
        }

        // Add subtle parallax to product cards
        const productCards = document.querySelectorAll('.product-card');
        
        productCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px) scale(1.02)';
                card.style.transition = 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    // Enhanced image loading with fade-in effects
    setupImageLoading() {
        const images = document.querySelectorAll('img');
        
        images.forEach(img => {
            // Add loading state for better UX
            if (!img.complete) {
                img.style.filter = 'blur(3px)';
                img.style.transition = 'filter 0.5s ease-in-out';
                
                img.addEventListener('load', () => {
                    img.style.filter = 'blur(0px)';
                });
                
                img.addEventListener('error', () => {
                    img.style.filter = 'blur(0px)';
                    console.warn(`Failed to load image: ${img.src}`);
                });
            }
        });
    }

    // Add hover effects for interactive elements
    addHoverEffects() {
        // Feature cards hover effect
        const featureCards = document.querySelectorAll('.feature-card');
        
        featureCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px)';
                card.style.boxShadow = '0 12px 32px rgba(61, 44, 34, 0.15)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
                card.style.boxShadow = '';
            });
        });

        // Button interactions
        const buttons = document.querySelectorAll('.btn-primary');
        
        buttons.forEach(button => {
            if (!button.disabled) {
                button.addEventListener('click', (e) => {
                    // Create ripple effect
                    const ripple = document.createElement('span');
                    const rect = button.getBoundingClientRect();
                    const size = Math.max(rect.width, rect.height);
                    const x = e.clientX - rect.left - size / 2;
                    const y = e.clientY - rect.top - size / 2;
                    
                    ripple.style.width = ripple.style.height = size + 'px';
                    ripple.style.left = x + 'px';
                    ripple.style.top = y + 'px';
                    ripple.classList.add('ripple');
                    
                    button.appendChild(ripple);
                    
                    setTimeout(() => {
                        ripple.remove();
                    }, 600);
                });
            }
        });

        // Add ripple effect styles
        if (!document.querySelector('#ripple-styles')) {
            const style = document.createElement('style');
            style.id = 'ripple-styles';
            style.textContent = `
                .btn-primary {
                    position: relative;
                    overflow: hidden;
                }
                
                .ripple {
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.3);
                    transform: scale(0);
                    animation: ripple-animation 0.6s linear;
                    pointer-events: none;
                }
                
                @keyframes ripple-animation {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Performance optimization for animations
    optimizeAnimations() {
        // Use transform3d for better performance
        const animatedElements = document.querySelectorAll('[class*="fade-in"]');
        
        animatedElements.forEach(el => {
            el.style.willChange = 'transform, opacity';
        });

        // Reduce animations for users who prefer reduced motion
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const style = document.createElement('style');
            style.id = 'reduced-motion';
            style.textContent = `
                *, *::before, *::after {
                    animation-duration: 0.01ms !important;
                    animation-iteration-count: 1 !important;
                    transition-duration: 0.01ms !important;
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Mobile menu setup
    setupMobileMenu() {
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (mobileToggle && navMenu) {
            mobileToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                mobileToggle.classList.toggle('active');
            });
            
            // Close menu when clicking on links
            navMenu.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    mobileToggle.classList.remove('active');
                });
            });
        }
    }

    // Image preloader for better performance
    setupImagePreloader() {
        const imageUrls = [
            'imgs/IMG_2769.png',
            'imgs/IMG_2734.png', 
            'imgs/IMG_2790.png',
            'imgs/IMG_2604.png',
            'imgs/IMG_2747.png',
            'imgs/IMG_2540.png'
        ];
        
        imageUrls.forEach(url => {
            const img = new Image();
            img.src = url;
        });
    }

    // Add keyboard navigation support
    setupKeyboardNavigation() {
        const focusableElements = document.querySelectorAll(
            'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
        );

        focusableElements.forEach(el => {
            el.addEventListener('focus', () => {
                el.style.outline = '2px solid #5A6657';
                el.style.outlineOffset = '2px';
            });
            
            el.addEventListener('blur', () => {
                el.style.outline = '';
                el.style.outlineOffset = '';
            });
        });
    }

    // Initialize all features
    initialize() {
        this.addHoverEffects();
        this.optimizeAnimations();
        this.setupKeyboardNavigation();
        
        // Add a subtle entrance animation to the page
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease-in-out';
        
        window.addEventListener('load', () => {
            document.body.style.opacity = '1';
        });
    }
}

// Utility functions for performance
class PerformanceOptimizer {
    static debounce(func, wait) {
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

    static throttle(func, limit) {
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
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const originCafe = new OriginCafe();
    originCafe.initialize();
    
    // Add some Easter eggs for coffee lovers
    console.log('☕ Origin Café - Volver a lo esencial');
    console.log('Cultivado en la Sierra de Yecuatla, Veracruz');
});

// Handle page visibility changes for performance
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when page is not visible
        document.querySelectorAll('*').forEach(el => {
            el.style.animationPlayState = 'paused';
        });
    } else {
        // Resume animations when page becomes visible
        document.querySelectorAll('*').forEach(el => {
            el.style.animationPlayState = 'running';
        });
    }
});

// Preload critical resources
const preloadLinks = [
    'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Inter:wght@400;500;600&display=swap'
];

preloadLinks.forEach(href => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'style';
    link.href = href;
    document.head.appendChild(link);
});