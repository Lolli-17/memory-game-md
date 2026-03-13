import { Shark, View } from "shark-mvc";

import template from "./memory-game.html?raw";
import router from "../../router";
import MemoryGame from "../../games/memory/MemoryGame.js";
import "../../games/memory/style.css";

class MemoryGameView extends View {
	constructor () {
		super("memoryGameView");

		this.setTemplate(template);
	}

	afterLoad () {
		const memoryGame = new MemoryGame("#gameBoard");
	}

	beforeLoad () {
		const currRoute = router.getRoute();
		console.log(currRoute.params.roomGuid);
	}

	init () {
	}
};

const memoryGameView = new MemoryGameView();

export default memoryGameView;

