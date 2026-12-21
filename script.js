/* ================================
   LegendofICT - Interactive Scripts
   ================================ */

document.addEventListener('DOMContentLoaded', () => {
    // ========== Navbar Scroll Effect ==========
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link highlighting
        const sections = document.querySelectorAll('section[id]');
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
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

    // ========== Mobile Menu ==========
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinksContainer = document.getElementById('navLinks');

    mobileMenuBtn.addEventListener('click', () => {
        navLinksContainer.classList.toggle('open');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinksContainer.classList.contains('open')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('open');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // ========== Hero Small Photo Slideshow ==========
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroDotsContainer = document.getElementById('heroSlideDots');
    let currentHeroSlide = 0;
    let heroInterval;

    if (heroSlides.length > 0 && heroDotsContainer) {
        heroSlides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('hero-dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToHeroSlide(index));
            heroDotsContainer.appendChild(dot);
        });

        const heroDots = document.querySelectorAll('.hero-dot');

        function showHeroSlide(index) {
            heroSlides.forEach(s => s.classList.remove('active'));
            heroDots.forEach(d => d.classList.remove('active'));
            heroSlides[index].classList.add('active');
            heroDots[index].classList.add('active');
            currentHeroSlide = index;
        }

        function nextHeroSlide() {
            showHeroSlide((currentHeroSlide + 1) % heroSlides.length);
        }

        function goToHeroSlide(index) {
            showHeroSlide(index);
            clearInterval(heroInterval);
            heroInterval = setInterval(nextHeroSlide, 4000);
        }

        heroInterval = setInterval(nextHeroSlide, 4000);

        const heroContainer = document.querySelector('.hero-slide-container');
        if (heroContainer) {
            heroContainer.addEventListener('mouseenter', () => clearInterval(heroInterval));
            heroContainer.addEventListener('mouseleave', () => {
                heroInterval = setInterval(nextHeroSlide, 4000);
            });
        }
    }

    // ========== About Photo Slideshow ==========
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const dotsContainer = document.getElementById('slideDots');
    let currentSlide = 0;
    let slideInterval;

    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        let next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    function prevSlide() {
        let prev = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prev);
    }

    function goToSlide(index) {
        showSlide(index);
        resetInterval();
    }

    function startInterval() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function resetInterval() {
        clearInterval(slideInterval);
        startInterval();
    }

    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetInterval();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetInterval();
    });

    startInterval();

    // Pause on hover
    const slideshow = document.querySelector('.slideshow-container');
    slideshow.addEventListener('mouseenter', () => clearInterval(slideInterval));
    slideshow.addEventListener('mouseleave', startInterval);

    // ========== Paper Card Animations (Intersection Observer) ==========
    function animatePaperCards(container) {
        const cards = container.querySelectorAll('.paper-card');
        cards.forEach(card => {
            card.classList.remove('visible');
            // Force reflow so animation can replay
            void card.offsetWidth;
        });
        // Stagger via animation-delay already in CSS; just add visible
        requestAnimationFrame(() => {
            cards.forEach((card, i) => {
                setTimeout(() => card.classList.add('visible'), i * 70);
            });
        });
    }

    // Observe resources section – animate when scrolled into view
    const resourcesSection = document.getElementById('resources');
    if (resourcesSection) {
        const resourcesObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const activeTab = document.querySelector('.tab-content.active');
                    if (activeTab) animatePaperCards(activeTab);
                    resourcesObserver.unobserve(entry.target); // only once on first view
                }
            });
        }, { threshold: 0.15 });
        resourcesObserver.observe(resourcesSection);
    }

    // ========== Resource Tabs ==========
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');

            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const activeContent = document.getElementById(tabId);
            activeContent.classList.add('active');

            // Re-play card entrance animations on tab switch
            animatePaperCards(activeContent);
        });
    });

    // ========== Download Buttons (Demo) ==========
    const downloadBtns = document.querySelectorAll('.download-btn');
    downloadBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const fileName = btn.getAttribute('data-file');
            // In production, this would trigger a real download
            // For demo: show a message
            alert(`Download started for: ${fileName}\n\nReplace this with actual file links in the HTML (href attributes).`);
        });
    });

    // ========== Video Filters ==========
    const filterBtns = document.querySelectorAll('.filter-btn');
    const videoCards = document.querySelectorAll('.video-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');

            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            videoCards.forEach(card => {
                const categories = card.getAttribute('data-category');
                if (filter === 'all' || categories.includes(filter)) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.4s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ========== Video Modal ==========
    const videoModal = document.getElementById('videoModal');
    const videoIframe = document.getElementById('videoIframe');
    const modalClose = document.getElementById('modalClose');
    const thumbnails = document.querySelectorAll('.video-thumbnail');

    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', () => {
            const videoId = thumb.getAttribute('data-video-id');
            // Embed YouTube video with autoplay
            videoIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
            videoModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeModal() {
        videoModal.classList.remove('active');
        videoIframe.src = ''; // Stop video
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);

    videoModal.addEventListener('click', (e) => {
        if (e.target === videoModal) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && videoModal.classList.contains('active')) {
            closeModal();
        }
    });

    // ========== Contact Form ==========
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // In production, send to a backend or Formspree/EmailJS
        alert('Thank you for your message! This is a demo form.\n\nConnect this form to a backend service (Formspree, EmailJS, or your own server) to receive real messages.');
        contactForm.reset();
    });
});
