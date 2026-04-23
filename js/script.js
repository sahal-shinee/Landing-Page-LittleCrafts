    // ===================================
    // PRELOADER
    // ===================================
    window.addEventListener('load', () => {
        const preloader = document.querySelector('.preloader');
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 1500);
    });

    // ===================================
    // NAVIGATION
    // ===================================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky navbar on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Active nav link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // ===================================
    // SMOOTH SCROLLING
    // ===================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===================================
    // FEATURED PRODUCTS SWIPER
    // ===================================
    const featuredSwiper = new Swiper('.featuredSwiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        },
    });

    // ===================================
    // TESTIMONIALS SWIPER
    // ===================================
    const testimonialsSwiper = new Swiper('.testimonialsSwiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        },
    });

    // ===================================
    // COUNTER ANIMATION (ABOUT STATS)
    // ===================================
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // Animation speed
    let hasAnimated = false;

    const animateCounter = () => {
        if (hasAnimated) return;
        
        const aboutSection = document.getElementById('about');
        const aboutPosition = aboutSection.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (aboutPosition < screenPosition) {
            counters.forEach(counter => {
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    const increment = target / speed;
                    
                    if (count < target) {
                        counter.innerText = Math.ceil(count + increment);
                        setTimeout(updateCount, 1);
                    } else {
                        counter.innerText = target + '+';
                    }
                };
                updateCount();
            });
            hasAnimated = true;
        }
    };

    window.addEventListener('scroll', animateCounter);

    // ===================================
    // BACK TO TOP BUTTON
    // ===================================
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ===================================
    // CONTACT FORM HANDLING
    // ===================================
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Show success message (you can customize this)
        alert('Terima kasih! Pesan Anda telah dikirim. Kami akan segera menghubungi Anda.');
        
        // Reset form
        contactForm.reset();
        
        // In production, you would send this data to your backend
        // Example:
        // fetch('/api/contact', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(data)
        // });
    });

    // ===================================
    // PRODUCT QUICK VIEW (Optional Enhancement)
    // ===================================
    const quickViewButtons = document.querySelectorAll('.btn-quick-view');

    quickViewButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            // You can implement a modal/popup here
            alert('Quick View feature - Implement modal for product details');
        });
    });

    // ===================================
    // ADD TO CART ANIMATION (Optional Enhancement)
    // ===================================
    const cartButtons = document.querySelectorAll('.btn-cart');

    cartButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Add animation or feedback
            button.innerHTML = '<i class="fas fa-check"></i>';
            button.style.background = '#27ae60';
            button.style.color = '#fff';
            
            setTimeout(() => {
                button.innerHTML = '<i class="fas fa-shopping-cart"></i>';
                button.style.background = '';
                button.style.color = '';
            }, 2000);
            
            // You can implement cart functionality here
        });
    });

    // ===================================
    // PARALLAX EFFECT FOR HERO
    // ===================================
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroContent = document.querySelector('.hero-content');
        
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroContent.style.opacity = 1 - (scrolled / 700);
        }
    });

    // ===================================
    // AOS (Animate On Scroll) INITIALIZATION
    // ===================================
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        offset: 100,
    });

    // ===================================
    // FORM INPUT FOCUS EFFECTS
    // ===================================
    const formInputs = document.querySelectorAll('.form-input');

    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.querySelector('i').style.color = 'var(--primary-color)';
        });
        
        input.addEventListener('blur', () => {
            if (!input.value) {
                input.parentElement.querySelector('i').style.color = 'var(--text-light)';
            }
        });
    });

    // ===================================
    // INTERSECTION OBSERVER FOR ANIMATIONS
    // ===================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for fade-in animation
    const observeElements = document.querySelectorAll('.product-card, .custom-feature-item, .testimonial-card');
    observeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ===================================
    // LAZY LOADING IMAGES
    // ===================================
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // ===================================
    // CURSOR CUSTOM EFFECT (Optional)
    // ===================================
    const createCursorEffect = () => {
        const cursor = document.createElement('div');
        cursor.classList.add('custom-cursor');
        document.body.appendChild(cursor);
        
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
        
        // Add hover effect on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .product-card');
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(1.5)';
            });
            
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
            });
        });
    };

    // Uncomment to enable custom cursor
    // createCursorEffect();

    // ===================================
    // PREVENT RIGHT CLICK ON IMAGES (Optional)
    // ===================================
    const protectImages = () => {
        const productImages = document.querySelectorAll('.product-image img, .featured-image img');
        
        productImages.forEach(img => {
            img.addEventListener('contextmenu', (e) => {
                e.preventDefault();
            });
        });
    };

    // Uncomment to enable image protection
    // protectImages();

    // ===================================
    // SCROLL REVEAL ANIMATION
    // ===================================
    const revealOnScroll = () => {
        const reveals = document.querySelectorAll('.product-card, .feature-item, .stat-item');
        
        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('revealed');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);

    // ===================================
    // DYNAMIC YEAR IN FOOTER
    // ===================================
    const updateFooterYear = () => {
        const yearElements = document.querySelectorAll('.current-year');
        const currentYear = new Date().getFullYear();
        
        yearElements.forEach(el => {
            el.textContent = currentYear;
        });
    };

    updateFooterYear();

    // ===================================
    // NEWSLETTER/EMAIL VALIDATION (Optional)
    // ===================================
    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    // ===================================
    // LOADING STATE FOR BUTTONS
    // ===================================
    const addLoadingState = (button, callback) => {
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
        button.disabled = true;
        
        // Execute callback (e.g., API call)
        callback().finally(() => {
            button.innerHTML = originalText;
            button.disabled = false;
        });
    };

    // ===================================
    // MOBILE TOUCH GESTURES (Optional)
    // ===================================
    let touchStartX = 0;
    let touchEndX = 0;

    const handleGesture = () => {
        if (touchEndX < touchStartX - 50) {
            // Swipe left
            console.log('Swiped left');
        }
        if (touchEndX > touchStartX + 50) {
            // Swipe right
            console.log('Swiped right');
        }
    };

    document.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    });

    document.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleGesture();
    });

    // ===================================
    // PERFORMANCE OPTIMIZATION
    // ===================================

    // Debounce function for scroll events
    const debounce = (func, wait = 10, immediate = true) => {
        let timeout;
        return function() {
            const context = this, args = arguments;
            const later = () => {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    };

    // Apply debounce to scroll events
    window.addEventListener('scroll', debounce(() => {
        // Your scroll-based functions here
    }));

    // ===================================
    // CONSOLE MESSAGE (BRANDING)
    // ===================================
    console.log('%c🔑 LittleCraft.id', 'color: #d4af37; font-size: 24px; font-weight: bold;');
    console.log('%cPremium Keychain & Custom Design', 'color: #666; font-size: 14px;');
    console.log('%cWebsite developed with ❤️', 'color: #999; font-size: 12px;');

    // ===================================
    // ERROR HANDLING
    // ===================================
    window.addEventListener('error', (e) => {
        console.error('An error occurred:', e.error);
    });

    // ===================================
    // SERVICE WORKER (PWA - Optional)
    // ===================================
    if ('serviceWorker' in navigator) {
        // Uncomment to enable PWA
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(error => console.log('SW registration failed'));
    }

    // ===================================
    // ANALYTICS TRACKING (Optional)
    // ===================================
    const trackEvent = (category, action, label) => {
        // Google Analytics or other tracking
        if (typeof gtag !== 'undefined') {
            gtag('event', action, {
                'event_category': category,
                'event_label': label
            });
        }
    };

    // Track button clicks
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', () => {
            trackEvent('Button', 'Click', btn.textContent.trim());
        });
    });

    // ===================================
    // DYNAMIC CONTENT LOADING (Optional)
    // ===================================
    const loadMoreProducts = async () => {
        // Fetch more products from API
        // Example implementation
        try {
            // const response = await fetch('/api/products?page=2');
            // const products = await response.json();
            // renderProducts(products);
        } catch (error) {
            console.error('Error loading products:', error);
        }
    };

    // ===================================
    // KEYBOARD NAVIGATION
    // ===================================
    document.addEventListener('keydown', (e) => {
        // ESC key closes mobile menu
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        // CTRL/CMD + K for search (if you add search functionality)
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            // Open search modal
        }
    });

    // ===================================
    // COOKIES CONSENT (Optional)
    // ===================================
    const showCookieConsent = () => {
        const hasConsent = localStorage.getItem('cookieConsent');
        
        if (!hasConsent) {
            // Show cookie consent banner
            // You can implement this based on your needs
        }
    };

    // showCookieConsent();

    // ===================================
    // PRINT OPTIMIZATION
    // ===================================
    window.addEventListener('beforeprint', () => {
        // Adjust layout for printing
        document.body.classList.add('printing');
    });

    window.addEventListener('afterprint', () => {
        document.body.classList.remove('printing');
    });

    // ===================================
    // INITIALIZATION
    // ===================================
    document.addEventListener('DOMContentLoaded', () => {
        console.log('LittleCraft.id website loaded successfully!');
        
        // Add any initialization code here
        // Check browser compatibility
        if (!window.IntersectionObserver) {
            console.warn('IntersectionObserver not supported');
        }
        
        // Detect if user is on mobile
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
        if (isMobile) {
            document.body.classList.add('mobile-device');
        }
    });