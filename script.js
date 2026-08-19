const intro = document.getElementById("intro");
const site = document.getElementById("site");

document.body.classList.add("locked");

window.addEventListener("load", () => {
    setTimeout(() => {
        intro.classList.add("active");
    }, 500);

    setTimeout(() => {
        intro.classList.add("hide");
        site.classList.add("visible");
        document.body.classList.remove("locked");
    }, 5200);
});

const photoCards = document.querySelectorAll(".photo-card");

photoCards.forEach((card) => {
    card.addEventListener("click", () => {

        photoCards.forEach((item) => {
            item.classList.remove("active-card");
        });

        card.classList.add("active-card");

        const cardNumber = card.dataset.card;

        if (cardNumber === "1") {
            document.querySelector(".card-back").style.zIndex = "5";
            document.querySelector(".card-middle").style.zIndex = "2";
            document.querySelector(".card-front").style.zIndex = "1";

            document.querySelector(".card-back").style.transform =
                "translate(-50%,-50%) rotate(0deg) scale(1)";

            document.querySelector(".card-middle").style.transform =
                "translate(-35%,-48%) rotate(6deg) scale(.86)";

            document.querySelector(".card-front").style.transform =
                "translate(-46%,-50%) rotate(-6deg) scale(.92)";
        }

        if (cardNumber === "2") {
            document.querySelector(".card-back").style.zIndex = "1";
            document.querySelector(".card-middle").style.zIndex = "5";
            document.querySelector(".card-front").style.zIndex = "2";

            document.querySelector(".card-back").style.transform =
                "translate(-35%,-48%) rotate(-6deg) scale(.86)";

            document.querySelector(".card-middle").style.transform =
                "translate(-50%,-50%) rotate(0deg) scale(1)";

            document.querySelector(".card-front").style.transform =
                "translate(-43%,-50%) rotate(6deg) scale(.92)";
        }

        if (cardNumber === "3") {
            document.querySelector(".card-back").style.zIndex = "1";
            document.querySelector(".card-middle").style.zIndex = "2";
            document.querySelector(".card-front").style.zIndex = "5";

            document.querySelector(".card-back").style.transform =
                "translate(-35%,-48%) rotate(-8deg) scale(.86)";

            document.querySelector(".card-middle").style.transform =
                "translate(-46%,-50%) rotate(6deg) scale(.92)";

            document.querySelector(".card-front").style.transform =
                "translate(-50%,-50%) rotate(0deg) scale(1)";
        }
    });
});

const revealElements = document.querySelectorAll(
    ".section-heading, .about-grid, .skill-card, .project, .final-name"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {
    observer.observe(element);
});

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 200;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach((link) => {

        link.style.color = "#ddd";

        if (link.getAttribute("href") === `#${current}`) {
            link.style.color = "#2876c9";
        }

    });
});