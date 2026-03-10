document.addEventListener('DOMContentLoaded', () => {

    /* --- Scroll Reveal Animation --- */
    const revealElements = document.querySelectorAll('.section-reveal, .reveal-left, .reveal-right, .reveal-up');

    const revealOptions = {
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            }
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Stop observing once revealed
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    /* --- Mobile Menu Toggle --- */
    const menuIcon = document.getElementById('menu-icon');
    const navLinks = document.getElementById('nav-links');

    if (menuIcon && navLinks) {
        menuIcon.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuIcon.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when a link is clicked (excluding lang toggle)
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = menuIcon.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            });
        });
    }

    /* --- Language Toggler --- */
    const langToggleBtn = document.getElementById('lang-toggle');
    let currentLang = 'th'; // Default language

    // Function to update text on the page based on the selected language
    function updateLanguage(lang) {
        // Select all elements that have data attributes for translation
        const elementsToTranslate = document.querySelectorAll('[data-en][data-th]');

        elementsToTranslate.forEach(el => {
            if (lang === 'en') {
                el.textContent = el.getAttribute('data-en');
            } else if (lang === 'th') {
                el.textContent = el.getAttribute('data-th');
            }
        });

        // Update button text
        if (lang === 'en') {
            langToggleBtn.textContent = 'EN / ไทย';
        } else {
            langToggleBtn.textContent = 'ไทย / EN';
        }
    }

    // Toggle language on button click
    langToggleBtn.addEventListener('click', () => {
        if (currentLang === 'th') {
            currentLang = 'en';
        } else {
            currentLang = 'th';
        }
        updateLanguage(currentLang);
    });

    // Initialize with Thai
    updateLanguage('th');
});
