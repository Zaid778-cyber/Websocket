import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();
const httpServer = http.createServer(app);




const io = new Server(httpServer, {
  cors: {
    origin: "*", 
    
  },
});

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("chat", (payload) => {
    console.log("Incoming message:", payload);

    io.emit("chat", payload);
  });
});

httpServer.listen(9000, () => {
  console.log("Server is listening on port 9000");
});
