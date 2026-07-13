// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis for smooth scrolling
const lenis = new Lenis();

// Sync Lenis with ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// --- GSAP Animations ---

// 1. Initial Page Load Animations
const tl = gsap.timeline();

// Animate Header
tl.from(".site-header", {
  y: -50,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

// Animate Hero Title
tl.from(".hero-title", {
  y: 50,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
}, "-=0.5");

// Animate Hero Description
tl.from(".hero-lede", {
  y: 30,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
}, "-=0.8");

// 2. Scroll Animations

// Animate About Section
gsap.from(".about-image", {
  scrollTrigger: {
    trigger: "#about",
    start: "top 80%",
  },
  y: 50,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

gsap.from(".about-body, .about-lede, .skills", {
  scrollTrigger: {
    trigger: "#about",
    start: "top 70%",
  },
  y: 30,
  opacity: 0,
  duration: 1,
  stagger: 0.2,
  ease: "power3.out"
});

// Animate Works Section
gsap.from(".works-head", {
  scrollTrigger: {
    trigger: "#work",
    start: "top 80%",
  },
  y: 30,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

const projects = gsap.utils.toArray(".project");
projects.forEach((project, i) => {
  gsap.from(project, {
    scrollTrigger: {
      trigger: project,
      start: "top 85%",
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  });
});

// Animate Contact Section
gsap.from(".contact-grid > div", {
  scrollTrigger: {
    trigger: "#contact",
    start: "top 80%",
  },
  y: 50,
  opacity: 0,
  duration: 1,
  stagger: 0.2,
  ease: "power3.out"
});

// 3. Smooth Anchor Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      lenis.scrollTo(targetElement, {
        offset: -80, // Accounts for sticky header
        duration: 1.5,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
      });
    }
  });
});
