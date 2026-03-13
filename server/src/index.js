import cors from "cors";
import express from "express";
import GameRoom from "./GameRoom.js";
import MemoryGameEngine from "./MemoryGameEngine.js";
import { nanoid } from "nanoid";
import { Telegraf } from "telegraf";
import { WebSocketServer } from "ws";
import config from "./config.json" with { type: "json"}
import { message } from "telegraf/filters";

const rooms = [];

const app = express();
const bot = new Telegraf(config.token);
const wss = new WebSocketServer({ port: 8000 });

app.use(cors({
	origin: "*",
}));

bot.help((ctx) => {
	console.log("/help", ctx);
	
	ctx.reply("Faccio da assistente al gioco del memory chiamato Remembrance.\nInvia /bella per mettermi sull'attenti.");
});

bot.start((ctx) => {
	console.log("/start", ctx.chat);
	
	ctx.reply("Bellaaaaaa!! 🤪");
	ctx.reply(`${ ctx.from.first_name } come va?`);
});

bot.command("bella", Telegraf.reply("Come posso aiutarti zio?"));

bot.command("room_list", (ctx) => {
	const roomListHtml = rooms.map(item => {
		return `<a href="http://10.24.133.36:5828//memory-room/${item.guid}">${item.name}</a> (${item.playerLimit - item.players.length})`
	}).join("\n");

	ctx.reply(`${roomListHtml || "Non ci sono stanze aperte..."}`, { parse_mode: "HTML" })
});

bot.on(message("sticker"), (ctx) => {
	console.log("sticker", ctx.message.sticker);
	if (ctx.message.sticker.emoji) {
		ctx.reply(ctx.message.sticker.emoji)
	} 
	else {
		ctx.reply("tru dat")
	}
});

bot.launch();

const sendBotMessage = (item) => {
	const chatId = item.cid;

	bot.telegram.getChat(chatId)
	.then(chat => {
		bot.telegram.sendMessage(chat.id, item.message, { parse_mode: "HTML" })
		.then(message => console.log(`Messaggio inviato: ${message.text}`))
		.catch(error => console.error(error));
	});
}

const sendMessageToOtherClients = (sourceClient, message) => {
	wss.clients.forEach(client => {
		if (client !== sourceClient) {
			client.send(message)
		} 
	});
};

wss.on("connection", wsClient => {
	console.log("New client connected");

	wsClient.guid = nanoid();

	wsClient.on("message", event => {
		const messageData = JSON.parse(event.toString());

		messageData.metadata.sender = "user";
		messageData.metadata.userGuid = wsClient.guid;

		sendMessageToOtherClients(wsClient, JSON.stringify(messageData));
	});

	sendMessageToOtherClients(wsClient, JSON.stringify({
		data: "New client connected!",
		metadata: {
			sender: "server",
			type: "newUserConnected",
		},
	}));

	wsClient.send(JSON.stringify({
		data: {
			message: "Ciao, benvenuto sul server Go!",
			userGuid: wsClient.guid,
		},
		metadata: {
			sender: "server",
			type: "welcome",
		},
	}));
});

app.post("/api/create-room", (req, res) => {
	const room = new GameRoom();

	rooms.push(room);

	room.gameEngine = new MemoryGameEngine();

	const returnData = {
		data: {
			room,
		},
		metadata: {
			guid: nanoid(),
			status: "success",
			ts: Date.now(),
		},
	};

	const newRoomHtml = `Ciao! Qualcuno ha appena aperto la stanza <i>${room.name}</i> per giocare a memory, perché non ti unisci alla partita? <a href="http://127.0.0.1:5828/memory-room/${room.guid}"> Clicca qui per giocare anche tu?</a>`

	sendBotMessage({
		cid: config.cid,
		message: newRoomHtml
	})

	return res.status(201).json(returnData);
});

app.get("/api/room-list", (req, res) => {
	const returnData = {
		data: {
			roomList: rooms.map(item => {
				return {
					createDT: item.createDT,
					guid: item.guid,
					name: item.name,
					playerCount: item.players.length,
					playerLimit: item.playerLimit,
				};
			}),
		},
		metadata: {
			guid: nanoid(),
			status: "success",
			ts: Date.now(),
		},
	};

	res.status(200).json(returnData);
});

app.get("/", (req, res) => {
	res.status(200).send(`Al momento sono presenti ${rooms.length} stanz${(rooms.length === 1 ? "a" : "e")}`);
});

app.listen(80, () => {

	console.log("Server in ascolto su porta 80.");
});