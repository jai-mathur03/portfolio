// ==================== ENHANCED BOLLYWOOD PORTFOLIO JS ====================

// Smooth scroll with offset for fixed elements
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 60;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Project card enhanced color animation on hover
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    const color = card.getAttribute('data-color');
    
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = `
            0 30px 80px ${color}66,
            0 0 120px ${color}50,
            inset 0 0 50px ${color}30
        `;
        this.style.borderColor = color;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = '';
        this.style.borderColor = '';
    });
});

// Enhanced parallax effect for hero spotlight
document.addEventListener('mousemove', (e) => {
    const spotlight = document.querySelector('.spotlight');
    if (spotlight) {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        spotlight.style.transform = `translate(${x * 250 - 125}px, ${y * 250 - 125}px) scale(${1 + y * 0.2})`;
    }
});

// Scroll reveal animation for sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animation to sections
const sections = document.querySelectorAll('.about, .projects, .contact');
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 1s ease, transform 1s ease';
    observer.observe(section);
});

// Enhanced skill badges animation
const skillBadges = document.querySelectorAll('.skill-badge');
const badgeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'scale(1) rotate(0deg)';
            }, index * 100);
        }
    });
}, { threshold: 0.5 });

skillBadges.forEach(badge => {
    badge.style.opacity = '0';
    badge.style.transform = 'scale(0.5) rotate(-180deg)';
    badge.style.transition = 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    badgeObserver.observe(badge);
});

// Animated film grain effect
function animateFilmGrain() {
    const grains = document.querySelectorAll('.film-grain');
    grains.forEach(grain => {
        setInterval(() => {
            grain.style.opacity = Math.random() * 0.3 + 0.2;
            grain.style.transform = `translate(${Math.random() * 5}px, ${Math.random() * 5}px)`;
        }, 50);
    });
}

animateFilmGrain();

// Bollywood-style confetti celebration
function launchBollywoodConfetti() {
    const colors = ['#FFD700', '#DC143C', '#4ECDC4', '#FF6B35', '#9B59B6', '#F4E04D'];
    const emojis = ['🎬', '🎭', '🎟️', '⭐', '🎪', '🎨', '🎯', '💫'];
    
    for (let i = 0; i < 100; i++) {
        createConfetti(colors, emojis);
    }
    
    // Play success message
    console.log('%c🎊 Bollywood Blockbuster Loaded! 🎊', 'font-size: 24px; color: #FFD700; font-weight: bold; text-shadow: 3px 3px #DC143C;');
}

function createConfetti(colors, emojis) {
    const confetti = document.createElement('div');
    const isEmoji = Math.random() > 0.7;
    
    confetti.style.position = 'fixed';
    confetti.style.fontSize = isEmoji ? '20px' : '10px';
    confetti.textContent = isEmoji ? emojis[Math.floor(Math.random() * emojis.length)] : '';
    confetti.style.width = isEmoji ? 'auto' : '15px';
    confetti.style.height = isEmoji ? 'auto' : '15px';
    confetti.style.backgroundColor = isEmoji ? 'transparent' : colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '-30px';
    confetti.style.borderRadius = '50%';
    confetti.style.zIndex = '10000';
    confetti.style.pointerEvents = 'none';
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    
    document.body.appendChild(confetti);
    
    let pos = -30;
    let rotation = Math.random() * 360;
    const horizontalSpeed = (Math.random() - 0.5) * 3;
    
    const fall = setInterval(() => {
        if (pos >= window.innerHeight + 50) {
            clearInterval(fall);
            confetti.remove();
        } else {
            pos += 3 + Math.random() * 2;
            rotation += 5;
            confetti.style.top = pos + 'px';
            confetti.style.left = parseFloat(confetti.style.left) + horizontalSpeed + 'px';
            confetti.style.transform = `rotate(${rotation}deg)`;
            confetti.style.opacity = 1 - (pos / window.innerHeight);
        }
    }, 20);
}

// Easter egg: Konami code for Bollywood confetti
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-konamiPattern.length);
    
    if (konamiCode.join('') === konamiPattern.join('')) {
        launchBollywoodConfetti();
    }
});

// Typing effect for hero title on load
function typewriterEffect() {
    const heroTitle = document.querySelector('.hero h1');
    if (!heroTitle) return;
    
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    heroTitle.style.opacity = '1';
    
    let i = 0;
    const speed = 100;
    
    function type() {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    setTimeout(type, 500);
}

// Parallax scroll effect for sections
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.about, .projects, .contact');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed / 10);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// Mouse trail effect (Bollywood sparkles)
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.95) {
        createSparkle(e.clientX, e.clientY);
    }
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.textContent = '✨';
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.fontSize = '20px';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '9999';
    sparkle.style.animation = 'sparkleFloat 1s ease-out forwards';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => sparkle.remove(), 1000);
}

// Add sparkle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkleFloat {
        0% { 
            transform: translateY(0) scale(1); 
            opacity: 1; 
        }
        100% { 
            transform: translateY(-50px) scale(0); 
            opacity: 0; 
        }
    }
`;
document.head.appendChild(style);

// Console art & easter eggs
console.log('%c🎬 WELCOME TO THE DEV BLOCKBUSTER! 🎬', 'font-size: 30px; color: #FFD700; font-weight: bold; text-shadow: 4px 4px #DC143C; background: #0a0202; padding: 20px;');
console.log('%c🎭 Starring: Jai Aditya Mathur 🎭', 'font-size: 18px; color: #4ECDC4; font-weight: bold;');
console.log('%c💻 Looking for secrets? Try the Konami Code! ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA', 'font-size: 14px; color: #FF6B35;');
console.log('%c🎟️ Pro tip: Hover over project cards for special effects!', 'font-size: 12px; color: #9B59B6; font-style: italic;');

// Page load welcome animation
window.addEventListener('load', () => {
    setTimeout(() => {
        const ticket = document.querySelector('.ticket-stub');
        if (ticket) {
            ticket.style.animation = 'ticketWiggle 0.5s ease-in-out 3';
        }
    }, 2000);
});

const wiggleStyle = document.createElement('style');
wiggleStyle.textContent = `
    @keyframes ticketWiggle {
        0%, 100% { transform: rotate(-5deg); }
        50% { transform: rotate(5deg); }
    }
`;
document.head.appendChild(wiggleStyle);

// Dynamic year update in footer
const currentYear = new Date().getFullYear();
const copyrightElement = document.querySelector('.copyright');
if (copyrightElement && currentYear > 2025) {
    copyrightElement.textContent = copyrightElement.textContent.replace('2025', currentYear);
}
