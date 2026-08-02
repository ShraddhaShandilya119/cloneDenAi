// Interactive JavaScript for DaSetu AI Header & Navigation

document.addEventListener('DOMContentLoaded', () => {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const siteHeader = document.getElementById('siteHeader');

    // Mobile navigation menu toggle
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            mobileToggle.innerHTML = navMenu.classList.contains('open') ? '&times;' : '&#9776;';
        });
    }

    // Active state highlighting on click
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');

            // Close mobile menu when link clicked
            if (navMenu && navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                if (mobileToggle) mobileToggle.innerHTML = '&#9776;';
            }
        });
    });

    // Mobile dropdown support on click
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        const dropdown = item.querySelector('.dropdown-menu');
        const link = item.querySelector('.nav-link');
        if (dropdown && link) {
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 868) {
                    e.preventDefault();
                    item.classList.toggle('active-dropdown');
                }
            });
        }
    });

    // Header scroll background dynamic effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            siteHeader.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.7)';
            siteHeader.style.backgroundColor = 'rgba(5, 17, 19, 0.98)';
        } else {
            siteHeader.style.boxShadow = 'none';
            siteHeader.style.backgroundColor = 'var(--bg-header)';
        }
    });

    // See More Partners Card Toggle Logic
    const seeMoreBtn = document.getElementById('seeMoreBtn');
    const seeMoreText = document.getElementById('seeMoreText');
    const extraCards = document.querySelectorAll('.extra-card');

    if (seeMoreBtn && extraCards.length > 0) {
        let isExpanded = false;

        seeMoreBtn.addEventListener('click', () => {
            isExpanded = !isExpanded;

            extraCards.forEach(card => {
                if (isExpanded) {
                    card.classList.add('show-card');
                } else {
                    card.classList.remove('show-card');
                }
            });

            if (isExpanded) {
                seeMoreBtn.classList.add('expanded');
                if (seeMoreText) seeMoreText.textContent = 'Show Less Partners';
            } else {
                seeMoreBtn.classList.remove('expanded');
                if (seeMoreText) seeMoreText.textContent = 'See More Partners';
            }
        });
    }
});
