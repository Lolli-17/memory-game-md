import { SwimWay } from "shark-mvc";
import memoryGameView from "./views/memoryGame/memoryGameView.js";
import homeView from "./views/home/homeView.js";

const router = new SwimWay("url");

router.addRoutes([
	{
		route: "/home",
		view: homeView,
	},
	{
		route: "/memory-room/:roomGuid",
		view: memoryGameView,
	},
]);

export default router;