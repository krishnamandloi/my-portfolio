// ======================================
// TYPING ANIMATION
// ======================================

const typingText = document.querySelector(".typing-text");

const roles = [
    "Cyber Security Student",
    "Python Developer",
    "Programmer",
    "Tech Enthusiast",
    "Future Security Engineer"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typingText.textContent = currentRole.substring(0, characterIndex + 1);
        characterIndex++;

        if (characterIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typingText.textContent = currentRole.substring(0, characterIndex - 1);
        characterIndex--;

        if (characterIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }

    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();


// ======================================
// MOBILE MENU
// ======================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("show");

        const icon = menuBtn.querySelector("i");

        if (icon) {
            if (navLinks.classList.contains("show")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        }

    });

}


// Close menu when link clicked

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        if (navLinks) {
            navLinks.classList.remove("show");
        }

        const icon = menuBtn?.querySelector("i");

        if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }

    });

});


// ======================================
// ACTIVE NAVIGATION
// ======================================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// ======================================
// CURRENT YEAR
// ======================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// ======================================
// SCROLL REVEAL ANIMATION
// ======================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".section-heading, .skill-card, .project-card, .stat-card, .education-card, .contact-card"
).forEach(element => {

    element.classList.add("reveal");
    observer.observe(element);

});


// ======================================
// CURSOR GLOW
// ======================================

document.addEventListener("mousemove", (event) => {

    document.documentElement.style.setProperty("--mouse-x", event.clientX + "px");
    document.documentElement.style.setProperty("--mouse-y", event.clientY + "px");

});


// ======================================
// CONTACT POPUP
// ======================================

const openBtn = document.getElementById("openContactForm");
const closeBtn = document.getElementById("closeContactForm");
const modal = document.getElementById("contactModal");
const overlay = document.getElementById("contactOverlay");

function openModal() {

    if (modal) {
        modal.style.display = "flex";
        document.body.style.overflow = "hidden";
    }

}

function closeModal() {

    if (modal) {
        modal.style.display = "none";
        document.body.style.overflow = "";
    }

}

if (openBtn) {
    openBtn.addEventListener("click", openModal);
}

if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
}

if (overlay) {
    overlay.addEventListener("click", closeModal);
}

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeModal();
    }

});


// ======================================
// EMAILJS CONTACT FORM
// ======================================

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const sendButton = contactForm.querySelector('button[type="submit"]');

        if (sendButton) {
            sendButton.disabled = true;
            sendButton.textContent = "Sending Message...";
        }

        if (formStatus) {
            formStatus.textContent = "Sending your message...";
        }

        try {

            if (typeof emailjs === "undefined") {
                throw new Error("EmailJS library is not loaded.");
            }

            const formData = {
                name: document.getElementById("contactName").value,
                email: document.getElementById("contactEmail").value,
                subject: document.getElementById("contactSubject").value,
                message: document.getElementById("contactMessage").value
            };

            const response = await emailjs.send(
                "service_5adifah",
                "template_96gkkat",
                formData
            );

            console.log("EmailJS Success:", response);

            if (formStatus) {
                formStatus.textContent = "Message sent successfully! 🎉";
            }

            contactForm.reset();

        } catch (error) {

            console.error("CONTACT FORM ERROR:", error);

            if (formStatus) {
                formStatus.textContent = "Error sending message. Please try again.";
            }

        } finally {

            if (sendButton) {
                sendButton.disabled = false;
                sendButton.textContent = "Send Message ↗";
            }

        }

    });

}