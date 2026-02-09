const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

let yesScale = 1;

yesBtn.addEventListener("click", () => {
    window.location.href = "si.html";
});

function moveNoButton() {
    const container = document.querySelector(".container");
    const rect = container.getBoundingClientRect();

    const maxX = rect.width - noBtn.offsetWidth;
    const maxY = rect.height - noBtn.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    // 🔥 Hace crecer el botón "Sí"
    yesScale += 0.15;
    yesBtn.style.transform = `scale(${yesScale})`;
}

// Para celular y PC
noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);
