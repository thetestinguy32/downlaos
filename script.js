document.addEventListener('DOMContentLoaded', function() {
    const stickyDownload = document.getElementById('stickyDownload');
    const mainDownloadBtn = document.getElementById('mainDownloadBtn');
    
    if (stickyDownload && mainDownloadBtn) {
        let lastScrollTop = 0;
        let downloadButtonTop = mainDownloadBtn.offsetTop;
        
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > downloadButtonTop + mainDownloadBtn.offsetHeight + 100) {
                stickyDownload.classList.add('visible');
            } else {
                stickyDownload.classList.remove('visible');
            }
            
            lastScrollTop = scrollTop;
        });
    }
    
    const screenshotsContainer = document.getElementById('screenshotsContainer');
    if (screenshotsContainer) {
        let isDown = false;
        let startX;
        let scrollLeft;
        
        screenshotsContainer.addEventListener('mousedown', (e) => {
            isDown = true;
            screenshotsContainer.style.cursor = 'grabbing';
            startX = e.pageX - screenshotsContainer.offsetLeft;
            scrollLeft = screenshotsContainer.scrollLeft;
        });
        
        screenshotsContainer.addEventListener('mouseleave', () => {
            isDown = false;
            screenshotsContainer.style.cursor = 'grab';
        });
        
        screenshotsContainer.addEventListener('mouseup', () => {
            isDown = false;
            screenshotsContainer.style.cursor = 'grab';
        });
        
        screenshotsContainer.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - screenshotsContainer.offsetLeft;
            const walk = (x - startX) * 2;
            screenshotsContainer.scrollLeft = scrollLeft - walk;
        });
        
        screenshotsContainer.style.cursor = 'grab';
    }
    
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.feature-card, .stat-box, .badge-item, .step-item, .faq-item');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            
            if (elementTop < window.innerHeight && elementBottom > 0) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    const initAnimations = () => {
        const elements = document.querySelectorAll('.feature-card, .stat-box, .badge-item, .step-item, .faq-item');
        elements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
    };
    
    if (window.innerWidth > 768) {
        initAnimations();
        animateOnScroll();
        window.addEventListener('scroll', animateOnScroll);
    }
    
    const handleLinkClicks = () => {
        const allLinks = document.querySelectorAll('a[href^="http"]');
        allLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href && href.includes('movies-downloader.netlify.app')) {
                    console.log('Download initiated');
                }
            });
        });
    };
    
    handleLinkClicks();
    
    let touchStartX = 0;
    let touchEndX = 0;
    
    if (screenshotsContainer) {
        screenshotsContainer.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        screenshotsContainer.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
    }
    
    function handleSwipe() {
        if (!screenshotsContainer) return;
        
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                screenshotsContainer.scrollBy({ left: 200, behavior: 'smooth' });
            } else {
                screenshotsContainer.scrollBy({ left: -200, behavior: 'smooth' });
            }
        }
    }
    
    const headerElement = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > lastScroll && currentScroll > 100) {
            headerElement.style.transform = 'translateY(-100%)';
        } else {
            headerElement.style.transform = 'translateY(0)';
        }
        
        if (currentScroll > 50) {
            headerElement.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        } else {
            headerElement.style.boxShadow = '0 1px 2px rgba(0, 0, 0, 0.05)';
        }
        
        lastScroll = currentScroll;
    });
    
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
    
    if (window.innerWidth > 768) {
        document.querySelectorAll('.feature-card, .stat-box, .badge-item').forEach(el => {
            observer.observe(el);
        });
    }
});
