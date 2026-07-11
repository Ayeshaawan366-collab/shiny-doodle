
function switchTab(event, tabId) {
    const panels = document.querySelectorAll('.content-panel');
    panels.forEach(panel => {
        panel.classList.remove('active');
    });
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(button => {
        button.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
    const activePanel = document.getElementById(tabId);
    if (activePanel) {
        activePanel.classList.add('active');
    }
}
document.addEventListener("DOMContentLoaded", function () {
    const slider = document.getElementById("projectsSlider");
    const cards = document.querySelectorAll(".project-box");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    let counter = 0;
    let autoSlideInterval;

    function getVisibleCardsCount() {
        const width = window.innerWidth;
        if (width > 1024) return 5;
        if (width > 768) return 3;
        if (width > 480) return 2;
        return 1;
    }
function moveSlider(direction) {
    const allCards = slider.querySelectorAll(".project-box");
    if (allCards.length === 0) return;

    if (direction === "next") {
        slider.appendChild(allCards[0]);
    } else if (direction === "prev") {
        slider.insertBefore(allCards[allCards.length - 1], allCards[0]);
    }
}

nextBtn.addEventListener("click", () => {
    moveSlider("next");
    resetAutoSlide();
});

prevBtn.addEventListener("click", () => {
    moveSlider("prev");
    resetAutoSlide();
});

function startAutoSlide() {
    autoSlideInterval = setInterval(() => {
        moveSlider("next");
    }, 3000);
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

startAutoSlide();
});