document.addEventListener('DOMContentLoaded', () => {
    // Gallery Image Switching
    const thumbnails = document.querySelectorAll('.thumb');
    const mainImg = document.getElementById('mainProdImg');

    if (thumbnails && mainImg) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', () => {
                // Remove active class from all
                thumbnails.forEach(t => t.classList.remove('active'));
                // Add active class to clicked
                thumb.classList.add('active');
                // Switch main image
                const newSrc = thumb.querySelector('img').src;
                mainImg.src = newSrc;
            });
        });
    }

    // Tab Switching
    const tabs = document.querySelectorAll('.tab-btn');
    if (tabs.length > 0) {
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                // Logic for content switching can be added here if needed
            });
        });
    }

    // Basic Cart Feedback
    const addCartBtn = document.querySelector('.btn-add-cart');
    if (addCartBtn) {
        addCartBtn.addEventListener('click', () => {
            addCartBtn.textContent = 'Added to Cart!';
            addCartBtn.style.background = '#2ecc71';
            setTimeout(() => {
                addCartBtn.innerHTML = '<i class="fas fa-shopping-bag" style="margin-right: 10px;"></i> Add to Cart';
                addCartBtn.style.background = 'var(--primary-color)';
            }, 2000);
        });
    }
    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.querySelector('i').classList.toggle('fa-bars');
            menuToggle.querySelector('i').classList.toggle('fa-times');
        });
    }

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navLinks && navLinks.classList.contains('active')) {
            if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
                navLinks.classList.remove('active');
                menuToggle.querySelector('i').classList.add('fa-bars');
                menuToggle.querySelector('i').classList.remove('fa-times');
            }
        }
    });
});
