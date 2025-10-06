// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Remove loading overlay
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
        setTimeout(() => {
            loadingOverlay.style.opacity = '0';
            setTimeout(() => {
                loadingOverlay.remove();
            }, 500);
        }, 1500);
    }
    
    // Animate callout boxes on scroll
    const calloutBoxes = document.querySelectorAll('.callout-box');
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || '0s';
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, parseFloat(delay) * 1000);
            }
        });
    }, observerOptions);
    
    calloutBoxes.forEach(box => {
        observer.observe(box);
    });
    
    // Add typing effect to profile title
    const titleMain = document.querySelector('.title-main');
    const titleSub = document.querySelector('.title-sub');
    
    if (titleMain && titleSub) {
        const mainText = titleMain.textContent;
        const subText = titleSub.textContent;
        
        titleMain.textContent = '';
        titleSub.textContent = '';
        titleMain.style.borderRight = '3px solid #1976D2';
        
        let i = 0;
        const typeWriter = () => {
            if (i < mainText.length) {
                titleMain.textContent += mainText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                titleMain.style.borderRight = 'none';
                setTimeout(() => {
                    titleSub.style.borderRight = '3px solid #1976D2';
                    let j = 0;
                    const typeWriterSub = () => {
                        if (j < subText.length) {
                            titleSub.textContent += subText.charAt(j);
                            j++;
                            setTimeout(typeWriterSub, 80);
                        } else {
                            titleSub.style.borderRight = 'none';
                        }
                    };
                    typeWriterSub();
                }, 500);
            }
        };
        
        // Start typing effect after loading
        setTimeout(typeWriter, 2000);
    }
    
    // Add hover effects to profile image
    const profileImage = document.getElementById('profileImage');
    if (profileImage) {
        profileImage.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.filter = 'brightness(1.1)';
        });
        
        profileImage.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.filter = 'brightness(1)';
        });
    }
    
    // Add click effects to callout boxes
    calloutBoxes.forEach(box => {
        box.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
        
        box.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
            this.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.15)';
        });
        
        box.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.1)';
        });
    });
    
    // Add floating animation to callout icons
    const calloutIcons = document.querySelectorAll('.callout-icon');
    calloutIcons.forEach((icon, index) => {
        const delay = index * 0.2;
        icon.style.animationDelay = `${delay}s`;
        icon.style.animation = 'floatIcon 3s ease-in-out infinite';
    });
    
    // Add CSS for icon float animation
    const iconFloatStyle = document.createElement('style');
    iconFloatStyle.textContent = `
        @keyframes floatIcon {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-3px); }
        }
    `;
    document.head.appendChild(iconFloatStyle);
    
    // Add scroll indicator
    const scrollIndicator = document.createElement('div');
    scrollIndicator.innerHTML = '↓';
    scrollIndicator.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        font-size: 2rem;
        color: #1976D2;
        animation: bounce 2s infinite;
        cursor: pointer;
        z-index: 1000;
        opacity: 0.7;
        transition: opacity 0.3s ease;
    `;
    
    // Add bounce animation
    const bounceStyle = document.createElement('style');
    bounceStyle.textContent = `
        @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {
                transform: translateX(-50%) translateY(0);
            }
            40% {
                transform: translateX(-50%) translateY(-10px);
            }
            60% {
                transform: translateX(-50%) translateY(-5px);
            }
        }
    `;
    document.head.appendChild(bounceStyle);
    
    scrollIndicator.addEventListener('click', function() {
        window.scrollTo({
            top: window.innerHeight,
            behavior: 'smooth'
        });
    });
    
    document.body.appendChild(scrollIndicator);
    
    // Hide scroll indicator when scrolled
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 100) {
            scrollIndicator.style.opacity = '0';
        } else {
            scrollIndicator.style.opacity = '0.7';
        }
    });
    
    // Add smooth scrolling to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add parallax effect to profile image
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const profileImageWrapper = document.querySelector('.profile-image-wrapper');
        
        if (profileImageWrapper) {
            const speed = 0.3;
            profileImageWrapper.style.transform = `translateY(${scrolled * speed}px)`;
        }
    });
    
    // Add intersection observer for profile section animation
    const profileSection = document.querySelector('.container');
    if (profileSection) {
        const profileObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.8s ease-out';
                }
            });
        }, { threshold: 0.3 });
        
        profileObserver.observe(profileSection);
        
        // Add fadeInUp animation
        const fadeInUpStyle = document.createElement('style');
        fadeInUpStyle.textContent = `
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(fadeInUpStyle);
    }
    
    // Add hover effect to bottom title
    const bottomTitle = document.querySelector('.bottom-title');
    if (bottomTitle) {
        bottomTitle.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        bottomTitle.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && document.activeElement.classList.contains('callout-box')) {
            document.activeElement.click();
        }
    });
    
    // Add focus styles for accessibility
    const focusableElements = document.querySelectorAll('button, a, [tabindex]');
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #1976D2';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
    
    // Add ripple effect to callout boxes
    function createRipple(event) {
        const box = event.currentTarget;
        const circle = document.createElement('span');
        const diameter = Math.max(box.clientWidth, box.clientHeight);
        const radius = diameter / 2;
        
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - box.offsetLeft - radius}px`;
        circle.style.top = `${event.clientY - box.offsetTop - radius}px`;
        circle.classList.add('ripple');
        
        const ripple = box.getElementsByClassName('ripple')[0];
        if (ripple) {
            ripple.remove();
        }
        
        box.appendChild(circle);
    }
    
    calloutBoxes.forEach(box => {
        box.addEventListener('click', createRipple);
    });
    
    // Add ripple CSS
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        .callout-box {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(25, 118, 210, 0.3);
            transform: scale(0);
            animation: ripple 600ms linear;
            pointer-events: none;
        }
        
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);
    
    // Add image loading effect
    const profileImage = document.getElementById('profileImage');
    if (profileImage) {
        profileImage.addEventListener('load', function() {
            this.style.opacity = '0';
            this.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                this.style.opacity = '1';
            }, 100);
        });
    }
    
    // Add counter animation to callout boxes
    const studentsBox = document.querySelector('.students');
    const mentoredBox = document.querySelector('.mentored');
    
    function animateCounter(element, target, suffix) {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = `+ de ${Math.floor(current)}${suffix}`;
        }, 30);
    }
    
    // Start counter animation when callout boxes are visible
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const studentsText = entry.target.querySelector('.students .callout-text');
                const mentoredText = entry.target.querySelector('.mentored .callout-text');
                
                if (studentsText) {
                    animateCounter(studentsText, 800, ' alunos');
                }
                if (mentoredText) {
                    animateCounter(mentoredText, 150, ' mentorados');
                }
            }
        });
    }, { threshold: 0.5 });
    
    const calloutBoxesContainer = document.querySelector('.callout-boxes');
    if (calloutBoxesContainer) {
        counterObserver.observe(calloutBoxesContainer);
    }
});
