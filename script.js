// Wait for DOM to load
document.addEventListener("DOMContentLoaded", function () {
        gsap.registerPlugin(ScrollTrigger);

        // --- 1. Custom Cursor Logic ---
        const cursor = document.querySelector('.cursor');
        const follower = document.querySelector('.cursor-follower');
        const links = document.querySelectorAll('a, button, .btn-primary');

        document.addEventListener('mousemove', (e) => {
            gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
            gsap.to(follower, { x: e.clientX, y: e.clientY, duration: 0.5 });
        });

        // Hover effects for cursor
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                document.body.classList.add('hovered');
            });
            link.addEventListener('mouseleave', () => {
                document.body.classList.remove('hovered');
            });
        });

        // --- 2. Magnetic Buttons ---
        const magnets = document.querySelectorAll('.magnetic');

        magnets.forEach(magnet => {
            magnet.addEventListener('mousemove', (e) => {
                const rect = magnet.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                gsap.to(magnet, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: "power2.out" });
            });

            magnet.addEventListener('mouseleave', () => {
                gsap.to(magnet, { x: 0, y: 0, duration: 0.3, ease: "elastic.out(1, 0.3)" });
            });
        });

        // --- 3. Page Load Animations ---
        // Hero Text Reveal
        const tl = gsap.timeline();

        tl.to(".hero-title .line", {
            y: 0,
            duration: 1.5,
            stagger: 0.2,
            ease: "power4.out",
            delay: 0.2
        })
            .to(".hero-btns", {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power2.out"
            }, "-=1");

        // Video Parallax
        gsap.to("#hero-video", {
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            },
            scale: 1.1,
            y: 50
        });

        // --- 4. Scroll Animations (Reveal on Scroll) ---
        const revealElements = document.querySelectorAll('.reveal-text, .reveal-up');

        revealElements.forEach(el => {
            // Determine animation direction based on language
            const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
            const xVal = isRtl ? 50 : -50;

            gsap.fromTo(el,
                {
                    opacity: 0,
                    y: 50,
                    x: (el.classList.contains('reveal-text')) ? 0 : xVal
                },
                {
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    },
                    opacity: 1,
                    y: 0,
                    x: 0,
                    duration: 1,
                    ease: "power3.out"
                }
            );
        });

        // --- 5. Language Switcher (SV / AR) ---
        const langData = {
            sv: {
                logo: "ORIGIN X",
                nav_about: "Om Oss",
                nav_services: "Tjänster",
                nav_work: "Process",
                nav_contact: "Kontakta",
                hero_line1: "Origin X",
                hero_line2: "Creative Production & Marketing Solutions",
                hero_cta: "Starta Projekt",
                scroll: "Scrolla",
                about_title: "Vi Skapar Digitala Arvoden",
                about_p1: "Origin X är en högkreativ studio belägen i skärningspunkten mellan konst och teknik. Vi skapar inte bara",
            }
        };
    });