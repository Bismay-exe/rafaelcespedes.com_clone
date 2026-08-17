// ================================
// Portfolio Clone
// ================================

document.addEventListener("DOMContentLoaded", () => {

    // ================================
    // Bottom Filter
    // ================================

    const filters = document.querySelectorAll(".filter-bar button");

    filters.forEach(button => {

        button.addEventListener("click", () => {

            filters.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

        });

    });



    // ================================
    // Project Hover
    // ================================

    const projects = document.querySelectorAll(".project");

    projects.forEach(project => {

        project.addEventListener("mouseenter", () => {

            projects.forEach(item =>
                item.classList.remove("hover")
            );

            project.classList.add("hover");

        });

    });



    // ================================
    // Reveal Animation
    // ================================

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },

        {
            threshold: 0.1
        }

    );



    document.querySelectorAll(".section").forEach(section => {

        section.classList.add("hidden");

        observer.observe(section);

    });




    // ================================
    // Smooth Scroll
    // ================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });

});




// ======================================
// Hero Parallax
// ======================================

const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    const y = window.scrollY;

    hero.style.transform = `translateY(${y * 0.08}px)`;

});




// ======================================
// Footer Date
// ======================================

const dateElement = document.querySelector(
    ".footer-left p:last-child"
);

if (dateElement) {

    const now = new Date();

    dateElement.textContent =
        now.toLocaleDateString("en-US", {

            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"

        });

}