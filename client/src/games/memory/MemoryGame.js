import MemoryCard from "./MemoryCard.js";

class MemoryGame extends EventTarget {

	constructor (cssSelector = "#gameBoard") {
		super();

		const gameBoard = document.querySelector(cssSelector);

		if (!gameBoard) {
			console.warn("css selector does not match a valid HTML element.");
			return;
		}

		for (let i = 0; i < 16; i++) {
			const card = new MemoryCard();

			gameBoard.appendChild(card.htmlElement);
		}
	}
};

export default MemoryGame;