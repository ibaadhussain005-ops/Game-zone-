
function playGame(name) {
    document.getElementById("message").textContent =
        name + " - Game coming soon! 🎮";
}

const search = document.getElementById("search");

search.addEventListener("input", function() {
    const value = search.value.toLowerCase();

    const cards = document.querySelectorAll(".game-card");

    cards.forEach(function(card) {
        const name = card.querySelector("h3")
            .textContent.toLowerCase();

        card.style.display = name.includes(value)
            ? "block"
            : "none";
    });
});

