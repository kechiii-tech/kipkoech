// ===== CONTACT FORM ENHANCEMENTS =====

document.addEventListener('DOMContentLoaded', function() {
    initContactFormEnhancements();
    initPhoneInput();
    initServiceSelector();
});

// Enhanced Contact Form
function initContactFormEnhancements() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearError(this);
        });
    });
    
    // Submit handler
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm(this)) {
            sendToWhatsApp(this);
        }
    });
}

// Phone input formatting
function initPhoneInput() {
    const phoneInput = document.getElementById('phone');
    
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = this.value.replace(/\D/g, '');
            
            // Format as Kenyan phone number
            if (value.length <= 3) {
                value = value;
            } else if (value.length <= 6) {
                value = value.replace(/(\d{3})(\d{0,3})/, '$1$2');
            } else if (value.length <= 9) {
                value = value.replace(/(\d{3})(\d{3})(\d{0,3})/, '$1$2$3');
            } else {
                value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{0,4})/, '$1$2$3$4');
            }
            
            this.value = value;
        });
    }
}

// Service selector with pricing hints
function initServiceSelector() {
    const serviceSelect = document.getElementById('service');
    const budgetSelect = document.getElementById('budget');
    
    if (serviceSelect && budgetSelect) {
        // Service price hints
        const priceHints = {
            'website': 'KES 15,000 - 35,000',
            'booking': 'KES 25,000 - 50,000',
            'dashboard': 'KES 10,000 - 30,000',
            'mvp': 'KES 50,000+',
            'redesign': 'KES 10,000 - 25,000',
            'consultation': 'KES 2,000 - 5,000'
        };
        
        serviceSelect.addEventListener('change', function() {
            const service = this.value;
            const priceHint = document.getElementById('price-hint');
            
            if (!priceHint) {
                const hint = document.createElement('div');
                hint.id = 'price-hint';
                hint.className = 'price-hint';
                hint.style.cssText = `
                    margin-top: 0.5rem;
                    color: var(--primary);
                    font-weight: 500;
                    font-size: 0.9rem;
                `;
                
                this.parentNode.appendChild(hint);
            }
            
            const hintElement = document.getElementById('price-hint');
            if (priceHints[service]) {
                hintElement.textContent = `Typical price: ${priceHints[service]}`;
                hintElement.style.display = 'block';
                
                // Auto-select appropriate budget
                const priceRange = priceHints[service].match(/KES (\d+,\d+)/);
                if (priceRange) {
                    const price = parseInt(priceRange[1].replace(',', ''));
                    let budgetValue = '';
                    
                    if (price < 20000) budgetValue = '10000-20000';
                    else if (price < 40000) budgetValue = '20000-40000';
                    else if (price < 70000) budgetValue = '40000-70000';
                    else budgetValue = '70000+';
                    
                    budgetSelect.value = budgetValue;
                }
            } else {
                hintElement.style.display = 'none';
            }
        });
    }
}

// Field validation
function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Clear previous error
    clearError(field);
    
    // Required validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Phone validation
    if (field.id === 'phone' && value) {
        const phoneRegex = /^[0-9]{9,12}$/;
        const cleanPhone = value.replace(/\D/g, '');
        if (!phoneRegex.test(cleanPhone)) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }
    
    // Show error if invalid
    if (!isValid) {
        showError(field, errorMessage);
    }
    
    return isValid;
}

// Show error message
function showError(field, message) {
    // Remove existing error
    clearError(field);
    
    // Add error class
    field.classList.add('error');
    field.style.borderColor = 'var(--danger)';
    
    // Create error message element
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.cssText = `
        color: var(--danger);
        font-size: 0.8rem;
        margin-top: 0.25rem;
    `;
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
}

// Clear error
function clearError(field) {
    field.classList.remove('error');
    field.style.borderColor = '';
    
    const errorDiv = field.parentNode.querySelector('.error-message');
    if (errorDiv) {
        errorDiv.remove();
    }
}

// Form validation
function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    // Clear all errors first
    requiredFields.forEach(field => clearError(field));
    
    // Validate each field
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

// Send to WhatsApp
function sendToWhatsApp(form) {
    const formData = new FormData(form);
    
    // Create WhatsApp message
    let message = `Hi Emmanuel,%0A%0AName: ${formData.get('name')}%0APhone: ${formData.get('phone')}`;
    
    const email = formData.get('email');
    if (email) message += `%0AEmail: ${email}`;
    
    const service = formData.get('service');
    if (service) message += `%0AService: ${service}`;
    
    const budget = formData.get('budget');
    if (budget) message += `%0ABudget: ${budget}`;
    
    const projectDetails = formData.get('message');
    if (projectDetails) message += `%0A%0AProject Details:%0A${projectDetails}`;
    
    message += '%0A%0AI saw your portfolio and would like to discuss this project.';
    
    // Open WhatsApp
    window.open(`https://wa.me/254117702463?text=${encodeURIComponent(message)}`, '_blank');
    
    // Show success message
    showSuccessMessage(form);
    
    // Reset form
    form.reset();
    
    // Clear price hint
    const priceHint = document.getElementById('price-hint');
    if (priceHint) {
        priceHint.style.display = 'none';
    }
}

// Show success message
function showSuccessMessage(form) {
    // Create success overlay
    const overlay = document.createElement('div');
    overlay.className = 'success-overlay';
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
        opacity: 0;
        animation: fadeIn 0.3s forwards;
    `;
    
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: var(--radius);
        text-align: center;
        max-width: 400px;
        width: 90%;
    `;
    
    successDiv.innerHTML = `
        <div style="font-size: 3rem; color: var(--success); margin-bottom: 1rem;">
            <i class="fas fa-check-circle"></i>
        </div>
        <h3 style="color: var(--dark); margin-bottom: 1rem;">Message Ready!</h3>
        <p style="color: var(--gray); margin-bottom: 1.5rem;">
            Your message has been prepared. You will be redirected to WhatsApp to send it.
        </p>
        <p style="font-size: 0.9rem; color: var(--gray);">
            If the WhatsApp window doesn't open automatically, 
            <a href="https://wa.me/254117702463" style="color: var(--primary); font-weight: 600;">
                click here to open WhatsApp
            </a>
        </p>
    `;
    
    overlay.appendChild(successDiv);
    document.body.appendChild(overlay);
    
    // Add fade in animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    // Remove overlay after 5 seconds or when clicked
    setTimeout(() => {
        overlay.style.animation = 'fadeOut 0.3s forwards';
        setTimeout(() => overlay.remove(), 300);
    }, 5000);
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.style.animation = 'fadeOut 0.3s forwards';
            setTimeout(() => overlay.remove(), 300);
        }
    });
    
    // Add fade out animation
    const fadeOutStyle = document.createElement('style');
    fadeOutStyle.textContent = `
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(fadeOutStyle);
}

// Character counter for textarea
const messageTextarea = document.getElementById('message');
if (messageTextarea) {
    const counter = document.createElement('div');
    counter.className = 'char-counter';
    counter.style.cssText = `
        text-align: right;
        font-size: 0.8rem;
        color: var(--gray);
        margin-top: 0.25rem;
    `;
    counter.textContent = '0/500';
    
    messageTextarea.parentNode.appendChild(counter);
    
    messageTextarea.addEventListener('input', function() {
        const length = this.value.length;
        counter.textContent = `${length}/500`;
        
        if (length > 500) {
            counter.style.color = 'var(--danger)';
            this.value = this.value.substring(0, 500);
            counter.textContent = '500/500 (max)';
        } else if (length > 450) {
            counter.style.color = 'var(--warning)';
        } else {
            counter.style.color = 'var(--gray)';
        }
    });
}