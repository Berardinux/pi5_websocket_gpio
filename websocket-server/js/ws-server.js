const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: 8080 });

console.log("WebSocket server listening on port 8080");

wss.on("connection", (ws) => {
    console.log("Client connected");

    ws.send("hello from server");

    ws.on("message", (msg) => {
        console.log("Received:", msg.toString());
    });

    ws.on("close", () => {
        console.log("Client disconnected");
    });
});
