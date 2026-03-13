import MemoryCard from "./MemoryCard.js";
import MemoryGame from "./MemoryGame.js";
import WebSocketClient from "./WebSocketClient.js";

const display = document.querySelector("#display");
const sendDataBtn = document.querySelector("#sendDataBtn");
let wsc;


const sendDataBtn_clickHandler = () => {
	wsc.sendMessage({
		data: "Questo è un click",
		metadata: {
			type: "userMessage",
		},
	});
};

const startUp = () => {
 	wsc = new WebSocketClient("ws://127.0.0.1:8000");

	sendDataBtn.addEventListener("click", sendDataBtn_clickHandler);

	new MemoryGame();
};

startUp();