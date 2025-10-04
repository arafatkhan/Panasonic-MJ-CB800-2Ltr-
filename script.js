// JavaScript for Panasonic MJ-CB800 Landing Page

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions when page loads
    initScrollEffects();
    initSmoothScrolling();
    initHeaderScroll();
    initLoadingAnimations();
    initWhatsAppTracking();
    initProductImageEffects();
});

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link, .cta-btn.secondary');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Header scroll effects
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = '#fff';
            header.style.backdropFilter = 'none';
        }
        
        // Hide header when scrolling down, show when scrolling up
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });
}

// Scroll-triggered animations
function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loaded');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.feature-card, .benefit-item, .spec-item, .hero-text, .hero-image');
    animatedElements.forEach(element => {
        element.classList.add('loading');
        observer.observe(element);
    });
}

// Loading animations
function initLoadingAnimations() {
    // Stagger animation for feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Stagger animation for benefit items
    const benefitItems = document.querySelectorAll('.benefit-item');
    benefitItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.2}s`;
    });
}

// WhatsApp button tracking and effects
function initWhatsAppTracking() {
    const whatsappButtons = document.querySelectorAll('[href*="wa.me"]');
    
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Track WhatsApp button clicks (for analytics)
            console.log('WhatsApp button clicked:', this.textContent.trim());
            
            // Add click effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // Floating WhatsApp button pulse effect on scroll
    const floatingBtn = document.querySelector('.floating-whatsapp');
    let pulseTimeout;
    
    window.addEventListener('scroll', function() {
        clearTimeout(pulseTimeout);
        floatingBtn.style.animation = 'none';
        
        pulseTimeout = setTimeout(() => {
            floatingBtn.style.animation = 'pulse 2s infinite';
        }, 1000);
    });
}

// Product image effects
function initProductImageEffects() {
    const productImages = document.querySelectorAll('.product-image, .benefits-img');
    
    productImages.forEach(image => {
        // Parallax effect on scroll
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const imageTop = image.offsetTop;
            const imageHeight = image.offsetHeight;
            const windowHeight = window.innerHeight;
            
            if (scrolled + windowHeight > imageTop && scrolled < imageTop + imageHeight) {
                const yPos = -(scrolled - imageTop) * 0.1;
                image.style.transform = `translateY(${yPos}px) scale(1)`;
            }
        });
        
        // Hover effect enhancement
        image.addEventListener('mouseenter', function() {
            this.style.filter = 'brightness(1.1) contrast(1.1)';
        });
        
        image.addEventListener('mouseleave', function() {
            this.style.filter = 'none';
        });
    });
}

// Form validation (if needed in future)
function validateForm(formData) {
    const errors = [];
    
    if (!formData.name || formData.name.trim().length < 2) {
        errors.push('Name must be at least 2 characters long');
    }
    
    if (!formData.phone || formData.phone.trim().length < 10) {
        errors.push('Please enter a valid phone number');
    }
    
    return errors;
}

// Create notification system
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#25D366' : '#ff4757'};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add click analytics for all CTA buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('cta-btn') || e.target.closest('.cta-btn')) {
        const button = e.target.classList.contains('cta-btn') ? e.target : e.target.closest('.cta-btn');
        const buttonText = button.textContent.trim();
        const buttonType = button.classList.contains('primary') ? 'primary' : 'secondary';
        
        // Log for analytics
        console.log(`CTA Button clicked: ${buttonText} (${buttonType})`);
        
        // Show notification for WhatsApp buttons
        if (button.href && button.href.includes('wa.me')) {
            showNotification('Redirecting to WhatsApp...', 'success');
        }
    }
});

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        const focusedElement = document.activeElement;
        if (focusedElement.classList.contains('cta-btn') || focusedElement.classList.contains('nav-link')) {
            e.preventDefault();
            focusedElement.click();
        }
    }
});

// Preload critical images
function preloadImages() {
    const criticalImages = [
        'images/p_1.jpg',
        'images/jucier.png'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Initialize image preloading
preloadImages();

// Add loading state for better UX
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Remove any loading overlays if they exist
    const loadingOverlay = document.querySelector('.loading-overlay');
    if (loadingOverlay) {
        loadingOverlay.style.opacity = '0';
        setTimeout(() => {
            loadingOverlay.remove();
        }, 300);
    }
});

// Performance optimization: Throttle scroll events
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
    }
}

// Apply throttling to scroll events
const throttledScroll = throttle(function() {
    // Any scroll-heavy functions can be called here
}, 16); // ~60fps

window.addEventListener('scroll', throttledScroll);

// Add focus indicators for accessibility
document.addEventListener('DOMContentLoaded', function() {
    const focusableElements = document.querySelectorAll('a, button, [tabindex]');
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #25D366';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
});

// Easter egg: Konami code for developer info
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // Up Up Down Down Left Right Left Right B A

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.keyCode);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.length === konamiSequence.length && 
        konamiCode.every((code, index) => code === konamiSequence[index])) {
        
        showNotification('Developer mode activated! 🚀', 'success');
        console.log('🎉 Panasonic MJ-CB800 Landing Page - Created with ❤️');
        console.log('📱 WhatsApp: +880 1776 089944');
        console.log('🛠️ Built with HTML, CSS, JavaScript');
    }
});