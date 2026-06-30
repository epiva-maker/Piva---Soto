const header = document.querySelector("[data-header]");
const revealItems = document.querySelectorAll(".reveal");
const bouquetSelect = document.querySelector("#bouquet");

const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.16 });

    revealItems.forEach((item) => observer.observe(item));
} else {
    revealItems.forEach((item) => item.classList.add("visible"));
}

if (bouquetSelect) {
    const params = new URLSearchParams(window.location.search);
    const selectedBouquet = params.get("bouquet");

    if (selectedBouquet) {
        bouquetSelect.value = selectedBouquet;
    }
}
