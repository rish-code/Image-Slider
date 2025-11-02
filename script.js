 // Image array containing all slider images
        const images = document.querySelectorAll('.slider-image');
        const totalImages = images.length;
        
        // Control elements
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');
        const playPauseBtn = document.querySelector('.play-pause-btn');
        const dotsContainer = document.querySelector('.slider-dots');
        const currentSlideSpan = document.querySelector('.current-slide');
        const totalSlidesSpan = document.querySelector('.total-slides');

        // State variables
        let currentIndex = 0;
        let autoPlayInterval;
        let isPlaying = true;
        const autoPlayDelay = 3000; // 3 seconds

        // Initialize the slider on page load
        function initSlider() {
            // Set total slides count
            totalSlidesSpan.textContent = totalImages;
            
            // Create dots for navigation
            createDots();
            
            // Display first image
            showSlide(currentIndex);
            
            // Start automatic slideshow
            startAutoPlay();
        }

        // Create navigation dots dynamically
        function createDots() {
            for (let i = 0; i < totalImages; i++) {
                const dot = document.createElement('div');
                dot.classList.add('dot');
                dot.setAttribute('data-index', i);
                
                // Add click event to jump to specific slide
                dot.addEventListener('click', () => {
                    goToSlide(i);
                });
                
                dotsContainer.appendChild(dot);
            }
        }

        // Display the slide at the given index
        function showSlide(index) {
            // Remove active class from all images
            images.forEach(img => img.classList.remove('active'));
            
            // Add active class to current image
            images[index].classList.add('active');
            
            // Update dots
            updateDots(index);
            
            // Update counter
            currentSlideSpan.textContent = index + 1;
            
            // Update current index
            currentIndex = index;
        }

        // Update active state of dots
        function updateDots(index) {
            const dots = document.querySelectorAll('.dot');
            dots.forEach(dot => dot.classList.remove('active'));
            dots[index].classList.add('active');
        }

        // Navigate to next slide
        function nextSlide() {
            // Loop back to first image after last one
            const nextIndex = (currentIndex + 1) % totalImages;
            showSlide(nextIndex);
        }

        // Navigate to previous slide
        function prevSlide() {
            // Loop to last image when at first one
            const prevIndex = (currentIndex - 1 + totalImages) % totalImages;
            showSlide(prevIndex);
        }

        // Jump to specific slide
        function goToSlide(index) {
            showSlide(index);
            
            // Reset autoplay timer when manually navigating
            if (isPlaying) {
                stopAutoPlay();
                startAutoPlay();
            }
        }

        // Start automatic slideshow
        function startAutoPlay() {
            autoPlayInterval = setInterval(nextSlide, autoPlayDelay);
            isPlaying = true;
            playPauseBtn.textContent = '⏸️ Pause';
        }

        // Stop automatic slideshow
        function stopAutoPlay() {
            clearInterval(autoPlayInterval);
            isPlaying = false;
            playPauseBtn.textContent = '▶️ Play';
        }

        // Toggle play/pause state
        function togglePlayPause() {
            if (isPlaying) {
                stopAutoPlay();
            } else {
                startAutoPlay();
            }
        }

        // Event listeners for navigation buttons
        prevBtn.addEventListener('click', () => {
            prevSlide();
            
            // Reset autoplay timer when manually navigating
            if (isPlaying) {
                stopAutoPlay();
                startAutoPlay();
            }
        });

        nextBtn.addEventListener('click', () => {
            nextSlide();
            
            // Reset autoplay timer when manually navigating
            if (isPlaying) {
                stopAutoPlay();
                startAutoPlay();
            }
        });

        // Event listener for play/pause button
        playPauseBtn.addEventListener('click', togglePlayPause);

        // Keyboard navigation support
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                prevSlide();
                if (isPlaying) {
                    stopAutoPlay();
                    startAutoPlay();
                }
            } else if (e.key === 'ArrowRight') {
                nextSlide();
                if (isPlaying) {
                    stopAutoPlay();
                    startAutoPlay();
                }
            } else if (e.key === ' ') {
                e.preventDefault();
                togglePlayPause();
            }
        });

        // Initialize the slider when page loads
        initSlider();