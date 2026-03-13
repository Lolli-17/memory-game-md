class MemoryCard extends EventTarget {
	#htmlElement;

	get htmlElement () {
		return this.#htmlElement;
	}

	constructor () {
		super();

		const card = this.#drawHtml();

		this.#htmlElement = card;
	}

	#drawHtml() {
		const cardFront = document.createElement("div");
		const cardBack = document.createElement("div");
		const card = document.createElement("div");

		card.classList.add("memory-card");
		cardFront.classList.add("front");
		cardBack.classList.add("back");

		card.appendChild(cardFront);
		card.appendChild(cardBack);

		card.addEventListener("click", event => event.target.classList.toggle("flipped"));

		return card;
	}
};

export default MemoryCard;