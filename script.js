document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Инициализация сайта...');

    
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && typeof ScrollSmoother !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
        
       
        ScrollSmoother.create({
            smooth: 1.8,
            effects: true,
            normalizeScroll: true,
            smoothTouch: 0.1,
            ignoreMobileResize: true,
            speed: 1,
            wrapper: '.smooth-wrapper',
            content: '.smooth-content'
        });
        console.log('✨ ScrollSmoother активирован');
    }

    
    initCustomCursor();
    initCriticalAnimations();
    initMusicToggle();
    initModelViewer();

   
    setTimeout(() => {
        initScrollAnimations();
        initTextAnimations();
        initMemoriesSection();
        initMomentsSection();
        initMessageSection();
        
        if (typeof particlesJS !== 'undefined') {
            initParticles();
        }
        
        console.log('✅ Все компоненты инициализированы');
    }, 100);
});

function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    if (!cursor) {
        console.warn('❌ Кастомный курсор не найден');
        return;
    }

    console.log('🖱️ Инициализация кастомного курсора');

    
    gsap.set(cursor, {
        opacity: 1,
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        scale: 1
    });

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;
    const speed = 0.2;

    
    const updateCursorPosition = (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    };

    
    const animateCursor = () => {
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;
        
        cursorX += dx * speed;
        cursorY += dy * speed;
        
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(animateCursor);
    };

    
    document.addEventListener('mousemove', updateCursorPosition);
    
   
    animateCursor();

    
    const forceCursorVisibility = () => {
        cursor.style.opacity = '1';
        cursor.style.visibility = 'visible';
        cursor.style.display = 'block';
    };

    
    forceCursorVisibility();
    
   
    setInterval(forceCursorVisibility, 1000);

    
    document.addEventListener('mouseenter', forceCursorVisibility);
    document.addEventListener('mousedown', forceCursorVisibility);
    document.addEventListener('mouseup', forceCursorVisibility);
    document.addEventListener('click', forceCursorVisibility);


    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });

    
    const interactiveElements = document.querySelectorAll(
        'button, a, .memory-card, .moment-item, .music-toggle, .moment-text, .memory-content, model-viewer'
    );
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(cursor, { 
                scale: 2.2, 
                duration: 0.2,
                backgroundColor: '#ff6b6b'
            });
        });
        
        el.addEventListener('mouseleave', () => {
            gsap.to(cursor, { 
                scale: 1, 
                duration: 0.2,
                backgroundColor: '#ffffff'
            });
        });
    });

    console.log('✅ Кастомный курсор инициализирован');
}


function initCriticalAnimations() {
    console.log('🎬 Запуск критических анимаций');
    
    
    gsap.to('.shape', {
        y: 20,
        rotation: 90,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 5
    });

  
    const heroTl = gsap.timeline();
    
    heroTl.fromTo('.name-title', 
        { opacity: 0, y: -30 },
        { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    )
    .fromTo('.main-text h1', 
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 1.8, ease: "power2.out" },
        "-=1"
    )
    .fromTo('.hero-text', 
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 1.2, ease: "power2.out" },
        "-=0.8"
    );
}

function initModelViewer() {
    const modelViewer = document.getElementById('heart-model');
    if (!modelViewer) return;

    console.log('❤️ Инициализация 3D модели');

    let rotationX = 75;
    let rotationY = 0;
    const rotationSpeed = 0.3;
    let isEnabled = true;

    
    const updateCamera = () => {
        if (modelViewer.setAttribute) {
            modelViewer.setAttribute('camera-orbit', `${rotationY}deg ${rotationX}deg 100%`);
        }
    };

  
    const handleMouseMove = (e) => {
        if (!isEnabled) return;

        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;
        
        
        const mouseX = (e.clientX / windowWidth - 0.5) * 2;
        const mouseY = (e.clientY / windowHeight - 0.5) * 2;
        
        
        rotationY = mouseX * 45; 
        rotationX = 75 + mouseY * 20; 
        
        rotationX = Math.max(55, Math.min(95, rotationX));
        
        updateCamera();
    };

    let autoRotate = true;
    let lastMouseMove = Date.now();
    let autoRotationId;

    const startAutoRotation = () => {
        if (autoRotationId) return;
        
        autoRotationId = setInterval(() => {
            const timeSinceLastMove = Date.now() - lastMouseMove;
            if (autoRotate && timeSinceLastMove > 1000) {
                rotationY += 0.2;
                updateCamera();
            }
        }, 16); 
    };

    const stopAutoRotation = () => {
        if (autoRotationId) {
            clearInterval(autoRotationId);
            autoRotationId = null;
        }
    };

    document.addEventListener('mousemove', (e) => {
        lastMouseMove = Date.now();
        handleMouseMove(e);
    });

    modelViewer.addEventListener('load', () => {
        console.log('✅ 3D модель загружена');
        if (modelViewer.dismissPoster) {
            modelViewer.dismissPoster();
        }
        updateCamera();
        startAutoRotation();
        
        gsap.to(modelViewer, {
            scale: 1.02,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    });

    document.addEventListener('mousedown', () => {
        autoRotate = false;
        stopAutoRotation();
    });

    document.addEventListener('mouseup', () => {
        autoRotate = true;
        startAutoRotation();
    });

    let touchStartX = 0;
    let touchStartY = 0;

    document.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            autoRotate = false;
            stopAutoRotation();
            e.preventDefault();
        }
    });

    document.addEventListener('touchmove', (e) => {
        if (e.touches.length !== 1) return;

        const touchX = e.touches[0].clientX;
        const touchY = e.touches[0].clientY;
        
        const deltaX = touchX - touchStartX;
        const deltaY = touchY - touchStartY;
        
        rotationY += deltaX * rotationSpeed * 0.5;
        rotationX -= deltaY * rotationSpeed * 0.25;
        rotationX = Math.max(55, Math.min(95, rotationX));
        
        touchStartX = touchX;
        touchStartY = touchY;
        
        updateCamera();
        e.preventDefault();
    });

    document.addEventListener('touchend', () => {
        autoRotate = true;
        startAutoRotation();
    });
}

function initScrollAnimations() {
    console.log('📜 Инициализация скролл-анимаций');

    const parallaxSections = [
        { section: '.memories-section', layers: '.memories-parallax .parallax-layer' },
        { section: '.moments-section', layers: '.moments-parallax .parallax-layer' },
        { section: '.message-section', layers: '.message-parallax .parallax-layer' }
    ];

    parallaxSections.forEach(({ section, layers }) => {
        gsap.utils.toArray(layers).forEach(layer => {
            const depth = parseFloat(layer.dataset.depth) * 80;
            gsap.to(layer, {
                y: -depth,
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1.2
                }
            });
        });
    });

    gsap.utils.toArray('section').forEach((section, index) => {
        if (index > 0) { 
            gsap.fromTo(section,
                {
                    opacity: 0,
                    y: 50
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 85%',
                        end: 'bottom 60%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        }
    });
}

function initTextAnimations() {
    console.log('🔤 Инициализация текстовых анимаций');

    gsap.utils.toArray('[data-splitting]').forEach(heading => {
        const text = heading.textContent;
        heading.textContent = '';
        
        const lettersWrapper = document.createElement('span');
        lettersWrapper.className = 'letters-wrapper';
        heading.appendChild(lettersWrapper);
        
        text.split('').forEach(char => {
            const span = document.createElement('span');
            span.className = 'letter';
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.display = 'inline-block';
            lettersWrapper.appendChild(span);
        });
        
        gsap.fromTo(lettersWrapper.children, 
            { 
                opacity: 0, 
                y: 20
            },
            { 
                opacity: 1, 
                y: 0,
                duration: 0.6,
                stagger: 0.02,
                ease: "back.out(1.2)",
                scrollTrigger: {
                    trigger: heading,
                    start: 'top 90%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });
}

function initParticles() {
    if (typeof particlesJS === 'undefined') return;
    
    console.log('✨ Инициализация частиц');

    particlesJS('particles-js', {
        particles: {
            number: { 
                value: 40,
                density: { 
                    enable: true, 
                    value_area: 400
                }
            },
            color: { value: "#ffffff" },
            shape: { type: "circle" },
            opacity: {
                value: 0.2,
                random: true,
                anim: { enable: false }
            },
            size: {
                value: 2,
                random: true,
                anim: { enable: false }
            },
            line_linked: {
                enable: false
            },
            move: {
                enable: true,
                speed: 0.3,
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out"
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: { enable: false },
                onclick: { enable: false },
                resize: true
            }
        },
        retina_detect: true
    });
}

function initMusicToggle() {
    const musicToggle = document.querySelector('.music-toggle');
    const audio = document.getElementById('background-music');
    
    if (!musicToggle || !audio) return;

    let isPlaying = false;
    
    musicToggle.addEventListener('click', function() {
        if (isPlaying) {
            audio.pause();
            this.classList.remove('playing');
        } else {
            audio.play().catch(e => {
                console.log('Автовоспроизведение заблокировано');
            });
            this.classList.add('playing');
        }
        isPlaying = !isPlaying;
    });
    
    gsap.to('.music-icon', {
        rotation: 360,
        duration: 10,
        repeat: -1,
        ease: "none"
    });
}

function initMemoriesSection() {
    const memoriesSection = document.querySelector('.memories-section');
    if (!memoriesSection) return;

    gsap.utils.toArray('.memory-card').forEach((card, index) => {
        const delay = parseFloat(card.dataset.delay) || index * 0.15;
        
        gsap.fromTo(card, 
            { 
                opacity: 0, 
                y: 60
            },
            { 
                opacity: 1, 
                y: 0,
                duration: 1,
                delay: delay,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: card,
                    start: 'top 90%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });
}

function initMomentsSection() {
    const momentsSection = document.querySelector('.moments-section');
    if (!momentsSection) return;

    gsap.utils.toArray('.moment-item').forEach((item, index) => {
        const isLeft = item.classList.contains('left-moment');
        const startX = isLeft ? -80 : 80;
        
        gsap.fromTo(item, 
            { 
                opacity: 0, 
                x: startX
            },
            { 
                opacity: 1, 
                x: 0,
                duration: 1,
                delay: index * 0.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: item,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });
}

function initMessageSection() {
    const messageSection = document.querySelector('.message-section');
    if (!messageSection) return;

    const messageContent = document.querySelector('.message-content');
    gsap.fromTo(messageContent, 
        { 
            opacity: 0, 
            y: 40
        },
        { 
            opacity: 1, 
            y: 0,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.message-section',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        }
    );

    gsap.utils.toArray('.signature, .final-date').forEach((el, index) => {
        gsap.fromTo(el, 
            { 
                opacity: 0, 
                y: 20
            },
            { 
                opacity: 1, 
                y: 0,
                duration: 0.8,
                delay: 0.5 + index * 0.3,
                scrollTrigger: {
                    trigger: '.message-content',
                    start: 'top 70%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });
}

let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        if (typeof ScrollTrigger !== 'undefined') {
            ScrollTrigger.refresh();
        }
    }, 150);
});

document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        gsap.globalTimeline.pause();
    } else {
        gsap.globalTimeline.resume();
    }
});