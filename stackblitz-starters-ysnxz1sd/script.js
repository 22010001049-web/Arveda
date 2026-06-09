const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("show");
});

/* =========================
HERO IMAGE SLIDER (FADE CAROUSEL)
========================= */

// Array of 5 high-quality placeholder images related to kids, studying, and education (using Unsplash source URLs)
const heroImages = [
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2000", // Kid reading book
    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2000", // School library books
    "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2000", // Kids studying with teacher
    "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=2000", // Student studying in university
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2000"  // Elementary kids classroom
];

// Alternatively, if using local images, you could reference them as:
// const localHeroImages = [
//     "images/hero img1.png",
//     "images/hero img2.png",
//     "images/hero img3.jpg",
//     "images/hero img4.png",
//     "images/hero img5.png"
// ];

const heroSlides = document.querySelectorAll(".hero-slider .slide");
const heroPrevBtn = document.getElementById("heroPrev");
const heroNextBtn = document.getElementById("heroNext");

let currentHeroIndex = 0;
let heroInterval;

// Auto-play interval setting in milliseconds
// CHANGE THIS TO 1000 FOR 1 SECOND FAST SLIDESHOW, OR 3000 FOR 3 SECONDS
const HERO_AUTO_PLAY_TIME = 3000; 

function showHeroSlide(index) {
    // Remove active class from all slides
    heroSlides.forEach(slide => {
        slide.classList.remove("active");
    });
    
    // Ensure index wraps around properly
    if (index >= heroSlides.length) {
        currentHeroIndex = 0;
    } else if (index < 0) {
        currentHeroIndex = heroSlides.length - 1;
    } else {
        currentHeroIndex = index;
    }
    
    // Add active class to current slide
    heroSlides[currentHeroIndex].classList.add("active");
}

function nextHeroSlide() {
    showHeroSlide(currentHeroIndex + 1);
}

function prevHeroSlide() {
    showHeroSlide(currentHeroIndex - 1);
}

// Function to start or reset the auto-play timer
function resetHeroTimer() {
    clearInterval(heroInterval);
    heroInterval = setInterval(nextHeroSlide, HERO_AUTO_PLAY_TIME);
}

// Event listeners for manual navigation buttons
if (heroPrevBtn && heroNextBtn && heroSlides.length > 0) {
    heroNextBtn.addEventListener("click", () => {
        nextHeroSlide();
        resetHeroTimer(); // Reset autoplay timer to prevent immediate skip glitch
    });

    heroPrevBtn.addEventListener("click", () => {
        prevHeroSlide();
        resetHeroTimer(); // Reset autoplay timer to prevent immediate skip glitch
    });
    
    // Initialize autoplay on page load
    resetHeroTimer();
}

/* =========================
COURSE SLIDER
========================= */

const slider = document.getElementById("coursesSlider");
const nextBtn = document.getElementById("courseNext");
const prevBtn = document.getElementById("coursePrev");

function getScrollAmount() {

    const card = slider.querySelector(".course-card");

    const gap = 30;

    return card.offsetWidth + gap;
}

nextBtn.addEventListener("click", () => {

    slider.scrollBy({
        left: getScrollAmount(),
        behavior: "smooth"
    });

});

prevBtn.addEventListener("click", () => {

    slider.scrollBy({
        left: -getScrollAmount(),
        behavior: "smooth"
    });

});

/* =========================
COUNTER ANIMATION
========================= */

const counters = document.querySelectorAll(".counter");

let started = false;

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting && !started){

            started = true;

            counters.forEach(counter => {

                const target = parseFloat(
                    counter.getAttribute("data-target")
                );

                const duration = 2000;
                const startTime = performance.now();

                function animateCounter(currentTime){

                    const elapsed =
                        currentTime - startTime;

                    const progress =
                        Math.min(elapsed / duration, 1);

                    const value =
                        target * progress;

                    if(target % 1 !== 0){

                        counter.textContent =
                            value.toFixed(1);

                    }else{

                        counter.textContent =
                            Math.floor(value)
                            .toLocaleString();

                    }

                    if(progress < 1){

                        requestAnimationFrame(
                            animateCounter
                        );

                    }else{

                        if(target % 1 !== 0){

                            counter.textContent =
                                target.toFixed(1);

                        }else{

                            counter.textContent =
                                target.toLocaleString();

                        }
                    }
                }

                requestAnimationFrame(
                    animateCounter
                );

            });
        }
    });

},{
    threshold:0.4
});

const statsSection = document.querySelector(".stats-section");
if (statsSection) {
    counterObserver.observe(statsSection);
}


const track = document.querySelector(".slider-track");
const cards = document.querySelectorAll(".tutor-card");

let currentIndex = 0;
let autoSlide;

function getVisibleCards() {

    if (window.innerWidth <= 768) {
        return 1;
    }

    if (window.innerWidth <= 992) {
        return 2;
    }

    return 4;
}

function slideCards() {

    const visibleCards = getVisibleCards();

    currentIndex++;

    if (currentIndex > cards.length - visibleCards) {
        currentIndex = 0;
    }

    const cardWidth =
        cards[0].offsetWidth + 25;

    track.style.transform =
        `translateX(-${currentIndex * cardWidth}px)`;
}

function startSlider() {
    autoSlide = setInterval(slideCards, 3000);
}

function stopSlider() {
    clearInterval(autoSlide);
}

track.addEventListener("mouseenter", stopSlider);
track.addEventListener("mouseleave", startSlider);

window.addEventListener("resize", () => {
    currentIndex = 0;
    track.style.transform = "translateX(0)";
});

startSlider();