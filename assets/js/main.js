// Main JavaScript for Al-Ikhlas Furniture Moving Website

// ==========================================
// 1. Smooth Scroll Functionality
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const headerHeight = 80;
            const targetPosition = target.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            if (typeof closeMobileMenu === 'function') {
                closeMobileMenu();
            }
        }
    });
});

// ==========================================
// 2. Mobile Menu Toggle & Overlay
// ==========================================
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenuClose = document.getElementById('mobile-menu-close');
const mobileMenu = document.getElementById('mobile-menu');
const mobileBackdrop = document.getElementById('mobile-backdrop');
const mobileLinks = document.querySelectorAll('.mobile-link');

function openMobileMenu() {
    if (mobileMenu) mobileMenu.classList.add('active');
    if (mobileBackdrop) mobileBackdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    if (mobileMenu) mobileMenu.classList.remove('active');
    if (mobileBackdrop) mobileBackdrop.classList.add('hidden');
    document.body.style.overflow = '';
}

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', openMobileMenu);
}

if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', closeMobileMenu);
}

if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', closeMobileMenu);
}

mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// ==========================================
// 3. Header Scroll Effect
// ==========================================
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add shadow when scrolled
    if (currentScroll > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }

    lastScroll = currentScroll;
});

// ==========================================
// 4. Scroll Reveal Animation
// ==========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with fade-in class
document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});

// ==========================================
// 5. Counter Animation
// ==========================================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = '+' + target;
            clearInterval(timer);
        } else {
            element.textContent = '+' + Math.floor(start);
        }
    }, 16);
}

// Start counter animation when in viewport
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            const counters = entry.target.querySelectorAll('.text-4xl');
            counters.forEach(counter => {
                const target = parseInt(counter.textContent.replace('+', '').replace('%', ''));
                if (!isNaN(target)) {
                    counter.textContent = '0';
                    animateCounter(counter, target);
                }
            });
            entry.target.classList.add('counted');
        }
    });
}, { threshold: 0.5 });

// Observe trust indicators section
const trustIndicators = document.querySelector('.grid.grid-cols-3.gap-6');
if (trustIndicators) {
    counterObserver.observe(trustIndicators);
}

// ==========================================
// 6. Gallery Lightbox (Simple Version)
// ==========================================
const galleryImages = document.querySelectorAll('#gallery .image-overlay img');

galleryImages.forEach(img => {
    img.addEventListener('click', function () {
        // Create lightbox
        const lightbox = document.createElement('div');
        lightbox.className = 'fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4';
        lightbox.style.cursor = 'pointer';

        const lightboxImg = document.createElement('img');
        lightboxImg.src = this.src;
        lightboxImg.className = 'max-w-full max-h-full rounded-lg shadow-2xl';

        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '<i class="fas fa-times"></i>';
        closeBtn.className = 'absolute top-8 right-8 text-white text-4xl hover:text-primary transition';

        lightbox.appendChild(lightboxImg);
        lightbox.appendChild(closeBtn);
        document.body.appendChild(lightbox);

        // Prevent body scroll
        document.body.style.overflow = 'hidden';

        // Close on click
        lightbox.addEventListener('click', function () {
            document.body.removeChild(lightbox);
            document.body.style.overflow = 'auto';
        });

        // Close on escape key
        document.addEventListener('keydown', function escHandler(e) {
            if (e.key === 'Escape') {
                if (document.body.contains(lightbox)) {
                    document.body.removeChild(lightbox);
                    document.body.style.overflow = 'auto';
                }
                document.removeEventListener('keydown', escHandler);
            }
        });
    });
});

// ==========================================
// 7. Form Validation (if forms are added later)
// ==========================================
function validatePhone(phone) {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// ==========================================
// 8. WhatsApp Float Button Animation
// ==========================================
const whatsappFloat = document.querySelector('.whatsapp-float');

if (whatsappFloat) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            whatsappFloat.style.opacity = '1';
            whatsappFloat.style.visibility = 'visible';
        } else {
            whatsappFloat.style.opacity = '0';
            whatsappFloat.style.visibility = 'hidden';
        }
    });

    // Initial state
    if (window.pageYOffset <= 300) {
        whatsappFloat.style.opacity = '0';
        whatsappFloat.style.visibility = 'hidden';
    }
}

// ==========================================
// 9. Testimonial Slider (Enhanced)
// ==========================================
const testimonials = document.querySelectorAll('#testimonials .scale-on-hover');

testimonials.forEach((testimonial, index) => {
    testimonial.style.animationDelay = `${index * 0.2}s`;
});

// ==========================================
// 10. Service Card Interactions
// ==========================================
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-10px)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});

// ==========================================
// 11. Blog Post Cards Hover Effect
// ==========================================
const blogCards = document.querySelectorAll('#blog article');

blogCards.forEach(card => {
    const link = card.querySelector('h3 a');

    card.addEventListener('mouseenter', function () {
        if (link) {
            link.style.color = '#eb1a32';
        }
    });

    card.addEventListener('mouseleave', function () {
        if (link) {
            link.style.color = '';
        }
    });
});

// ==========================================
// 12. Lazy Loading Images Enhancement
// ==========================================
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        if (img.dataset && img.dataset.src) {
            img.src = img.dataset.src;
        }
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ==========================================
// 13. Active Section Highlight in Navigation
// ==========================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

function highlightNavigation() {
    let current = '';
    const scrollPosition = window.pageYOffset;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('text-primary');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('text-primary');
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ==========================================
// 14. Performance Optimization
// ==========================================
// Debounce function for scroll events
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

// Apply debounce to scroll-heavy functions
const debouncedHighlight = debounce(highlightNavigation, 100);
window.addEventListener('scroll', debouncedHighlight);

// ==========================================
// 15. Print Friendly Functionality
// ==========================================
window.addEventListener('beforeprint', () => {
    // Expand all collapsed sections before printing
    document.querySelectorAll('.mobile-menu').forEach(menu => {
        menu.style.display = 'none';
    });
});

window.addEventListener('afterprint', () => {
    // Restore normal state after printing
    document.querySelectorAll('.mobile-menu').forEach(menu => {
        menu.style.display = '';
    });
});

// ==========================================
// 16. Accessibility Enhancements
// ==========================================
// Focus trap for mobile menu
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', function (e) {
        if (e.key === 'Tab') {
            if (e.shiftKey && document.activeElement === firstFocusable) {
                lastFocusable.focus();
                e.preventDefault();
            } else if (!e.shiftKey && document.activeElement === lastFocusable) {
                firstFocusable.focus();
                e.preventDefault();
            }
        }
    });
}

if (mobileMenu) {
    trapFocus(mobileMenu);
}

// ==========================================
// 17. Console Welcome Message
// ==========================================
console.log('%c🚚 شركة الإخلاص لنقل الأثاث', 'color: #eb1a32; font-size: 24px; font-weight: bold;');
console.log('%cموقع مصمم باحترافية عالية', 'color: #333; font-size: 14px;');
console.log('%cللتواصل: 0542910669 | واتساب: 0542910669', 'color: #25d366; font-size: 12px;');

// ==========================================
// 18. Page Load Complete
// ==========================================
window.addEventListener('load', () => {
    // Remove any loading overlays
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 300);
    }

    // Initialize all animations
    document.body.classList.add('loaded');

    // Trigger initial scroll reveal
    window.dispatchEvent(new Event('scroll'));

    console.log('✅ الموقع جاهز بالكامل');
});

// ==========================================
// 19. Error Handling
// ==========================================
window.addEventListener('error', (e) => {
    console.error('خطأ في تحميل المورد:', e.target);
});

// ==========================================
// 20. Service Worker Registration (PWA Ready)
// ==========================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment when service worker is ready
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker مسجل'))
        //     .catch(err => console.log('خطأ في تسجيل Service Worker:', err));
    });
}

// ==========================================
// 21. FAQ Accordion Functionality
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const faqToggles = document.querySelectorAll('.faq-toggle');
    faqToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const answer = toggle.nextElementSibling;
            const icon = toggle.querySelector('.faq-icon') || toggle.querySelector('.fa-chevron-down');

            // Close other open FAQs
            document.querySelectorAll('.faq-answer').forEach(otherAnswer => {
                if (otherAnswer !== answer && !otherAnswer.classList.contains('hidden')) {
                    otherAnswer.classList.add('hidden');
                    const otherIcon = otherAnswer.previousElementSibling.querySelector('.faq-icon') || otherAnswer.previousElementSibling.querySelector('.fa-chevron-down');
                    if (otherIcon) {
                        otherIcon.style.transform = 'rotate(0deg)';
                    }
                }
            });

            // Toggle current FAQ
            answer.classList.toggle('hidden');
            if (icon) {
                icon.style.transform = answer.classList.contains('hidden') ? 'rotate(0deg)' : 'rotate(180deg)';
            }
        });
    });
});

// ==========================================
// 22. Dynamic Services Links & Global Components
// ==========================================
const globalServices = [
    { title: "دينا نقل عفش بالرياض", url: "/moving-truck-riyadh/" },
    { title: "نقل عفش شقق بالرياض", url: "/apartment-furniture-moving-in-riyadh/" },
    { title: "نقل عفش فلل بالرياض", url: "/villa-furniture-moving-in-riyadh/" },
    { title: "نقل عفش منازل بالرياض", url: "/home-furniture-moving-in-riyadh/" },
    { title: "نقل عفش داخل الرياض", url: "/furniture-moving-within-riyadh/" },
    { title: "فك وتركيب العفش بالرياض", url: "/furniture-dismantling-and-assembly-in-riyadh/" },
    { title: "نقل عفش بين المدن بالمملكة", url: "/furniture-moving-between-cities/" },
    { title: "تغليف العفش والأثاث بالرياض", url: "/furniture-packing-in-riyadh/" },
    { title: "نقل مكاتب وشركات بالرياض", url: "/office-and-company-transportation/" },
    { title: "تخزين العفش بمستودعات الرياض", url: "/furniture-storage-in-riyadh/" }
];

document.addEventListener('DOMContentLoaded', () => {
    // 1. Populate Desktop Dropdown if empty
    const desktopDropdowns = document.querySelectorAll('.dynamic-services-dropdown');
    desktopDropdowns.forEach(dropdown => {
        if (!dropdown.children.length) {
            dropdown.innerHTML = globalServices.map(service =>
                `<li><a href="${service.url}" class="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-primary transition">${service.title}</a></li>`
            ).join('');
        }
    });

    // 2. Populate Mobile Dropdown if empty
    const mobileDropdowns = document.querySelectorAll('.dynamic-services-dropdown-mobile');
    mobileDropdowns.forEach(dropdown => {
        if (!dropdown.children.length) {
            dropdown.innerHTML = globalServices.map(service =>
                `<li><a href="${service.url}" class="block py-2 text-sm text-gray-600 hover:text-primary transition">${service.title}</a></li>`
            ).join('');
        }
    });

    // 3. Populate Footer Services if empty
    const footerServices = document.querySelectorAll('.dynamic-services-footer');
    footerServices.forEach(ul => {
        if (!ul.children.length) {
            ul.innerHTML = globalServices.map(service =>
                `<li><a href="${service.url}" class="hover:text-primary transition inline-flex items-center gap-2"><svg class="w-2.5 h-2.5 inline-block text-primary fill-current shrink-0" style="width: 10px; height: 10px;" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg> <span>${service.title}</span></a></li>`
            ).join('');
        }
    });

    // 4. Inject Global Floating Buttons if not present
    if (!document.querySelector('.floating-actions')) {
        const floatingHTML = `
        <div class="floating-actions fixed bottom-6 left-6 z-50 flex flex-col gap-3">
            <a href="https://wa.me/966542910669" target="_blank" rel="noopener" class="w-12 h-12 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform" aria-label="تواصل عبر الواتساب">
                <svg class="w-6 h-6 fill-current" style="width: 24px; height: 24px;" viewBox="0 0 24 24"><path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984 0 1.762.459 3.48 1.332 4.992l-1.417 5.176 5.305-1.391c1.457.795 3.097 1.214 4.767 1.215h.004c5.505 0 9.988-4.478 9.989-9.984 0-2.667-1.037-5.175-2.925-7.062a9.925 9.925 0 00-7.065-2.934zm5.759 14.175c-.244.688-1.42 1.314-1.956 1.398-.49.076-1.12.11-1.808-.11-.424-.135-.972-.317-1.682-.624-2.966-1.285-4.887-4.296-5.037-4.495-.148-.198-1.205-1.604-1.205-3.059 0-1.455.762-2.172 1.033-2.464.272-.292.597-.365.795-.365.198 0 .397.002.571.011.185.009.434-.07.68.52.247.592.839 2.052.913 2.2.074.148.123.322.025.518-.098.196-.148.318-.293.49-.148.172-.311.385-.444.518-.148.148-.302.31-.13.606.172.296.766 1.265 1.644 2.047 1.13.007 2.083.743 2.378.89.296.148.468.123.64-.074.172-.197.74-0.864.938-1.16.198-.296.396-.247.667-.148.272.099 1.728.815 2.024.963.296.148.468.123.568.346.074.123.074.715-.17 1.403z"/></svg>
            </a>
            <a href="tel:+966542910669" class="w-12 h-12 bg-primary hover:bg-primary-dark text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform" aria-label="اتصال فوري">
                <svg class="w-5.5 h-5.5 fill-current" style="width: 22px; height: 22px;" viewBox="0 0 24 24"><path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
            </a>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', floatingHTML);
    }

    // 5. Remove Empty Social Media Icons
    const socialLinks = document.querySelectorAll('a[href="#"], a[href=""]');
    socialLinks.forEach(link => {
        if (link.querySelector('.fa-facebook, .fa-twitter, .fa-instagram, .fa-snapchat, .fa-linkedin, .fa-youtube, .fa-tiktok')) {
            link.style.display = 'none';
        }
    });

    // 6. Interactive Moving Cost Calculator (Updated to Unified Approved Rates)
    window.calculateMovingEstimate = function () {
        const homeSize = document.getElementById('calc-home-size');
        const packOption = document.getElementById('calc-pack-opt');
        const craneOption = document.getElementById('calc-crane-opt');

        if (!homeSize) return;

        // Official pricing policy: prices start from 200 SAR; the final price depends on quantity and inspection.
        const START_PRICE = 'تبدأ من 200 ريال';
        const BY_INSPECTION = 'حسب الكمية والمعاينة';
        let label = 'شقة صغيرة (غرفة إلى غرفتين)';
        let isSpecial = false;

        switch (homeSize.value) {
            case 'medium':
            case 'medium-apt':
                isSpecial = true; label = 'شقة متوسطة (3 إلى 4 غرف)'; break;
            case 'large':
            case 'villa':
            case 'large-apt':
                isSpecial = true; label = 'فيلا أو دور كامل (5 غرف فأكثر)'; break;
            case 'office':
                isSpecial = true; label = 'مكاتب وشركات'; break;
            default:
                label = 'شقة صغيرة (غرفة إلى غرفتين)'; break;
        }

        let extrasList = [];
        if (packOption && packOption.checked) {
            extrasList.push('تغليف أثاث شامل');
        }
        if (craneOption && craneOption.checked) {
            extrasList.push('ونش رفع الأثاث');
        }

        const priceDisplay = document.getElementById('calc-result-price');
        const whatsappBtn = document.getElementById('calc-whatsapp-btn');

        const priceStr = isSpecial ? BY_INSPECTION : START_PRICE;
        if (priceDisplay) {
            priceDisplay.textContent = priceStr;
        }

        if (whatsappBtn) {
            const extraStr = extrasList.length ? extrasList.join(' + ') : 'خدمة نقل أساسية';
            const msg = 'مرحباً شركة الإخلاص لنقل العفش بالرياض، أود الاستفسار وحجز موعد معاينة:\n• نوع السكن: ' + label + '\n• الخدمات الإضافية: ' + extraStr + '\n• السعر التقديري: ' + priceStr + '\nأرجو تأكيد الموعد المناسب، شكراً لكم.';
            whatsappBtn.href = 'https://wa.me/966542910669?text=' + encodeURIComponent(msg);
        }

        // GA4 tracking event
        if (typeof gtag === 'function') {
            gtag('event', 'calculator_use', {
                'event_category': 'calculator',
                'event_label': label
            });
        }
    };

    // Attach calculator listeners
    const calcInputs = document.querySelectorAll('#calc-home-size, #calc-pack-opt, #calc-crane-opt');
    calcInputs.forEach(input => {
        input.addEventListener('change', window.calculateMovingEstimate);
    });
    if (document.getElementById('calc-home-size')) {
        window.calculateMovingEstimate();
    }
});
