class WebSocketClient extends EventTarget {
	#wsc;
	#guid;

	constructor (socketAddress) {
		super();

		this.#wsc = new WebSocket(socketAddress);
		this.#wsc.addEventListener("close", this.#wsc_closeHandler.bind(this));
		this.#wsc.addEventListener("error", this.#wsc_errorHandler.bind(this));
		this.#wsc.addEventListener("message", this.#wsc_messageHandler.bind(this));
		this.#wsc.addEventListener("open", this.#wsc_openHandler.bind(this));
	}

	sendMessage (message) {
		let messageToSend;

		if (typeof message === "string") {
			messageToSend = {
				data: message,
				metadata: {
					type: "generic",
				},
			}
		} 
		else {
			messageToSend = message
		}

		this.#wsc.send(JSON.stringify(messageToSend));
	}

	#wsc_closeHandler (event) {
		console.log("wsc_closeHandler", event);
	}
	#wsc_errorHandler (event) {
		console.log("wsc_errorHandler", event);
	}
	#wsc_messageHandler (event) {
		console.log("wsc_messageHandler", event);
		const messageData = JSON.parse(event.data);
		console.log(messageData);

		switch (messageData.metadata.type) {
			case "welcome":
				this.#guid = messageData.data.userGuid;
		}
	}
	#wsc_openHandler (event) {
		console.log("wsc_openHandler", event);
	}
};

export default WebSocketClient;