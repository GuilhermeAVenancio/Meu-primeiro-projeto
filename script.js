     // Navegação suave
        document.querySelectorAll('a[href^="#"]').forEach(a => {
            a.addEventListener('click', e => {
                e.preventDefault();
                const target = document.querySelector(a.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({behavior: 'smooth', block: 'start'});
                }
            });
        });
        // CARROSSEL
        let currentIndex = 0;
        const slides = document.querySelectorAll('.carousel-slide');
        const totalSlides = slides.length;
        let autoSlideInterval;

        function updateCarousel() {
            const wrapper = document.querySelector('.carousel-wrapper');
            wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
            
            // Atualiza indicadores
            document.querySelectorAll('.indicator').forEach((indicator, index) => {
                indicator.classList.toggle('active', index === currentIndex);
            });
        }

        function moveSlide(direction) {
            currentIndex += direction;
            
            if (currentIndex < 0) {
                currentIndex = totalSlides - 1;
            } else if (currentIndex >= totalSlides) {
                currentIndex = 0;
            }
            
            updateCarousel();
            resetAutoSlide();
        }

        function currentSlide(index) {
            currentIndex = index;
            updateCarousel();
            resetAutoSlide();
        }

        function autoSlide() {
            moveSlide(1);
        }

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(autoSlide, 5000);
        }

        // Inicia o carrossel automático
        autoSlideInterval = setInterval(autoSlide, 5000);

        // Botões de navegação
        document.querySelector('.carousel-btn.prev').addEventListener('click', () => moveSlide(-1));
        document.querySelector('.carousel-btn.next').addEventListener('click', () => moveSlide(1));

        // Indicadores
        document.querySelectorAll('.indicator').forEach((indicator, index) => {
            indicator.addEventListener('click', () => currentSlide(index));
        });

        // Pausa o carrossel quando o mouse está sobre ele
        const carouselContainer = document.querySelector('.carousel-container');
        carouselContainer.addEventListener('mouseenter', () => {
            clearInterval(autoSlideInterval);
        });

        carouselContainer.addEventListener('mouseleave', () => {
            resetAutoSlide();
        });