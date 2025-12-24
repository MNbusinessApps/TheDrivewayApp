/**
 * Driveway Premium JavaScript
 * Handles navigation, forms, modals, and interactive elements
 */

document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initScrollEffects();
    initForms();
});

/**
 * Navigation Module
 * Handles mobile menu toggle and active state management
 */
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.getElementById('header');

    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking on a link
        navLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Header background on scroll
    function handleScroll() {
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // Active link highlighting based on scroll position
    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 150;

        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(function(link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);
}

/**
 * Scroll Effects Module
 * Handles scroll-based animations
 */
function initScrollEffects() {
    const header = document.getElementById('header');

    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.prop-card, .step-card, .pricing-card, .review-card, .faq-item, .help-card, .value-card, .review-card-full');
    animateElements.forEach(function(el) {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

/**
 * Forms Module
 * Handles form validation and submission
 */
function initForms() {
    const buyForm = document.getElementById('buyForm');
    const sellForm = document.getElementById('sellForm');

    if (buyForm) {
        buyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateForm(buyForm)) {
                handleFormSubmit(buyForm, 'buy');
            }
        });
    }

    if (sellForm) {
        sellForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateForm(sellForm)) {
                handleFormSubmit(sellForm, 'sell');
            }
        });
    }
}

/**
 * Form Validation
 */
function validateForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(function(field) {
        if (!field.value.trim()) {
            isValid = false;
            field.style.borderColor = '#e74c3c';
            
            // Add error state
            field.addEventListener('input', function() {
                field.style.borderColor = '#dee2e6';
            }, { once: true });
        } else {
            field.style.borderColor = '#dee2e6';
        }
    });

    // Email validation
    const emailFields = form.querySelectorAll('input[type="email"]');
    emailFields.forEach(function(field) {
        if (field.value && !isValidEmail(field.value)) {
            isValid = false;
            field.style.borderColor = '#e74c3c';
            alert('Please enter a valid email address.');
        }
    });

    if (!isValid) {
        // Scroll to first invalid field
        const firstInvalid = form.querySelector('[style*="border-color: rgb(231, 76, 60)"]');
        if (firstInvalid) {
            firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    return isValid;
}

/**
 * Email Validation Helper
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Form Submission Handler
 */
function handleFormSubmit(form, type) {
    // Collect form data
    const formData = new FormData(form);
    const data = {};
    formData.forEach(function(value, key) {
        data[key] = value;
    });

    // Create email subject and body
    const isBuyForm = type === 'buy';
    const subject = isBuyForm 
        ? 'New Car Buyer Request - Driveway' 
        : 'New Car Seller Request - Driveway';
    
    const vehicleInfo = isBuyForm 
        ? `Vehicle Preferences:\n- Make: ${data.make || 'Not specified'}\n- Model: ${data.model || 'Not specified'}\n- Year Range: ${data.yearMin || 'Any'} to ${data.yearMax || 'Any'}\n- Budget: ${data.budget || 'Not specified'}\n- Body Type: ${data.bodyType || 'Not specified'}\n- Mileage: ${data.mileage || 'Not specified'}`
        : `Vehicle Information:\n- Make: ${data.make || 'Not specified'}\n- Model: ${data.model || 'Not specified'}\n- Year: ${data.year || 'Not specified'}\n- Mileage: ${data.mileage || 'Not specified'}\n- Condition: ${data.condition || 'Not specified'}\n- Asking Price: ${data.askingPrice || 'Not specified'}\n- Timeline: ${data.timeline || 'Not specified'}`;

    const body = `
=== ${isBuyForm ? 'NEW CAR BUYER REQUEST' : 'NEW CAR SELLER REQUEST'} ===

CONTACT INFORMATION:
- Name: ${data.name}
- Email: ${data.email}
- Phone: ${data.phone}
- Location: ${data.location}

${vehicleInfo}

ADDITIONAL NOTES:
${data.features || data.description || 'No additional notes provided.'}

---
Submitted via Driveway Website
    `.trim();

    // Send email via mailto link
    const emailUrl = `mailto:info@drivewayautoapp@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Show success modal
    showModal();
    
    // Log data for development
    console.log('Form submitted:', data);
    console.log('Email would be sent to: info@drivewayautoapp@gmail.com');
    
    // Optionally open email client
    // window.location.href = emailUrl;
    
    // Reset form
    form.reset();
}

/**
 * Modal Functions
 */
function showModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close modal on backdrop click
document.addEventListener('click', function(e) {
    const modal = document.getElementById('successModal');
    if (modal && e.target === modal) {
        closeModal();
    }
});

// Close modal on escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

/**
 * Utility Functions
 */

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            func.apply(context, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth scroll to element
function scrollToElement(selector) {
    const element = document.querySelector(selector);
    if (element) {
        const headerHeight = document.getElementById('header').offsetHeight;
        const targetPosition = element.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

/**
 * Console branding for developers
 */
console.log(
    '%c🚗 Driveway Premium',
    'color: #008080; font-size: 24px; font-weight: bold; font-family: Georgia, serif;'
);
console.log(
    '%cYour Personal Automotive Concierge',
    'color: #1a2f40; font-size: 14px;'
);
console.log(
    '%cEvery car decision starts and ends right.',
    'color: #c5a059; font-size: 12px;'
);