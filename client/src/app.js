import { PreactRenderer, Shark } from "shark-mvc";

import "bootstrap/dist/css/bootstrap.min.css";
import router from "./router.js";

const startUp = () => {
	Shark.traceLevel = Shark.TRACE_WARN;
	Shark.init({
		enableMainStoreAutoRender: true,
		enableSmartModelSetUpdatesView: true,
		// enableSmartModelTypeInfer: true,
		routingMethod: "url",
		templateRenderer: new PreactRenderer(),
	});

	const matchedRoute = router.findCurrentRoute();

	if (matchedRoute) {
		router.navigateTo(matchedRoute.url)
	}
	else {
		router.navigateTo("/home");
	}
};


startUp();