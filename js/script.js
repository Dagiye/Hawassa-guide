document.addEventListener('DOMContentLoaded', () => {
    // Mobile navigation toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // Header scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 5px 20px rgba(9, 46, 74, 0.1)';
                navbar.style.backgroundColor = 'rgba(247, 249, 250, 0.98)';
            } else {
                navbar.style.boxShadow = '0 2px 15px rgba(0,0,0,0.05)';
                navbar.style.backgroundColor = 'rgba(247, 249, 250, 0.95)';
            }
        });
    }

    // Set active link in navbar based on current URL
    const currentPath = window.location.pathname.split('/').pop();
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        const itemPath = item.getAttribute('href');
        if (itemPath === currentPath || (currentPath === '' && itemPath === 'index.html')) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Simple scroll animation for cards
    const cards = document.querySelectorAll('.card, .detail-box');

    // Check if IntersectionObserver is supported
    if ('IntersectionObserver' in window && cards.length > 0) {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        cards.forEach((card, index) => {
            card.style.opacity = 0;
            card.style.transform = 'translateY(30px)';
            // Adding a small stagger effect
            card.style.transition = `all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1) ${(index % 4) * 0.1}s`;
            observer.observe(card);
        });
    } else if (cards.length > 0) {
        // Fallback for older browsers
        cards.forEach(card => {
            card.style.opacity = 1;
            card.style.transform = 'translateY(0)';
        });
    }

    // Interactive Services Accordion
    const servicesLists = document.querySelectorAll('.services-list');
    servicesLists.forEach(list => {
        const items = list.querySelectorAll('li');
        items.forEach((li, index) => {
            const text = li.textContent.trim();
            if (!text) return;

            li.textContent = '';
            li.classList.add('service-item');

            const header = document.createElement('div');
            header.classList.add('service-header');
            header.textContent = text;

            const content = document.createElement('div');
            content.classList.add('service-content');

            const img = document.createElement('img');
            const placeholderImages = [
                "https://images.trvl-media.com/lodging/18000000/17910000/17904700/17904636/fcccba3b.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill",
                "https://images.trvl-media.com/lodging/18000000/17910000/17904700/17904636/fa9c2122.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill",
                "https://images.unsplash.com/photo-1542314831-c5a4d407e502?ixlib=rb-4.0.3&w=800&q=80",
                "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&w=800&q=80",
                "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?ixlib=rb-4.0.3&w=800&q=80",
                "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&w=800&q=80",
                "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&w=800&q=80"
            ];

            img.src = placeholderImages[(text.length + index) % placeholderImages.length];
            img.alt = text;
            img.classList.add('service-img');

            content.appendChild(img);
            li.appendChild(header);
            li.appendChild(content);

            header.addEventListener('click', () => {
                const isExpanded = li.classList.contains('expanded');

                // Optional: Close other expanded items
                items.forEach(item => {
                    item.classList.remove('expanded');
                    if (item.querySelector('.service-content')) {
                        item.querySelector('.service-content').style.maxHeight = null;
                    }
                });

                if (!isExpanded) {
                    li.classList.add('expanded');
                    content.style.maxHeight = content.scrollHeight + "px";
                }
            });
        });
    });
});
