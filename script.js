
// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// =====================================
// AUTOMATIC FOOTER YEAR
// =====================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// =====================================
// CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
// =====================================

document.addEventListener("click", function (event) {

    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    }

});


// =====================================
// PROJECT IMAGE CAROUSEL
// =====================================

const projectCarousel = document.querySelector(".project-carousel");

if (projectCarousel) {

    const slides = projectCarousel.querySelectorAll(".project-slide");
    const dots = projectCarousel.querySelectorAll(".carousel-dot");

    const previousButton = projectCarousel.querySelector(".carousel-prev");
    const nextButton = projectCarousel.querySelector(".carousel-next");

    const currentSlideDisplay = document.getElementById("currentSlide");
    const totalSlidesDisplay = document.getElementById("totalSlides");

    let currentIndex = 0;

    totalSlidesDisplay.textContent = String(slides.length).padStart(2, "0");


    function showSlide(index) {

        currentIndex = (index + slides.length) % slides.length;

        slides.forEach(function(slide, i) {
            slide.classList.toggle("active", i === currentIndex);
        });

        dots.forEach(function(dot, i) {
            dot.classList.toggle("active", i === currentIndex);
        });

        currentSlideDisplay.textContent =
            String(currentIndex + 1).padStart(2, "0");

    }


    // Previous image
    previousButton.addEventListener("click", function() {
        showSlide(currentIndex - 1);
    });


    // Next image
    nextButton.addEventListener("click", function() {
        showSlide(currentIndex + 1);
    });


    // Direct image selection using dots
    dots.forEach(function(dot, index) {

        dot.addEventListener("click", function() {
            showSlide(index);
        });

    });


    // Keyboard navigation
    projectCarousel.addEventListener("keydown", function(event) {

        if (event.key === "ArrowLeft") {
            showSlide(currentIndex - 1);
        }

        if (event.key === "ArrowRight") {
            showSlide(currentIndex + 1);
        }

    });

}
