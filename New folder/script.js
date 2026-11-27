
console.log("Galaxy A56 5G Website Loaded Successfully!");

// =================================
// BATTERY ANIMATION
// =================================

const batterySection = document.querySelector("#battery");
const batteryFill = document.querySelector("#battery-fill");
const batteryCount = document.querySelector("#battery-count");

let batteryStarted = false;

const batteryObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting && !batteryStarted) {

            batteryStarted = true;

            // Start battery filling
            batteryFill.style.width = "100%";

            // Animate number from 0 to 5000
            let currentValue = 0;
            const targetValue = 5000;
            const duration = 3000;
            const intervalTime = 20;
            const increment = targetValue / (duration / intervalTime);

            const counter = setInterval(() => {

                currentValue += increment;

                if (currentValue >= targetValue) {
                    currentValue = targetValue;
                    clearInterval(counter);

                    batteryFill.classList.add("charged");
                }

                batteryCount.textContent = Math.floor(currentValue);

            }, intervalTime);

            batteryObserver.unobserve(batterySection);
        }

    });

});

if (batterySection && batteryFill && batteryCount) {
    batteryObserver.observe(batterySection);
}

// =================================
// SOFTWARE SECTION ANIMATION
// =================================

const softwareElements = document.querySelectorAll(
    ".software-image, .software-content"
);

const softwareObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("software-visible");

            softwareObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.2
});

softwareElements.forEach((element) => {
    element.classList.add("software-hidden");
    softwareObserver.observe(element);
});
