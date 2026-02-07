const button = document.getElementById("clickBtn");
const content = document.getElementById("birthdayContent");

button.addEventListener("click", () => {
    content.classList.remove("hidden");
    button.style.display = "none";
});
