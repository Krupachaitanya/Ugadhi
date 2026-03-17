document.addEventListener('DOMContentLoaded', () => {
    const loaderElement = document.getElementById('loader');
    const introButton = document.getElementById('greetings-btn');
    const bgAudio = document.getElementById('bg-music');
    let playingStatus = false;
    
    introButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'instant' });
        
        bgAudio.play().then(() => {
            playingStatus = true;
            toggleAudioVisuals();
        }).catch(err => console.log(err));

        loaderElement.style.opacity = '0';
        setTimeout(() => {
            loaderElement.style.visibility = 'hidden';
            launchParticles();
            initializeAnimations();
        }, 1000);
    });

    const displaySlides = document.querySelectorAll('.slide');
    let slideIndex = 0;

    setInterval(() => {
        displaySlides[slideIndex].classList.remove('active');
        slideIndex = (slideIndex + 1) % displaySlides.length;
        displaySlides[slideIndex].classList.add('active');
    }, 5000);

    const soundToggleBtn = document.getElementById('music-btn');
    const soundToggleIcon = document.getElementById('music-icon');
    const soundToggleText = document.getElementById('music-text');

    soundToggleBtn.addEventListener('click', () => {
        if (playingStatus) {
            bgAudio.pause();
            playingStatus = false;
        } else {
            bgAudio.play();
            playingStatus = true;
        }
        toggleAudioVisuals();
    });

    function toggleAudioVisuals() {
        if (playingStatus) {
            soundToggleIcon.classList.remove('fa-volume-mute');
            soundToggleIcon.classList.add('fa-volume-up');
            soundToggleText.innerText = 'Pause Music';
            soundToggleBtn.style.color = '#fda085';
            soundToggleBtn.style.borderColor = '#fda085';
            soundToggleBtn.style.background = 'rgba(253, 160, 133, 0.1)';
        } else {
            soundToggleIcon.classList.remove('fa-volume-up');
            soundToggleIcon.classList.add('fa-volume-mute');
            soundToggleText.innerText = 'Play Music';
            soundToggleBtn.style.color = '#fff';
            soundToggleBtn.style.borderColor = 'rgba(255, 255, 255, 0.18)';
            soundToggleBtn.style.background = 'rgba(0, 0, 0, 0.5)';
        }
    }

    function initializeAnimations() {
        document.querySelector('.reveal-zoom').classList.add('revealed');
        document.querySelector('.reveal-top').classList.add('revealed');
        
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

        document.querySelectorAll('.reveal-up').forEach(el => scrollObserver.observe(el));
    }

    function launchParticles() {
        const particleCanvas = document.getElementById('confetti-canvas');
        const canvasCtx = particleCanvas.getContext('2d');
        particleCanvas.width = window.innerWidth;
        particleCanvas.height = window.innerHeight;

        const particleElements = [];
        const colorPalette = ['#f6d365', '#fda085', '#00f', '#0f0', '#f00', '#f0f', '#0ff'];
        
        for (let idx = 0; idx < 150; idx++) {
            particleElements.push({
                x: particleCanvas.width / 2,
                y: particleCanvas.height / 2 + 100,
                vx: (Math.random() - 0.5) * 20,
                vy: (Math.random() - 1) * 20 - 5,
                size: Math.random() * 8 + 4,
                color: colorPalette[Math.floor(Math.random() * colorPalette.length)],
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 10
            });
        }

        function drawFrame() {
            canvasCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
            let activeElementCount = 0;
            
            particleElements.forEach(item => {
                if (item.y < particleCanvas.height + 50) {
                    activeElementCount++;
                    item.x += item.vx;
                    item.y += item.vy;
                    item.vy += 0.5;
                    item.rotation += item.rotationSpeed;

                    canvasCtx.save();
                    canvasCtx.translate(item.x, item.y);
                    canvasCtx.rotate(item.rotation * Math.PI / 180);
                    canvasCtx.fillStyle = item.color;
                    canvasCtx.fillRect(-item.size / 2, -item.size / 2, item.size, item.size);
                    canvasCtx.restore();
                }
            });

            if (activeElementCount > 0) {
                requestAnimationFrame(drawFrame);
            } else {
                canvasCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
            }
        }
        drawFrame();
    }
});

function scrollToHistory() {
    const sectionElement = document.getElementById('history');
    if (sectionElement) {
        sectionElement.scrollIntoView({ behavior: 'smooth' });
    }
}
