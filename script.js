alert("Connected!");
const slides = document.getElementById("slides");
const images = slides.querySelectorAll("img");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const dotsContainer = document.getElementById("dots");

let index = 0;
let total = images.length;

// Create dots dynamically
images.forEach((_, i) => {
    let dot = document.createElement("span");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");

    dot.addEventListener("click", () => {
        index = i;
        updateSlider();
    });

    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

// Update slider position
function updateSlider() {
    slides.style.transform = `translateX(-${index * 100}%)`;

    dots.forEach(dot => dot.classList.remove("active"));
    dots[index].classList.add("active");
}

// Next
next.addEventListener("click", () => {
    index = (index + 1) % total;
    updateSlider();
});

// Prev
prev.addEventListener("click", () => {
    index = (index - 1 + total) % total;
    updateSlider();
});

// Auto Play
let autoSlide = setInterval(() => {
    index = (index + 1) % total;
    updateSlider();
}, 3000);

// Pause on hover
document.querySelector(".slider").addEventListener("mouseenter", () => {
    clearInterval(autoSlide);
});

document.querySelector(".slider").addEventListener("mouseleave", () => {
    autoSlide = setInterval(() => {
        index = (index + 1) % total;
        updateSlider();
    }, 3000);
});