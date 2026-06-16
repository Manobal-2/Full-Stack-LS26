const slider = document.getElementById("volume");
const value = document.getElementById("value");
const pizza = document.getElementById("pizza");

slider.addEventListener("input", function () {
    value.innerText = "Volume: " + slider.value + "%";

    pizza.style.transform =
        "rotate(" + slider.value * 7 + "deg)";
});