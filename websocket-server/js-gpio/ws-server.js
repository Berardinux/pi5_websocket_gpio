const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: 8080 });

const { exec } = require("child_process");

console.log("WebSocket server listening on port 8080");

wss.on("connection", (ws) => {
    console.log("Client connected");

    ws.send("hello from server");

    ws.on("message", (msg) => {
        const data = JSON.parse(msg.toString());
        console.log("Received:", data);
        
        if (data.cmd === "on") {
            exec("./c++_gpio/led on");
        }

        if (data.cmd === "off") {
            exec("./c++_gpio/led off");
        }

    });

    ws.on("close", () => {
        console.log("Client disconnected");
    });
});
