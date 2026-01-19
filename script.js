// ========================================
// YANDEX EDA COURIER - INTERACTIVE FEATURES
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initFAQ();
    initCalculator();
    initReviewsSlider();
    initSmoothScroll();
    initScrollAnimations();
});

// ========================================
// MOBILE MENU
// ========================================
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (!menuBtn || !mobileMenu) return;
    
    menuBtn.addEventListener('click', () => {
        const isActive = menuBtn.classList.contains('active');
        
        if (!isActive) {
            // Opening menu
            menuBtn.classList.add('active');
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            // Closing menu
            menuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Close menu on link click with animation
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            // Add small delay to allow click to register
            setTimeout(() => {
                menuBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }, 100);
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (mobileMenu.classList.contains('active')) {
            if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
                menuBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            menuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ========================================
// FAQ ACCORDION
// ========================================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                }
            });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                item.classList.remove('active');
                answer.style.maxHeight = null;
            }
        });
    });
}

// ========================================
// INCOME CALCULATOR
// ========================================
function initCalculator() {
    const citySelect = document.getElementById('city-select');
    const hoursSlider = document.getElementById('hours-slider');
    const daysSlider = document.getElementById('days-slider');
    const hoursValue = document.getElementById('hours-value');
    const daysValue = document.getElementById('days-value');
    const transportBtns = document.querySelectorAll('.transport-btn');
    
    const dailyIncome = document.getElementById('daily-income');
    const weeklyIncome = document.getElementById('weekly-income');
    const monthlyIncome = document.getElementById('monthly-income');
    
    // Base rates per hour by city (rubles)
    const cityRates = {
        'moscow': 320,
        'spb': 290,
        'kazan': 250,
        'novosibirsk': 240,
        'ekaterinburg': 250,
        'nizhny': 230,
        'samara': 220,
        'other': 200
    };
    
    // Transport multipliers
    const transportMultipliers = {
        'foot': 1.0,
        'bike': 1.25,
        'ebike': 1.4,
        'moto': 1.6,
        'car': 1.8
    };
    
    let selectedCity = '';
    let selectedTransport = 'foot';
    let hours = 8;
    let days = 20;
    
    // Transport button selection
    transportBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            transportBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedTransport = btn.dataset.transport;
            calculateIncome();
        });
    });
    
    // Set first transport as active by default
    if (transportBtns.length > 0) {
        transportBtns[0].classList.add('active');
    }
    
    // City selection
    if (citySelect) {
        citySelect.addEventListener('change', () => {
            selectedCity = citySelect.value;
            calculateIncome();
        });
    }
    
    // Hours slider
    if (hoursSlider) {
        hoursSlider.addEventListener('input', () => {
            hours = parseInt(hoursSlider.value);
            hoursValue.textContent = hours;
            calculateIncome();
        });
    }
    
    // Days slider
    if (daysSlider) {
        daysSlider.addEventListener('input', () => {
            days = parseInt(daysSlider.value);
            daysValue.textContent = days;
            calculateIncome();
        });
    }
    
    function calculateIncome() {
        const baseRate = cityRates[selectedCity] || 200;
        const multiplier = transportMultipliers[selectedTransport] || 1;
        
        const daily = Math.round(baseRate * hours * multiplier);
        const weekly = Math.round(daily * Math.min(days / 4, 7));
        const monthly = Math.round(daily * days);
        
        if (dailyIncome) dailyIncome.textContent = formatCurrency(daily);
        if (weeklyIncome) weeklyIncome.textContent = formatCurrency(weekly);
        if (monthlyIncome) monthlyIncome.textContent = formatCurrency(monthly);
    }
    
    function formatCurrency(amount) {
        return amount.toLocaleString('ru-RU') + ' ₽';
    }
    
    // Initial calculation
    calculateIncome();
}

// ========================================
// REVIEWS SLIDER
// ========================================
function initReviewsSlider() {
    const track = document.querySelector('.reviews-track');
    const cards = document.querySelectorAll('.review-card');
    const prevBtn = document.querySelector('.reviews-btn.prev');
    const nextBtn = document.querySelector('.reviews-btn.next');
    const dotsContainer = document.querySelector('.reviews-dots');
    
    if (!track || cards.length === 0) return;
    
    let currentIndex = 0;
    let cardWidth = cards[0].offsetWidth + 24; // including gap
    let visibleCards = getVisibleCards();
    let maxIndex = Math.max(0, cards.length - visibleCards);
    
    // Create dots
    for (let i = 0; i <= maxIndex; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }
    
    function getVisibleCards() {
        const containerWidth = track.parentElement.offsetWidth;
        return Math.floor(containerWidth / cardWidth) || 1;
    }
    
    function updateSlider() {
        const offset = currentIndex * cardWidth;
        track.style.transform = `translateX(-${offset}px)`;
        
        // Update dots
        document.querySelectorAll('.reviews-dots .dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }
    
    function goToSlide(index) {
        currentIndex = Math.max(0, Math.min(index, maxIndex));
        updateSlider();
    }
    
    function nextSlide() {
        currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
        updateSlider();
    }
    
    function prevSlide() {
        currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
        updateSlider();
    }
    
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    // Auto-play
    let autoPlay = setInterval(nextSlide, 5000);
    
    // Pause on hover
    track.addEventListener('mouseenter', () => clearInterval(autoPlay));
    track.addEventListener('mouseleave', () => {
        autoPlay = setInterval(nextSlide, 5000);
    });
    
    // Handle resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            cardWidth = cards[0].offsetWidth + 24;
            visibleCards = getVisibleCards();
            maxIndex = Math.max(0, cards.length - visibleCards);
            
            // Rebuild dots
            dotsContainer.innerHTML = '';
            for (let i = 0; i <= maxIndex; i++) {
                const dot = document.createElement('span');
                dot.classList.add('dot');
                if (i === currentIndex) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(i));
                dotsContainer.appendChild(dot);
            }
            
            if (currentIndex > maxIndex) {
                currentIndex = maxIndex;
            }
            updateSlider();
        }, 200);
    });
    
    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }
}

// ========================================
// SMOOTH SCROLL
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const navHeight = document.querySelector('.nav').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// SCROLL ANIMATIONS
// ========================================
function initScrollAnimations() {
    // Add scroll-triggered class for navigation
    const nav = document.querySelector('.nav');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            nav.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
    
    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.benefit-card, .step-card, .review-card, .faq-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}
