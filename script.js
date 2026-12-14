

const heroGrid = document.getElementById("heroGrid");
const movieGrid = document.getElementById("movieGrid");
const movieFilters = document.getElementById("movieFilters");
const contactForm = document.getElementById("contactForm");



heroGrid.addEventListener("click", function(event) {

    const button = event.target.closest('[data-action="favorite"]');

    if (button && heroGrid.contains(button)) {

        button.classList.toggle("liked");

        const icon = button.querySelector("i");

        if (button.classList.contains("liked")) {
            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");
            button.innerHTML = '<i class="fa-solid fa-heart"></i> Added';
        } else {
            button.innerHTML = '<i class="fa-regular fa-heart"></i> Favourite';
        }

    }

});


movieFilters.addEventListener("click", function(event) {

    const button = event.target.closest(".filter-btn");

    if (button && movieFilters.contains(button)) {

        const category = button.dataset.category;

        const buttons = movieFilters.querySelectorAll(".filter-btn");

        buttons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const movies = movieGrid.querySelectorAll(".movie-card");

        movies.forEach(function(movie) {

            if (category === "all" ||
                movie.dataset.category === category) {

                movie.classList.remove("hidden");

            } else {

                movie.classList.add("hidden");

            }

        });

    }

});




contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {

        document.getElementById("formMessage").textContent =
            "Please fill all the fields.";

    } else {

        document.getElementById("formMessage").textContent =
            "Thank you " + name + "! Your message has been received.";

        contactForm.reset();

    }

});


const slides = document.querySelectorAll("#heroCarousel .carousel-slide");
const indicators = document.querySelectorAll("#carouselIndicators .indicator");
const prevSlideBtn = document.getElementById("prevSlide");
const nextSlideBtn = document.getElementById("nextSlide");
let currentSlide = 0;

function showSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentSlide);
    });

    indicators.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
    });
}

if (prevSlideBtn && nextSlideBtn) {
    prevSlideBtn.addEventListener("click", () => showSlide(currentSlide - 1));
    nextSlideBtn.addEventListener("click", () => showSlide(currentSlide + 1));
}

const carouselIndicators = document.getElementById("carouselIndicators");
if (carouselIndicators) {
    carouselIndicators.addEventListener("click", function(event) {
        const dot = event.target.closest(".indicator");
        if (dot) {
            showSlide(Number(dot.dataset.slide));
        }
    });
}

setInterval(() => showSlide(currentSlide + 1), 5000);


if (typeof Swiper !== "undefined") {
    new Swiper(".aboutSwiper", {
        effect: "cards",
        grabCursor: true,
        initialSlide: 1,
        speed: 500,
        loop: true,
        rotate: true,
        mousewheel: {
            invert: false
        }
    });
}


const aboutSection = document.getElementById("about");

if (aboutSection) {
    aboutSection.addEventListener("click", function(event) {
        const button = event.target.closest(".color-btn");

        if (button && aboutSection.contains(button)) {
            const bgColor = button.dataset.color;
            const accentColor = button.dataset.accent;

            aboutSection.style.backgroundColor = bgColor;
            aboutSection.style.setProperty("--about-accent", accentColor);

            const allColorBtns = aboutSection.querySelectorAll(".color-btn");
            allColorBtns.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");
        }
    });
}
