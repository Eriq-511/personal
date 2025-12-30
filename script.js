// List of images in the pics folder
const images = [
    'pics/IMG-20250306-WA0059.jpg',
    'pics/IMG-20250306-WA0065.jpg',
    'pics/IMG-20250510-WA0047.jpg',
    'pics/IMG-20250510-WA0057.jpg',
    'pics/IMG-20250818-WA0055.jpg',
    'pics/IMG-20250831-WA0010.jpg',
    'pics/IMG-20250831-WA0043.jpg',
    'pics/IMG-20250926-WA0006.jpg',
    'pics/IMG-20250926-WA0013.jpg',
    'pics/IMG-20251021-WA0029.jpg',
    'pics/IMG-20251225-WA0035.jpg'
];

let currentImageIndex = 0;


// Parallax effect for hero section (disabled on mobile for performance)
function initParallax() {
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) return; // Disable parallax on mobile for better performance
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.5;
        
        if (hero && heroContent) {
            heroContent.style.transform = `translateY(${rate}px)`;
            heroContent.style.opacity = 1 - (scrolled / 500);
        }
    });
}

// Smooth scroll behavior
function initSmoothScroll() {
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
}

// Google Photos style size variations - masonry layout
const sizeClasses = ['size-small', 'size-medium', 'size-large', 'size-wide', 'size-tall', 'size-featured'];

// Create a natural masonry pattern
function getSizeClass(index, total) {
    // Create varied pattern for natural masonry look
    const patterns = [
        ['size-medium', 'size-small', 'size-large', 'size-tall', 'size-small', 'size-featured'],
        ['size-small', 'size-tall', 'size-medium', 'size-small', 'size-large', 'size-wide'],
        ['size-featured', 'size-small', 'size-medium', 'size-tall', 'size-small', 'size-medium']
    ];
    
    const patternIndex = Math.floor(index / 6) % patterns.length;
    const positionInPattern = index % 6;
    return patterns[patternIndex][positionInPattern] || sizeClasses[index % sizeClasses.length];
}

// Load images into gallery - Google Photos style
function loadGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    
    images.forEach((imagePath, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = `gallery-item ${getSizeClass(index, images.length)}`;
        galleryItem.setAttribute('data-index', index);
        galleryItem.style.animationDelay = `${index * 0.05}s`;
        galleryItem.style.animation = 'galleryItemFadeIn 0.4s ease-out forwards';
        
        const img = document.createElement('img');
        img.src = imagePath;
        img.alt = `Memory ${index + 1}`;
        img.loading = 'lazy';
        
        // Handle image load error
        img.onerror = function() {
            this.style.display = 'none';
            galleryItem.innerHTML = '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #999; font-size: 0.9rem;">Image not found</div>';
        };
        
        // Google Photos style - smooth fade in when image loads
        img.onload = function() {
            galleryItem.style.opacity = '1';
        };
        
        galleryItem.appendChild(img);
        galleryItem.addEventListener('click', (e) => openLightbox(index, galleryItem));
        galleryGrid.appendChild(galleryItem);
    });
}

// Open lightbox with selected image - Google Photos style smooth transition
function openLightbox(index, clickedElement) {
    currentImageIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    
    // Reset styles
    lightboxImage.style.position = '';
    lightboxImage.style.left = '';
    lightboxImage.style.top = '';
    lightboxImage.style.width = '';
    lightboxImage.style.height = '';
    lightboxImage.style.transform = '';
    lightboxImage.style.maxWidth = '90%';
    lightboxImage.style.maxHeight = '90%';
    lightboxImage.style.objectFit = 'contain';
    
    lightboxImage.src = images[index];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Google Photos style - smooth fade and scale
    lightboxImage.style.opacity = '0';
    lightboxImage.style.transform = 'scale(0.95)';
    
    requestAnimationFrame(() => {
        lightboxImage.style.transition = 'opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        lightboxImage.style.opacity = '1';
        lightboxImage.style.transform = 'scale(1)';
    });
}

// Close lightbox - Google Photos style smooth transition
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    
    // Smooth fade out
    lightboxImage.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
    lightboxImage.style.opacity = '0';
    lightboxImage.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
        // Reset styles
        lightboxImage.style.transition = '';
        lightboxImage.style.transform = '';
    }, 200);
}

// Navigate to previous image - Google Photos style
function showPreviousImage() {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    const lightboxImage = document.getElementById('lightboxImage');
    
    lightboxImage.style.transition = 'opacity 0.2s ease';
    lightboxImage.style.opacity = '0';
    setTimeout(() => {
        lightboxImage.src = images[currentImageIndex];
        lightboxImage.style.opacity = '1';
    }, 200);
}

// Navigate to next image - Google Photos style
function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    const lightboxImage = document.getElementById('lightboxImage');
    
    lightboxImage.style.transition = 'opacity 0.2s ease';
    lightboxImage.style.opacity = '0';
    setTimeout(() => {
        lightboxImage.src = images[currentImageIndex];
        lightboxImage.style.opacity = '1';
    }, 200);
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Create floating particles
    createParticles();
    
    // Initialize parallax
    initParallax();
    
    // Initialize smooth scroll
    initSmoothScroll();
    
    // Load gallery
    loadGallery();
    
    // Lightbox event listeners
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    
    // Close lightbox events
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
    
    // Navigation events
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            showPreviousImage();
        });
    }
    
    if (lightboxNext) {
        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            showNextImage();
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightbox && lightbox.classList.contains('active')) {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                showPreviousImage();
            } else if (e.key === 'ArrowRight') {
                showNextImage();
            }
        }
    });
    
    // Observe affirmation cards for animation
    const cards = document.querySelectorAll('.affirmation-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Add scroll reveal animation to sections
    const sections = document.querySelectorAll('.affirmations, .gallery');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        observer.observe(section);
    });
});

// Add subtle mouse move parallax effect to cards (only on desktop, not mobile)
if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        const cards = document.querySelectorAll('.affirmation-card, .gallery-item');
        
        cards.forEach(card => {
            if (!card.matches(':hover')) {
                const rect = card.getBoundingClientRect();
                const cardX = rect.left + rect.width / 2;
                const cardY = rect.top + rect.height / 2;
                
                const deltaX = (e.clientX - cardX) / window.innerWidth;
                const deltaY = (e.clientY - cardY) / window.innerHeight;
                
                if (rect.top < window.innerHeight && rect.bottom > 0 && Math.abs(deltaX) < 0.3 && Math.abs(deltaY) < 0.3) {
                    card.style.transform = `perspective(1000px) rotateY(${deltaX * 2}deg) rotateX(${-deltaY * 2}deg) translateZ(0)`;
                }
            }
        });
    });
}

// Add smooth scroll to scroll indicator
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
        const affirmationsSection = document.querySelector('.affirmations');
        if (affirmationsSection) {
            affirmationsSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// Mobile swipe gestures for lightbox
let touchStartX = 0;
let touchEndX = 0;
let touchStartY = 0;
let touchEndY = 0;

function handleSwipe() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox || !lightbox.classList.contains('active')) return;

    const deltaX = touchEndX - touchStartX;
    const deltaY = touchEndY - touchStartY;
    const minSwipeDistance = 50;

    // Check if horizontal swipe is greater than vertical (to avoid conflicts with scrolling)
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
        if (deltaX > 0) {
            // Swipe right - previous image
            showPreviousImage();
        } else {
            // Swipe left - next image
            showNextImage();
        }
    }
}

// Touch event listeners for swipe
document.addEventListener('touchstart', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (lightbox && lightbox.classList.contains('active')) {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }
}, { passive: true });

document.addEventListener('touchend', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (lightbox && lightbox.classList.contains('active')) {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    }
}, { passive: true });

// Optimize particles for mobile (reduce count)
function createParticles() {
    const particlesContainer = document.getElementById('particlesContainer');
    const isMobile = window.innerWidth <= 768;
    const particleCount = isMobile ? 15 : 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random size between 5px and 15px
        const size = Math.random() * 10 + 5;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random starting position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random animation duration
        const duration = Math.random() * 10 + 10;
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// Recreate particles on resize for mobile optimization
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        const particlesContainer = document.getElementById('particlesContainer');
        if (particlesContainer) {
            particlesContainer.innerHTML = '';
            createParticles();
        }
    }, 250);
});
