const toggleBtn = document.getElementById("priceToggle");
const prices = document.querySelectorAll("[data-month]");

toggleBtn.addEventListener("change", function () {
    prices.forEach(price => {
        price.classList.add("fade");

        setTimeout(() => {
            if (toggleBtn.checked) {
                price.textContent = price.getAttribute("data-year");
            } else {
                price.textContent = price.getAttribute("data-month");
            }
            price.classList.remove("fade");
        }, 200);
    });
});


