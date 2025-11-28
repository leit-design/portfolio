// ============================================
// CLASS DEFINITIONS (OOP)
// ============================================

class NotificationManager {
    constructor() {
        this.notifications = portfolioData.notifications;
        this.currentIndex = 0;
        this.container = null;
    }

    init() {
        this.createContainer();
        this.showRandomNotification();
    }

    createContainer() {
        this.container = document.createElement('div');
        this.container.id = 'notification-container';
        this.container.className = 'notification-container';
        document.body.appendChild(this.container);
    }

    showRandomNotification() {
        // Use loop to find a different notification
        let newIndex = this.currentIndex;
        while (newIndex === this.currentIndex && this.notifications.length > 1) {
            newIndex = Math.floor(Math.random() * this.notifications.length);
        }
        this.currentIndex = newIndex;
        
        const message = this.notifications[this.currentIndex];
        this.show(message);
    }

    show(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        this.container.appendChild(notification);
        
        // Animate in
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Auto dismiss
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }
}

class ImageLightbox {
    constructor() {
        this.lightbox = null;
        this.currentImage = null;
    }

    init() {
        this.createLightbox();
        this.attachImageListeners();
    }

    createLightbox() {
        this.lightbox = document.createElement('div');
        this.lightbox.className = 'lightbox';
        this.lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="lightbox-close">&times;</span>
                <img src="" alt="Enlarged view">
                <div class="lightbox-caption"></div>
            </div>
        `;
        document.body.appendChild(this.lightbox);
        
        // Close button event
        this.lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
            this.close();
        });
        
        // Click outside to close
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) {
                this.close();
            }
        });
    }

    attachImageListeners() {
        const images = document.querySelectorAll('.gallery-item img, .featured-image, .hero-image');
        
        images.forEach(img => {
            img.style.cursor = 'pointer';
            img.addEventListener('click', () => {
                this.open(img.src, img.alt);
            });
        });
    }

    open(src, caption) {
        this.currentImage = src;
        const img = this.lightbox.querySelector('img');
        const captionEl = this.lightbox.querySelector('.lightbox-caption');
        
        img.src = src;
        captionEl.textContent = caption;
        this.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
}

class SkillsDisplay {
    constructor(containerSelector) {
        this.container = document.querySelector(containerSelector);
        this.skills = portfolioData.skills;
    }

    render() {
        if (!this.container) return;
        
        const skillsHTML = this.skills.map(skill => `
            <div class="skill-item" data-level="${skill.level}">
                <div class="skill-header">
                    <span class="skill-name">${skill.name}</span>
                    <span class="skill-percentage">0%</span>
                </div>
                <div class="skill-bar">
                    <div class="skill-progress" data-target="${skill.level}"></div>
                </div>
            </div>
        `).join('');
        
        this.container.innerHTML = skillsHTML;
        
        // Animate when visible
        this.animateOnScroll();
    }

    animateOnScroll() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateSkill(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        const skillItems = this.container.querySelectorAll('.skill-item');
        skillItems.forEach(item => observer.observe(item));
    }

    animateSkill(skillItem) {
        const progress = skillItem.querySelector('.skill-progress');
        const percentage = skillItem.querySelector('.skill-percentage');
        const target = parseInt(progress.dataset.target);
        
        let current = 0;
        const increment = target / 50;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            progress.style.width = current + '%';
            percentage.textContent = Math.round(current) + '%';
        }, 20);
    }
}

class QuoteRotator {
    constructor(elementSelector) {
        this.element = document.querySelector(elementSelector);
        this.quotes = portfolioData.quotes;
        this.currentIndex = 0;
    }

    start() {
        if (!this.element) return;
        
        setInterval(() => {
            this.rotate();
        }, 6000);
    }

    rotate() {
        this.currentIndex = (this.currentIndex + 1) % this.quotes.length;
        
        this.element.style.opacity = '0';
        
        setTimeout(() => {
            this.element.textContent = `"${this.quotes[this.currentIndex]}"`;
            this.element.style.opacity = '1';
        }, 500);
    }
}

// ============================================
// REUSABLE UTILITY FUNCTIONS
// ============================================

function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    }
}

function createGlowEffect(element) {
    element.addEventListener('mouseenter', function() {
        this.classList.add('glow');
    });
    
    element.addEventListener('mouseleave', function() {
        this.classList.remove('glow');
    });
}

function createHoverScale(element, scale = 1.05) {
    element.style.transition = 'transform 0.3s ease';
    
    element.addEventListener('mouseenter', function() {
        this.style.transform = `scale(${scale})`;
    });
    
    element.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
}

function createExternalLinkModal() {
    const modal = document.createElement('div');
    modal.className = 'external-links-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close">&times;</span>
            <h2>Connect With Me</h2>
            <div class="links-grid"></div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const linksGrid = modal.querySelector('.links-grid');
    const links = portfolioData.externalLinks;
    
    // Use loop to create links
    for (let i = 0; i < links.length; i++) {
        const link = links[i];
        const linkEl = document.createElement('a');
        linkEl.href = link.url;
        linkEl.target = '_blank';
        linkEl.rel = 'noopener noreferrer';
        linkEl.className = 'external-link-card';
        const icon = link.icon ? `<span class="link-icon">${link.icon}</span>` : '';
        linkEl.innerHTML = `
            ${icon}
            <span class="link-name">${link.name}</span>
        `;
        
        createGlowEffect(linkEl);
        createHoverScale(linkEl, 1.1);
        
        linksGrid.appendChild(linkEl);
    }
    
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
    
    return modal;
}

function addFloatingButton() {
    const button = document.createElement('button');
    button.className = 'floating-connect-btn';
    button.textContent = 'Connect';
    button.title = 'View my social links';
    
    document.body.appendChild(button);
    
    createGlowEffect(button);
    
    button.addEventListener('click', () => {
        const modal = document.querySelector('.external-links-modal');
        modal.classList.add('active');
    });
}

function createScrollToTop() {
    const button = document.createElement('button');
    button.className = 'scroll-to-top';
    button.innerHTML = '&uarr;';
    button.title = 'Back to top';
    
    document.body.appendChild(button);
    
    // Show/hide based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.classList.add('visible');
        } else {
            button.classList.remove('visible');
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    createGlowEffect(button);
}

function enhanceNavigationLinks() {
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        createGlowEffect(link);
        
        // Add active state
        link.addEventListener('click', function(e) {
            // Remove active from all
            navLinks.forEach(l => l.classList.remove('active'));
            // Add to clicked
            this.classList.add('active');
        });
    });
}

function addParallaxEffect() {
    const heroImage = document.querySelector('.hero-image');
    if (!heroImage) return;
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.5;
        
        heroImage.style.transform = `translateY(${rate}px)`;
    });
}

function createTypingEffect(element, text, speed = 50) {
    if (!element) return;
    
    let index = 0;
    element.textContent = '';
    
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

function enhanceImages() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Defer non-hero image loading to reduce initial payload
        if (!img.classList.contains('hero-image')) {
            img.loading = 'lazy';
        }

        // Add loading animation
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';

        const revealImage = () => {
            img.style.opacity = '1';
        };

        // If the image is already cached, reveal immediately
        if (img.complete) {
            revealImage();
        } else {
            img.addEventListener('load', revealImage, { once: true });
            img.addEventListener('error', revealImage, { once: true });
        }

        // Add hover glow to gallery/featured images
        if (img.closest('.gallery-item') || img.classList.contains('featured-image')) {
            createGlowEffect(img);
        }
    });
}

function createProjectsFilter() {
    const projectsContainer = document.getElementById('projects-showcase');
    if (!projectsContainer) return;
    
    const projects = portfolioData.projects;
    
    // Create filter buttons
    const categories = ['all', ...new Set(projects.map(p => p.category))];
    const filterContainer = document.createElement('div');
    filterContainer.className = 'filter-buttons';
    
    categories.forEach(category => {
        const button = document.createElement('button');
        button.className = 'filter-btn';
        button.textContent = category.charAt(0).toUpperCase() + category.slice(1);
        button.dataset.category = category;
        
        if (category === 'all') {
            button.classList.add('active');
        }
        
        createGlowEffect(button);
        
        button.addEventListener('click', function() {
            // Remove active from all buttons
            filterContainer.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Add active to clicked button
            this.classList.add('active');
            
            // Filter projects
            filterProjects(category);
        });
        
        filterContainer.appendChild(button);
    });
    
    projectsContainer.insertBefore(filterContainer, projectsContainer.firstChild);
    
    // Create projects grid
    const projectsGrid = document.createElement('div');
    projectsGrid.className = 'projects-grid';
    projectsContainer.appendChild(projectsGrid);
    
    renderProjects('all');
}

function renderProjects(category) {
    const projectsGrid = document.querySelector('.projects-grid');
    if (!projectsGrid) return;
    
    const projects = portfolioData.projects;
    const filtered = category === 'all' 
        ? projects 
        : projects.filter(p => p.category === category);
    
    projectsGrid.innerHTML = '';
    
    filtered.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.style.animationDelay = `${index * 0.1}s`;
        projectCard.innerHTML = `
            <div class="project-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-meta">
                    <span class="project-category">${project.category}</span>
                    <span class="project-year">${project.year}</span>
                </div>
            </div>
        `;
        
        createGlowEffect(projectCard);
        createHoverScale(projectCard);
        
        projectsGrid.appendChild(projectCard);
    });
}

function filterProjects(category) {
    renderProjects(category);
}

function addLoadingAnimation() {
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.innerHTML = '<div class="loader-spinner"></div>';
    
    document.body.appendChild(loader);
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('fade-out');
            setTimeout(() => loader.remove(), 500);
        }, 500);
    });
}

function enhanceFooter() {
    const footer = document.querySelector('footer');
    if (!footer) return;
    
    const currentYear = new Date().getFullYear();
    const copyright = footer.querySelector('p');
    
    if (copyright) {
        copyright.innerHTML = `&copy; ${currentYear} Elena Lei. All rights reserved. | Crafted with care in Dublin`;
    }
}

// ============================================
// INITIALIZATION
// ============================================

function init() {
    console.log('Initializing enhanced portfolio...');
    
    // Add loading animation
    addLoadingAnimation();
    
    // Initialize classes
    const notificationManager = new NotificationManager();
    notificationManager.init();
    
    const lightbox = new ImageLightbox();
    lightbox.init();
    
    // Initialize skills display if container exists
    const skillsDisplay = new SkillsDisplay('#skills-container');
    if (document.querySelector('#skills-container')) {
        skillsDisplay.render();
    }
    
    // Initialize quote rotator
    const quoteRotator = new QuoteRotator('.hero p');
    quoteRotator.start();
    
    // Create and initialize external links modal
    const externalLinksModal = createExternalLinkModal();
    
    // Add floating button
    addFloatingButton();
    
    // Add scroll to top button
    createScrollToTop();
    
    // Enhance navigation
    enhanceNavigationLinks();
    
    // Add parallax effect
    addParallaxEffect();
    
    // Enhance images
    enhanceImages();
    
    // Create projects filter
    createProjectsFilter();
    
    // Enhance footer
    enhanceFooter();
    
    // Show welcome notification after delay
    setTimeout(() => {
        notificationManager.showRandomNotification();
    }, 2000);
    
    // Show notification every 30 seconds
    setInterval(() => {
        notificationManager.showRandomNotification();
    }, 30000);
    
    console.log('Portfolio enhancement complete!');
}

// Wait for DOM to be ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
