// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Global selectors for navigation
let navLinks = [];
let sections = [];

// Observe all animated elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.fade-left, .fade-right, .fade-up');
    animatedElements.forEach(el => observer.observe(el));

    // Activate hero section immediately
    const heroAnimations = document.querySelectorAll('.hero .fade-left, .hero .fade-right');
    setTimeout(() => {
        heroAnimations.forEach(el => el.classList.add('active'));
    }, 300);

    // Initialize navigation elements
    navLinks = document.querySelectorAll('.nav-link');
    sections = document.querySelectorAll('section[id]');

    // Hamburger Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    console.log('Hamburger element:', hamburger);
    console.log('Nav menu element:', navMenu);

    if (hamburger && navMenu) {
        console.log('Hamburger menu initialized');
        
        // Function to toggle menu
        const toggleMenu = (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const isActive = hamburger.classList.contains('active');
            console.log('Hamburger clicked, currently active:', isActive);
            console.log('Window width:', window.innerWidth);
            console.log('Media query (max-width: 968px):', window.matchMedia('(max-width: 968px)').matches);
            
            if (isActive) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
                // Force hide
                navMenu.style.left = '-100%';
                navMenu.style.transform = 'translateX(0)';
                console.log('Menu closed');
                console.log('Nav menu classes:', navMenu.className);
                console.log('Nav menu left position:', window.getComputedStyle(navMenu).left);
            } else {
                hamburger.classList.add('active');
                navMenu.classList.add('active');
                document.body.style.overflow = 'hidden';
                // Force show - multiple approaches
                navMenu.style.left = '0';
                navMenu.style.right = 'auto';
                navMenu.style.transform = 'translateX(0)';
                navMenu.style.display = 'flex';
                navMenu.style.visibility = 'visible';
                navMenu.style.opacity = '1';
                navMenu.style.zIndex = '1001';
                navMenu.style.position = 'fixed';
                console.log('Menu opened');
                console.log('Nav menu classes:', navMenu.className);
                console.log('Nav menu inline style:', navMenu.style.cssText);
                console.log('Nav menu left position:', window.getComputedStyle(navMenu).left);
                console.log('Nav menu display:', window.getComputedStyle(navMenu).display);
                console.log('Nav menu z-index:', window.getComputedStyle(navMenu).zIndex);
                console.log('Nav menu position:', window.getComputedStyle(navMenu).position);
            }
        };
        
        // Toggle menu when clicking hamburger (click for desktop, touchstart for mobile)
        hamburger.addEventListener('click', toggleMenu);
        hamburger.addEventListener('touchstart', toggleMenu, { passive: false });

        // Close menu when clicking on a nav link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });

        // Close menu when clicking outside (only if menu is open)
        document.addEventListener('click', (e) => {
            const isMenuActive = navMenu.classList.contains('active');
            const clickedInsideMenu = navMenu.contains(e.target);
            const clickedHamburger = hamburger.contains(e.target);
            
            if (isMenuActive && !clickedInsideMenu && !clickedHamburger) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    } else {
        console.error('Hamburger or nav menu not found!');
        if (!hamburger) console.error('Hamburger element is null');
        if (!navMenu) console.error('Nav menu element is null');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Active navigation link on scroll
function updateActiveNavLink() {
    if (!navLinks || navLinks.length === 0 || !sections || sections.length === 0) return;
    
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(220, 20, 60, 0.2)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Form submission handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}

// Hire Me button scroll to contact
const hireBtns = document.querySelectorAll('.hire-btn, .btn-primary');
hireBtns.forEach(btn => {
    if (btn.textContent.trim() === 'Hire Me') {
        btn.addEventListener('click', () => {
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                const offsetTop = contactSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }
});

// Parallax effect for hero section - DISABLED
// window.addEventListener('scroll', () => {
//     const scrolled = window.pageYOffset;
//     const heroImage = document.querySelector('.hero-image');
//     if (heroImage && scrolled < window.innerHeight) {
//         heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
//     }
// });

// Skill bars animation
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillProgress = entry.target.querySelector('.skill-progress');
            const width = skillProgress.style.width;
            skillProgress.style.width = '0';
            setTimeout(() => {
                skillProgress.style.width = width;
            }, 200);
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.skill-item').forEach(skill => {
    skillObserver.observe(skill);
});

// Add hover sound effect simulation (visual feedback)
document.querySelectorAll('.service-card, .portfolio-item').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
});

// Cursor effect (optional - creates a glowing cursor trail)
const cursor = document.createElement('div');
cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(220,20,60,0.8) 0%, rgba(220,20,60,0) 70%);
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.1s ease;
    display: none;
`;
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
    cursor.style.display = 'block';
    cursor.style.left = e.clientX - 10 + 'px';
    cursor.style.top = e.clientY - 10 + 'px';
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statItems = entry.target.querySelectorAll('.stat-item h3');
            statItems.forEach(stat => {
                const value = parseInt(stat.textContent);
                stat.textContent = '0+';
                animateCounter(stat, value, 2000);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Add loading animation - DISABLED to prevent black screen
// window.addEventListener('load', () => {
//     document.body.style.opacity = '0';
//     setTimeout(() => {
//         document.body.style.transition = 'opacity 0.5s ease';
//         document.body.style.opacity = '1';
//     }, 100);
// });

// Circular Progress Animation for Skills Tools
function animateCircularProgress(progressElement, parentElement, targetPercent) {
    const circle = progressElement.querySelector('.progress-ring-circle');
    const percentageText = parentElement.querySelector('.skill-percentage');
    
    if (!circle || !percentageText) return;
    
    // Get the actual circumference from the rendered circle
    // This accounts for any CSS changes to radius
    const circumference = circle.getTotalLength();
    
    console.log(`Circle circumference for ${targetPercent}%: ${circumference}`);
    
    // Set initial state to 0% - nothing shown
    circle.style.strokeDasharray = `${circumference}`;
    circle.style.strokeDashoffset = `${circumference}`;
    percentageText.textContent = '0%'; // Start text at 0%
    
    // Small delay to ensure initial state is rendered before animation
    setTimeout(() => {
        let currentPercent = 0;
        const duration = 2000; // 2 seconds
        const increment = targetPercent / (duration / 16);
        
        const animation = setInterval(() => {
            currentPercent += increment;
            
            if (currentPercent >= targetPercent) {
                currentPercent = targetPercent;
                clearInterval(animation);
            }
            
            // Calculate stroke offset
            // For a progress circle that fills clockwise from the top:
            // At 0%, offset = circumference (nothing shown)
            // At 100%, offset = 0 (full circle shown)
            const progress = currentPercent / 100;
            const offset = circumference * (1 - progress);
            
            circle.style.strokeDashoffset = `${offset}`;
            
            // Update percentage text
            if (percentageText) {
                percentageText.textContent = Math.floor(currentPercent) + '%';
            }
        }, 16);
    }, 100); // 100ms delay for initial render
}

// Observe circular skills for animation
const circularSkillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const circularProgress = entry.target.querySelector('.circular-progress');
            if (!circularProgress) return;
            
            const percent = parseInt(circularProgress.getAttribute('data-percent'));
            
            // Delay animation slightly for staggered effect
            const delay = Array.from(entry.target.parentElement.children).indexOf(entry.target) * 150;
            
            setTimeout(() => {
                animateCircularProgress(circularProgress, entry.target, percent);
            }, delay);
            
            circularSkillsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

// Initialize circular skills observer after DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Observe all circular skill items
    const circularSkillItems = document.querySelectorAll('.circular-skill-item');
    circularSkillItems.forEach(item => {
        circularSkillsObserver.observe(item);
    });
});

console.log('Portfolio website loaded successfully! 🚀');
