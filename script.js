
document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       ACTIVE NAVIGATION ON SCROLL
    ========================= */

    const navLinks = document.querySelectorAll(".nav-links a");
    const header = document.querySelector(".header");

    const sections = document.querySelectorAll(
        "#home, #about, #skills, #projects, #challenges, #experience, #organization, #achievements, #contact"
    );

    function updateActiveTab() {
        if (!header || !sections.length) return;

        const headerHeight = header.offsetHeight;
        const scrollPosition = window.scrollY + headerHeight + 100;

        let currentSection = sections[0].id;

        sections.forEach(section => {
            if (section.offsetTop <= scrollPosition) {
                currentSection = section.id;
            }
        });

        navLinks.forEach(link => {
            const isActive =
                link.getAttribute("href") === `#${currentSection}`;

            link.classList.toggle("active", isActive);
        });
    }

    window.addEventListener("scroll", updateActiveTab, {
        passive: true
    });

    window.addEventListener("resize", updateActiveTab);

    updateActiveTab();


    /* =========================
       MOBILE NAVIGATION
    ========================= */

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-links");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        // Close menu after selecting a navigation link
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

        // Close menu when clicking outside
        document.addEventListener("click", event => {
            if (
                !menuToggle.contains(event.target) &&
                !navMenu.contains(event.target)
            ) {
                navMenu.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }



/* =========================
   SKILL CATEGORY FILTERS + VIEW MORE
========================= */

const skillFilters = document.querySelectorAll(".skill-filter");
const skillCards = document.querySelectorAll(".skill-grid .skill");
const toggleSkills = document.getElementById("toggleSkills");
const skillsSection = document.getElementById("skills");

let activeSkillFilter = "all";
let skillsExpanded = false;

function updateSkills() {

    skillCards.forEach(card => {

        const category = card.dataset.category;
        const isExtraSkill = card.classList.contains("skill-hidden");

        const matchesCategory =
            activeSkillFilter === "all" ||
            category === activeSkillFilter;

        const shouldShow =
            matchesCategory &&
            (
                activeSkillFilter !== "all" ||
                skillsExpanded ||
                !isExtraSkill
            );

        card.hidden = !shouldShow;

    });

    // Show all matching skills when a category is selected
    // or when View More is expanded.
    if (skillsSection) {
        skillsSection.classList.toggle(
            "show-all",
            activeSkillFilter !== "all" || skillsExpanded
        );
    }

    // View More is only available under All Skills.
    if (toggleSkills) {

        toggleSkills.hidden = activeSkillFilter !== "all";

        toggleSkills.textContent = skillsExpanded
            ? "View Less ↑"
            : "View More →";

        toggleSkills.setAttribute(
            "aria-expanded",
            String(skillsExpanded)
        );
    }
}

// Category filter buttons
skillFilters.forEach(button => {

    button.addEventListener("click", () => {

        activeSkillFilter = button.dataset.filter;

        // Reset expansion when changing categories
        skillsExpanded = false;

        skillFilters.forEach(filter => {
            filter.classList.toggle("active", filter === button);
        });

        updateSkills();

    });

});

// View More / View Less
if (toggleSkills) {

    toggleSkills.addEventListener("click", () => {

        skillsExpanded = !skillsExpanded;

        updateSkills();

    });

}

updateSkills();




    
/* =========================
   PROJECT FILTERS + VIEW MORE
========================= */

const projectsButton = document.getElementById("toggleProjects");
const projectFilters = document.querySelectorAll(".project-filter");
const projectCards = document.querySelectorAll(".project-card");
const projectStatus = document.getElementById("projectSearchStatus");

let activeProjectFilter = "all";
let projectsExpanded = false;

function updateProjects() {
    let visibleCount = 0;

    projectCards.forEach(card => {
        const category = card.dataset.category;
        const isExtraProject = card.hasAttribute("project-hidden");

        // Show every matching project when a category is selected.
        // For All Projects, preserve the original View More behavior.
        const matchesCategory =
            activeProjectFilter === "all" ||
            category === activeProjectFilter;

        const shouldShow =
            matchesCategory &&
            (activeProjectFilter !== "all" ||
             projectsExpanded ||
             !isExtraProject);

        card.hidden = !shouldShow;

        if (shouldShow) {
            visibleCount++;
        }
    });

    // Update View More button
    if (projectsButton) {
        const showViewMore = activeProjectFilter === "all";

        projectsButton.hidden = !showViewMore;

        projectsButton.textContent = projectsExpanded
            ? "View Less ↑"
            : "View More →";
    }

    // Update result message
    if (projectStatus) {
        projectStatus.textContent =
            `Showing ${visibleCount} project${visibleCount !== 1 ? "s" : ""}.`;
    }
}

// Category filter buttons
projectFilters.forEach(button => {
    button.addEventListener("click", () => {
        activeProjectFilter = button.dataset.filter;

        projectFilters.forEach(filter => {
            filter.classList.toggle("active", filter === button);
        });

        updateProjects();
    });
});

// View More / View Less
if (projectsButton) {
    projectsButton.addEventListener("click", () => {
        projectsExpanded = !projectsExpanded;
        updateProjects();
    });
}

// Initial display
updateProjects();


    // =========================
    // VIEW MORE - ACHIEVEMENTS
    // =========================    
    const achievementsButton = document.getElementById("toggleAchievements");

    const extraAchievements = document.querySelectorAll(
        ".achievement-card.achievement-hidden"
    );

    extraAchievements.forEach(card => {
        card.hidden = true;
    });

    if (achievementsButton) {
        achievementsButton.dataset.expanded = "false";

        achievementsButton.addEventListener("click", () => {
            const isExpanded =
                achievementsButton.dataset.expanded !== "true";

            extraAchievements.forEach(card => {
                card.hidden = !isExpanded;
            });

            achievementsButton.dataset.expanded = String(isExpanded);

            achievementsButton.textContent = isExpanded
                ? "View Less ↑"
                : "View More →";
        });
    }



    /* =========================
       CONTACT FORM
    ========================= */

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", event => {
            event.preventDefault();

            const name = document
                .getElementById("contactName")
                .value.trim();

            const email = document
                .getElementById("contactEmail")
                .value.trim();

            const subject = document
                .getElementById("contactSubject")
                .value.trim();

            const message = document
                .getElementById("contactMessage")
                .value.trim();

            const recipient = "nakthar@udmercy.edu";

            const emailSubject = encodeURIComponent(subject);

            const emailBody = encodeURIComponent(
                `Hello Nasrin,\n\n${message}\n\nBest regards,\n${name}\n${email}`
            );

            window.location.href =
                `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;
        });
    }

});


document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       FOOTER YEAR
    ===================================== */

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    
/* =====================================
   ONE-TIME SCROLL REVEAL ANIMATIONS
===================================== */

const revealSelectors = [
    ".exploring-tags",
    ".about-description",
    ".stat-card",
    ".section-heading",
    ".section-title",
    ".skill:not(.skill-hidden)",
    ".project-card:not([project-hidden])",
    ".challenge-card",
    ".timeline-item",
    ".heading.reveal",
    ".organization-card",
    ".achievement-card",
    ".contact-heading",
    ".contact-info",
    ".contact-form"
];

const revealElements = document.querySelectorAll(
    revealSelectors.join(", ")
);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach(element => {
        element.classList.add("is-visible");
    });
} else {
    const revealObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");

                    // Stop observing after the first appearance.
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.08,
            rootMargin: "0px 0px -20px 0px"
        }
    );

    revealElements.forEach(element => {
        element.classList.add("reveal-on-scroll");
        revealObserver.observe(element);
    });
}


    /* =====================================
       ENGINEERING CHALLENGES
       EXPAND / COLLAPSE DETAILS
    ===================================== */

    const challengeCards = document.querySelectorAll(".challenge-card");

    challengeCards.forEach(card => {
        const details = card.querySelectorAll(".challenge-part");

        if (!details.length) return;

        const toggleButton = document.createElement("button");

        toggleButton.type = "button";
        toggleButton.className = "challenge-toggle";
        toggleButton.textContent = "Hide Details −";
        toggleButton.setAttribute("aria-expanded", "true");

        // Insert the button before the challenge details
        details[0].before(toggleButton);

        toggleButton.addEventListener("click", () => {
            const isExpanded =
                toggleButton.getAttribute("aria-expanded") === "true";

            details.forEach(detail => {
                detail.hidden = isExpanded;
            });

            toggleButton.setAttribute(
                "aria-expanded",
                String(!isExpanded)
            );

            toggleButton.textContent = isExpanded
                ? "Show Details +"
                : "Hide Details −";
        });
    });

});


document.addEventListener("DOMContentLoaded", () => {
    const customizer = document.querySelector("#pizzaCustomizer");

    if (!customizer) return;

    const toppings = customizer.querySelector(".interactive-toppings");
    const label = customizer.querySelector(".pizza-type-label");
    const buttons = customizer.querySelectorAll("[data-pizza]");

    const pizzaTypes = {
        pepperoni: "PEPPERONI",
        veggie: "VEGGIE",
        cheese: "CHEESE",
        supreme: "SUPREME"
    };

    function changePizza(type) {
        if (!pizzaTypes[type]) return;

        toppings.className = `interactive-toppings ${type}`;
        toppings.innerHTML = `
            <i></i><i></i><i></i><i></i><i></i>
        `;

        label.textContent = pizzaTypes[type];
        customizer.dataset.type = type;

        buttons.forEach(button => {
            const selected = button.dataset.pizza === type;
            button.classList.toggle("active", selected);
            button.setAttribute("aria-pressed", selected);
        });
    }

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            changePizza(button.dataset.pizza);
        });
    });

    changePizza("pepperoni");
});



document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".weather-art").forEach(weather => {
        const temperature = weather.querySelector(".weather-temperature");
        const condition = weather.querySelector(".weather-condition");

        const forecasts = [
            { temp: "28°", label: "SUNNY" },
            { temp: "22°", label: "CLOUDY" },
            { temp: "17°", label: "RAINY" },
            { temp: "-2°", label: "SNOWY" }
        ];

        let index = 0;

        setInterval(() => {
            index = (index + 1) % forecasts.length;

            temperature.textContent = forecasts[index].temp;
            condition.textContent = forecasts[index].label;
        }, 3000);
    });
});
