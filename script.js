const menuBtn = document.getElementById("menuBtn");
const dropdown = document.getElementById("dropdown");

menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("show");
});

document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target) && !menuBtn.contains(e.target)) {
        dropdown.classList.remove("show");
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        dropdown.classList.remove("show");
    }
});




const elements = document.querySelectorAll(
    ".section, .item, .fav-card, .quote-box"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show-element");
        }

    });

}, {
    threshold: 0.15
});

elements.forEach(el => {

    el.classList.add("hidden-element");

    observer.observe(el);

});


const profile = document.querySelector(".profile");

if(profile){

    profile.addEventListener("mouseenter", () => {

        profile.style.transform = "scale(1.05) rotate(2deg)";

    });

    profile.addEventListener("mouseleave", () => {

        profile.style.transform = "scale(1) rotate(0deg)";

    });

}



const cards = document.querySelectorAll(".item, .fav-card");

cards.forEach(card => {

    card.addEventListener("mousemove", () => {

        card.style.transform = "translateY(-6px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});