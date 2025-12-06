// ============================================
// Nirasons Contact Page - Main JavaScript
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // Toast Notification System
    // ============================================
    function showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        
        toastMessage.textContent = message;
        toast.classList.add('show');
        
        // Auto hide after 3 seconds
        setTimeout(function() {
            toast.classList.remove('show');
        }, 3000);
    }
    
    // ============================================
    // Dark Mode Toggle Functionality
    // ============================================
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
    
    // Toggle theme on button click
    themeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
        
        // Update icon
        if (body.classList.contains('dark-mode')) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
            showToast('Dark mode activated');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
            showToast('Light mode activated');
        }
    });
    
    // ============================================
    // Smooth Scroll Animation for Links
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // ============================================
    // Intersection Observer for Scroll Animations
    // ============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all sections for scroll animations
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // ============================================
    // Performance Optimization - Lazy Loading
    // ============================================
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    }
    
    // ============================================
    // Analytics Event Tracking (Optional)
    // ============================================
    function trackEvent(eventName, eventData) {
        // Google Analytics tracking (uncomment when GA is set up)
        /*
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, eventData);
        }
        */
        
        // Console log for development
        console.log('Event:', eventName, eventData);
    }
    
    // Track website visit clicks
    const websiteBtn = document.querySelector('.website-cta a');
    if (websiteBtn) {
        websiteBtn.addEventListener('click', function() {
            trackEvent('website_visit', {
                event_category: 'engagement',
                event_label: 'Main Website Clicked'
            });
        });
    }
    
    // Track social media clicks
    document.querySelectorAll('.social-icon').forEach(icon => {
        icon.addEventListener('click', function() {
            const platform = this.getAttribute('aria-label');
            trackEvent('social_click', {
                event_category: 'social',
                event_label: platform
            });
        });
    });
    
    // Track contact method clicks
    document.querySelectorAll('.contact-card').forEach(card => {
        card.addEventListener('click', function() {
            const contactMethod = this.querySelector('h3').textContent;
            trackEvent('contact_click', {
                event_category: 'contact',
                event_label: contactMethod
            });
        });
    });
    

    
    // ============================================
    // Utility Functions
    // ============================================
    
    // Debounce function to limit rapid function calls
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
    
    // ============================================
    // Page Load Performance Monitoring
    // ============================================
    window.addEventListener('load', function() {
        // Log page load time for performance monitoring
        const loadTime = window.performance.timing.domContentLoadedEventEnd - window.performance.timing.navigationStart;
        console.log('Page loaded in:', loadTime, 'ms');
        
        // Track page load in analytics
        trackEvent('page_load', {
            event_category: 'performance',
            event_label: 'Page Load Time',
            value: loadTime
        });
    });
    
    // ============================================
    // Service Worker Registration (Optional - for PWA)
    // ============================================
    /*
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', function() {
            navigator.serviceWorker.register('/sw.js').then(function(registration) {
                console.log('ServiceWorker registration successful');
            }, function(err) {
                console.log('ServiceWorker registration failed: ', err);
            });
        });
    }
    */
    
    // ============================================
    // Console Welcome Message
    // ============================================
    console.log('%c🌿 Nirasons - Natural Wellness', 'color: #2d6a4f; font-size: 20px; font-weight: bold;');
    console.log('%cWelcome to our QR landing page!', 'color: #52b788; font-size: 14px;');
    console.log('%cExperience the power of ancient Ayurveda', 'color: #6c757d; font-size: 12px;');
    
});
