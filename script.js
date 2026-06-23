/**
 * Stackly - Core Application Script (2026)
 */

document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
    // 1. SAFE PAGE TRANSITION SYSTEM
    // ==========================================
    const loader = document.getElementById("page-transition");
    
    if (loader) {
        window.addEventListener("load", () => {
            loader.classList.add("fade-out"); 
            setTimeout(() => {
                loader.style.display = "none";
            }, 600); 
        });
    }

    // ==========================================
    // 2. MOBILE RESPONSIVE NAVIGATION
    // ==========================================
    const mobileMenuToggle = document.getElementById("mobile-menu");
    const navMenu = document.getElementById("nav-menu");

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            
            // Optional: Toggle icon between bars and close X if using FontAwesome
            const icon = mobileMenuToggle.querySelector("i");
            if (icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-times");
            }
        });
    }

    // ==========================================
    // 3. CONTACT FORM VALIDATION ENGINE
    // ==========================================
    const form = document.getElementById("contactForm");
    
    if (form) {
        const firstName = document.getElementById("firstName"); // Functions as Full Name
        const email = document.getElementById("email");
        const subject = document.getElementById("subject");
        const message = document.getElementById("message");
        const submitBtn = document.getElementById("submitBtn");

        function showError(input, msg) {
            const field = input.parentElement;
            const error = field.querySelector(".error");
            if (error) error.innerText = msg;
            input.classList.add("error-border");
        }

        function clearError(input) {
            const field = input.parentElement;
            const error = field.querySelector(".error");
            if (error) error.innerText = "";
            input.classList.remove("error-border");
        }

        // Strict validation logic requiring absolute match with @gmail.com domain
        function validEmail(value) {
            const pattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
            return pattern.test(value.trim().toLowerCase());
        }

        // Real-time evaluation loop to dynamically lock or unlock submit interface
        function checkFormValidity() {
            let isValid = true;

            if (!firstName || firstName.value.trim() === "") isValid = false;
            if (!email || email.value.trim() === "" || !validEmail(email.value)) isValid = false;
            if (!subject || subject.value === "") isValid = false;
            if (!message || message.value.trim() === "") isValid = false;

            if (submitBtn) {
                if (isValid) {
                    submitBtn.removeAttribute("disabled");
                } else {
                    submitBtn.setAttribute("disabled", "true");
                }
            }
        }

        // Enforce alphabet layout constraints on Full Name inputs
        if (firstName) {
            firstName.addEventListener("input", function() {
                let startCursor = this.selectionStart;
                let originalLength = this.value.length;
                
                // Drop any characters that are not alphabetic letters or white spaces
                this.value = this.value.replace(/[^a-zA-Z\s]/g, "");
                
                let modificationOffset = originalLength - this.value.length;
                this.setSelectionRange(startCursor - modificationOffset, startCursor - modificationOffset);
                
                clearError(firstName);
                checkFormValidity();
            });
        }

        // Set up generic live feedback tracking inputs
        const trackableInputs = [email, message];
        trackableInputs.forEach(input => {
            if (input) {
                input.addEventListener("input", () => {
                    clearError(input);
                    checkFormValidity();
                });
            }
        });

        if (subject) {
            subject.addEventListener("change", () => {
                clearError(subject);
                checkFormValidity();
            });
        }

        // Final contextual authorization block validation pass during submit
        form.addEventListener("submit", function(e) {
            e.preventDefault();
            let isFinalValid = true;

            if (firstName && firstName.value.trim() === "") {
                showError(firstName, "Name is required");
                isFinalValid = false;
            }

            if (email && email.value.trim() === "") {
                showError(email, "Email is required");
                isFinalValid = false;
            } else if (email && !validEmail(email.value)) {
                showError(email, "Email must end strictly with @gmail.com");
                isFinalValid = false;
            }

            if (subject && subject.value === "") {
                showError(subject, "Please select a subject option");
                isFinalValid = false;
            }

            if (message && message.value.trim() === "") {
                showError(message, "Message content cannot be left empty");
                isFinalValid = false;
            }

            if (isFinalValid) {
                window.location.href = "404.html";
            }
        });

        // Initialize state verification routine on initial container load pass
        checkFormValidity();
    }

    // ==========================================
    // 4. FOOTER INTERACTIVE DIRECTS
    // ==========================================
    const footerMap = document.getElementById("footerMap");
    const footerPhone = document.getElementById("footerPhone");
    const footerEmail = document.getElementById("footerEmail");

    if (footerMap) {
        footerMap.addEventListener("click", () => {
            const mapsUrl = "https://maps.google.com/?q=MMR+Complex,+Chinna+Thirupathi,+near+Chinna+Muniyappan+Kovil,+Salem,+Tamil+Nadu+636008";
            window.open(mapsUrl, "_blank", "noopener,noreferrer");
        });
    }

    if (footerPhone) {
        footerPhone.addEventListener("click", () => {
            window.location.href = "tel:+919876543210";
        });
    }

    if (footerEmail) {
        footerEmail.addEventListener("click", () => {
            window.location.href = "mailto:hello@stackly.com";
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuToggle = document.getElementById('mobile-menu');
    const navMenuElement = document.getElementById('nav-menu');
    const menuIcon = document.getElementById('menu-icon');

    // Fire drawer transition toggles on click
    mobileMenuToggle.addEventListener('click', () => {
        navMenuElement.classList.toggle('is-active');
        
        // Morph the Font Awesome icon between bars and close X marks seamlessly
        if (navMenuElement.classList.contains('is-active')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-times');
        } else {
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        }
    });

    // Close mobile overlay instantly if user selects an anchor tracking link path
    document.querySelectorAll('.nav-link').forEach(anchorLink => {
        anchorLink.addEventListener('click', () => {
            navMenuElement.classList.remove('is-active');
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        });
    });
});

