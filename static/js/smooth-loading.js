document.addEventListener('DOMContentLoaded', function() {
    // Add loading class to clothing items
    const clothingItems = document.querySelectorAll('.clothing-item');
    clothingItems.forEach(item => {
        item.classList.add('loading');
        const img = item.querySelector('img');
        if (img) {
            img.addEventListener('load', () => {
                item.classList.remove('loading');
            });
        }
    });

    // Smooth scroll and prevent layout shifts
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.style.aspectRatio = '3/4';
        img.style.objectFit = 'cover';
    });

    // Performance optimization
    let lastKnownScrollPosition = 0;
    let ticking = false;

    document.addEventListener('scroll', function(e) {
        lastKnownScrollPosition = window.scrollY;

        if (!ticking) {
            window.requestAnimationFrame(function() {
                // Add any scroll-based animations here
                ticking = false;
            });

            ticking = true;
        }
    });
});