let ws;
const statusE1 = document.getElementById("status");

function setStatus(msg) {
    statusE1.textContent = msg;
}

function connect() {
    ws = new WebSocket("ws://10.69.69.213:8080");

    ws.onopen = () => setStatus("Connected");
    ws.onclose = () => setStatus("Disconnected");
    ws.onerror = () => setStatus("Error");

    ws.onmessage = (e) => {
        console.log("Server:", e.data);
    }
}

document.getElementById("btn-on").addEventListener("click", () => {
    if (ws?.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({cmd: "on" }));
    }
});

document.getElementById("btn-off").addEventListener("click", () => {
    if (ws?.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ cmd: "off" }));
    }
});

connect();
