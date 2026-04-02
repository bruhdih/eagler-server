const WebSocket = require("ws");

const server = new WebSocket.Server({ port: process.env.PORT || 10000 });

server.on("connection", socket => {
  console.log("Player joined");

  socket.on("message", message => {
    server.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    });
  });
});
