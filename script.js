document.addEventListener('DOMContentLoaded', function() {

            // --- NEW: Light/Dark Mode Toggle ---
            const themeToggle = document.getElementById('theme-toggle');
            const body = document.body;

            // 1. Check for saved theme in localStorage
            const currentTheme = localStorage.getItem('theme');
            if (currentTheme === 'light') {
                body.classList.add('light-mode');
            }

            // 2. Add click listener to the toggle button
            themeToggle.addEventListener('click', () => {
                body.classList.toggle('light-mode');
                
                // 3. Save the new preference to localStorage
                if (body.classList.contains('light-mode')) {
                    localStorage.setItem('theme', 'light');
                } else {
                    localStorage.removeItem('theme'); // 'dark' is the default
                }
            });

            // --- Cache elements ---
            const header = document.getElementById('main-header');
            const animatedElements = document.querySelectorAll('.animate-on-scroll');
            const navLinks = document.querySelectorAll('#main-nav a, .logo');
            const mobileNavToggle = document.querySelector('.mobile-nav-toggle');

            // --- Mobile Navigation ---
            mobileNavToggle.addEventListener('click', () => {
                document.body.classList.toggle('nav-open');
            });

            // --- MODIFICATION (Sticky Header & Parallax) ---
            const heroText = document.querySelector('.hero-text'); // Cache hero text

            window.addEventListener('scroll', () => {
                let scrollPosition = window.scrollY;

                // Sticky Header
                if (scrollPosition > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }

                // Parallax for hero text
                if (heroText) {
                    // Move text up at 30% of the scroll speed
                    heroText.style.transform = `translateY(${scrollPosition * 0.3}px)`;
                    
                    // Fade text out as it scrolls up
                    heroText.style.opacity = 1 - (scrollPosition / 400);
                }
            });


            // --- MODIFICATION (Animate on Scroll - Repeating) ---
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    } else {
                        // This line makes the animation repeat on scroll up/down
                        entry.target.classList.remove('visible');
                    }
                });
            }, {
                threshold: 0.1
            });
            animatedElements.forEach(el => observer.observe(el));
            
            // --- Simplified Navigation Click (for mobile menu) ---
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    // Close mobile nav if it's open
                    if (document.body.classList.contains('nav-open')) {
                        document.body.classList.remove('nav-open');
                    }
                    
                    // Let the native smooth scroll (from CSS) handle the jump
                });
            });

        });