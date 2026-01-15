// ===== UPDATED FOR 2026 - KIPKOECH EMMANUEL =====

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    // Set current year to 2026
    document.getElementById('currentYear').textContent = '2026';
    
    // Initialize all components
    initMobileMenu();
    initSmoothScroll();
    initContactForm();
    initAnimations();
    initStudentProfile();
    initLiveProjects();
});

// Initialize Student Profile Features
function initStudentProfile() {
    // Add age calculation (born 2005, age 20 in 2025, 21 in 2026)
    const birthYear = 2005;
    const currentYear = 2026;
    const age = currentYear - birthYear;
    
    // Update age in the DOM if element exists
    const ageElements = document.querySelectorAll('.age-display');
    ageElements.forEach(el => {
        el.textContent = age;
    });
    
    // Update student status messages
    const studentMessages = document.querySelectorAll('.student-message');
    studentMessages.forEach(message => {
        const yearSpan = document.createElement('span');
        yearSpan.className = 'current-year';
        yearSpan.textContent = currentYear;
        message.innerHTML = message.innerHTML.replace('2026', `<strong>${currentYear}</strong>`);
    });
}

// Live Projects Interaction
function initLiveProjects() {
    const projectLinks = document.querySelectorAll('.live-project-link');
    
    projectLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Track project clicks
            console.log('Project clicked:', this.href);
            
            // You can add analytics here
            if (typeof gtag !== 'undefined') {
                gtag('event', 'project_view', {
                    'event_category': 'engagement',
                    'event_label': this.href
                });
            }
        });
    });
    
    // Update WhatsApp links with current year
    const whatsappLinks = document.querySelectorAll('a[href*="whatsapp"]');
    whatsappLinks.forEach(link => {
        const originalHref = link.href;
        if (originalHref.includes('2026')) {
            link.href = originalHref.replace('2026', '2026');
        }
    });
}

// Update contact form with student details
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        // Add student disclaimer
        const disclaimer = document.createElement('div');
        disclaimer.className = 'student-disclaimer';
        disclaimer.innerHTML = `
            <p><i class="fas fa-user-graduate"></i> <strong>Student Developer Note:</strong> As a Computer Science student, I'm most available during semester breaks and weekends. WhatsApp is the best way to reach me for quick responses.</p>
        `;
        disclaimer.style.cssText = `
            background: #f0f9ff;
            border: 1px solid #bae6fd;
            border-radius: var(--radius);
            padding: 1rem;
            margin-top: 1rem;
            font-size: 0.9rem;
            color: #0369a1;
        `;
        
        contactForm.appendChild(disclaimer);
        
        // Update form submission
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const phone = formData.get('phone');
            const business = formData.get('business');
            const message = formData.get('message');
            
            // Create WhatsApp message with student context
            let whatsappMessage = `Hi Emmanuel,%0A%0AName: ${name}%0APhone: ${phone}%0ABusiness: ${business}%0A%0AMessage: ${message}%0A%0A(I saw your portfolio as a student developer and would like to discuss a website project for ${currentYear})`;
            
            // Redirect to WhatsApp
            window.open(`https://wa.me/254117702463?text=${whatsappMessage}`, '_blank');
            
            // Show success message
            showStudentSuccessMessage();
            
            // Reset form
            this.reset();
        });
    }
}

// Student-specific success message
function showStudentSuccessMessage() {
    const overlay = document.createElement('div');
    overlay.className = 'success-overlay student';
    overlay.innerHTML = `
        <div class="success-content">
            <div class="success-icon">
                <i class="fas fa-user-graduate"></i>
            </div>
            <h3>Message Sent Successfully!</h3>
            <p>As a student developer, I'll respond to your message within 24 hours, usually faster via WhatsApp.</p>
            <p><strong>Phone/WhatsApp:</strong> 0117702463</p>
            <button class="btn-primary close-success">Close</button>
        </div>
    `;
    
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    document.body.appendChild(overlay);
    
    // Close functionality
    const closeBtn = overlay.querySelector('.close-success');
    closeBtn.addEventListener('click', () => {
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 300);
    });
    
    // Auto-close after 5 seconds
    setTimeout(() => {
        if (overlay.parentNode) {
            overlay.style.opacity = '0';
            setTimeout(() => overlay.remove(), 300);
        }
    }, 5000);
}

// Update page titles with student info
function updatePageTitles() {
    const originalTitle = document.title;
    if (!originalTitle.includes('Student') && !originalTitle.includes('2026')) {
        document.title = originalTitle + ' | 20-year-old CS Student 2026';
    }
}

// Initialize when page loads
window.addEventListener('load', function() {
    updatePageTitles();
    
    // Add current year to footer
    const yearSpans = document.querySelectorAll('.current-year-display');
    yearSpans.forEach(span => {
        span.textContent = '2026';
    });
});