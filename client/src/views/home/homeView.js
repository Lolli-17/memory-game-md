import { Shark, View } from "shark-mvc";

import template from "./home.html?raw";
import memoryGameView from "../memoryGame/memoryGameView.js";
import router from "../../router.js";

class HomeView extends View {
	constructor () {
		super("homeView");

		this.setTemplate(template);
	}

	beforeLoad () {
		this.reloadRoomList();
	}

	async createRoomBtn_clickHandler () {
		const createRoomResponse = await fetch("http://localhost/api/create-room", {
			method: "POST",
		});
		const createRoomData = await createRoomResponse.json();

		console.log(createRoomData);
		this.reloadRoomList();
	}

	async reloadRoomList () {
		const roomLimitResponse = await fetch("http://localhost/api/room-list");
		const roomListData = await roomLimitResponse.json();
		const roomList = roomListData.data.roomList;

		console.log(roomList);

		Shark.set({
			roomList,
		});
	}

	roomBtn_clickHandler (event, data) {
		console.log(data.guid);
		
		router.navigateTo(`/memory-room/${data.guid}`)
	}

	init () {
		Shark.set({
			count: 0,
		});
	}
};

const homeView = new HomeView();

export default homeView;

