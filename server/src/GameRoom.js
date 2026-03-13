import { nanoid } from "nanoid";

class GameRoom {
	creationDT = new Date();
	gameEngine = null;
	guid = nanoid();
	name = "";
	playerLimit = 2;
	players = [];

	constructor (config = { name: "", playerLimit: 2 }) {
		this.name = config.name || "Stanza " + this.guid;
		this.playerLimit = config.playerLimit;
	}

	addPlayer (player) {
		if (this.canAddPlayer()) {
			this.players.push(player);

			return true;
		}

		return false;
	}

	canAddPlayer () {
		return this.players.length < this.playerLimit;
	}
};

export default GameRoom;