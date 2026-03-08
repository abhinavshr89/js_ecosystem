import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });



/*
 Different states of a WebSocket connection:
 0: CONNECTING
 1: OPEN
 2: CLOSING
 3: CLOSED
*/


// Connection event handler 
// this runs every time a new client connects to the WebSocket server
wss.on("connection", (socket, request) => {
  // socket: the connection to the client
  // request: the HTTP request that initiated the connection

  const ip = request.socket.remoteAddress;

  socket.on("message", (rawData) => {
    const message = rawData.toString();

    console.log({ rawData });

    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(`Message from ${ip}: ${message}`);
      }
    });

  });

  socket.on("error",(err)=>{
    console.error(`Error on connection with ${ip}:`, err);
  })

  socket.on("close", () => {
    console.log(`Connection with ${ip} closed.`);
  });

});


console.log("WebSocket server is running on ws://localhost:8080");