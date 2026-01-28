let currentSlide = 0;
const deck = document.querySelector(".deck");
const totalSlides = document.querySelectorAll(".slide").length;

function updateSlide() {
    deck.style.transform = `translateX(-${currentSlide * 100}vw)`;
}

function next() {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        updateSlide();
    }
}

function prev() {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlide();
    }
}

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
});