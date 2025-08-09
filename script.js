        window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        function createParticle(x, y) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            document.body.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 3000);
        }

        document.addEventListener('mousemove', (e) => {
            if (Math.random() > 0.98) {
                createParticle(e.clientX, e.clientY);
            }
        });

        const portfolioItems = document.querySelectorAll('.portfolio-item');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 200);
                }
            });
        });

        portfolioItems.forEach((item) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(50px)';
            item.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            observer.observe(item);
        });

        document.addEventListener('mousemove', (e) => {
            const hero = document.querySelector('.hero');
            const rect = hero.getBoundingClientRect();
            if (rect.top <= 0 && rect.bottom >= 0) {
                const xAxis = (window.innerWidth / 2 - e.clientX) / 50;
                const yAxis = (window.innerHeight / 2 - e.clientY) / 50;
                const morphingBgs = document.querySelectorAll('.morphing-bg');
                morphingBgs.forEach((bg, index) => {
                    bg.style.transform += `translate(${xAxis * (index + 1)}px, ${yAxis * (index + 1)}px)`;
                });
            }
        });

        document.querySelector('.cta-button').addEventListener('click', () => {
            for (let i = 0; i < 10; i++) {
                setTimeout(() => {
                    createParticle(
                        Math.random() * window.innerWidth,
                        Math.random() * window.innerHeight
                    );
                }, i * 100);
            }
        });
