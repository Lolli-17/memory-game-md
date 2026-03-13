import { nanoid } from "nanoid";

class MemoryCard {
	guid = "";

	constructor (guid) {
		this.guid = guid;
	}
};

class MemoryGameEngine {
	#cardList = [];
	#coupleCount;

	constructor (gameRoom, options = { coupleCount: 8 }) {
		this.#coupleCount = options.coupleCount;

		this.createCards();
	}

	createCards () {
		for (let i = 0; i < this.#coupleCount; i++) {
			const coupleGuid = nanoid();
			const cardA = new MemoryCard(coupleGuid + "_A")
			const cardB = new MemoryCard(coupleGuid + "_B")

			this.#cardList.push(cardA);
			this.#cardList.push(cardB);
		}

		this.shuffleCards();
	}

	shuffleCards (count = 100) {
		for (let i = 0; i < count; i++) {
			this.#cardList.push(this.#cardList.splice(Math.floor(Math.random() * this.#cardList.length), 1)[0]);
		}
	}
};

export default MemoryGameEngine;