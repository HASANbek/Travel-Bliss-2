// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Newsletter Form Submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const language = this.querySelector('select').value;

        alert(`Thank you ${name}! You've been subscribed to our newsletter.\nEmail: ${email}\nLanguage: ${language}`);
        this.reset();
    });
}

// Trip Cards Interaction
const tripCards = document.querySelectorAll('.trip-card');
tripCards.forEach(card => {
    const viewButton = card.querySelector('.btn-secondary');
    if (viewButton) {
        viewButton.addEventListener('click', function() {
            const tripName = card.querySelector('h3').textContent;
            alert(`Booking details for ${tripName} will be available soon!`);
        });
    }
});

// Book Now Button
const bookNowBtn = document.querySelector('.nav-actions .btn-primary');
if (bookNowBtn) {
    bookNowBtn.addEventListener('click', function() {
        alert('Booking system coming soon! Contact us at info@travelbliss2.com');
    });
}

// Hero Button
const heroBtn = document.querySelector('.btn-hero');
if (heroBtn) {
    heroBtn.addEventListener('click', function() {
        const tripsSection = document.querySelector('#trips');
        if (tripsSection) {
            tripsSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// Category Cards Click
const categoryCards = document.querySelectorAll('.category-card');
categoryCards.forEach(card => {
    card.addEventListener('click', function() {
        const categoryName = this.querySelector('h3').textContent;
        alert(`Exploring ${categoryName} trips... Feature coming soon!`);
    });
});

// Language Selector
const languageSelector = document.querySelector('.language-selector');
if (languageSelector) {
    languageSelector.addEventListener('change', function() {
        const selectedLang = this.value;
        const langNames = {
            'en': 'English',
            'uz': 'O\'zbek',
            'ru': 'Русский'
        };
        alert(`Language changed to ${langNames[selectedLang]}. Full translation coming soon!`);
    });
}

// Navbar Scroll Effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }

    lastScroll = currentScroll;
});

// Animation on Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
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
document.querySelectorAll('.trip-card, .category-card, .destination-card, .value-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

console.log('Travel Bliss 2 - Website loaded successfully! ✈️');