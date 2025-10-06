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
    
    // Animate bonus cards on scroll
    const bonusCards = document.querySelectorAll('.bonus-card');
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
    
    bonusCards.forEach(card => {
        observer.observe(card);
    });
    
    // Add typing effect to bonus title
    const bonusTitle = document.querySelector('.bonus-title');
    if (bonusTitle) {
        const text = bonusTitle.textContent;
        bonusTitle.textContent = '';
        bonusTitle.style.borderRight = '3px solid #1976D2';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                bonusTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                bonusTitle.style.borderRight = 'none';
            }
        };
        
        // Start typing effect after loading
        setTimeout(typeWriter, 2000);
    }
    
    // Add hover effects to bonus cards
    bonusCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
            this.style.borderColor = '#42A5F5';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
            this.style.borderColor = '#E3F2FD';
        });
        
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
    
    // Add floating animation to documents
    const documents = document.querySelectorAll('.document, .bottle');
    documents.forEach((doc, index) => {
        const delay = index * 0.2;
        doc.style.animationDelay = `${delay}s`;
    });
    
    // Add chart animation
    const chartBars = document.querySelectorAll('.chart-bar');
    chartBars.forEach((bar, index) => {
        const delay = index * 0.2;
        setTimeout(() => {
            bar.style.animation = 'chartGrow 2s ease-out';
        }, delay * 1000);
    });
    
    // Add pulse animation to studio lights
    const lights = document.querySelectorAll('.light');
    lights.forEach((light, index) => {
        const delay = index * 0.5;
        light.style.animationDelay = `${delay}s`;
    });
    
    // Add hover effects to action buttons
    const addButtons = document.querySelectorAll('.add-button');
    addButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.background = '#42A5F5';
            this.style.transform = 'scale(1.1)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.background = '#1976D2';
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Simulate add to cart action
            alert('Item adicionado ao carrinho!');
        });
    });
    
    // Add hover effects to action icons
    const actionIcons = document.querySelectorAll('.action-icon');
    actionIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2) rotate(10deg)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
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
    
    // Add parallax effect to laptop mockup
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const laptopMockup = document.querySelector('.laptop-mockup');
        
        if (laptopMockup) {
            const speed = 0.3;
            laptopMockup.style.transform = `perspective(1000px) rotateY(-10deg) rotateX(5deg) translateY(${scrolled * speed}px)`;
        }
    });
    
    // Add intersection observer for bonus section animation
    const bonusSection = document.querySelector('.bonus-offers');
    if (bonusSection) {
        const bonusObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.8s ease-out';
                }
            });
        }, { threshold: 0.3 });
        
        bonusObserver.observe(bonusSection);
        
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
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && document.activeElement.classList.contains('add-button')) {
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
    
    // Add ripple effect to add buttons
    function createRipple(event) {
        const button = event.currentTarget;
        const circle = document.createElement('span');
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;
        
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
        circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
        circle.classList.add('ripple');
        
        const ripple = button.getElementsByClassName('ripple')[0];
        if (ripple) {
            ripple.remove();
        }
        
        button.appendChild(circle);
    }
    
    addButtons.forEach(button => {
        button.addEventListener('click', createRipple);
    });
    
    // Add ripple CSS
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        .add-button {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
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
    
    // Add price highlight animation
    const priceValues = document.querySelectorAll('.price-value');
    priceValues.forEach(price => {
        setInterval(() => {
            price.style.transform = 'scale(1.05)';
            price.style.color = '#FF5722';
            setTimeout(() => {
                price.style.transform = 'scale(1)';
                price.style.color = '#E53E3E';
            }, 300);
        }, 5000);
    });
    
    // Add hover effect to instructor photo
    const instructorPhoto = document.querySelector('.instructor-photo');
    if (instructorPhoto) {
        instructorPhoto.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.filter = 'brightness(1.1)';
        });
        
        instructorPhoto.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.filter = 'brightness(1)';
        });
    }
    
    // Add click effect to bonus cards
    bonusCards.forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
    
    // Add floating animation to action bar
    const actionBars = document.querySelectorAll('.action-bar');
    actionBars.forEach((bar, index) => {
        const delay = index * 0.3;
        bar.style.animationDelay = `${delay}s`;
        bar.style.animation = 'floatAction 3s ease-in-out infinite';
    });
    
    // Add CSS for action bar float animation
    const actionFloatStyle = document.createElement('style');
    actionFloatStyle.textContent = `
        @keyframes floatAction {
            0%, 100% { transform: translateX(-50%) translateY(0px); }
            50% { transform: translateX(-50%) translateY(-3px); }
        }
    `;
    document.head.appendChild(actionFloatStyle);
});
