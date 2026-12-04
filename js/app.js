// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
    // --- 1. Register GSAP Plugins ---
    gsap.registerPlugin(ScrollTrigger);

    // --- 2. Initialize Lenis (Smooth Scroll) ---
    // Make scroll slightly stiffer for a retro mechanical feel, but still smooth
    const lenis = new Lenis({
        duration: 0.8,
        easing: (t) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t), 
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    // --- 3. Custom Cursor Logic ---
    const cursor = document.querySelector('.cursor');
    const hoverTargets = document.querySelectorAll('.hover-target, a, button');

    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Instant cursor move (blocky terminal style)
        gsap.set(cursor, { x: mouseX + 5, y: mouseY + 5 }); // Offset slightly so it acts like a trailing cursor
    });

    hoverTargets.forEach(target => {
        target.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-hover');
        });
        target.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover');
        });
    });

    // --- 4. Hero Animations (Typewriter effect) ---
    const heroTl = gsap.timeline();

    // Split words but animate them in steps to look like terminal printing
    heroTl.set('.hero-title .word', { visibility: 'visible', opacity: 0 })
      .to('.hero-title .word', {
        opacity: 1,
        duration: 0.1,
        stagger: 0.2,
        ease: "steps(1)", // Step animation for blocky retro feel
        delay: 0.5
    })
    .to('.hero-subtitle', {
        opacity: 1,
        duration: 0.1,
        ease: "steps(1)"
    }, "+=0.2")
    .to('.scroll-indicator', {
        opacity: 1,
        duration: 0.1,
        ease: "steps(1)"
    }, "+=0.5");

    // --- 5. About Section Text Reveal (Terminal Typewriter) ---
    // Split the text into characters using SplitType
    const aboutText = new SplitType('.about-text', { types: 'chars' });
    
    gsap.to(aboutText.chars, {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%',
            end: 'top 40%',
            scrub: true,
        },
        opacity: 1,
        stagger: 0.1,
        ease: "steps(1)" // Stepped ease for typewriter effect
    });

    // --- 6. Projects Section Images ---
    const projects = document.querySelectorAll('.project-item');

    projects.forEach(project => {
        const imageWrapper = project.querySelector('.project-image-wrapper');
        const image = project.querySelector('.project-image');

        // Reveal the wrapper (Glitchy step reveal)
        gsap.fromTo(imageWrapper, 
            { clipPath: "inset(0% 100% 0% 0%)" },
            {
                clipPath: "inset(0% 0% 0% 0%)",
                ease: "steps(5)", // 5 choppy frames to reveal
                scrollTrigger: {
                    trigger: project,
                    start: "top 75%",
                    end: "top 35%",
                    scrub: 1
                }
            }
        );

        // Simple parallax
        gsap.fromTo(image,
            { y: "-10%" },
            {
                y: "10%",
                ease: "none",
                scrollTrigger: {
                    trigger: project,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            }
        );
    });

    // --- 7. Contact Section Reveal ---
    const contactText = new SplitType('.contact-title', { types: 'chars' });
    
    gsap.set(contactText.chars, { opacity: 0 });
    gsap.to(contactText.chars, {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 80%',
        },
        opacity: 1,
        stagger: 0.1,
        ease: "steps(1)",
        duration: 1
    });
});
