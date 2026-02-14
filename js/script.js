// ===========================
// WELCOME MESSAGE WITH NAME
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    // Get welcome text element
    const welcomeText = document.querySelector('.welcome-text');
    
    if (welcomeText) {
        // Prompt user for their name
        const userName = prompt('Welcome to Bloom & Co.! What is your name?');
        
        // If user provides a name, update the welcome message
        if (userName && userName.trim() !== '') {
            welcomeText.textContent = `Hi ${userName.trim()}, Welcome To Bloom & Co.`;
        }
    }
});

// ===========================
// FORM VALIDATION
// ===========================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous error messages
        clearErrors();
        
        // Get form field elements
        const nameField = document.getElementById('name');
        const emailField = document.getElementById('email');
        const phoneField = document.getElementById('phone');
        const messageField = document.getElementById('message');
        
        // Check if all fields exist
        if (!nameField || !emailField || !phoneField || !messageField) {
            console.error('Form fields not found! Check your HTML IDs.');
            alert('Error: Form fields not properly configured. Please check the console.');
            return;
        }
        
        // Get form values
        const name = nameField.value.trim();
        const email = emailField.value.trim();
        const phone = phoneField.value.trim();
        const message = messageField.value.trim();
        
        // Validation flags
        let isValid = true;
        
        // Validate Name
        if (name === '') {
            showError('nameError', 'Name is required');
            isValid = false;
        } else if (name.length < 3) {
            showError('nameError', 'Name must be at least 3 characters');
            isValid = false;
        } else if (!/^[a-zA-Z\s]+$/.test(name)) {
            showError('nameError', 'Name can only contain letters and spaces');
            isValid = false;
        }
        
        // Validate Email
        if (email === '') {
            showError('emailError', 'Email is required');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('emailError', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate Phone
        if (phone === '') {
            showError('phoneError', 'Phone number is required');
            isValid = false;
        } else if (!isValidPhone(phone)) {
            showError('phoneError', 'Please enter a valid phone number (e.g., +62812345678 or 081234567890)');
            isValid = false;
        }
        
        // Validate Message
        if (message === '') {
            showError('messageError', 'Message is required');
            isValid = false;
        } else if (message.length < 10) {
            showError('messageError', 'Message must be at least 10 characters');
            isValid = false;
        }
        
        // If all validations pass, display the result
        if (isValid) {
            displayResult(name, email, phone, message);
            contactForm.reset();
        }
    });
}

// ===========================
// VALIDATION HELPER FUNCTIONS
// ===========================

// Email validation regex
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation (accepts Indonesian format and international format)
function isValidPhone(phone) {
    // Remove spaces, dashes, and parentheses
    const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
    
    // Check for Indonesian phone numbers (starts with 08 or +62)
    const indonesianRegex = /^(\+62|62|0)8[0-9]{8,11}$/;
    
    // Check for international phone numbers
    const internationalRegex = /^\+?[1-9][0-9]{7,14}$/;
    
    return indonesianRegex.test(cleanPhone) || internationalRegex.test(cleanPhone);
}

// Show error message
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

// Clear all error messages
function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(error => {
        error.textContent = '';
        error.style.display = 'none';
    });
}

// Display submitted form data
function displayResult(name, email, phone, message) {
    const resultContent = document.getElementById('resultContent');
    const contactResult = document.getElementById('contactResult');
    
    if (resultContent && contactResult) {
        // Get current date and time
        const currentDate = new Date();
        const formattedDate = currentDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        const formattedTime = currentDate.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        
        // Create result HTML
        resultContent.innerHTML = `
            <p><strong>Submitted Date:</strong> ${formattedDate} at ${formattedTime}</p>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone Number:</strong> ${phone}</p>
            <p><strong>Message:</strong> ${message}</p>
            <p style="margin-top: 1.5rem; padding-top: 1rem; border-top: 2px solid var(--border-blue); color: var(--success-color); font-weight: 600;">
                🌻🦋 Thank you for reaching out! We'll get back to you within 24 hours to help create something beautiful together!
            </p>
        `;
        
        // Show the result container
        contactResult.classList.add('show');
        
        // Scroll to result
        contactResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// ===========================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Only prevent default if it's not just "#"
        if (href !== '#') {
            e.preventDefault();
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===========================
// INPUT REAL-TIME FEEDBACK
// ===========================
const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea');

formInputs.forEach(input => {
    input.addEventListener('input', function() {
        // Clear error message when user starts typing
        const fieldName = this.id;
        const errorElement = document.getElementById(fieldName + 'Error');
        
        if (errorElement && errorElement.textContent !== '') {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
        }
    });
    
    // Add focus effect
    input.addEventListener('focus', function() {
        this.style.borderColor = 'var(--primary-pink)';
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.style.borderColor = 'var(--border-blue)';
        }
    });
});

// ===========================
// NAVBAR SCROLL EFFECT
// ===========================
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(244, 114, 182, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(96, 165, 250, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// ===========================
// FLOATING FLOWER ANIMATION
// ===========================
// Add subtle floating animation to service cards on hover
const serviceCards = document.querySelectorAll('.service-card, .collection-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});