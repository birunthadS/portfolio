/**
 * Birunthadevi S - Portfolio Script
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. Loading Screen Handler
    // ==========================================================================
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
        }, 500); // Small timeout to ensure nice transition
    });

    // Fallback if load event doesn't fire
    setTimeout(() => {
        if (loader.style.visibility !== 'hidden') {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
        }
    }, 2000);

    // ==========================================================================
    // 2. Typing Role Loop Animation
    // ==========================================================================
    const typerTextElement = document.getElementById('role-typer');
    const roles = [
        "Full Stack Web Developer",
        "Software Engineering Student",
        "B.Tech CSBS Undergraduate",
        "Algorithmic Problem Solver"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeRole() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typerTextElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Delete faster
        } else {
            typerTextElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing speed
        }

        if (!isDeleting && charIndex === currentRole.length) {
            // Full word typed, pause before delete
            isDeleting = true;
            typingSpeed = 1500; 
        } else if (isDeleting && charIndex === 0) {
            // Deleted, move to next role
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Short break before starting next word
        }

        setTimeout(typeRole, typingSpeed);
    }
    
    if (typerTextElement) {
        typeRole();
    }

    // ==========================================================================
    // 3. Header Navbar Scroll Control & Active Link Sync
    // ==========================================================================
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Scroll Class for Header
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Section Scroll Spy
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // Scroll offset correction
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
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

    // ==========================================================================
    // 4. Mobile Drawer Controls
    // ==========================================================================
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        // Close menu when clicking nav links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }

    // ==========================================================================
    // 5. Scroll Reveal Animation Observer
    // ==========================================================================
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve after showing (optional, but makes scroll back smooth if left observed)
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // Trigger when 10% visible
        rootMargin: "0px 0px -50px 0px" // Slight offset
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ==========================================================================
    // 6. Contact Form Validation
    // ==========================================================================
    const contactForm = document.getElementById('portfolio-contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Clear status
            formStatus.style.display = 'none';
            formStatus.className = 'form-status';

            // Get fields
            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const subjectInput = document.getElementById('form-subject');
            const messageInput = document.getElementById('form-message');

            let isValid = true;

            // Name validation
            if (nameInput.value.trim() === '') {
                showError('name-error');
                isValid = false;
            } else {
                hideError('name-error');
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                showError('email-error');
                isValid = false;
            } else {
                hideError('email-error');
            }

            // Subject validation
            if (subjectInput.value.trim() === '') {
                showError('subject-error');
                isValid = false;
            } else {
                hideError('subject-error');
            }

            // Message validation
            if (messageInput.value.trim() === '') {
                showError('message-error');
                isValid = false;
            } else {
                hideError('message-error');
            }

            if (isValid) {
                formStatus.style.display = 'block';
                formStatus.className = 'form-status';
                formStatus.textContent = "Sending message...";
                formStatus.style.color = '#ffffff';

                const formData = new FormData(contactForm);
                const object = Object.fromEntries(formData);
                const json = JSON.stringify(object);

                fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: json
                })
                .then(async (response) => {
                    let jsonRes = await response.json();
                    if (response.status == 200) {
                        formStatus.className = 'form-status success';
                        formStatus.style.color = '#10b981';
                        formStatus.textContent = "Thank you! Your message has been sent successfully.";
                        contactForm.reset();
                    } else {
                        formStatus.className = 'form-status error';
                        formStatus.style.color = '#ef4444';
                        formStatus.textContent = jsonRes.message || "Something went wrong. Please try again.";
                    }
                })
                .catch(error => {
                    formStatus.className = 'form-status error';
                    formStatus.style.color = '#ef4444';
                    formStatus.textContent = "Unable to connect. Please check your internet connection and try again.";
                });
            } else {
                formStatus.style.display = 'block';
                formStatus.classList.add('error');
                formStatus.textContent = "Please correct the errors in the fields above before submitting.";
            }
        });
    }

    function showError(elementId) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.style.display = 'block';
            errorElement.previousElementSibling.classList.add('error-border');
        }
    }

    function hideError(elementId) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.style.display = 'none';
            errorElement.previousElementSibling.classList.remove('error-border');
        }
    }

});

// ==========================================================================
// 7. Details Modal Operations
// ==========================================================================
const projectData = {
    dormsync: {
        title: "DORMSYNC – Hostel Management System",
        tech: "Next.js (React), Node.js, Express.js, MongoDB Atlas, JWT Authentication, CSS, Axios",
        tagline: "A modular platform for student-administration communications, visitor flows, and tracking.",
        description: `
            <p><strong>DormSync</strong> was built in 2025 to resolve communication gaps and administrative overhead inside hostel ecosystems. The application implements complete separation of student and admin modules, maintaining individual dashboards and tracking logs.</p>
            <p><strong>Key Engineering Achievements:</strong></p>
            <ul class="modal-list">
                <li><strong>Dynamic Dashboards:</strong> Designed clean client portals tracking individual student complaint statuses (Pending, In-Progress, Resolved).</li>
                <li><strong>JSON Web Tokens (JWT):</strong> Integrated secure role-based credentials. Admins hold write-authority on announcements and approval flags, while students maintain request rights.</li>
                <li><strong>MongoDB Cloud Atlas:</strong> Designed schema entities for Visitor Requests, Notifications, and Complaints, enabling immediate data sync on Vercel and Render deployments.</li>
            </ul>
        `
    },
    vibematch: {
        title: "VIBEMATCH – Social Music Compatibility Platform",
        tech: "Python, Flask, MongoDB Atlas, HTML, CSS, JavaScript",
        tagline: "A social platform matching user playlists and tracks to analyze music compatibility.",
        description: `
            <p><strong>VibeMatch</strong> is an experimental music matching social application. It reads user uploads, playlists, and favorited songs, then performs mathematical comparisons to present compatibility results.</p>
            <p><strong>Key Engineering Achievements:</strong></p>
            <ul class="modal-list">
                <li><strong>Compatibility Engine:</strong> Developed customized dictionary comparisons on MongoDB Atlas song entities, matching profile selections.</li>
                <li><strong>Dynamic Analytics:</strong> Implemented play-count tracking, rendering real-time rankings of trending tracks.</li>
                <li><strong>Asset Services:</strong> Programmed user album cover file upload utilities, storing media configurations cleanly.</li>
            </ul>
        `
    }
};

function openDetailsModal(projectKey) {
    const modal = document.getElementById('details-modal');
    const contentArea = document.getElementById('modal-content-area');
    const data = projectData[projectKey];

    if (modal && contentArea && data) {
        contentArea.innerHTML = `
            <h3 class="modal-heading">${data.title}</h3>
            <div class="modal-body">
                <p><em>${data.tagline}</em></p>
                <p><strong>Tech Stack:</strong> ${data.tech}</p>
                ${data.description}
            </div>
        `;
        modal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Stop page scrolling
    }
}

function closeDetailsModal() {
    const modal = document.getElementById('details-modal');
    if (modal) {
        modal.classList.remove('open');
        document.body.style.overflow = 'auto'; // Re-enable page scrolling
    }
}

// Close modal when clicking outside the card
window.addEventListener('click', (e) => {
    const modal = document.getElementById('details-modal');
    if (e.target === modal) {
        closeDetailsModal();
    }
});
