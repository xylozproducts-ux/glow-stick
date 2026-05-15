// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Hero Animations
gsap.from(".hero-title", {
    y: 100,
    opacity: 0,
    duration: 1.5,
    ease: "power4.out"
});

gsap.from(".hero-subtitle", {
    y: 50,
    opacity: 0,
    duration: 1.5,
    delay: 0.3,
    ease: "power4.out"
});

gsap.from(".float-img", {
    scale: 0,
    opacity: 0,
    duration: 2,
    stagger: 0.2,
    ease: "elastic.out(1, 0.3)"
});

// Scroll Animations
gsap.utils.toArray('.glass-panel').forEach(panel => {
    gsap.from(panel, {
        scrollTrigger: {
            trigger: panel,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });
});

// Blueprint Animation
gsap.from(".blueprint-stick", {
    scrollTrigger: {
        trigger: ".science-section",
        start: "top 70%"
    },
    height: 0,
    opacity: 0,
    duration: 1.5,
    ease: "power3.inOut"
});

gsap.from(".blueprint-label", {
    scrollTrigger: {
        trigger: ".science-section",
        start: "top 50%"
    },
    x: -20,
    opacity: 0,
    duration: 1,
    stagger: 0.3,
    ease: "power2.out"
});

// Parallax effect for floating elements
gsap.to(".floating-glow-sticks", {
    yPercent: 30,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(0, 0, 0, 0.8)';
    } else {
        nav.style.background = 'rgba(0, 0, 0, 0.5)';
    }
});

// Cart Logic
let cartCount = parseInt(localStorage.getItem('dolphin_cart_count')) || 0;
const cartCountDisplay = document.getElementById('cart-count');

function updateCartDisplay() {
    if (cartCountDisplay) {
        cartCountDisplay.innerText = cartCount;
    }
}

function addToCart() {
    cartCount++;
    localStorage.setItem('dolphin_cart_count', cartCount);
    updateCartDisplay();
    alert('Added to cart!');
}

function directBuy() {
    cartCount = 1; // Default to 1 for direct buy if empty
    localStorage.setItem('dolphin_cart_count', cartCount);
    window.location.href = 'checkout.html';
}

// Background Blob Parallax
gsap.to(".blob-1", { y: -200, ease: "none", scrollTrigger: { scrub: 2 } });
gsap.to(".blob-2", { y: 200, ease: "none", scrollTrigger: { scrub: 2 } });
gsap.to(".blob-3", { y: -100, x: 100, ease: "none", scrollTrigger: { scrub: 2 } });

// Initialize
document.addEventListener('DOMContentLoaded', updateCartDisplay);
updateCartDisplay();
