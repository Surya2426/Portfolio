/* -------------------------------------------------------------
   Dynamic Typing Animation
   ------------------------------------------------------------- */
class TypingEffect {
    constructor(element, words, waitTime = 2000) {
        this.element = element;
        this.words = words;
        this.txt = '';
        this.wordIndex = 0;
        this.waitTime = parseInt(waitTime, 10);
        this.type();
        this.isDeleting = false;
    }

    type() {
        // Current index of word
        const currentIdx = this.wordIndex % this.words.length;
        // Get full text of current word
        const fullWord = this.words[currentIdx];

        // Check if deleting
        if (this.isDeleting) {
            // Remove char
            this.txt = fullWord.substring(0, this.txt.length - 1);
        } else {
            // Add char
            this.txt = fullWord.substring(0, this.txt.length + 1);
        }

        // Insert txt into element
        this.element.innerHTML = this.txt;

        // Initial Type Speed
        let typeSpeed = 100;

        if (this.isDeleting) {
            typeSpeed /= 2; // speed up deleting
        }

        // If word is complete
        if (!this.isDeleting && this.txt === fullWord) {
            // Make pause at end
            typeSpeed = this.waitTime;
            // Set delete to true
            this.isDeleting = true;
        } else if (this.isDeleting && this.txt === '') {
            this.isDeleting = false;
            // Move to next word
            this.wordIndex++;
            // Pause before start typing
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

/* -------------------------------------------------------------
   Skills Bars Reset & Progression
   ------------------------------------------------------------- */
function animateSkillBars(panel) {
    const fills = panel.querySelectorAll('.bar-fill');
    fills.forEach(fill => {
        // Retrieve width from style attributes or dataset,
        // reset width to 0 first, then trigger width expansion for fluid animation.
        const width = fill.style.width;
        fill.style.width = '0%';
        
        // Force reflow
        fill.offsetHeight; 
        
        setTimeout(() => {
            fill.style.width = width;
        }, 50);
    });
}

/* -------------------------------------------------------------
   Main Init Hook
   ------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Dynamic Typing Effect
    const typedTextElement = document.getElementById('typed-text');
    if (typedTextElement) {
        const words = ["Mechatronics Engineer", "Data Analyst", "Automation Specialist", "Problem Solver"];
        new TypingEffect(typedTextElement, words, 2200);
    }

    // 2. Sticky Header Scroll Interaction
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        // Close menu on nav link click
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }

    // 4. Skills Dashboard Tabs Switcher
    const tabBtns = document.querySelectorAll('.tab-btn');
    const skillPanels = document.querySelectorAll('.skills-panel');
    
    // Initialize first panel animations
    const initialActivePanel = document.querySelector('.skills-panel.active');
    if (initialActivePanel) {
        animateSkillBars(initialActivePanel);
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Remove active status from other buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Remove active status from other panels
            skillPanels.forEach(p => p.classList.remove('active'));
            
            // Add active status to current components
            btn.classList.add('active');
            const activePanel = document.getElementById(`tab-${targetTab}`);
            if (activePanel) {
                activePanel.classList.add('active');
                animateSkillBars(activePanel);
            }
        });
    });

    // 5. Scroll-linked Navigation Highlighting
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Subtract offset to account for sticky header height
            if (window.scrollY >= (sectionTop - 120)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // 6. Contact Form Validation and Submission Simulation
    const contactForm = document.getElementById('portfolio-contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Set loading text
            formStatus.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending message...';
            formStatus.className = 'form-status';

            // Gather inputs (mocking backend payload)
            const name = document.getElementById('form-name').value;
            const email = document.getElementById('form-email').value;
            const subject = document.getElementById('form-subject').value;
            const message = document.getElementById('form-message').value;

            // Simulate Network Delay (1.5 seconds)
            setTimeout(() => {
                formStatus.className = 'form-status success';
                formStatus.innerHTML = '<i class="fa-solid fa-circle-check"></i> Thank you, ' + name + '! Your message was successfully sent.';
                
                // Clear input controls
                contactForm.reset();

                // Clear success notification after 5 seconds
                setTimeout(() => {
                    formStatus.innerHTML = '';
                }, 5000);
            }, 1500);
        });
    }

    // 7. Dynamic Footer Year Update
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }
});
