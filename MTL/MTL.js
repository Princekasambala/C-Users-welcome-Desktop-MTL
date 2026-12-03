document.addEventListener("DOMContentLoaded", function () {
    const track = document.getElementById("offerTrack");
    const nextBtn = document.getElementById("nextBtn");
    const prevBtn = document.getElementById("prevBtn");
    const dotsContainer = document.getElementById("offerDots");

    if (!track || !nextBtn || !prevBtn || !dotsContainer) {
        console.error("Offers carousel: required HTML elements were not found.");
        return;
    }

    let currentIndex = 0;

    function cards() {
        return Array.from(track.querySelectorAll(".offer-slide"));
    }

    function visibleCards() {
        if (window.innerWidth <= 575) return 1;
        if (window.innerWidth <= 991) return 2;
        return 3;
    }

    function maxIndex() {
        return Math.max(0, cards().length - visibleCards());
    }

    function stepSize() {
        const firstCard = cards()[0];
        if (!firstCard) return 0;
        const width = firstCard.getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        return width + gap;
    }

    function makeDots() {
        dotsContainer.innerHTML = "";
        for (let i = 0; i <= maxIndex(); i++) {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "offer-dot";
            dot.setAttribute("aria-label", "Go to offer position " + (i + 1));
            if (i === currentIndex) dot.classList.add("active");
            dot.addEventListener("click", function () {
                currentIndex = i;
                updateCarousel();
            });
            dotsContainer.appendChild(dot);
        }
    }

    function updateCarousel() {
        if (!cards().length) return;
        currentIndex = Math.max(0, Math.min(currentIndex, maxIndex()));
        track.style.transform = "translateX(-" + (currentIndex * stepSize()) + "px)";
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === maxIndex();
        makeDots();
    }

    nextBtn.addEventListener("click", function () {
        if (currentIndex < maxIndex()) {
            currentIndex++;
            updateCarousel();
        }
    });

    prevBtn.addEventListener("click", function () {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });

    window.addEventListener("resize", function () {
        currentIndex = Math.min(currentIndex, maxIndex());
        updateCarousel();
    });

    window.addEventListener("load", updateCarousel);
    updateCarousel();
});
