"use strict";

const wonderCards = document.querySelectorAll(".wonder-card");

function selectWonderCard(selectedCard) {
  wonderCards.forEach((card) => {
    const isSelected = card === selectedCard;
    card.classList.toggle("is-selected", isSelected);
    card.setAttribute("aria-pressed", String(isSelected));
  });
}

wonderCards.forEach((card) => {
  card.setAttribute("tabindex", "0");
  card.setAttribute("aria-pressed", "false");

  card.addEventListener("click", () => {
    selectWonderCard(card);
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectWonderCard(card);
    }
  });
});
