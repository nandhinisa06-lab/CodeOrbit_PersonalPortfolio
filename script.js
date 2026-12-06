
// Welcome message
console.log("Welcome to Nandhini's Portfolio!");

// Navigation active link effect
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", function() {
        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// Contact button message
const contactButton = document.querySelector(".btn");

contactButton.addEventListener("click", function() {
    console.log("Thanks for visiting my portfolio!");
});

// Scroll reveal effect
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});
