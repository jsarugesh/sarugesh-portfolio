// ========================================
// SARUGESH INTERACTIVE PORTFOLIO
// The animated GIF runs on its own; no mouth-overlay script is needed.
// ========================================


// ========================================
// CONTACT FORM
// ========================================


// ========================================

const contactForm =
    document.getElementById("contactForm");


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        async (event) => {

            event.preventDefault();


            const name =
                document
                    .getElementById("name")
                    .value
                    .trim();


            const email =
                document
                    .getElementById("email")
                    .value
                    .trim();


            const message =
                document
                    .getElementById("message")
                    .value
                    .trim();


            if (
                !name ||
                !email ||
                !message
            ) {

                alert(
                    "Please fill in all the fields."
                );

                return;

            }


            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (
                !emailPattern.test(email)
            ) {

                alert(
                    "Please enter a valid email address."
                );

                return;

            }


            const submitButton =
                contactForm.querySelector(
                    ".contact-submit"
                );


            submitButton.disabled = true;

            submitButton.textContent =
                "Sending...";


            try {

                const response =
                    await fetch(
                        contactForm.action,
                        {
                            method: "POST",

                            body:
                                new FormData(
                                    contactForm
                                ),

                            headers: {
                                "Accept":
                                    "application/json"
                            }
                        }
                    );


                if (response.ok) {

                    alert(
                        "Thank you, " +
                        name +
                        "! Your message has been sent successfully."
                    );

                    contactForm.reset();

                } else {

                    alert(
                        "Sorry, your message could not be sent. Please try again."
                    );

                }

            } catch (error) {

                console.error(
                    "Form submission error:",
                    error
                );

                alert(
                    "Something went wrong. Please try again."
                );

            }


            submitButton.disabled = false;

            submitButton.textContent =
                "Send Message";

        }
    );


}
// ========================================
// HOME - TYPING ROLE ANIMATION
// ========================================

const typingText = document.getElementById("typingText");

const roles = [
    "Computer Science Engineering Student",
    "Software Developer",
    "Cybersecurity Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeRole() {

    if (!typingText) return;

    const currentRole = roles[roleIndex];

    if (!isDeleting) {

        typingText.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {

            isDeleting = true;

            setTimeout(typeRole, 1800);

            return;
        }

    } else {

        typingText.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            isDeleting = false;

            roleIndex++;

            if (roleIndex >= roles.length) {
                roleIndex = 0;
            }
        }
    }

    const speed = isDeleting ? 50 : 90;

    setTimeout(typeRole, speed);
}

typeRole();
// ========================================
// SCROLL REVEAL ANIMATION
// ========================================

const revealElements = document.querySelectorAll(
    "#about, #skills, #education, #certifications, #projects, #resume, #contact"
);

const revealObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});
// =============================
// PROJECT DETAILS POPUP
// =============================

document.addEventListener("DOMContentLoaded", () => {

    const projectModal = document.getElementById("projectModal");
    const projectModalClose = document.getElementById("projectModalClose");

    const modalProjectTitle =
        document.getElementById("modalProjectTitle");

    const modalProjectDescription =
        document.getElementById("modalProjectDescription");

    const modalProjectTech =
        document.getElementById("modalProjectTech");

    const modalProjectRole =
        document.getElementById("modalProjectRole");


    const projectDetails = {

        health: {
            title: "Health Monitoring System",

            description:
                "An IoT-based health monitoring system designed to track patient health parameters and display the collected information. The project uses ultrasonic, temperature and SpO2 sensors, along with buzzers, and maintains patient records using MongoDB.",

            technologies: [
                "IoT",
                "Java",
                "MongoDB",
                "HTML",
                "JavaScript"
            ],

            role:
                "Project Demonstration & Presentation"
        },


        cybersecurity: {
            title: "Cybersecurity Website",

            description:
                "An interactive cybersecurity website developed using modern web technologies to present cybersecurity-related information through an engaging web interface.",

            technologies: [
                "HTML",
                "CSS",
                "JavaScript"
            ],

            role:
                "Full Website Development"
        },


        ids: {
            title: "Intrusion Detection System",

            description:
                "A final-year cybersecurity project focused on an Intrusion Detection System. My contribution focuses on developing the backend services and implementing the interactive dashboard.",

            technologies: [
                "Java",
                "Spring Boot",
                "REST API",
                "Backend",
                "Dashboard",
                "Cybersecurity"
            ],

            role:
                "Backend & Dashboard Development"
        }

    };


    const detailButtons =
        document.querySelectorAll(".details-btn");


    detailButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const projectKey =
                button.dataset.project;

            const project =
                projectDetails[projectKey];

            if (!project) return;


            modalProjectTitle.textContent =
                project.title;

            modalProjectDescription.textContent =
                project.description;

            modalProjectRole.textContent =
                project.role;


            modalProjectTech.innerHTML = "";


            project.technologies.forEach((technology) => {

                const techTag =
                    document.createElement("span");

                techTag.textContent =
                    technology;

                modalProjectTech.appendChild(
                    techTag
                );

            });


            projectModal.classList.add("active");

        });

    });


    projectModalClose.addEventListener(
        "click",
        () => {

            projectModal.classList.remove("active");

        }
    );


    projectModal.addEventListener(
        "click",
        (event) => {

            if (event.target === projectModal) {

                projectModal.classList.remove(
                    "active"
                );

            }

        }
    );

});
// =============================
// ACTIVE NAVBAR LINK
// =============================

const sections = document.querySelectorAll(
    "#home, #about, #skills, #education, #certifications, #projects, #resume, #contact"
);

const navLinks = document.querySelectorAll(
    ".nav-links a"
);

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });


    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {
            link.classList.add("active");
        }

    });

});
// =============================
// BACK TO TOP BUTTON
// =============================

document.addEventListener("DOMContentLoaded", () => {

    const backToTop =
        document.getElementById("backToTop");

    if (!backToTop) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});
// =============================
// MOBILE MENU
// =============================

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle =
        document.getElementById("menuToggle");

    const navLinks =
        document.querySelector(".nav-links");

    if (!menuToggle || !navLinks) return;


    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });


    navLinks.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

        });

    });

});
/* ============================= */
/* COPY EMAIL */
/* ============================= */

document.addEventListener("DOMContentLoaded", () => {

    const copyEmailBtn =
        document.getElementById("copyEmailBtn");

    if (!copyEmailBtn) return;

    copyEmailBtn.addEventListener("click", async () => {

        const email = "jsarugesh@gmail.com";

        try {

            await navigator.clipboard.writeText(email);

            copyEmailBtn.textContent =
                "✓ Email Copied!";

            setTimeout(() => {
                copyEmailBtn.textContent =
                    "📋 Copy Email";
            }, 2000);

        } catch (error) {

            console.error(
                "Failed to copy email:",
                error
            );

        }

    });

});
// AUDIO AND VIDEO SYNCHRONIZATION

const talkButton = document.getElementById("talkButton");
const introAudio = document.getElementById("introAudio");
const portfolioVideo = document.getElementById("portfolioVideo");

if (talkButton && introAudio && portfolioVideo) {

    // Start both together
    talkButton.addEventListener("click", async () => {

        if (introAudio.paused) {
            try {
                introAudio.currentTime = 0;
                portfolioVideo.currentTime = 0;

                await portfolioVideo.play();
                await introAudio.play();

                talkButton.textContent = "⏸ Pause Voice";

            } catch (error) {
                introAudio.pause();
                portfolioVideo.pause();

                talkButton.textContent = "🔊 Talk to Me";
                console.error("Playback error:", error);
            }

        } else {
            introAudio.pause();
            portfolioVideo.pause();

            talkButton.textContent = "🔊 Talk to Me";
        }
    });

    // Stop video when audio ends
    introAudio.addEventListener("ended", () => {
        portfolioVideo.pause();
        portfolioVideo.currentTime = 0;

        talkButton.textContent = "🔊 Talk to Me";
    });
}