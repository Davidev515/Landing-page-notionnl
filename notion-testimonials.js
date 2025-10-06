// Testimonials data
const testimonials = [
    {
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, Pallentersque sit amet liber el lorem blandit vestibulum ut bibendum nulla. Cras sed tempor dolor, Nunc feugiat et erat ut mollis.",
        author: "José Augusto",
        function: "Função"
    },
    {
        text: "O Notion para Agências transformou completamente a forma como gerenciamos nossos projetos. A organização e produtividade aumentaram significativamente.",
        author: "Maria Silva",
        function: "Diretora de Marketing"
    },
    {
        text: "Incrível como um template pode fazer tanta diferença. Nossa equipe está muito mais organizada e os clientes adoram o portal personalizado.",
        author: "Carlos Santos",
        function: "CEO da Agência"
    },
    {
        text: "A facilidade de uso e a integração perfeita com nosso fluxo de trabalho tornaram o Notion essencial para nossa agência.",
        author: "Ana Costa",
        function: "Gerente de Projetos"
    },
    {
        text: "Recomendo para qualquer agência que queira se organizar melhor. O investimento se paga rapidamente com o ganho de produtividade.",
        author: "Roberto Lima",
        function: "Sócio Fundador"
    }
];

let currentTestimonial = 1; // Start with the second testimonial (index 1)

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
    
    // Initialize testimonials
    updateTestimonial();
    
    // CTA Button functionality
    const ctaButton = document.getElementById('ctaButton');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Simulate form submission or redirect
            alert('Obrigado pelo interesse! Você será redirecionado para a página de compra do template.');
        });
        
        // Add pulse animation to CTA button
        setInterval(() => {
            ctaButton.style.boxShadow = '0 10px 30px rgba(25, 118, 210, 0.3), 0 0 0 0 rgba(25, 118, 210, 0.7)';
            setTimeout(() => {
                ctaButton.style.boxShadow = '0 10px 30px rgba(25, 118, 210, 0.3)';
            }, 600);
        }, 4000);
    }
    
    // Carousel navigation
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const profileIcons = document.querySelectorAll('.profile-icon');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
            updateTestimonial();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            updateTestimonial();
        });
    }
    
    // Profile icon clicks
    profileIcons.forEach((icon, index) => {
        icon.addEventListener('click', function() {
            currentTestimonial = index;
            updateTestimonial();
        });
    });
    
    // Auto-rotate testimonials
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        updateTestimonial();
    }, 5000);
    
    // Animate value cards on scroll
    const valueCards = document.querySelectorAll('.value-card');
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
    
    valueCards.forEach(card => {
        observer.observe(card);
    });
    
    // Add hover effects to value cards
    valueCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        });
    });
    
    // Add typing effect to headlines
    const headlines = document.querySelectorAll('.testimonials-headline, .value-headline');
    headlines.forEach((headline, index) => {
        const text = headline.textContent;
        headline.textContent = '';
        headline.style.borderRight = '3px solid #1976D2';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                headline.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            } else {
                headline.style.borderRight = 'none';
            }
        };
        
        // Start typing effect with delay
        setTimeout(typeWriter, 2000 + (index * 1000));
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
    
    // Add ripple effect to CTA button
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
    
    if (ctaButton) {
        ctaButton.addEventListener('click', createRipple);
    }
    
    // Add ripple CSS
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        .cta-button {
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
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && document.activeElement === ctaButton) {
            ctaButton.click();
        }
        
        if (e.key === 'ArrowLeft') {
            if (prevBtn) prevBtn.click();
        }
        
        if (e.key === 'ArrowRight') {
            if (nextBtn) nextBtn.click();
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
    
    // Add intersection observer for testimonials section animation
    const testimonialsSection = document.querySelector('.testimonials-section');
    if (testimonialsSection) {
        const testimonialsObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.8s ease-out';
                }
            });
        }, { threshold: 0.3 });
        
        testimonialsObserver.observe(testimonialsSection);
        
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
    
    // Add click effect to profile icons
    profileIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
    
    // Add hover effect to carousel navigation
    const carouselNavs = document.querySelectorAll('.carousel-nav');
    carouselNavs.forEach(nav => {
        nav.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.background = '#1976D2';
            this.style.color = 'white';
        });
        
        nav.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.background = '#E0E0E0';
            this.style.color = '#666';
        });
    });
});

// Update testimonial function
function updateTestimonial() {
    const testimonialText = document.getElementById('testimonialText');
    const testimonialAuthor = document.getElementById('testimonialAuthor');
    const profileIcons = document.querySelectorAll('.profile-icon');
    
    if (testimonialText && testimonialAuthor) {
        // Hide current testimonial
        testimonialText.classList.remove('show');
        
        setTimeout(() => {
            // Update content
            testimonialText.textContent = testimonials[currentTestimonial].text;
            testimonialAuthor.innerHTML = `
                <div class="author-name">${testimonials[currentTestimonial].author}</div>
                <div class="author-function">${testimonials[currentTestimonial].function}</div>
            `;
            
            // Show new testimonial
            testimonialText.classList.add('show');
        }, 250);
    }
    
    // Update active profile icon
    profileIcons.forEach((icon, index) => {
        if (index === currentTestimonial) {
            icon.classList.add('active');
        } else {
            icon.classList.remove('active');
        }
    });
}
