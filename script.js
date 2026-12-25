
// ==================================
// 1. MOBILE NAVIGATION
// ==================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});


// Close menu after selecting a section

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation");

    });

});


// ==================================
// 2. TYPING ANIMATION
// ==================================

const typingElement = document.getElementById("typing");

const roles = [
    "an IT Student",
    "a Programmer",
    "a Tech Enthusiast",
    "a Web Developer",
    "a Cybersecurity Learner"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typingAnimation() {

    const currentRole = roles[roleIndex];

    if (deleting) {

        characterIndex--;

    } else {

        characterIndex++;

    }

    typingElement.textContent =
        currentRole.substring(0, characterIndex);

    let delay = deleting ? 45 : 95;

    if (!deleting &&
        characterIndex === currentRole.length) {

        deleting = true;
        delay = 1400;

    }

    else if (deleting && characterIndex === 0) {

        deleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        delay = 350;

    }

    setTimeout(typingAnimation, delay);

}

typingAnimation();


// ==================================
// 3. AUTOMATIC COPYRIGHT YEAR
// ==================================

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();

// CODING PROFILE ANIMATION

document.addEventListener("DOMContentLoaded", () => {

    const profileCards =
        document.querySelectorAll(".profile-card");

    if (!("IntersectionObserver" in window)) {
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    entry.target.classList.remove("reveal-hidden");

                    observer.unobserve(entry.target);
                }

            });
        },
        {
            threshold: 0.15
        }
    );

    profileCards.forEach((card) => {
        card.classList.add("reveal-hidden");
        observer.observe(card);
    });

});


