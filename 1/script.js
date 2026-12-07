
// Papildomas kortelės paspaudimo efektas

const card = document.querySelector(".card-container");

card.addEventListener("click", () => {
    card.classList.toggle("flipped");
});

// Automatiškai sukurti papildomas snaiges

const snow = document.querySelector(".snow");

for (let i = 0; i < 35; i++) {
    const flake = document.createElement("span");

    flake.innerHTML = "❄";
    flake.style.position = "fixed";
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.top = "-30px";
    flake.style.fontSize = (Math.random() * 15 + 8) + "px";
    flake.style.opacity = Math.random();
    flake.style.color = "white";
    flake.style.pointerEvents = "none";
    flake.style.animation = `fall ${Math.random() * 8 + 5}s linear infinite`;
    flake.style.animationDelay = Math.random() * 10 + "s";

    snow.appendChild(flake);
}