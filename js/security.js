// ===== SECURITY BLOG JAVASCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    initSecurityBlog();
    initSecurityFAQ();
    initNewsletterForm();
});

// Initialize Security Blog
function initSecurityBlog() {
    // Set current year in security notice
    document.getElementById('currentYear').textContent = '2026';
    
    // Add security warning to forms
    addSecurityWarnings();
    
    // Initialize category filtering
    initSecurityCategoryFilter();
    
    // Add security rating system
    addSecurityRatings();
}

// Security Category Filter
function initSecurityCategoryFilter() {
    const categoryButtons = document.querySelectorAll('.cat-btn');
    const blogCards = document.querySelectorAll('.blog-card');
    
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Filter blog cards
            const category = button.getAttribute('data-category');
            
            blogCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Security FAQ Toggle
function initSecurityFAQ() {
    document.querySelectorAll('.security-faq-item .faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const icon = question.querySelector('.fa-chevron-down');
            
            // Toggle active class
            answer.classList.toggle('active');
            
            // Rotate icon
            if (icon) {
                icon.style.transform = answer.classList.contains('active') ? 'rotate(180deg)' : 'rotate(0)';
            }
            
            // Close other FAQs
            document.querySelectorAll('.security-faq-item .faq-answer').forEach(otherAnswer => {
                if (otherAnswer !== answer && otherAnswer.classList.contains('active')) {
                    otherAnswer.classList.remove('active');
                    const otherIcon = otherAnswer.previousElementSibling.querySelector('.fa-chevron-down');
                    if (otherIcon) {
                        otherIcon.style.transform = 'rotate(0)';
                    }
                }
            });
        });
    });
}

// Security Newsletter Form
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.security-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            const businessType = this.querySelector('select').value;
            
            // Basic validation
            if (!email || !businessType) {
                showSecurityAlert('Please fill in all fields', 'warning');
                return;
            }
            
            // Simulate subscription
            showSecurityAlert('Subscribing to security updates...', 'info');
            
            setTimeout(() => {
                showSecurityAlert('Successfully subscribed to security updates! You will receive our next security bulletin.', 'success');
                this.reset();
                
                // Track subscription
                console.log('Security newsletter subscription:', { email, businessType });
                
                // Optional: Send to analytics or backend
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'security_newsletter_subscribe', {
                        'event_category': 'engagement',
                        'event_label': businessType
                    });
                }
            }, 1500);
        });
    }
}

// Security Ratings
function addSecurityRatings() {
    const blogCards = document.querySelectorAll('.blog-card');
    
    blogCards.forEach(card => {
        const difficulty = card.querySelector('.difficulty');
        if (difficulty) {
            const difficultyLevel = difficulty.textContent.trim();
            let rating = 1;
            
            switch(difficultyLevel) {
                case 'Beginner': rating = 1; break;
                case 'Intermediate': rating = 2; break;
                case 'Advanced': rating = 3; break;
            }
            
            // Add visual rating
            const ratingElement = document.createElement('div');
            ratingElement.className = 'security-rating';
            ratingElement.innerHTML = '🔒'.repeat(rating) + '⚡'.repeat(3 - rating);
            ratingElement.style.cssText = `
                margin-top: 0.5rem;
                font-size: 0.9rem;
                color: #f59e0b;
            `;
            
            card.querySelector('.blog-content').appendChild(ratingElement);
        }
    });
}

// Security Warnings
function addSecurityWarnings() {
    // Add security notice to contact forms
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const warning = document.createElement('div');
        warning.className = 'security-warning';
        warning.innerHTML = `
            <i class="fas fa-exclamation-triangle"></i>
            <span>Never share passwords or sensitive information through contact forms. Use secure channels for confidential data.</span>
        `;
        warning.style.cssText = `
            background: #fef3c7;
            border: 1px solid #fbbf24;
            border-radius: var(--radius);
            padding: 0.8rem;
            margin-top: 1rem;
            font-size: 0.85rem;
            color: #92400e;
            display: flex;
            align-items: flex-start;
            gap: 0.5rem;
        `;
        
        form.appendChild(warning);
    });
}

// Security Alert System
function showSecurityAlert(message, type = 'info') {
    // Remove existing alerts
    const existingAlert = document.querySelector('.security-alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    // Create alert
    const alert = document.createElement('div');
    alert.className = `security-alert security-alert-${type}`;
    alert.innerHTML = `
        <div class="alert-content">
            <i class="fas fa-${getAlertIcon(type)}"></i>
            <span>${message}</span>
            <button class="alert-close">&times;</button>
        </div>
    `;
    
    // Style based on type
    let bgColor, textColor, iconColor;
    switch(type) {
        case 'success':
            bgColor = '#d1fae5';
            textColor = '#065f46';
            iconColor = '#10b981';
            break;
        case 'warning':
            bgColor = '#fef3c7';
            textColor = '#92400e';
            iconColor = '#f59e0b';
            break;
        case 'error':
            bgColor = '#fee2e2';
            textColor = '#991b1b';
            iconColor = '#ef4444';
            break;
        default:
            bgColor = '#dbeafe';
            textColor = '#1e40af';
            iconColor = '#3b82f6';
    }
    
    alert.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${bgColor};
        color: ${textColor};
        border: 1px solid ${iconColor};
        border-radius: var(--radius);
        padding: 1rem;
        max-width: 350px;
        z-index: 10000;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(alert);
    
    // Add close button functionality
    const closeBtn = alert.querySelector('.alert-close');
    closeBtn.addEventListener('click', () => {
        alert.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => alert.remove(), 300);
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (alert.parentNode) {
            alert.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => alert.remove(), 300);
        }
    }, 5000);
}

function getAlertIcon(type) {
    switch(type) {
        case 'success': return 'check-circle';
        case 'warning': return 'exclamation-triangle';
        case 'error': return 'times-circle';
        default: return 'info-circle';
    }
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .alert-content {
        display: flex;
        align-items: flex-start;
        gap: 0.5rem;
    }
    
    .alert-content i {
        margin-top: 0.1rem;
    }
    
    .alert-content span {
        flex: 1;
    }
    
    .alert-close {
        background: none;
        border: none;
        font-size: 1.2rem;
        cursor: pointer;
        color: inherit;
        padding: 0;
        margin: 0;
    }
`;
document.head.appendChild(style);

// Security Tip of the Day
function showSecurityTip() {
    const tips = [
        "Always use HTTPS for your website to encrypt data in transit.",
        "Implement Two-Factor Authentication (2FA) for all admin accounts.",
        "Keep all software and plugins updated to the latest versions.",
        "Use strong, unique passwords for every account and service.",
        "Regularly backup your website and database to a secure location.",
        "Implement a Web Application Firewall (WAF) to filter malicious traffic.",
        "Conduct regular security audits and vulnerability assessments.",
        "Limit login attempts to prevent brute force attacks.",
        "Use security headers like CSP, HSTS, and X-Frame-Options.",
        "Monitor your website for unusual activity and set up alerts."
    ];
    
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    
    // Create tip element
    const tipElement = document.createElement('div');
    tipElement.className = 'security-tip';
    tipElement.innerHTML = `
        <div class="tip-header">
            <i class="fas fa-lightbulb"></i>
            <h4>Security Tip of the Day</h4>
            <button class="tip-close">&times;</button>
        </div>
        <p>${randomTip}</p>
    `;
    
    tipElement.style.cssText = `
        background: linear-gradient(135deg, #dbeafe, #e0f2fe);
        border-left: 4px solid #3b82f6;
        border-radius: var(--radius);
        padding: 1rem;
        margin: 2rem 0;
        position: relative;
    `;
    
    // Add to blog page
    const blogGrid = document.querySelector('.blog-grid .container');
    if (blogGrid) {
        blogGrid.insertBefore(tipElement, blogGrid.firstChild);
        
        // Add close functionality
        const closeBtn = tipElement.querySelector('.tip-close');
        closeBtn.addEventListener('click', () => {
            tipElement.style.opacity = '0';
            tipElement.style.transform = 'translateY(-10px)';
            setTimeout(() => tipElement.remove(), 300);
        });
    }
}

// Initialize security tip
setTimeout(showSecurityTip, 1000);