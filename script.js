// --- Interactive Canvas Background ---
const canvas = document.getElementById('canvas-trail');
const ctx = canvas.getContext('2d');

let width, height;
let dots = [];
const mouse = { x: null, y: null };

function init() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener('resize', init);
init();

window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    
    // Create particles per mouse move
    for (let i = 0; i < 3; i++) {
        dots.push(new Particle(mouse.x, mouse.y));
    }
});

// Clear mouse when it leaves the window
window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
});

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 2;
        this.speedY = (Math.random() - 0.5) * 2;
        this.life = 1; 
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= 0.025; 
    }

    draw() {
        ctx.fillStyle = `rgba(59, 130, 246, ${this.life})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
    ctx.lineWidth = 0.5;
    const spacing = 40;
    
    // Draw Background Grid
    for (let i = 0; i < width; i += spacing) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, height); ctx.stroke();
    }
    for (let j = 0; j < height; j += spacing) {
        ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(width, j); ctx.stroke();
    }

    // Draw Interaction Grid Highlight
    if (mouse.x !== null && mouse.y !== null) {
        ctx.strokeStyle = 'rgba(59, 130, 246, 0.15)';
        ctx.lineWidth = 1;
        
        let gridX = Math.round(mouse.x / spacing) * spacing;
        let gridY = Math.round(mouse.y / spacing) * spacing;
        
        ctx.beginPath();
        ctx.moveTo(gridX, 0); ctx.lineTo(gridX, height);
        ctx.moveTo(0, gridY); ctx.lineTo(width, gridY);
        ctx.stroke();
    }

    // Update and Draw Neon Trail Particles
    for (let i = 0; i < dots.length; i++) {
        dots[i].update();
        dots[i].draw();
        // Remove dead particles
        if (dots[i].life <= 0) {
            dots.splice(i, 1);
            i--;
        }
    }

    requestAnimationFrame(animate);
}

animate();

// --- Scroll Reveal Animations ---
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Stop observing once revealed
        }
    });
}, {
    root: null,
    threshold: 0.15, // Triggers when 15% of the element is visible
    rootMargin: "0px 0px -50px 0px"
});

revealElements.forEach(el => revealObserver.observe(el));

// --- Mobile Menu Toggle ---
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    mobileMenu.classList.toggle('flex');
});

// Close mobile menu when a link is clicked
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
    });
});